const path = require("node:path");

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
