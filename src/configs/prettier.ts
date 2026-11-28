import type { Linter } from "eslint";
import eslintConfigPrettier from "eslint-config-prettier";
import { curlyRule } from "./recommended.ts";

// Turns off rules that conflict with Prettier, so it needs to come after any config that enables them
const config: Linter.Config[] = [
  { ...eslintConfigPrettier, name: "tobysmith568/prettier" },
  // `curly: "all"` doesn't conflict with Prettier, but the config above switches `curly` off
  { name: "tobysmith568/prettier/curly", rules: curlyRule }
];

export default config;
