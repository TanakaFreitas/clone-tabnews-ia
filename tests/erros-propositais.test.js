import { expect, test, vi } from "vitest";

// Arquivo temporário: prova que o CI trava cada um destes erros.

test("tem uma variável que não é usada", () => {
  const naoUsada = 1;

  expect(true).toBe(true);
});

test("usa um mock", () => {
  const mock = vi.fn(() => 42);

  expect(mock()).toBe(42);
});

test("tem um expect que nunca é executado", () => {
  const lista = [];

  lista.forEach((item) => {
    expect(item).toBe("nunca chega aqui");
  });
});
