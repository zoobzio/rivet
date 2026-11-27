import { defineConfig } from "@untheme/kit";

export default defineConfig({
  source: "npm:/@zoobzio/theme",
  id: "rivet",
  name: "Rivet",
  // A palette of its own goes in `src/`, bound here:
  // extend: { sets: { ramps: { sources: [{ $ref: "./src/rivet.json" }] } } },
  outDir: ".output",
});
