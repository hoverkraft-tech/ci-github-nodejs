const path = require("node:path");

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
