import { expect, inject, test } from "vitest";
import { consultar } from "../../../infra/banco.js";

const url = `${inject("url")}/api/v1/status`;

test("GET /api/v1/status retorna a data e a hora atual", async () => {
  const antes = Date.now();
  const resposta = await fetch(url);
  const depois = Date.now();

  expect(resposta.status).toBe(200);

  const { updated_at } = await resposta.json();
  expect(new Date(updated_at).toISOString()).toBe(updated_at);
  expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(antes);
  expect(Date.parse(updated_at)).toBeLessThanOrEqual(depois);
});

test("GET /api/v1/status retorna os dados do banco", async () => {
  const resposta = await fetch(url);
  expect(resposta.status).toBe(200);

  const { database } = (await resposta.json()).dependencies;
  const versao = await consultar("SHOW server_version");
  const maximo = await consultar("SHOW max_connections");

  expect(database).toEqual({
    version: versao.rows[0].server_version.split(" ")[0],
    max_connections: Number(maximo.rows[0].max_connections),
    opened_connections: expect.any(Number),
  });
  // A própria rota abre uma conexão para fazer a consulta.
  expect(database.opened_connections).toBeGreaterThanOrEqual(1);
  expect(database.opened_connections).toBeLessThanOrEqual(
    database.max_connections,
  );
});

test("GET /api/v1/status responde", async () => {
  await fetch(url);
});
