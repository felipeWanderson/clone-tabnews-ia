import Confete from "./confete";

// O total muda pouco: regenera a página em segundo plano a cada 60s (ISR)
// em vez de bloquear toda requisição esperando a API do TabNews.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${TABNEWS_URL}/api/v1/contents?per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
      },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1rem",
        padding: "1rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Confete />

      <h1>🚧 Em Construção 🚧</h1>

      <p style={{ maxWidth: "40rem", fontSize: "1.25rem", lineHeight: 1.5 }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>

      <p>
        {total !== null ? (
          <>
            Total de conteúdos publicados no TabNews:{" "}
            <strong>{total.toLocaleString("pt-BR")}</strong>
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        )}
      </p>

      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
