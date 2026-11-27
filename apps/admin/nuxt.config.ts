import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  compatibilityDate: "2026-08-19",

  extends: ["@rivet/nuxt"],

  devServer: { port: 3001 },

  bezoar: { role: "admin" },

  app: {
    head: {
      titleTemplate: "%s · Admin",
      meta: [{ name: "robots", content: "noindex, nofollow" }],
    },
  },
});
