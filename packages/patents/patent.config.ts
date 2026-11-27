import { defineConfig } from "@letters-patent/kit";

export default defineConfig({
  resource: "./src/resource.json",
  claims: "./src/claims.json",
  issuers: { google: "./src/issuers/google.json" },
  describe: {
    // One line for each scope in `src/resource.json`.
    scopes: {},
    roles: {
      admin: "Full control of the admin",
    },
  },
  outDir: ".output",
});
