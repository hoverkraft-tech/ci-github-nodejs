const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { describe, it } = require("node:test");
const { parse } = require("yaml");

describe("test", () => {
  for (const [name, exitCode, shardsFailed, failure] of [
    [
      "failed command retains its reports and exit status",
      17,
      "false",
      /exit code 17/,
    ],
    ["successful merge cannot mask a failed shard", 0, "true", /shards failed/],
  ]) {
    it(name, async () => {
      // Arrange
      const action = parse(
        fs.readFileSync(path.join(__dirname, "action.yml"), "utf8"),
      );
      const script = action.runs.steps.find((step) => step.id === "run-test")
        .with.script;
      const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
      const outputs = {},
        failures = [];
      const env = {
        WORKING_DIRECTORY: "/repository/app",
        NODE_ACTION_PATH: __dirname,
        RUN_TEST_COMMAND: "npm run",
        TEST_COMMAND: "test:custom",
        TEST_ARGUMENTS: "[]",
        CI_REPORTS_DIR: "/fresh/reports",
        CI_TEST_COVERAGE: "false",
        SHARDS_FAILED: shardsFailed,
      };
      // Act
      await new AsyncFunction("process", "core", "exec", "require", script)(
        { env, chdir() {} },
        {
          debug() {},
          info() {},
          setOutput: (name, value) => {
            outputs[name] = value;
          },
          setFailed: (message) => failures.push(message),
        },
        {
          exec: async (_command, _args, options) => {
            assert.equal(options.env.CI_REPORTS_DIR, "/fresh/reports");
            assert.equal(options.env.CI_TEST_COVERAGE, "false");
            return exitCode;
          },
        },
        require,
      );
      // Assert
      assert.equal(outputs["test-exit-code"], exitCode);
      assert.match(failures[0], failure);
    });
  }
});
