const path = require("node:path");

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
