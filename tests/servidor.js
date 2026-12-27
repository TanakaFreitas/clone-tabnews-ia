import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as esperar } from "node:timers/promises";

const TEMPO_LIMITE = 30_000;

// Uma porta livre evita conflito com o `npm run dev`, que usa a 3000.
async function buscarPortaLivre() {
  const servidor = createServer().listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

async function esperarServidor(processo, url) {
  const limite = Date.now() + TEMPO_LIMITE;

  while (Date.now() < limite) {
    if (processo.exitCode !== null || processo.signalCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto");
    }
    try {
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      return;
    } catch {
      await esperar(100);
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE / 1000}s`);
}

async function desligar(processo) {
  if (processo.exitCode !== null || processo.signalCode !== null) return;

  const encerrou = once(processo, "exit");
  processo.kill("SIGTERM");
  // Se o servidor ignorar o SIGTERM, força o encerramento.
  const forcar = setTimeout(() => processo.kill("SIGKILL"), 5000);
  await encerrou;
  clearTimeout(forcar);
}

export default async function setup(projeto) {
  const porta = await buscarPortaLivre();
  const url = `http://127.0.0.1:${porta}`;

  // Executa o Next direto pelo Node, sem o npm no meio, para que o sinal de
  // encerramento chegue ao próprio servidor.
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const processo = spawn(
    process.execPath,
    [next, "start", "--hostname", "127.0.0.1", "--port", String(porta)],
    {
      stdio: ["ignore", "ignore", "inherit"],
      env: { ...process.env, NODE_ENV: "production" },
    },
  );

  try {
    await esperarServidor(processo, url);
  } catch (erro) {
    await desligar(processo);
    throw erro;
  }

  projeto.provide("url", url);

  return () => desligar(processo);
}
