import { useState } from 'react'
import BookList from './components/BookList.jsx'
import BookCard from './components/BookCard.jsx'
import { Loading, ErrorMessage } from './components/StatusMessage.jsx'
import { buscarLivros } from './services/potterApi.js'

export default function App() {
  const [livros, setLivros] = useState(null) // null = ainda não buscou
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(false)
  const [selecionado, setSelecionado] = useState(null)

  async function handleBuscar() {
    setCarregando(true)
    setErro(false)
    setSelecionado(null)
    try {
      const dados = await buscarLivros()
      setLivros(dados)
    } catch (e) {
      console.error(e)
      setLivros(null)
      setErro(true)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="app">
      <header>
        <h1>Catálogo Harry Potter</h1>
        <button
          type="button"
          className="btn"
          onClick={handleBuscar}
          disabled={carregando}
        >
          Buscar Livros
        </button>
      </header>

      {carregando && <Loading />}
      {erro && !carregando && <ErrorMessage onRetry={handleBuscar} />}

      {livros && !carregando && (
        <div className="layout">
          <BookList
            livros={livros}
            selecionadoId={selecionado?.index}
            onSelect={setSelecionado}
          />
          {selecionado && (
            <BookCard livro={selecionado} onClose={() => setSelecionado(null)} />
          )}
        </div>
      )}
    </main>
  )
}
