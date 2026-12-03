const path = require("node:path");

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
