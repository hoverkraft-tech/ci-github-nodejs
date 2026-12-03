const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { describe, it } = require("node:test");
const { LintCommand } = require(process.env.ACTION_ENTRYPOINT || "./index.js");

describe("LintCommand", () => {
  it("preserves mixed project checks and forwards custom script arguments", (t) => {
    // Arrange
    const project = fs.mkdtempSync(path.join(os.tmpdir(), "lint-command-"));
    t.after(() => fs.rmSync(project, { recursive: true, force: true }));
    fs.writeFileSync(
      path.join(project, "package.json"),
      JSON.stringify({
        scripts: { "lint:ci": "run-s lint:*" },
        devDependencies: { "@biomejs/biome": "*", eslint: "*" },
      }),
    );
    // Act
    const invocation = LintCommand.create({
      project,
      runScriptCommand: "npm run",
      args: ["--strict"],
    });
    // Assert
    assert.deepEqual(invocation, {
      command: "npm run",
      args: ["lint:ci", "--", "--strict"],
    });
  });

  it("rejects conflicting execution choices", () => {
    // Act / Assert
    assert.throws(
      () => LintCommand.create({ engine: "unknown" }),
      /Unknown lint engine/,
    );
    assert.throws(
      () => LintCommand.create({ engine: "biome", command: "lint:custom" }),
      /either an engine/,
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
