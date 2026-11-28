import { describe, expect, it } from "bun:test";
import { assertWellFormed, resolve, severity } from "../shared/test-utils.ts";
import prettier from "./prettier.ts";
import recommended from "./recommended.ts";

describe("prettier", () => {
  it("is well formed", () => {
    assertWellFormed(prettier);
  });

  it("disables formatting rules when opted in", async () => {
    const resolved = await resolve([recommended, prettier], "src/a.ts");

    const noUnexpectedMultilineSeverity = severity(resolved, "no-unexpected-multiline");
    expect(noUnexpectedMultilineSeverity).toBe(0);
  });

  it("keeps curly braces required", async () => {
    const resolved = await resolve([recommended, prettier], "src/a.ts");

    const curlySeverity = severity(resolved, "curly");
    expect(curlySeverity).toBe(2);
  });
});
