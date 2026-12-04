const path = require("node:path");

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
