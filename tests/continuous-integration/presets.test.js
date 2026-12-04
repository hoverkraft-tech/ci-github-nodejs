import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { stripVTControlCharacters } from "node:util";

const require = createRequire(import.meta.url);
const { TestCommand } = require("../../actions/test/src/TestCommand.cjs");
const { LintCommand } = require("../../actions/lint/src/LintCommand.cjs");
const execCommand = "npm exec --offline --no --";

const fixture = (t, files) => {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "native-presets-"));
  t.after(() => fs.rmSync(project, { recursive: true, force: true }));
  fs.symlinkSync(
    path.join(import.meta.dirname, "node_modules"),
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
    ASTRO_TELEMETRY_DISABLED: "1",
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

describe("native engine presets", () => {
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

  for (const [engine, dependency, configuration, file] of [
    [
      "biome",
      "@biomejs/biome",
      {
        "biome.json": JSON.stringify({
          linter: {
            rules: { recommended: false, suspicious: { noDebugger: "error" } },
          },
        }),
      },
      "lint.sarif",
    ],
    [
      "eslint",
      "eslint",
      {
        "eslint.config.mjs":
          "export default [{files:['**/*.js'],rules:{'no-debugger':'error'}}];",
      },
      "lint.json",
    ],
  ]) {
    it(`${engine} retains native findings and fails the command`, (t) => {
      // Arrange
      const project = fixture(t, {
        "package.json": JSON.stringify({
          private: true,
          devDependencies: { [dependency]: "*" },
        }),
        "source.js": "debugger;\n",
        ...configuration,
      });
      const directory = path.join(project, "reports with spaces");
      fs.mkdirSync(directory);
      const [invocation] = LintCommand.create({
        project,
        directory,
        execCommand,
      });
      fs.mkdirSync(invocation.directory, { recursive: true });
      // Act
      const result = execute(invocation, project);
      // Assert
      assert.equal(result.status, 1, result.stdout + result.stderr);
      const report = JSON.parse(
        fs.readFileSync(path.join(invocation.directory, file), "utf8"),
      );
      const findings =
        engine === "biome"
          ? report.runs.flatMap((run) => run.results)
          : report.flatMap((item) => item.messages);
      assert.ok(findings.some((finding) => /debugger/i.test(finding.ruleId)));
    });
  }
  it("astro retains a native diagnostic for normalization and fails on invalid types", (t) => {
    const project = fixture(t, {
      "package.json": JSON.stringify({
        private: true,
        type: "module",
        devDependencies: { astro: "*", "@astrojs/check": "*", typescript: "*" },
      }),
      "tsconfig.json": JSON.stringify({ extends: "astro/tsconfigs/strict" }),
      "source.astro": "---\nconst value: string = 42;\n---\n<p>{value}</p>\n",
    });
    const [invocation] = LintCommand.create({
      project,
      directory: path.join(project, "reports"),
      execCommand,
    });
    const result = execute(invocation, project);
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(
      stripVTControlCharacters(result.stdout),
      /source\.astro:\d+:\d+ - error/,
    );
    assert.match(result.stdout, /not assignable to type/);
  });
});
