import { describe, expect, it } from "bun:test";
import { assertWellFormed, globalNames, resolve } from "../shared/test-utils.ts";
import browser from "./browser.ts";
import recommended from "./recommended.ts";

describe("browser", () => {
  it("is well formed", () => {
    assertWellFormed(browser);
  });

  it("only adds browser globals", async () => {
    const resolved = await resolve([recommended, browser], "src/a.ts");

    const globals = globalNames(resolved);
    expect(globals).toContain("window");
    expect(globals).not.toContain("process");
  });
});
