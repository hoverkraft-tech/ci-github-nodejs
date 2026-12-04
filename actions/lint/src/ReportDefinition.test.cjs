const assert = require("node:assert/strict");
const test = require("node:test");
const { ReportDefinition } = require(
  process.env.ACTION_ENTRYPOINT || "./ReportDefinition.cjs",
);
test("lint definitions retain lint-only selectors and map the measured project", () => {
  const input = {
    workspace: "/checkout",
    directory: "/checkout/api",
    runtime: "v24",
    checks: ["biome", "astro", "command"],
  };
  const definition = ReportDefinition.create(input);
  assert.equal(definition.project, "api");
  assert.deepEqual(definition.reports, [
    { kind: "lint", pattern: "biome/**/*" },
    { kind: "lint", pattern: "astro/**/*" },
    { kind: "lint", pattern: "command/**/*" },
  ]);
  assert.throws(
    () => ReportDefinition.create({ ...input, directory: "/image/app" }),
    /source-sha and source-prefix/,
  );
  const image = ReportDefinition.create({
    ...input,
    directory: "/image/app",
    sourceSha: "a".repeat(40),
    sourcePrefix: "api",
  });
  assert.deepEqual(image["path-mapping"], { "/image/app": "api" });
  assert.equal(image.source.sha, "a".repeat(40));
});
