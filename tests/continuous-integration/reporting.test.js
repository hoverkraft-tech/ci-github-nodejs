import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { parse } from "yaml";

const require = createRequire(import.meta.url);

test("a failed project command preserves its exit status and receives the fresh report directory", async () => {
  const action = parse(
    readFileSync(
      new URL("../../actions/test/action.yml", import.meta.url),
      "utf8",
    ),
  );
  const script = action.runs.steps.find((step) => step.id === "run-test").with
    .script;
  const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
  const outputs = {},
    failures = [];
  const env = {
    WORKING_DIRECTORY: "/repository/app",
    NODE_ACTION_PATH: new URL("../../actions/test", import.meta.url).pathname,
    RUN_TEST_COMMAND: "npm run",
    TEST_COMMAND: "test:ci",
    TEST_ARGUMENTS: "[]",
    CI_REPORTS_DIR: "/fresh/reports",
    CI_TEST_COVERAGE: "false",
  };
  await new AsyncFunction("process", "core", "exec", "require", script)(
    { env, chdir() {} },
    {
      debug() {},
      info() {},
      setOutput(name, value) {
        outputs[name] = value;
      },
      setFailed(message) {
        failures.push(message);
      },
    },
    {
      async exec(_command, _args, options) {
        assert.equal(options.env.CI_REPORTS_DIR, "/fresh/reports");
        assert.equal(options.env.CI_TEST_COVERAGE, "false");
        return 17;
      },
    },
    require,
  );
  assert.equal(outputs["test-exit-code"], 17);
  assert.match(failures[0], /exit code 17/);
});
