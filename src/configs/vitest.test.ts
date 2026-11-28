import { describe, expect, it } from "bun:test";
import { assertWellFormed, globalNames, resolve, severity } from "../shared/test-utils.ts";
import recommended from "./recommended.ts";
import vitest from "./vitest.ts";

describe("vitest", () => {
  it("is well formed", () => {
    assertWellFormed(vitest);
  });

  it("enables its rules and globals", async () => {
    const consumer = [recommended, { files: ["**/*.test.ts"], extends: [vitest] }];

    const test = await resolve(consumer, "src/a.test.ts");

    const testNoFocusedTestsSeverity = severity(test, "vitest/no-focused-tests");
    expect(testNoFocusedTestsSeverity).toBe(2);
    const testGlobals = globalNames(test);
    expect(testGlobals).toContain("vi");
    const testNoExplicitAnySeverity = severity(test, "@typescript-eslint/no-explicit-any");
    expect(testNoExplicitAnySeverity).toBe(0);
  });
});
