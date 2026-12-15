const assert = require("node:assert/strict");
const { before, describe, it } = require("node:test");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const releaseAssets = require("./index.js");

let glob;
before(async () => {
  glob = await import("@actions/glob");
});

function directory(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "nodejs-release-assets-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}
function assetsFixture(t) {
  const root = directory(t);
  const data = Buffer.from("published package");
  const tarballPath = path.join(root, "downloaded-artifact.tgz");
  fs.writeFileSync(tarballPath, data);
  const release = { id: 1, draft: true };
  const assets = [];
  const github = {
    rest: {
      repos: {
        getReleaseByTag: async () => ({ data: release }),
      },
    },
    paginate: async () => assets,
  };
  return {
    release,
    assets,
    data,
    args: {
      github,
      glob,
      repo: { owner: "example", repo: "project" },
      tag: "v1.2.0",
      tarballPath,
      assetName: "example-core-1.2.0.tgz",
      tempDirectory: root,
    },
  };
}

describe("release/finalize", () => {
  it("stages the explicit tarball under its release name and skips identical assets", async (t) => {
    // Arrange
    const f = assetsFixture(t);

    // Act
    const result = await releaseAssets.prepareAssets(f.args);

    // Assert
    assert.equal(result.hasAssets, true);
    assert.deepEqual(
      fs.readFileSync(
        path.join(result.pendingDirectory, "example-core-1.2.0.tgz"),
      ),
      f.data,
    );
    assert.deepEqual(fs.readdirSync(result.pendingDirectory), [
      f.args.assetName,
    ]);
    assert.deepEqual(fs.readFileSync(f.args.tarballPath), f.data);
    f.assets.push({
      name: "example-core-1.2.0.tgz",
      digest: `sha256:${createHash("sha256").update(f.data).digest("hex")}`,
    });
    const retry = await releaseAssets.prepareAssets(f.args);
    assert.equal(retry.hasAssets, false);
    assert.equal(retry.pendingDirectory, "");
    f.release.draft = false;
    assert.equal((await releaseAssets.prepareAssets(f.args)).hasAssets, false);
  });

  it("does not overwrite mismatched assets or modify an incomplete published release", async (t) => {
    // Arrange
    const f = assetsFixture(t);
    f.assets.push({
      name: "example-core-1.2.0.tgz",
      digest: "sha256:different",
    });

    // Act and assert
    await assert.rejects(
      releaseAssets.prepareAssets(f.args),
      /different or unavailable digest/,
    );
    f.assets.length = 0;
    f.release.draft = false;
    await assert.rejects(
      releaseAssets.prepareAssets(f.args),
      /missing expected asset/,
    );
  });

  it("attaches only the requested file even when other tarballs are present", async (t) => {
    // Arrange
    const f = assetsFixture(t);
    fs.writeFileSync(
      path.join(f.args.tempDirectory, "unrelated.tgz"),
      "other package",
    );

    // Act
    const result = await releaseAssets.prepareAssets(f.args);

    // Assert
    assert.deepEqual(fs.readdirSync(result.pendingDirectory), [
      f.args.assetName,
    ]);
  });

  it("rejects asset names that could escape staging or are not tarball filenames", async (t) => {
    // Arrange
    const f = assetsFixture(t);

    // Act and assert
    for (const assetName of [
      "../outside.tgz",
      "/outside.tgz",
      "dir\\outside.tgz",
      "package.zip",
      "bad\nname.tgz",
    ]) {
      await assert.rejects(
        releaseAssets.prepareAssets({ ...f.args, assetName }),
        /asset-name must be a plain .tgz filename/,
      );
    }

    // Assert
    assert.deepEqual(fs.readdirSync(f.args.tempDirectory), [
      "downloaded-artifact.tgz",
    ]);
  });

  it("rejects missing tarballs, directories and symbolic links", async (t) => {
    // Arrange
    const f = assetsFixture(t);
    const folder = path.join(f.args.tempDirectory, "directory.tgz");
    const link = path.join(f.args.tempDirectory, "link.tgz");
    fs.mkdirSync(folder);
    fs.symlinkSync(f.args.tarballPath, link);
    for (const tarballPath of [folder, link]) {
      await assert.rejects(
        releaseAssets.prepareAssets({ ...f.args, tarballPath }),
        /package-tarball-path must point to a regular file/,
      );
    }
    fs.unlinkSync(f.args.tarballPath);

    // Act and assert
    await assert.rejects(releaseAssets.prepareAssets(f.args), /ENOENT/);
  });

  it("recovers draft assets through release listing and propagates lookup failures", async (t) => {
    // Arrange
    const f = assetsFixture(t);
    const { github } = f.args;
    github.rest.repos.getReleaseByTag = async () => {
      throw Object.assign(new Error("Not found"), { status: 404 });
    };
    github.rest.repos.listReleases = Symbol("list releases");
    github.rest.repos.listReleaseAssets = Symbol("list assets");
    github.paginate = async (method) =>
      method === github.rest.repos.listReleases
        ? [{ ...f.release, tag_name: f.args.tag }]
        : f.assets;

    // Act
    const assets = (await releaseAssets.prepareAssets(f.args)).hasAssets;

    // Assert
    assert.equal(assets, true);
    github.paginate = async () => [];
    await assert.rejects(
      releaseAssets.prepareAssets(f.args),
      /No release found/,
    );
    github.rest.repos.getReleaseByTag = async () => {
      throw Object.assign(new Error("Forbidden"), { status: 403 });
    };
    await assert.rejects(releaseAssets.prepareAssets(f.args), /Forbidden/);
  });

  it("workspace recovery stages only missing tarballs from the explicit glob", async (t) => {
    // Arrange
    const f = assetsFixture(t);
    const root = f.args.tempDirectory;
    fs.renameSync(f.args.tarballPath, path.join(root, f.args.assetName));
    f.assets.push({
      name: f.args.assetName,
      digest: `sha256:${createHash("sha256").update(f.data).digest("hex")}`,
    });
    const missingName = "example-cli-1.2.0.tgz";
    fs.writeFileSync(path.join(root, missingName), "second package");
    const nested = path.join(root, "previous-attempt");
    fs.mkdirSync(nested);
    fs.writeFileSync(path.join(nested, "ignored.tgz"), "previous attempt");
    fs.mkdirSync(path.join(root, "directory.tgz"));
    fs.symlinkSync(
      path.join(nested, "ignored.tgz"),
      path.join(root, "link.tgz"),
    );
    const args = {
      ...f.args,
      tarballPath: path.join(root, "*.tgz"),
      assetName: "",
    };

    // Act
    const result = await releaseAssets.prepareAssets(args);

    // Assert
    assert.deepEqual(fs.readdirSync(result.pendingDirectory), [missingName]);
    assert.equal(
      fs.readFileSync(path.join(result.pendingDirectory, missingName), "utf8"),
      "second package",
    );
    await assert.rejects(
      releaseAssets.prepareAssets({
        ...args,
        tarballPath: path.join(root, "absent-*.tgz"),
      }),
      /No package tarballs/,
    );
  });

  it("rejects workspace tarballs with duplicate asset filenames", async (t) => {
    // Arrange
    const f = assetsFixture(t);
    const nested = path.join(f.args.tempDirectory, "nested");
    fs.mkdirSync(nested);
    fs.writeFileSync(
      path.join(nested, path.basename(f.args.tarballPath)),
      "other package",
    );

    // Act and assert
    await assert.rejects(
      releaseAssets.prepareAssets({
        ...f.args,
        tarballPath: path.join(f.args.tempDirectory, "**/*.tgz"),
        assetName: "",
      }),
      /Duplicate release asset name/,
    );
  });
});
