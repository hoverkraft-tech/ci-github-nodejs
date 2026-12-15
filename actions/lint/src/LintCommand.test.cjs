const assert = require("node:assert/strict");
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");
const { stripVTControlCharacters } = require("node:util");
const os = require("node:os");
const path = require("node:path");
const { describe, it } = require("node:test");
const { LintCommand } = require("./index.js");

describe("LintCommand", () => {
  it("preserves mixed project scripts and forwards package-manager arguments", (t) => {
    // Arrange
    const project = fs.mkdtempSync(path.join(os.tmpdir(), "lint-command-"));
    t.after(() => fs.rmSync(project, { recursive: true, force: true }));
    fs.writeFileSync(
      path.join(project, "package.json"),
      JSON.stringify({
        scripts: { "lint:ci": "project-specific checks" },
        devDependencies: { "@biomejs/biome": "*", eslint: "*" },
      }),
    );
    // Act
    const [invocation] = LintCommand.create({
      project,
      directory: project,
      runScriptCommand: "npm run",
      args: ["--strict"],
    });

    // Assert
    assert.equal(invocation.command, "npm run");
    assert.deepEqual(invocation.args, ["lint:ci", "--", "--strict"]);
  });

  it("combines native presets and a custom script with independent report contracts", () => {
    // Act
    const invocations = LintCommand.create({
      engines: ["biome", "astro"],
      command: "humanize:check",
      project: "/project",
      directory: "/reports",
      execCommand: "pnpm exec",
      runScriptCommand: "pnpm run",
    });

    // Assert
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

  it("uses a recognized lint script to select among declared engines", () => {
    assert.equal(
      LintCommand.detect({
        scripts: { lint: "biome lint . --error-on-warnings" },
        devDependencies: {
          "@biomejs/biome": "*",
          eslint: "*",
          "@astrojs/check": "*",
        },
      }),
      "biome",
    );
  });

  it("rejects ambiguous execution without bypassing project scripts or hooks", () => {
    // Arrange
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

    // Assert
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
    for (const scripts of [
      { lint: "biome lint . && astro check" },
      { lint: "biome lint .", prelint: "prepare-project" },
      { lint: "biome lint .", postlint: "check-types" },
    ]) {
      assert.throws(
        () =>
          LintCommand.detect({
            scripts,
            devDependencies: { "@biomejs/biome": "*", eslint: "*" },
          }),
        /scripts or hooks/,
      );
    }
  });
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

describe("native lint presets", () => {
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
      // Act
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
    // Arrange
    const project = fixture(t, {
      "package.json": JSON.stringify({
        private: true,
        type: "module",
        devDependencies: { astro: "*", "@astrojs/check": "*", typescript: "*" },
      }),
      "tsconfig.json": JSON.stringify({ extends: "astro/tsconfigs/strict" }),
      "source.astro": "---\nconst value: string = 42;\n---\n<p>{value}</p>\n",
    });
    // Act
    const [invocation] = LintCommand.create({
      project,
      directory: path.join(project, "reports"),
      execCommand,
    });

    // Act
    const result = execute(invocation, project);

    // Assert
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(
      stripVTControlCharacters(result.stdout),
      /source\.astro:\d+:\d+ - error/,
    );
    assert.match(result.stdout, /not assignable to type/);
  });
});
