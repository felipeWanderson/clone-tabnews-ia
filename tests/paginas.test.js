import { describe, expect, inject, it } from "vitest";

const urlBase = inject("urlBase");

describe("páginas", () => {
  it("a home retorna 200 e mostra 'Em Construção'", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toContain("Em Construção");
  });

  it("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
