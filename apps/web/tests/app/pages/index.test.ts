import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import Index from "~/pages/index.vue";

describe("index page", () => {
  it("shows the site's name", () => {
    expect(mount(Index).find("h1").text()).toBe("Rivet");
  });
});
