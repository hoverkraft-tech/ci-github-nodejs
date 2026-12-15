const path = require("node:path");

function versionFromTag(tag, directory, relativeDirectory) {
  const slug = path
    .basename(directory)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const prefixes = ["", "v", ...(relativeDirectory ? [`${slug}-`] : [])];
  const version = prefixes
    .map((prefix) => (tag.startsWith(prefix) ? tag.slice(prefix.length) : ""))
    .find((candidate) =>
      /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(candidate),
    );
  if (!version)
    throw new Error(
      "Expected a stable version tag, optionally prefixed with v or the project directory slug.",
    );
  return version;
}

module.exports = { versionFromTag };
