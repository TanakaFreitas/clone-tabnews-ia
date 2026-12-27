import { Client } from "pg";

// Abre uma conexão por consulta e sempre a fecha, mesmo quando dá erro.
export async function consultar(sql, valores) {
  const cliente = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5000,
  });

  try {
    await cliente.connect();
    return await cliente.query(sql, valores);
  } finally {
    await cliente.end();
  }
}
