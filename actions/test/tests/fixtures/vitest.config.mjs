import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["fixtures/vitest/*.fixture.js"],
    coverage: {
      provider: "v8",
      include: ["fixtures/vitest/source.js"],
      thresholds: process.env.CI_TEST_SHARD
        ? undefined
        : {
            lines: Number(process.env.TEST_COVERAGE_THRESHOLD || "100"),
            branches: 100,
            functions: 100,
            statements: 100,
          },
    },
  },
});
