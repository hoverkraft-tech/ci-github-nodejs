const fs = require("node:fs");
const path = require("node:path");
const { Biome } = require("./presets/Biome.cjs");
const { ESLint } = require("./presets/ESLint.cjs");

const LintCommand = {
  create({
    engine = "auto",
    command = "",
    project,
    runScriptCommand,
    execCommand,
    directory,
    args = [],
  }) {
    if (!["auto", "biome", "eslint"].includes(engine))
      throw new Error(`Unknown lint engine: ${engine}.`);
    if (command && (!command.trim() || engine !== "auto")) {
      throw new Error(
        "Use either an engine preset or a nonempty custom command.",
      );
    }
    if (engine === "auto" && !command) {
      const manifest = JSON.parse(
        fs.readFileSync(path.join(project, "package.json"), "utf8"),
      );
      command = manifest.scripts?.["lint:ci"] ? "lint:ci" : "";
      if (!command) engine = LintCommand.detect(manifest);
    }
    if (command)
      return {
        command: runScriptCommand,
        args: [
          command,
          ...(runScriptCommand === "npm run" && args.length ? ["--"] : []),
          ...args,
        ],
      };
    const preset = engine === "biome" ? Biome : ESLint;
    return {
      command: execCommand,
      args: [
        engine,
        ...preset.arguments(directory),
        ...(args.length ? args : ["."]),
      ],
    };
  },

  detect(manifest) {
    const dependencies = {
      ...manifest.dependencies,
      ...manifest.devDependencies,
    };
    const engines = Object.entries({
      biome: "@biomejs/biome",
      eslint: "eslint",
    })
      .filter(([, name]) => Object.hasOwn(dependencies, name))
      .map(([engine]) => engine);
    if (engines.length !== 1) {
      throw new Error(
        "Cannot select one lint engine. Set engine explicitly or provide a custom command that writes reports to CI_REPORTS_DIR.",
      );
    }
    const scripts = manifest.scripts || {};
    const defaults = {
      biome: [
        "biome lint .",
        "biome lint --error-on-warnings .",
        "biome lint . --error-on-warnings",
      ],
      eslint: [
        "eslint .",
        "eslint --max-warnings=0 .",
        "eslint . --max-warnings=0",
      ],
    };
    if (
      scripts.prelint ||
      scripts.postlint ||
      (scripts.lint && !defaults[engines[0]].includes(scripts.lint.trim()))
    ) {
      throw new Error(
        "Project-specific lint scripts or hooks require an explicit engine choice or a custom command; automatic selection cannot replace them.",
      );
    }
    return engines[0];
  },
};

module.exports = { LintCommand };
