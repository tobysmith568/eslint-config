import { describe, expect, it } from "bun:test";
import { assertWellFormed, pluginNames, resolve, severity } from "../shared/test-utils.ts";
import recommended from "./recommended.ts";
import test from "./test.ts";

describe("test", () => {
  it("is well formed", () => {
    assertWellFormed(test);
  });

  it("relaxes strict typescript rules in the files it is scoped to only", async () => {
    const consumer = [recommended, { files: ["**/*.spec.ts"], extends: [test] }];

    const spec = await resolve(consumer, "src/a.spec.ts");
    const source = await resolve(consumer, "src/a.ts");

    const specNoExplicitAnySeverity = severity(spec, "@typescript-eslint/no-explicit-any");
    expect(specNoExplicitAnySeverity).toBe(0);
    const specNoNonNullAssertionSeverity = severity(
      spec,
      "@typescript-eslint/no-non-null-assertion"
    );
    expect(specNoNonNullAssertionSeverity).toBe(0);
    const sourceNoExplicitAnySeverity = severity(source, "@typescript-eslint/no-explicit-any");
    expect(sourceNoExplicitAnySeverity).toBe(2);
  });

  it("allows nested calls in the files it is scoped to only", async () => {
    const consumer = [recommended, { files: ["**/*.spec.ts"], extends: [test] }];

    const spec = await resolve(consumer, "src/a.spec.ts");
    const source = await resolve(consumer, "src/a.ts");

    const specNoRestrictedSyntaxSeverity = severity(spec, "no-restricted-syntax");
    expect(specNoRestrictedSyntaxSeverity).toBe(0);
    const sourceNoRestrictedSyntaxSeverity = severity(source, "no-restricted-syntax");
    expect(sourceNoRestrictedSyntaxSeverity).toBe(2);
  });

  it("does not bring in any test framework plugin", async () => {
    const spec = await resolve(
      [recommended, { files: ["**/*.spec.ts"], extends: [test] }],
      "src/a.spec.ts"
    );

    for (const plugin of ["jest", "vitest", "playwright", "cypress", "testing-library"]) {
      const specPlugins = pluginNames(spec);
      expect(specPlugins).not.toContain(plugin);
    }
  });

  it("works without recommended", async () => {
    const resolved = await resolve([{ files: ["**/*.spec.ts"], extends: [test] }], "src/a.spec.ts");

    const noExplicitAnySeverity = severity(resolved, "@typescript-eslint/no-explicit-any");
    expect(noExplicitAnySeverity).toBe(0);
  });
});
