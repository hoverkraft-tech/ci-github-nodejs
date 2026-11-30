/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 105:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

module.exports = __nccwpck_require__(845);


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

/***/ 845:
/***/ ((module, __unused_webpack_exports, __nccwpck_require__) => {

const fs = __nccwpck_require__(24);
const path = __nccwpck_require__(760);

/** Build the producer contract before any project check executes. */
const ReportDefinition = {
  paths(value) {
    const paths = value
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
    if (!paths.length)
      throw new Error("Required report paths must not be empty.");
    return paths;
  },

  create({
    kind,
    workspace,
    directory,
    runtime,
    sourceSha,
    sourcePrefix,
    mapping,
    results,
    coverage,
    coveragePaths,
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
    const reports = ReportDefinition.paths(results).map((pattern) => ({
      kind,
      pattern,
    }));
    if (kind === "test" && coverage === "true") {
      const language = fs.existsSync(path.join(directory, "tsconfig.json"))
        ? "TypeScript"
        : "JavaScript";
      const count = shards ? Number(shards) : 0;
      if (shards && (!Number.isSafeInteger(count) || count < 2 || count > 256))
        throw new Error("Invalid merged shard count.");
      reports.push(
        ...ReportDefinition.paths(coveragePaths).map((pattern) => ({
          kind: "coverage",
          pattern,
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
        })),
      );
    }
    return {
      name: kind === "test" ? "Node.js tests" : "Node.js lint",
      project,
      variant: { runtime },
      reports,
      "path-mapping": mappings,
      ...(sourceSha ? { source: { sha: sourceSha } } : {}),
    };
  },
};
module.exports = { ReportDefinition };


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
/******/ 	// This entry module used 'module' so it can't be inlined
/******/ 	var __webpack_exports__ = __nccwpck_require__(105);
/******/ 	module.exports = __webpack_exports__;
/******/ 	
/******/ })()
;