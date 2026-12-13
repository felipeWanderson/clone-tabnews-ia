import { spawn, spawnSync } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;
let servidor;

async function esperarServidor() {
  const limite = Date.now() + 30000;
  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw new Error("Tempo esgotado esperando o servidor subir.");
}

export async function setup({ provide }) {
  const build = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
  if (build.status !== 0) throw new Error("O build falhou.");

  // detached: o servidor vira líder de um grupo de processos, para
  // encerrarmos o npm e o next juntos no teardown.
  servidor = spawn("npm", ["run", "start", "--", "-p", String(PORTA)], {
    stdio: "ignore",
    detached: true,
  });

  try {
    await esperarServidor();
  } catch (erro) {
    await teardown();
    throw erro;
  }
  provide("urlBase", URL_BASE);
}

export async function teardown() {
  if (!servidor || servidor.exitCode !== null) return;
  const encerrado = new Promise((resolve) => servidor.once("exit", resolve));
  try {
    process.kill(-servidor.pid, "SIGTERM");
  } catch {
    return;
  }
  await encerrado;
}
