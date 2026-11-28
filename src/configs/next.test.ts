import { describe, expect, it } from "bun:test";
import { assertWellFormed, resolve, severity } from "../shared/test-utils.ts";
import next from "./next.ts";
import react from "./react.ts";
import recommended from "./recommended.ts";

describe("next", () => {
  it("is well formed", () => {
    assertWellFormed(next, { allowFiles: true, requireNames: false });
  });

  it("enables next rules for the files it is scoped to", async () => {
    const consumer = [recommended, { files: ["app/**/*.tsx"], extends: [next] }];

    const inScope = await resolve(consumer, "app/page.tsx");
    const outOfScope = await resolve(consumer, "src/other.tsx");

    const inScopeNoImgElementSeverity = severity(inScope, "@next/next/no-img-element");
    expect(inScopeNoImgElementSeverity).toBe(1);
    const outOfScopeNoImgElementSeverity = severity(outOfScope, "@next/next/no-img-element");
    expect(outOfScopeNoImgElementSeverity).toBeUndefined();
  });

  it("can be composed with the react config", async () => {
    const resolved = await resolve([recommended, react, next], "src/a.tsx");

    const jsxKeySeverity = severity(resolved, "react/jsx-key");
    expect(jsxKeySeverity).toBe(2);
    const noImgElementSeverity = severity(resolved, "@next/next/no-img-element");
    expect(noImgElementSeverity).toBe(1);
  });
});
