import { expect, it } from "vitest";

// Teste que quebra DE PROPÓSITO para demonstrar a falha no CI.
// Apague este arquivo para o CI voltar a passar.
it("falha de propósito para validar o CI", () => {
  expect(1 + 1).toBe(3);
});
