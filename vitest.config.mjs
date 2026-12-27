import { defineConfig } from "vitest/config";

// Os testes usam o banco local. O servidor roda em modo de produção, em que o
// Next não carrega este arquivo.
process.loadEnvFile(new URL(".env.development", import.meta.url));

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/servidor.js",
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
