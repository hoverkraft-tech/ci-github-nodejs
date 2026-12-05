const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { describe, it } = require("node:test");
const { TestCommand } = require(process.env.ACTION_ENTRYPOINT || "./index.js");

const project = (t, manifest = {}) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "test-command-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  fs.writeFileSync(
    path.join(directory, "package.json"),
    JSON.stringify(manifest),
  );
  return directory;
};

describe("TestCommand", () => {
  it("keeps a custom CI script and its arguments when multiple tools are installed", (t) => {
    // Arrange
    const directory = project(t, {
      scripts: { "test:ci": "npm run prepare-tests && vitest run" },
      devDependencies: { vitest: "*", jest: "*" },
    });
    // Act
    const invocation = TestCommand.create({
      project: directory,
      runScriptCommand: "npm run",
      args: ["--config", "config with spaces.js"],
    });
    // Assert
    assert.deepEqual(invocation, {
      command: "npm run",
      args: ["test:ci", "--", "--config", "config with spaces.js"],
    });
  });

  it("requires a choice for ambiguous engines and does not rewrite a project script", (t) => {
    // Arrange
    const ambiguous = project(t, {
      devDependencies: { vitest: "*", jest: "*" },
    });
    const specific = project(t, {
      scripts: { test: "node setup.js && node --test" },
    });
    // Act / Assert
    for (const directory of [ambiguous, specific]) {
      assert.throws(
        () => TestCommand.create({ project: directory }),
        /select one test engine|custom command/,
      );
    }
    assert.throws(
      () => TestCommand.create({ engine: "vitest", command: "test:custom" }),
      /either an engine/,
    );
    assert.throws(
      () => TestCommand.create({ engine: "unknown" }),
      /Unknown test engine/,
    );
    assert.throws(
      () => TestCommand.create({ engine: "jest", shard: true }),
      /requires the Vitest/,
    );
    assert.throws(
      () =>
        TestCommand.create({
          project: project(t, {
            scripts: { pretest: "node prepare.js" },
            devDependencies: { vitest: "*" },
          }),
        }),
      /hooks/,
    );
  });

  for (const [coverage, fails] of [
    [true, false],
    [false, true],
    [true, true],
  ]) {
    it(`runs native Node reports with coverage=${coverage} and failure=${fails}`, (t) => {
      // Arrange
      const directory = project(t, {
        scripts: { test: 'node --test "selected*.spec.cjs"' },
      });
      const binaries = path.join(directory, "node_modules", ".bin");
      fs.mkdirSync(binaries, { recursive: true });
      fs.writeFileSync(
        path.join(binaries, "fixture-tool"),
        "#!/usr/bin/env node\nprocess.stdout.write('local tool');\n",
        { mode: 0o700 },
      );
      const reports = path.join(directory, "reports with spaces");
      fs.mkdirSync(reports);
      fs.writeFileSync(
        path.join(directory, "source.cjs"),
        "module.exports = value => value + 1;\n",
      );
      fs.writeFileSync(
        path.join(directory, "selected.spec.cjs"),
        `require('node:test').test('selected test', () => { require('node:assert/strict').equal(require('node:child_process').execFileSync('npm', ['exec', '--offline', '--no', '--', 'fixture-tool'], {encoding:'utf8'}), 'local tool'); require('node:assert/strict').equal(require('./source.cjs')(1), ${fails ? 3 : 2}); });\n`,
      );
      fs.writeFileSync(
        path.join(directory, "unselected.test.cjs"),
        "throw new Error('must not run');\n",
      );
      const invocation = TestCommand.create({
        project: directory,
        execCommand: "npm exec --offline --no --",
        directory: reports,
        coverage,
      });
      const env = { ...process.env };
      // Start an independent runner rather than inheriting the parent test worker.
      delete env.NODE_TEST_CONTEXT;
      delete env.NODE_V8_COVERAGE;
      // Act
      const [command, ...prefix] = invocation.command.split(" ");
      const result = spawnSync(command, [...prefix, ...invocation.args], {
        cwd: directory,
        encoding: "utf8",
        env,
      });
      // Assert
      assert.equal(result.status, fails ? 1 : 0, result.stderr + result.stdout);
      assert.match(
        fs.readFileSync(path.join(reports, "junit.xml"), "utf8"),
        /selected test/,
      );
      assert.equal(fs.existsSync(path.join(reports, "lcov.info")), coverage);
      if (coverage)
        assert.match(
          fs.readFileSync(path.join(reports, "lcov.info"), "utf8"),
          /source.cjs/,
        );
    });
  }
});
