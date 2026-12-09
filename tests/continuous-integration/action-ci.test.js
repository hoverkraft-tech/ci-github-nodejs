import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { parse } from "yaml";

const workflow = parse(
  fs.readFileSync(
    new URL("../../.github/workflows/action-ci.yml", import.meta.url),
    "utf8",
  ),
);
const restore = workflow.jobs.distribution.steps.find(
  (step) => step.id === "restore",
);
const require = createRequire(import.meta.url);

function fixture(t, directory = ".") {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "action-ci-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const workspace = path.join(root, "workspace");
  const project = path.join(workspace, directory);
  const artifact = path.join(root, "artifact");
  const built = path.join(
    artifact,
    path.relative(path.parse(project).root, project),
    "dist",
  );
  fs.mkdirSync(path.join(project, "dist"), { recursive: true });
  fs.mkdirSync(built, { recursive: true });
  const outputs = {};
  return {
    root,
    project,
    built,
    outputs,
    run: (workingDirectory = directory) =>
      runInNewContext(`(async () => { ${restore.with.script} })()`, {
        require,
        core: {
          setOutput: (name, value) => {
            outputs[name] = value;
          },
        },
        process: {
          env: {
            GITHUB_WORKSPACE: workspace,
            WORKING_DIRECTORY: workingDirectory,
            BUILD_ARTIFACT_PATH: artifact,
          },
        },
      }),
  };
}

for (const directory of ["./", "./actions/example/"]) {
  test(`restoring a ${directory} build replaces modified and deleted chunks without touching source`, async (t) => {
    const { project, built, outputs, run } = fixture(t, directory);
    fs.writeFileSync(path.join(project, "source.js"), "source");
    fs.writeFileSync(path.join(project, "dist/index.js"), "old");
    fs.writeFileSync(path.join(project, "dist/deleted.js"), "obsolete chunk");
    fs.writeFileSync(path.join(built, "index.js"), "built once");
    fs.writeFileSync(path.join(built, "added.js"), "new chunk");

    await run();

    assert.deepEqual(fs.readdirSync(path.join(project, "dist")).sort(), [
      "added.js",
      "index.js",
    ]);
    assert.equal(
      fs.readFileSync(path.join(project, "dist/index.js"), "utf8"),
      "built once",
    );
    assert.equal(
      fs.readFileSync(path.join(project, "source.js"), "utf8"),
      "source",
    );
    assert.equal(
      outputs.directory,
      directory === "./" ? "." : "actions/example",
    );
  });
}

test("an incomplete build fails without deleting the committed bundle", async (t) => {
  const { project, run } = fixture(t);
  fs.writeFileSync(path.join(project, "dist/index.js"), "committed");
  await assert.rejects(run, /ENOENT/);
  assert.equal(
    fs.readFileSync(path.join(project, "dist/index.js"), "utf8"),
    "committed",
  );
});

test("an action directory cannot point outside the checkout", async (t) => {
  const { root, project, run } = fixture(t);
  const outside = path.join(root, "outside");
  fs.mkdirSync(outside);
  fs.symlinkSync(outside, path.join(project, "linked"));
  for (const directory of [outside, "../outside", "linked"]) {
    await assert.rejects(() => run(directory), /must be inside the workspace/);
  }
});
