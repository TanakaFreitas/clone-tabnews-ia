import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

// Métodos do `vi` que criam mocks, incluindo os de tempo, variáveis globais e
// variáveis de ambiente.
const metodosDeMock = [
  "mock",
  "doMock",
  "importMock",
  "mockObject",
  "fn",
  "spyOn",
  "stubGlobal",
  "stubEnv",
  "useFakeTimers",
  "setSystemTime",
];

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    ...vitest.configs.recommended,
    files: ["tests/**/*.test.js"],
  },
  {
    // Vale para a pasta toda, para um arquivo auxiliar não esconder um mock.
    files: ["tests/**/*.js"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          metodosDeMock.map((metodo) => [
            metodo,
            "Os testes acessam o servidor e o banco de verdade, sem mocks (veja o AGENTS.md).",
          ]),
        ),
      ],
    },
  },
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
