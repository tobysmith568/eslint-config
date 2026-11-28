import { describe, expect, it } from "bun:test";
import { assertWellFormed, globalNames, resolve, severity } from "../shared/test-utils.ts";
import recommended from "./recommended.ts";

describe("recommended", () => {
  it("is well formed", () => {
    assertWellFormed(recommended, { allowFiles: true, requireNames: false });
  });

  it("lints TypeScript files with the base rules", async () => {
    const resolved = await resolve([recommended], "src/a.ts");

    const noUnusedVarsSeverity = severity(resolved, "no-unused-vars");
    expect(noUnusedVarsSeverity).toBe(0);
    const noUnusedVarsSeverity2 = severity(resolved, "@typescript-eslint/no-unused-vars");
    expect(noUnusedVarsSeverity2).toBe(2);
    const noUnexpectedMultilineSeverity = severity(resolved, "no-unexpected-multiline");
    expect(noUnexpectedMultilineSeverity).toBe(2);
  });

  it("enforces the code style rules", async () => {
    const resolved = await resolve([recommended], "src/a.ts");

    const funcStyleSeverity = severity(resolved, "func-style");
    expect(funcStyleSeverity).toBe(2);
    const curlySeverity = severity(resolved, "curly");
    expect(curlySeverity).toBe(2);
    const namingConventionSeverity = severity(resolved, "@typescript-eslint/naming-convention");
    expect(namingConventionSeverity).toBe(2);
    const noRestrictedSyntaxSeverity = severity(resolved, "no-restricted-syntax");
    expect(noRestrictedSyntaxSeverity).toBe(2);
  });

  it("does not set any globals", async () => {
    const resolved = await resolve([recommended], "src/a.ts");

    const globals = globalNames(resolved);
    expect(globals).toEqual([]);
  });
});
