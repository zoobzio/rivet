import { fileURLToPath } from "node:url";

import { defineNuxtConfig } from "nuxt/config";

const assets = fileURLToPath(
  new URL("src", import.meta.resolve("@rivet/assets/package.json")),
);

// `defineContentHandlers`, which @prosary/nuxt offers the server as an
// auto-import only: named here, since nothing is auto-imported.
const handlers = fileURLToPath(
  new URL("runtime/server/handlers", import.meta.resolve("@prosary/nuxt")),
);

export default defineNuxtConfig({
  compatibilityDate: "2026-08-19",

  $meta: { name: "rivet" },

  extends: ["@zoobzio/nuxt"],

  modules: [
    "@nuxt/fonts",
    "@icon-sheets/nuxt",
    "@untheme/nuxt",
    "@bezoar/nuxt",
    "@prosary/nuxt",
  ],

  imports: { autoImport: false },

  components: { dirs: [] },

  iconSheets: { preset: "@rivet/icons" },

  untheme: { preset: "@rivet/theme" },

  bezoar: { build: "@rivet/database" },

  prosary: { build: "@rivet/prose" },

  alias: { "#prosary-handlers": handlers },

  $development: {
    bezoar: { driver: "pglite", migrate: true, roles: true, seed: true },
  },

  css: [fileURLToPath(import.meta.resolve("@rivet/assets/css/index.css"))],

  nitro: {
    publicAssets: [{ dir: assets }],
  },

  routeRules: {
    "/_nuxt/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
    "/_fonts/**": {
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
  },

  app: {
    head: {
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
    },
  },
});
