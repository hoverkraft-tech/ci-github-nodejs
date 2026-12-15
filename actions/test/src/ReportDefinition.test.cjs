const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { ReportDefinition } = require("./ReportDefinition.cjs");

describe("test - ReportDefinition", () => {
  it("prebuilt checks require explicit source identity and map paths to the checkout", () => {
    // Arrange
    const input = {
      workspace: "/checkout",
      directory: "/image/app",
      runtime: "v24",
      coverage: "true",
    };

    // Act and assert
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
      definition.reports.map(({ kind }) => ({ kind })),
      [{ kind: "test" }, { kind: "coverage" }],
    );
  });

  it("invalid merged shard counts cannot silently become an unsharded report", () => {
    // Arrange
    const input = {
      workspace: "/checkout",
      directory: "/checkout",
      runtime: "v24",
      coverage: "true",
    };
    for (const shards of ["invalid", "0", "1", "257"])
      assert.throws(
        () => ReportDefinition.create({ ...input, shards }),
        /Invalid merged shard count/,
      );

    // Act
    const definition = ReportDefinition.create({ ...input, shards: "2" });

    // Assert
    assert.deepEqual(definition.reports[1].shards, {
      expected: ["1", "2"],
      included: ["1", "2"],
    });
  });

  it("secondary runs retain tests without coverage promises and reject invalid path mappings", () => {
    // Arrange
    const input = {
      workspace: "/repository",
      directory: "/repository/app",
      runtime: "v24",
      coverage: "false",
    };

    // Act
    const definition = ReportDefinition.create(input).reports;

    // Assert
    assert.deepEqual(definition, [{ kind: "test" }]);
    assert.throws(
      () => ReportDefinition.create({ ...input, mapping: "[]" }),
      /JSON object/,
    );
  });
});
