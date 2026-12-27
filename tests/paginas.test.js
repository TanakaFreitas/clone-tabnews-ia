import { expect, inject, test } from "vitest";

const url = inject("url");

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(url);

  expect(resposta.status).toBe(200);
  // Confere o <h1>, porque o <title> do layout também contém esse texto.
  expect(await resposta.text()).toContain("<h1>Em Construção</h1>");
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
