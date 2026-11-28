import { describe, expect, it } from "bun:test";
import {
  assertWellFormed,
  globalNames,
  pluginNames,
  resolve,
  severity
} from "../shared/test-utils.ts";
import jest from "./jest.ts";
import recommended from "./recommended.ts";

describe("jest", () => {
  it("is well formed", () => {
    assertWellFormed(jest);
  });

  it("only applies to the files it is scoped to", async () => {
    const consumer = [recommended, { files: ["**/*.test.ts"], extends: [jest] }];

    const test = await resolve(consumer, "src/a.test.ts");
    const source = await resolve(consumer, "src/a.ts");

    const testNoFocusedTestsSeverity = severity(test, "jest/no-focused-tests");
    expect(testNoFocusedTestsSeverity).toBe(2);
    const testExpectExpectSeverity = severity(test, "jest/expect-expect");
    expect(testExpectExpectSeverity).toBe(0);
    const testGlobals = globalNames(test);
    expect(testGlobals).toContain("describe");
    const sourceNoFocusedTestsSeverity = severity(source, "jest/no-focused-tests");
    expect(sourceNoFocusedTestsSeverity).toBeUndefined();
    const sourcePlugins = pluginNames(source);
    expect(sourcePlugins).not.toContain("jest");
  });

  it("can be scoped to a different glob", async () => {
    const consumer = [recommended, { files: ["**/*.spec.ts"], extends: [jest] }];

    const spec = await resolve(consumer, "src/a.spec.ts");
    const test = await resolve(consumer, "src/a.test.ts");

    const specNoFocusedTestsSeverity = severity(spec, "jest/no-focused-tests");
    expect(specNoFocusedTestsSeverity).toBe(2);
    const testNoFocusedTestsSeverity = severity(test, "jest/no-focused-tests");
    expect(testNoFocusedTestsSeverity).toBeUndefined();
  });

  it("relaxes strict typescript rules in the files it applies to only", async () => {
    const consumer = [recommended, { files: ["**/*.test.ts"], extends: [jest] }];

    const test = await resolve(consumer, "src/a.test.ts");
    const source = await resolve(consumer, "src/a.ts");

    const testNoExplicitAnySeverity = severity(test, "@typescript-eslint/no-explicit-any");
    expect(testNoExplicitAnySeverity).toBe(0);
    const sourceNoExplicitAnySeverity = severity(source, "@typescript-eslint/no-explicit-any");
    expect(sourceNoExplicitAnySeverity).toBe(2);
  });

  it("works without recommended", async () => {
    const resolved = await resolve([{ files: ["**/*.test.ts"], extends: [jest] }], "src/a.test.ts");

    const noExplicitAnySeverity = severity(resolved, "@typescript-eslint/no-explicit-any");
    expect(noExplicitAnySeverity).toBe(0);
  });
});
