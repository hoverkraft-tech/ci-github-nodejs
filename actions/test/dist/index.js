/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 105:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

module.exports = {
  ...__nccwpck_require__(41),
  ...__nccwpck_require__(695),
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

/***/ 41:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const fs = __nccwpck_require__(24);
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
    coverage,
    shards,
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
    const reports = [{ kind: "test" }];
    if (coverage === "true") {
      const language = fs.existsSync(path.join(directory, "tsconfig.json"))
        ? "TypeScript"
        : "JavaScript";
      const count = shards ? Number(shards) : 0;
      if (shards && (!Number.isSafeInteger(count) || count < 2 || count > 256))
        throw new Error("Invalid merged shard count.");
      reports.push({
        kind: "coverage",
        language,
        ...(count
          ? {
              shards: {
                expected: Array.from({ length: count }, (_, index) =>
                  String(index + 1),
                ),
                included: Array.from({ length: count }, (_, index) =>
                  String(index + 1),
                ),
              },
            }
          : {}),
      });
    }
    return {
      name: "Node.js tests",
      project,
      variant: { runtime },
      reports,
      "path-mapping": mappings,
      ...(sourceSha ? { source: { sha: sourceSha } } : {}),
    };
  },
};
module.exports = { ReportDefinition };


/***/ }),

/***/ 695:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const fs = __nccwpck_require__(24);
const path = __nccwpck_require__(760);
const { Vitest } = __nccwpck_require__(584);
const { Jest } = __nccwpck_require__(569);
const { NodeTest } = __nccwpck_require__(251);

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


/***/ }),

/***/ 569:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

const Jest = {
  arguments({ directory, coverage }) {
    return [
      "--ci",
      "--json",
      `--outputFile=${path.join(directory, "results.json")}`,
      `--coverage=${coverage}`,
      "--coverageReporters=text",
      `--coverageDirectory=${path.join(directory, "coverage")}`,
    ];
  },
};

module.exports = { Jest };


/***/ }),

/***/ 251:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

const NodeTest = {
  arguments({ directory, coverage }) {
    return [
      "--test",
      "--test-reporter=spec",
      "--test-reporter-destination=stdout",
      "--test-reporter=junit",
      `--test-reporter-destination=${path.join(directory, "junit.xml")}`,
      ...(coverage
        ? [
            "--experimental-test-coverage",
            "--test-reporter=lcov",
            `--test-reporter-destination=${path.join(directory, "lcov.info")}`,
          ]
        : []),
    ];
  },
};

module.exports = { NodeTest };


/***/ }),

/***/ 584:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const path = __nccwpck_require__(760);

const Vitest = {
  arguments({ directory, coverage, shard, merge }) {
    return [
      "run",
      "--reporter=default",
      ...(!shard
        ? [
            "--reporter=json",
            `--outputFile.json=${path.join(directory, "results.json")}`,
          ]
        : []),
      `--coverage.enabled=${coverage}`,
      "--coverage.reporter=text",
      ...(merge ? ["--coverage.reporter=lcovonly"] : []),
      `--coverage.reportsDirectory=${path.join(directory, "coverage")}`,
      "--coverage.reportOnFailure=true",
    ];
  },
};

module.exports = { Vitest };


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