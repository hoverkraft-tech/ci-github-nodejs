/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 105:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

module.exports = {
  ...__nccwpck_require__(41),
  ...__nccwpck_require__(862),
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


/***/ }),

/***/ 41:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

/** Build the producer contract before any project check executes. */
const ReportDefinition = {
  create({ workspace, directory, runtime, sourceSha, sourcePrefix, mapping }) {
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
      reports: [{ kind: "lint" }],
      "path-mapping": mappings,
      ...(sourceSha ? { source: { sha: sourceSha } } : {}),
    };
  },
};
module.exports = { ReportDefinition };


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