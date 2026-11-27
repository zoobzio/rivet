import { defineConfig, preset } from "@icon-sheets/kit";

export default defineConfig({
  id: "rivet",
  name: "Rivet",
  extends: [preset("@zoobzio/icons")],
  // An icon by role: `alias: "lucide:name"`, or `alias: "./src/file.svg"`.
  icons: {},
  outDir: ".output",
});
