const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { describe, it } = require("node:test");
const { LintCommand, LintExecution } = require("./index.js");

describe("LintExecution", () => {
  for (const failure of [0, 1, new Error("Tool unavailable")]) {
    it(`retains every check's reports after ${failure instanceof Error ? "a launch error" : `exit code ${failure}`}`, async (t) => {
      // Arrange
      const directory = fs.mkdtempSync(
        path.join(os.tmpdir(), "lint-execution-"),
      );
      t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
      const invocations = LintCommand.create({
        engines: ["biome", "astro"],
        command: "lint:custom",
        project: directory,
        directory,
        execCommand: "npm exec",
        runScriptCommand: "npm run",
      });
      const directories = [];
      const errors = [];
      const exec = {
        exec: async (_command, args, options) => {
          const output = options.env.CI_REPORTS_DIR;
          directories.push(output);
          if (args[0] === "biome") {
            if (failure instanceof Error) throw failure;
            return failure;
          }
          if (args[0] === "astro") {
            options.listeners.stdout(
              Buffer.from("source.astro:1:1 - warning: diagnostic\n"),
            );
            options.listeners.stderr(Buffer.from("diagnostic detail\n"));
          } else
            fs.writeFileSync(path.join(output, "custom.xml"), "<checkstyle/>");
          return 0;
        },
      };
      const core = {
        startGroup() {},
        endGroup() {},
        error(error) {
          errors.push(error);
        },
      };

      // Act
      const exitCode = await new LintExecution(exec, core).run(invocations);

      // Assert
      assert.equal(exitCode, failure === 0 ? 0 : 1);
      assert.deepEqual(
        directories,
        invocations.map((item) => item.directory),
      );
      assert.equal(new Set(directories).size, 3);
      assert.equal(
        fs.readFileSync(invocations[1].stdoutFile, "utf8"),
        "source.astro:1:1 - warning: diagnostic\ndiagnostic detail\n",
      );
      assert.equal(
        fs.readFileSync(path.join(directories[2], "custom.xml"), "utf8"),
        "<checkstyle/>",
      );
      assert.deepEqual(errors, failure instanceof Error ? [failure] : []);
    });
  }
});
