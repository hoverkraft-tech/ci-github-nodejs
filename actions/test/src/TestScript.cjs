const parse = require("shell-quote/parse");

class TestScript {
  constructor(manifest) {
    this.manifest = manifest;
  }

  detect() {
    const {
      scripts = {},
      dependencies = {},
      devDependencies = {},
    } = this.manifest;
    if (scripts.pretest || scripts.posttest) {
      throw new Error(
        "Test hooks require a custom command that produces reports.",
      );
    }
    if (scripts.test) return this.parse(scripts.test);
    const engines = ["vitest", "jest"].filter((name) =>
      Object.hasOwn({ ...dependencies, ...devDependencies }, name),
    );
    if (engines.length !== 1) {
      throw new Error(
        "Cannot select one test engine. Set engine or command explicitly.",
      );
    }
    return { engine: engines[0], args: [] };
  }

  parse(script) {
    const unsupported = () => {
      throw new Error(
        "Use a custom command for test hooks, shell orchestration or custom report options.",
      );
    };
    const tokens = parse(script, unsupported).map((token) => {
      if (typeof token === "string") return token;
      if (token.op === "glob") return token.pattern;
      return unsupported();
    });
    const binary = tokens.shift();
    let engine = binary;
    if (binary === "node" && tokens[0] === "--test") {
      engine = "node:test";
      tokens.shift();
    } else if (binary === "vitest" && tokens[0] === "run") {
      tokens.shift();
    }
    if (!["node:test", "vitest", "jest"].includes(engine)) unsupported();
    if (
      tokens.some((arg) =>
        /^(--(?:test-reporter|reporter|outputFile|coverage(?:[.=]|$)|coverageReporters|coverageDirectory|experimental-test-coverage|watch)|`)/.test(
          arg,
        ),
      )
    )
      unsupported();
    return { engine, args: tokens };
  }
}

module.exports = { TestScript };
