import { plainPackage } from "@rivet/toolbox/vitest/package";

export default plainPackage({
  test: {
    // Postgres boots in memory before the first test.
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
