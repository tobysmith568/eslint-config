import pluginJs from "@eslint/js";
import type { Linter } from "eslint";
import tseslint from "typescript-eslint";

const sourceFileExtensions = ["js", "mjs", "cjs", "jsx", "ts", "tsx", "mts", "cts"];
const allSourceFiles = [`**/*.{${sourceFileExtensions.join(",")}}`];

// Prettier's config turns `curly` off, so `prettier.ts` turns this back on. Keep the two in step.
export const curlyRule: Linter.RulesRecord = { curly: ["error", "all"] };

const config: Linter.Config[] = [
  { name: "tobysmith568/recommended/files", files: allSourceFiles },
  { name: "tobysmith568/recommended/ignores", ignores: ["node_modules", "dist", "build"] },

  { ...pluginJs.configs.recommended, name: "tobysmith568/recommended/js" },
  ...tseslint.configs.recommended,
  {
    name: "tobysmith568/recommended/unused-vars",
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true
        }
      ]
    }
  },
  {
    name: "tobysmith568/recommended/code-style",
    rules: {
      // Arrow functions bound to a const, never `function` declarations.
      "func-style": ["error", "expression"],
      // Always braces around if/else bodies.
      ...curlyRule,
      // No SHOUTY_SNAKE_CASE for constants. PascalCase stays for components and classes.
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          modifiers: ["const"],
          format: ["camelCase", "PascalCase"],
          leadingUnderscore: "allow"
        }
      ],
      // Name an intermediate value instead of nesting a call inside another call's arguments.
      "no-restricted-syntax": [
        "error",
        {
          selector: ":matches(CallExpression, NewExpression) > CallExpression.arguments",
          message: "Assign the inner call's result to a well-named variable first."
        },
        {
          selector:
            ":matches(CallExpression, NewExpression) > AwaitExpression.arguments > CallExpression",
          message: "Assign the awaited result to a well-named variable first."
        }
      ]
    }
  }
];

export default config;
