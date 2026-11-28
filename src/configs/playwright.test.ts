import { describe, expect, it } from "bun:test";
import { assertWellFormed, pluginNames, resolve, severity } from "../shared/test-utils.ts";
import playwright from "./playwright.ts";
import recommended from "./recommended.ts";

describe("playwright", () => {
  it("is well formed", () => {
    assertWellFormed(playwright);
  });

  it("enables its rules for the files it is scoped to", async () => {
    const consumer = [recommended, { files: ["e2e/**/*.ts"], extends: [playwright] }];

    const e2e = await resolve(consumer, "e2e/a.ts");
    const source = await resolve(consumer, "src/a.ts");

    const e2eNoFocusedTestSeverity = severity(e2e, "playwright/no-focused-test");
    expect(e2eNoFocusedTestSeverity).toBe(2);
    const e2eExpectExpectSeverity = severity(e2e, "playwright/expect-expect");
    expect(e2eExpectExpectSeverity).toBe(0);
    const e2eNoExplicitAnySeverity = severity(e2e, "@typescript-eslint/no-explicit-any");
    expect(e2eNoExplicitAnySeverity).toBe(0);
    const sourcePlugins = pluginNames(source);
    expect(sourcePlugins).not.toContain("playwright");
  });

  it("does not bring in the cypress plugin", async () => {
    const e2e = await resolve(
      [recommended, { files: ["e2e/**/*.ts"], extends: [playwright] }],
      "e2e/a.ts"
    );

    const e2ePlugins = pluginNames(e2e);
    expect(e2ePlugins).not.toContain("cypress");
  });
});
