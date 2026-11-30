const assert = require("node:assert/strict");
const test = require("node:test");
const { ReportDefinition } = require(
  process.env.ACTION_ENTRYPOINT || "./ReportDefinition.cjs",
);

test("prebuilt checks require explicit source identity and map paths to the checkout", () => {
  const input = {
    kind: "test",
    workspace: "/checkout",
    directory: "/image/app",
    runtime: "v24",
    results: "results.json",
    coverage: "true",
    coveragePaths: "results.json",
  };
  assert.throws(
    () => ReportDefinition.create(input),
    /source-sha and source-prefix/,
  );
  const definition = ReportDefinition.create({
    ...input,
    sourceSha: "a".repeat(40),
    sourcePrefix: "apps/api",
  });
  assert.equal(definition.project, "apps/api");
  assert.equal(definition.source.sha, "a".repeat(40));
  assert.deepEqual(definition["path-mapping"], { "/image/app": "apps/api" });
  assert.deepEqual(
    definition.reports.map(({ kind, pattern }) => ({ kind, pattern })),
    [
      { kind: "test", pattern: "results.json" },
      { kind: "coverage", pattern: "results.json" },
    ],
  );
});

test("invalid merged shard counts cannot silently become an unsharded report", () => {
  const input = {
    kind: "test",
    workspace: "/checkout",
    directory: "/checkout",
    runtime: "v24",
    results: "junit.xml",
    coverage: "true",
    coveragePaths: "lcov.info",
  };
  for (const shards of ["invalid", "0", "1", "257"])
    assert.throws(
      () => ReportDefinition.create({ ...input, shards }),
      /Invalid merged shard count/,
    );
  const definition = ReportDefinition.create({ ...input, shards: "2" });
  assert.deepEqual(definition.reports[1].shards, {
    expected: ["1", "2"],
    included: ["1", "2"],
  });
});

test("secondary runs retain tests without coverage promises and reject invalid report inputs", () => {
  const input = {
    kind: "test",
    workspace: "/repository",
    directory: "/repository/app",
    runtime: "v24",
    results: "junit.xml",
    coverage: "false",
  };
  assert.deepEqual(ReportDefinition.create(input).reports, [
    { kind: "test", pattern: "junit.xml" },
  ]);
  assert.throws(
    () => ReportDefinition.create({ ...input, results: "  " }),
    /must not be empty/,
  );
  assert.throws(
    () => ReportDefinition.create({ ...input, mapping: "[]" }),
    /JSON object/,
  );
});
