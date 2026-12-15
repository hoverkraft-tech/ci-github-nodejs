const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { ReportDefinition } = require("./ReportDefinition.cjs");

describe("lint - ReportDefinition", () => {
  it("lint definitions retain lint-only selectors and map the measured project", () => {
    // Arrange
    const input = {
      workspace: "/checkout",
      directory: "/checkout/api",
      runtime: "v24",
      checks: ["biome", "astro", "command"],
    };

    // Act
    const definition = ReportDefinition.create(input);

    // Assert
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
});
