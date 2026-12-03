const fs = require("node:fs");
const path = require("node:path");
const { Vitest } = require("./presets/Vitest.cjs");
const { Jest } = require("./presets/Jest.cjs");
const { NodeTest } = require("./presets/NodeTest.cjs");

const TestCommand = {
  create({
    engine = "auto",
    command = "",
    project,
    runScriptCommand,
    execCommand,
    args = [],
    ...report
  }) {
    if (!["auto", "vitest", "jest", "node:test"].includes(engine)) {
      throw new Error(`Unknown test engine: ${engine}.`);
    }
    if (command && (!command.trim() || engine !== "auto")) {
      throw new Error(
        "Use either an engine preset or a nonempty custom command.",
      );
    }
    if (engine === "auto" && !command) {
      const manifest = JSON.parse(
        fs.readFileSync(path.join(project, "package.json"), "utf8"),
      );
      command = manifest.scripts?.["test:ci"] ? "test:ci" : "";
      if (!command) engine = TestCommand.detect(manifest);
    }
    if (command) {
      return {
        command: runScriptCommand,
        args: [
          command,
          ...(runScriptCommand === "npm run" && args.length ? ["--"] : []),
          ...args,
        ],
      };
    }
    if ((report.shard || report.merge) && engine !== "vitest") {
      throw new Error(
        "Native shard orchestration requires the Vitest preset or a custom command.",
      );
    }
    const preset = { vitest: Vitest, jest: Jest, "node:test": NodeTest }[
      engine
    ];
    const options = preset.arguments(report);
    return engine === "node:test"
      ? { command: "node", args: [...options, ...args] }
      : { command: execCommand, args: [engine, ...options, ...args] };
  },

  detect(manifest) {
    const dependencies = {
      ...manifest.dependencies,
      ...manifest.devDependencies,
    };
    const engines = ["vitest", "jest"].filter((name) =>
      Object.hasOwn(dependencies, name),
    );
    if (manifest.scripts?.test?.trim() === "node --test")
      engines.push("node:test");
    if (engines.length !== 1) {
      throw new Error(
        "Cannot select one test engine. Set engine explicitly or provide a custom command that writes reports to CI_REPORTS_DIR.",
      );
    }
    const scripts = manifest.scripts || {};
    const defaults = {
      vitest: ["vitest", "vitest run"],
      jest: ["jest"],
      "node:test": ["node --test"],
    };
    if (
      scripts.pretest ||
      scripts.posttest ||
      (scripts.test && !defaults[engines[0]].includes(scripts.test.trim()))
    ) {
      throw new Error(
        "Project-specific test scripts or hooks require an explicit engine choice or a custom command; automatic selection cannot replace them.",
      );
    }
    return engines[0];
  },
};

module.exports = { TestCommand };
