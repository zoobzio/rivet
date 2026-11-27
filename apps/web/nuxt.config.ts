import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  compatibilityDate: "2026-08-19",

  extends: ["@rivet/nuxt"],

  bezoar: { role: "web" },
});
