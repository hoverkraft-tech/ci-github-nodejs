const fs = require("node:fs");
const path = require("node:path");
const quote = require("shell-quote/quote");
const { Vitest } = require("./presets/Vitest.cjs");
const { Jest } = require("./presets/Jest.cjs");
const { TestScript } = require("./TestScript.cjs");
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
      if (!command) {
        const detected = new TestScript(manifest).detect();
        engine = detected.engine;
        args = [...detected.args, ...args];
      }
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
    const invocation = [
      engine === "node:test" ? "node" : engine,
      ...options,
      ...args,
    ];
    // npm otherwise treats "node" as a package to fetch instead of the installed runtime.
    if (engine === "node:test" && execCommand.startsWith("npm exec ")) {
      return {
        command: "npm exec --offline --no --call",
        args: [quote(["env", "-u", "npm_config_call", ...invocation])],
      };
    }
    return { command: execCommand, args: invocation };
  },
};

module.exports = { TestCommand };
