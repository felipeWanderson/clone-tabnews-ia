export const dynamic = "force-dynamic";

export default function Home() {
  const agora = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });

  return <h1>Olá! Agora são {agora}</h1>;
}
