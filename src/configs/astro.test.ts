import { describe, expect, it } from "bun:test";
import { assertWellFormed, pluginNames, resolve, severity } from "../shared/test-utils.ts";
import astro from "./astro.ts";
import recommended from "./recommended.ts";

describe("astro", () => {
  it("is well formed", () => {
    // The Astro parser needs to be pointed at `.astro` files, so the config decides which files it applies to
    assertWellFormed(astro, { allowFiles: true });
  });

  it("enables its rules for astro files", async () => {
    const resolved = await resolve([recommended, astro], "src/a.astro");

    const noExportsFromComponentsSeverity = severity(resolved, "astro/no-exports-from-components");
    expect(noExportsFromComponentsSeverity).toBe(2);
    const noSetHtmlDirectiveSeverity = severity(resolved, "astro/no-set-html-directive");
    expect(noSetHtmlDirectiveSeverity).toBe(2);
    const noUnusedCssSelectorSeverity = severity(resolved, "astro/no-unused-css-selector");
    expect(noUnusedCssSelectorSeverity).toBe(2);
    const altTextSeverity = severity(resolved, "astro/jsx-a11y/alt-text");
    expect(altTextSeverity).toBe(2);
  });

  it("leaves out stylistic and noisy rules", async () => {
    const resolved = await resolve([recommended, astro], "src/a.astro");

    for (const rule of ["sort-attributes", "semi", "no-unsafe-inline-scripts"]) {
      const ruleSeverity = severity(resolved, `astro/${rule}`);
      expect(ruleSeverity).toBeUndefined();
    }
    const controlHasAssociatedLabelSeverity = severity(
      resolved,
      "astro/jsx-a11y/control-has-associated-label"
    );
    expect(controlHasAssociatedLabelSeverity).toBe(0);
  });

  it("only applies its rules to astro files", async () => {
    const source = await resolve([recommended, astro], "src/a.ts");

    const sourceNoSetHtmlDirectiveSeverity = severity(source, "astro/no-set-html-directive");
    expect(sourceNoSetHtmlDirectiveSeverity).toBeUndefined();
    const sourceNoUnusedVarsSeverity = severity(source, "@typescript-eslint/no-unused-vars");
    expect(sourceNoUnusedVarsSeverity).toBe(2);
  });

  it("still lints scripts inside astro files", async () => {
    const script = await resolve([recommended, astro], "src/a.astro/0.ts");

    const scriptNoUnusedVarsSeverity = severity(script, "@typescript-eslint/no-unused-vars");
    expect(scriptNoUnusedVarsSeverity).toBe(2);
    const scriptPlugins = pluginNames(script);
    expect(scriptPlugins).toContain("astro");
  });

  it("works without recommended", async () => {
    const resolved = await resolve([astro], "src/a.astro");

    const noSetHtmlDirectiveSeverity = severity(resolved, "astro/no-set-html-directive");
    expect(noSetHtmlDirectiveSeverity).toBe(2);
  });
});
