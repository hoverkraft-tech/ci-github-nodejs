/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 105:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

module.exports = {
  ...__nccwpck_require__(41),
  ...__nccwpck_require__(862),
  ...__nccwpck_require__(831),
};


/***/ }),

/***/ 24:
/***/ ((module) => {

"use strict";
module.exports = require("node:fs");

/***/ }),

/***/ 760:
/***/ ((module) => {

"use strict";
module.exports = require("node:path");

/***/ }),

/***/ 862:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const fs = __nccwpck_require__(24);
const path = __nccwpck_require__(760);
const { Biome } = __nccwpck_require__(701);
const { ESLint } = __nccwpck_require__(756);
const { Astro } = __nccwpck_require__(480);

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
    if (engines.length !== 1) {
      throw new Error(
        "Cannot select one lint engine. Set engines explicitly or provide a custom command.",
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
      astro: ["astro check", "astro check --minimumFailingSeverity warning"],
    };
    if (
      scripts.prelint ||
      scripts.postlint ||
      (scripts.lint && !defaults[engines[0]].includes(scripts.lint.trim()))
    ) {
      throw new Error(
        "Project-specific lint scripts or hooks require explicit engines or a custom command.",
      );
    }
    return engines[0];
  },
};

module.exports = { LintCommand };


/***/ }),

/***/ 831:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const fs = __nccwpck_require__(24);

class LintExecution {
  constructor(exec, core) {
    this.exec = exec;
    this.core = core;
  }

  async run(invocations) {
    let failed = false;
    for (const invocation of invocations) {
      this.core.startGroup(`Lint: ${invocation.name}`);
      try {
        failed = (await this.execute(invocation)) !== 0 || failed;
      } catch (error) {
        this.core.error(error);
        failed = true;
      } finally {
        this.core.endGroup();
      }
    }
    return failed ? 1 : 0;
  }

  async execute(invocation) {
    fs.mkdirSync(invocation.directory, { recursive: true });
    const output = invocation.stdoutFile
      ? fs.openSync(invocation.stdoutFile, "w")
      : undefined;
    const record = (data) => fs.writeSync(output, data);
    try {
      return await this.exec.exec(invocation.command, invocation.args, {
        cwd: invocation.cwd,
        env: { ...process.env, CI_REPORTS_DIR: invocation.directory },
        ignoreReturnCode: true,
        ...(output === undefined
          ? {}
          : { listeners: { stdout: record, stderr: record } }),
      });
    } finally {
      if (output !== undefined) fs.closeSync(output);
    }
  }
}

module.exports = { LintExecution };


/***/ }),

/***/ 41:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

/** Build the producer contract before any project check executes. */
const ReportDefinition = {
  create({
    workspace,
    directory,
    runtime,
    sourceSha,
    sourcePrefix,
    mapping,
    checks,
  }) {
    const relative = path
      .relative(workspace, directory)
      .split(path.sep)
      .join("/");
    const outside =
      relative === ".." ||
      relative.startsWith("../") ||
      path.isAbsolute(relative);
    if (outside && (!sourceSha || !sourcePrefix)) {
      throw new Error(
        "A prebuilt container requires source-sha and source-prefix, and a checkout of that source in GITHUB_WORKSPACE.",
      );
    }
    const project = outside ? sourcePrefix : relative || ".";
    const mappings = mapping ? JSON.parse(mapping) : {};
    if (!mappings || typeof mappings !== "object" || Array.isArray(mappings))
      throw new Error("path-mapping must be a JSON object.");
    if (outside) mappings[directory.replace(/\/$/, "")] = project;
    return {
      name: "Node.js lint",
      project,
      variant: { runtime },
      reports: checks.map((check) => ({
        kind: "lint",
        pattern: `${check}/**/*`,
      })),
      "path-mapping": mappings,
      ...(sourceSha ? { source: { sha: sourceSha } } : {}),
    };
  },
};
module.exports = { ReportDefinition };


/***/ }),

/***/ 480:
/***/ ((module) => {

const Astro = {
  arguments() {
    return ["check", "--minimumFailingSeverity", "warning"];
  },
};

module.exports = { Astro };


/***/ }),

/***/ 701:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

const Biome = {
  arguments(directory) {
    return [
      "lint",
      "--error-on-warnings",
      "--reporter=default",
      "--reporter=sarif",
      `--reporter-file=${path.join(directory, "lint.sarif")}`,
    ];
  },
};

module.exports = { Biome };


/***/ }),

/***/ 756:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

const ESLint = {
  arguments(directory) {
    return [
      "--max-warnings=0",
      "--format=json",
      `--output-file=${path.join(directory, "lint.json")}`,
    ];
  },
};

module.exports = { ESLint };


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __nccwpck_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		var threw = true;
/******/ 		try {
/******/ 			__webpack_modules__[moduleId](module, module.exports, __nccwpck_require__);
/******/ 			threw = false;
/******/ 		} finally {
/******/ 			if(threw) delete __webpack_module_cache__[moduleId];
/******/ 		}
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/asset-relocator-loader */
/******/ 	if (typeof __nccwpck_require__ !== 'undefined') __nccwpck_require__.ab = __dirname + "/";
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __nccwpck_require__(105);
/******/ 	module.exports = __webpack_exports__;
/******/ 	
/******/ })()
;