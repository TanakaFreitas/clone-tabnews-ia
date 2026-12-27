import { Client } from "pg";

// Prefere a DATABASE_URL, usada nos ambientes da Vercel. Sem ela, usa as
// credenciais separadas do banco local, que não tem SSL.
function configurarConexao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      // Vale quando a URL não define o SSL. Um `sslmode` na URL tem prioridade.
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a fecha, mesmo quando dá erro.
export async function consultar(sql, valores) {
  const cliente = new Client({
    ...configurarConexao(),
    connectionTimeoutMillis: 5000,
  });

  try {
    await cliente.connect();
    return await cliente.query(sql, valores);
  } finally {
    await cliente.end();
  }
}
