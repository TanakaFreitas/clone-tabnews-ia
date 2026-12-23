const API_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

async function buscarTotal() {
  try {
    const resposta = await fetch(API_URL, {
      // Permite servir a página estática, atualizando o total em segundo plano.
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!resposta.ok) return null;

    // A API informa o total de publicações (sem comentários) neste cabeçalho.
    const total = Number.parseInt(
      resposta.headers.get("x-pagination-total-rows"),
      10,
    );
    return Number.isNaN(total) ? null : total;
  } catch {
    return null;
  }
}

export default async function TotalConteudos() {
  const total = await buscarTotal();

  if (total === null) {
    return (
      <p className="total">Total de conteúdos indisponível no momento</p>
    );
  }

  return (
    <p className="total">
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </p>
  );
}
