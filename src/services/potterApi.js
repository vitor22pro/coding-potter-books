export const ENDPOINT_LIVROS = 'https://potterapi-fedeperin.vercel.app/pt/books'

// Faz GET no endpoint de livros e devolve a lista já convertida para JSON.
export async function buscarLivros() {
  const resposta = await fetch(ENDPOINT_LIVROS)
  if (!resposta.ok) {
    throw new Error(`Falha na requisição (HTTP ${resposta.status})`)
  }
  const dados = await resposta.json()
  if (!Array.isArray(dados)) {
    throw new Error('Resposta inesperada da API')
  }
  return dados
}
