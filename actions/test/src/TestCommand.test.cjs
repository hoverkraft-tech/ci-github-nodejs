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

const execCommand = "npm exec --offline --no --";

const fixture = (t, files) => {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "native-presets-"));
  t.after(() => fs.rmSync(project, { recursive: true, force: true }));
  fs.symlinkSync(
    path.join(__dirname, "..", "node_modules"),
    path.join(project, "node_modules"),
    "junction",
  );
  for (const [file, contents] of Object.entries(files))
    fs.writeFileSync(path.join(project, file), contents);
  return project;
};

const execute = (invocation, project) => {
  const env = {
    ...process.env,
    CI: "true",
    npm_config_cache: path.join(project, ".npm-cache"),
  };
  delete env.NODE_TEST_CONTEXT;
  delete env.NODE_V8_COVERAGE;
  const [command, ...prefix] = invocation.command.split(" ");
  const result = spawnSync(command, [...prefix, ...invocation.args], {
    cwd: project,
    env,
    encoding: "utf8",
    timeout: 30000,
  });
  assert.ifError(result.error);
  return result;
};

describe("native test presets", () => {
  for (const engine of ["vitest", "jest"]) {
    it(`${engine} retains failed tests with coverage and disables collection independently`, (t) => {
      // Arrange
      const source =
        engine === "vitest"
          ? "export const add = value => value + 1;"
          : "exports.add = value => value + 1;";
      const test =
        engine === "vitest"
          ? "import {test, expect} from 'vitest'; import {add} from './source.js'; test('addition', () => expect(add(1)).toBe(3));"
          : "const {add} = require('./source.js'); test('addition', () => expect(add(1)).toBe(3));";
      const configuration =
        engine === "vitest"
          ? {
              "vitest.config.js":
                "import {defineConfig} from 'vitest/config'; export default defineConfig({test:{include:['example.test.js'],coverage:{provider:'v8',include:['source.js'],thresholds:{lines:100}}}});",
            }
          : {
              "jest.config.cjs":
                "module.exports = {testMatch:['**/example.test.js'],collectCoverageFrom:['source.js'],coverageThreshold:{global:{lines:100}}};",
            };
      const project = fixture(t, {
        "package.json": JSON.stringify({
          private: true,
          type: engine === "vitest" ? "module" : "commonjs",
          devDependencies: { [engine]: "*" },
        }),
        "source.js": source,
        "example.test.js": test,
        ...configuration,
      });
      for (const coverage of [true, false]) {
        const directory = path.join(project, `reports ${coverage}`);
        fs.mkdirSync(directory);
        const invocation = TestCommand.create({
          project,
          directory,
          execCommand,
          coverage,
          args: engine === "jest" ? ["--runInBand"] : [],
        });
        // Act
        const result = execute(invocation, project);
        // Assert
        assert.equal(result.status, 1, result.stdout + result.stderr);
        const report = JSON.parse(
          fs.readFileSync(path.join(directory, "results.json"), "utf8"),
        );
        assert.equal(report.numFailedTests, 1);
        assert.equal(
          Object.keys(report.coverageMap || {}).length > 0,
          coverage,
        );
      }
    });
  }
});
