const fs = require("node:fs");
const path = require("node:path");
const { Biome } = require("./presets/Biome.cjs");
const { ESLint } = require("./presets/ESLint.cjs");
const { Astro } = require("./presets/Astro.cjs");

const LintCommand = {
  create({
    engines = ["auto"],
    command = "",
    project,
    runScriptCommand,
    execCommand,
    directory,
    args = [],
  }) {
    LintCommand.validate(engines, command, args);
    if (engines.includes("auto")) {
      engines = [];
      if (!command) {
        const manifest = JSON.parse(
          fs.readFileSync(path.join(project, "package.json"), "utf8"),
        );
        command = manifest.scripts?.["lint:ci"] ? "lint:ci" : "";
        if (!command) engines = [LintCommand.detect(manifest)];
      }
    }
    if (args.length && engines.length + Number(Boolean(command)) !== 1) {
      throw new Error("arguments require exactly one lint check.");
    }
    const invocations = engines.map((engine) => {
      const reportDirectory = path.join(directory, engine);
      const preset = { biome: Biome, eslint: ESLint, astro: Astro }[engine];
      return {
        id: engine,
        name: engine,
        directory: reportDirectory,
        cwd: project,
        command: execCommand,
        args: [
          engine,
          ...preset.arguments(reportDirectory),
          ...(args.length ? args : engine === "astro" ? [] : ["."]),
        ],
        ...(engine === "astro"
          ? { stdoutFile: path.join(reportDirectory, "astro-report.txt") }
          : {}),
      };
    });
    if (command) {
      invocations.push({
        id: "command",
        name: command,
        directory: path.join(directory, "command"),
        cwd: project,
        command: runScriptCommand,
        args: [
          command,
          ...(runScriptCommand === "npm run" && args.length ? ["--"] : []),
          ...args,
        ],
      });
    }
    return invocations;
  },

  validate(engines, command, args) {
    if (
      !Array.isArray(engines) ||
      engines.some(
        (engine) => !["auto", "biome", "eslint", "astro"].includes(engine),
      ) ||
      new Set(engines).size !== engines.length ||
      (engines.includes("auto") && engines.length !== 1)
    ) {
      throw new Error(
        "engines must contain distinct lint presets, or auto alone.",
      );
    }
    if (
      typeof command !== "string" ||
      (command && !command.trim()) ||
      command.includes("\0")
    ) {
      throw new Error(
        "command must be a nonempty package script when provided.",
      );
    }
    if (!engines.length && !command)
      throw new Error("At least one lint check is required.");
    if (
      !Array.isArray(args) ||
      args.some((arg) => typeof arg !== "string" || arg.includes("\0"))
    ) {
      throw new Error(
        "arguments must be an array of strings without null bytes.",
      );
    }
  },

  detect(manifest) {
    const dependencies = {
      ...manifest.dependencies,
      ...manifest.devDependencies,
    };
    const engines = Object.entries({
      biome: "@biomejs/biome",
      eslint: "eslint",
      astro: "@astrojs/check",
    })
      .filter(([, name]) => Object.hasOwn(dependencies, name))
      .map(([engine]) => engine);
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
      astro: ["astro check", "astro check --minimumFailingSeverity warning"],
    };
    const candidates = scripts.lint
      ? engines.filter((engine) =>
          defaults[engine].includes(scripts.lint.trim()),
        )
      : engines;
    if (
      scripts.prelint ||
      scripts.postlint ||
      (scripts.lint && !candidates.length)
    ) {
      throw new Error(
        "Project-specific lint scripts or hooks require explicit engines or a custom command.",
      );
    }
    if (candidates.length !== 1) {
      throw new Error(
        "Cannot select one lint engine. Set engines explicitly or provide a custom command.",
      );
    }
    return candidates[0];
  },
};

module.exports = { LintCommand };
