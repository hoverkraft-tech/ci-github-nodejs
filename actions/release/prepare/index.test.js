const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { before, describe, it } = require("node:test");
const { versionFromTag } = require("../_internal/version-from-tag.cjs");
const { findRelease, validateVersion, pushRelease } = require("./index.js");

let exec;
before(async () => {
  exec = await import("@actions/exec");
});

function fixture(
  t,
  {
    changed = true,
    verified = true,
    concurrent = false,
    conflict = false,
  } = {},
) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "release-push-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const remote = path.join(directory, "origin.git");
  const source = path.join(directory, "source");
  fs.mkdirSync(source);
  const git = (cwd, args, options = {}) =>
    execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
      env: {
        ...process.env,
        GIT_AUTHOR_NAME: "Test",
        GIT_AUTHOR_EMAIL: "test@example.com",
        GIT_COMMITTER_NAME: "Test",
        GIT_COMMITTER_EMAIL: "test@example.com",
      },
      ...options,
    }).trim();
  git(directory, ["init", "--bare", remote]);
  git(source, ["init", "-b", "main"]);
  for (const repository of [remote, source]) {
    git(repository, ["config", "tag.gpgsign", "false"]);
    git(repository, ["config", "core.hooksPath", "/dev/null"]);
  }
  fs.writeFileSync(
    path.join(source, "package.json"),
    '{"name":"example","version":"1.0.0"}\n',
  );
  git(source, ["add", "."]);
  git(source, ["-c", "commit.gpgsign=false", "commit", "-m", "feat: initial"]);
  const sha = git(source, ["rev-parse", "HEAD"]);
  git(source, ["remote", "add", "origin", remote]);
  git(source, ["push", "origin", "main"]);
  if (changed) {
    fs.writeFileSync(
      path.join(source, "package.json"),
      '{"name":"example","version":"1.1.0"}\n',
    );
    git(source, ["add", "."]);
  }
  const requests = [];
  const api = {
    createBlob: async ({ content, encoding }) => {
      assert.equal(encoding, "base64");
      return {
        data: {
          sha: git(remote, ["hash-object", "-w", "--stdin"], {
            input: Buffer.from(content, encoding),
          }),
        },
      };
    },
    createTree: async ({ base_tree, tree }) => {
      git(remote, ["read-tree", base_tree]);
      for (const entry of tree)
        git(remote, [
          "update-index",
          "--add",
          "--cacheinfo",
          `${entry.mode},${entry.sha},${entry.path}`,
        ]);
      return { data: { sha: git(remote, ["write-tree"]) } };
    },
    createCommit: async (request) => {
      requests.push(request);
      const commit = git(remote, [
        "-c",
        "commit.gpgsign=false",
        "commit-tree",
        request.tree,
        "-p",
        sha,
        "-m",
        request.message,
      ]);
      if (concurrent)
        git(remote, [
          "update-ref",
          "refs/heads/main",
          git(remote, [
            "-c",
            "commit.gpgsign=false",
            "commit-tree",
            request.tree,
            "-p",
            sha,
            "-m",
            "fix: concurrent update",
          ]),
        ]);
      return { data: { sha: commit, verification: { verified } } };
    },
  };
  if (conflict) git(remote, ["tag", "v1.1.0", sha]);
  return {
    run: () =>
      pushRelease({
        exec,
        github: { rest: { git: api } },
        context: {
          repo: { owner: "example", repo: "project" },
          sha,
          payload: { repository: { default_branch: "main" } },
        },
        directory: source,
        tags: ["v1.1.0"],
      }),
    ref: (ref) => git(remote, ["rev-parse", "--verify", ref]),
    sha,
    source,
    git,
    api,
    requests,
  };
}

describe("release/prepare", () => {
  it("allows planned newer and already-committed versions, but never downgrades", () => {
    // Arrange
    validateVersion("1.1.0", "1.0.9");
    validateVersion("1.3.0", "1.3.0");

    // Act and assert
    assert.throws(() => validateVersion("1.2.9", "1.3.0"), /older/);
  });

  it("pushes the API-signed staged tree and tag together without overriding bot identity", async (t) => {
    // Arrange
    const state = fixture(t);

    // Act
    const commit = await state.run();

    // Assert
    assert.notEqual(commit, state.sha);
    assert.equal(state.ref("refs/heads/main"), commit);
    assert.equal(state.ref("refs/tags/v1.1.0"), commit);
    assert.deepEqual(Object.keys(state.requests[0]).sort(), [
      "message",
      "owner",
      "parents",
      "repo",
      "tree",
    ]);
    assert.deepEqual(state.requests[0].parents, [state.sha]);
    assert.equal(
      state.git(state.source, ["show", `${commit}:package.json`]),
      '{"name":"example","version":"1.1.0"}',
    );
  });

  it("tags an already-versioned commit without creating an empty commit", async (t) => {
    // Arrange
    const state = fixture(t, { changed: false });

    // Act
    const result = await state.run();

    // Assert
    assert.equal(result, state.sha);
    assert.equal(state.ref("refs/tags/v1.1.0"), state.sha);
    assert.equal(state.requests.length, 0);
  });

  it("an unverified signature stops before changing remote refs", async (t) => {
    // Arrange
    const state = fixture(t, { verified: false });

    // Act and assert
    await assert.rejects(state.run(), /signature/);
    assert.equal(state.ref("refs/heads/main"), state.sha);
    assert.throws(() => state.ref("refs/tags/v1.1.0"));
  });

  it("concurrent branch updates reject the entire push and preserve the new branch head", async (t) => {
    // Arrange
    const state = fixture(t, { concurrent: true });

    // Act and assert
    await assert.rejects(state.run(), /stale info|atomic push failed/);
    assert.notEqual(state.ref("refs/heads/main"), state.sha);
    assert.throws(() => state.ref("refs/tags/v1.1.0"));
  });

  it("existing remote tags reject the entire push without moving branch or tag", async (t) => {
    // Arrange
    const state = fixture(t, { conflict: true });

    // Act and assert
    await assert.rejects(state.run(), /already exists|atomic push failed/);
    assert.equal(state.ref("refs/heads/main"), state.sha);
    assert.equal(state.ref("refs/tags/v1.1.0"), state.sha);
  });

  it("GitHub failures leave remote branch and tags untouched", async (t) => {
    // Arrange
    const state = fixture(t);
    state.api.createCommit = async () => {
      throw new Error("GitHub unavailable");
    };

    // Act and assert
    await assert.rejects(state.run(), /GitHub unavailable/);
    assert.equal(state.ref("refs/heads/main"), state.sha);
    assert.throws(() => state.ref("refs/tags/v1.1.0"));
  });

  it("preserves binary staged bytes and paths containing spaces when creating signed commits", async (t) => {
    // Arrange
    const state = fixture(t);
    const file = "release data.bin";
    const data = Buffer.from([0, 255, 254, 128, 13, 10, 0, 97]);
    fs.writeFileSync(path.join(state.source, file), data);
    state.git(state.source, ["add", "--", file]);

    // Act
    const commit = await state.run();

    // Assert
    assert.deepEqual(
      execFileSync("git", ["show", `${commit}:${file}`], { cwd: state.source }),
      data,
    );
  });

  it("finds drafts when the release-by-tag endpoint does not return them", async () => {
    // Arrange
    const draft = { id: 1, tag_name: "v1.2.0", draft: true };
    const github = {
      rest: {
        repos: {
          getReleaseByTag: async () => {
            throw Object.assign(new Error("Not found"), { status: 404 });
          },
        },
      },
      paginate: async () => [draft],
    };

    // Act
    const release = await findRelease(github, {}, "v1.2.0");

    // Assert
    assert.equal(release, draft);
    assert.equal(await findRelease(github, {}, "v1.3.0"), undefined);
    github.rest.repos.getReleaseByTag = async () => {
      throw Object.assign(new Error("Forbidden"), { status: 403 });
    };
    await assert.rejects(findRelease(github, {}, "v1.2.0"), /Forbidden/);
  });

  it("nested project tags normalize directory punctuation and preserve stable versions", () => {
    const relativeDirectory = " ---My Package--- ";
    const directory = `/project/${relativeDirectory}`;
    for (const tag of ["1.2.3", "v1.2.3", "my-package-1.2.3"]) {
      assert.equal(versionFromTag(tag, directory, relativeDirectory), "1.2.3");
    }
    for (const tag of [
      "my-package-01.2.3",
      "my-package-1.2.3-beta",
      "wrong-1.2.3",
    ]) {
      assert.throws(
        () => versionFromTag(tag, directory, relativeDirectory),
        /stable version tag/,
      );
    }
  });
});
