const path = require("node:path");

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
