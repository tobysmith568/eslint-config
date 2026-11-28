import { describe, expect, it } from "bun:test";
import { assertWellFormed, resolve, severity } from "../shared/test-utils.ts";
import react from "./react.ts";
import recommended from "./recommended.ts";

describe("react", () => {
  it("is well formed", () => {
    assertWellFormed(react);
  });

  it("enables react and react-hooks rules", async () => {
    const resolved = await resolve([recommended, react], "src/a.tsx");

    const jsxKeySeverity = severity(resolved, "react/jsx-key");
    expect(jsxKeySeverity).toBe(2);
    const rulesOfHooksSeverity = severity(resolved, "react-hooks/rules-of-hooks");
    expect(rulesOfHooksSeverity).toBe(2);
    const reactInJsxScopeSeverity = severity(resolved, "react/react-in-jsx-scope");
    expect(reactInJsxScopeSeverity).toBe(0);
  });
});
