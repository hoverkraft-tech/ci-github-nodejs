const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { describe, it } = require("node:test");
const { LintCommand } = require(process.env.ACTION_ENTRYPOINT || "./index.js");

describe("LintCommand", () => {
  it("preserves mixed project scripts and forwards package-manager arguments", (t) => {
    const project = fs.mkdtempSync(path.join(os.tmpdir(), "lint-command-"));
    t.after(() => fs.rmSync(project, { recursive: true, force: true }));
    fs.writeFileSync(
      path.join(project, "package.json"),
      JSON.stringify({
        scripts: { "lint:ci": "project-specific checks" },
        devDependencies: { "@biomejs/biome": "*", eslint: "*" },
      }),
    );
    const [invocation] = LintCommand.create({
      project,
      directory: project,
      runScriptCommand: "npm run",
      args: ["--strict"],
    });
    assert.equal(invocation.command, "npm run");
    assert.deepEqual(invocation.args, ["lint:ci", "--", "--strict"]);
  });

  it("combines native presets and a custom script with independent report contracts", () => {
    const invocations = LintCommand.create({
      engines: ["biome", "astro"],
      command: "humanize:check",
      project: "/project",
      directory: "/reports",
      execCommand: "pnpm exec",
      runScriptCommand: "pnpm run",
    });
    assert.deepEqual(
      invocations.map(({ id, directory }) => [id, directory]),
      [
        ["biome", "/reports/biome"],
        ["astro", "/reports/astro"],
        ["command", "/reports/command"],
      ],
    );
    assert.deepEqual(invocations[1].args, [
      "astro",
      "check",
      "--minimumFailingSeverity",
      "warning",
    ]);
    assert.equal(invocations[1].stdoutFile, "/reports/astro/astro-report.txt");
    assert.deepEqual(invocations[2].args, ["humanize:check"]);
  });

  it("rejects ambiguous execution without bypassing project scripts or hooks", () => {
    for (const engines of [
      ["unknown"],
      ["auto", "biome"],
      ["biome", "biome"],
      "biome",
    ]) {
      assert.throws(
        () => LintCommand.create({ engines }),
        /distinct lint presets/,
      );
    }
    assert.throws(
      () => LintCommand.create({ engines: [] }),
      /At least one lint check/,
    );
    assert.throws(
      () => LintCommand.create({ engines: ["biome", "astro"], args: ["src"] }),
      /exactly one lint check/,
    );
    assert.throws(
      () =>
        LintCommand.detect({
          devDependencies: { "@biomejs/biome": "*", eslint: "*" },
        }),
      /select one lint engine/,
    );
    assert.throws(
      () =>
        LintCommand.detect({
          scripts: { lint: "biome lint . && astro check" },
          devDependencies: { "@biomejs/biome": "*" },
        }),
      /scripts or hooks/,
    );
  });
});
