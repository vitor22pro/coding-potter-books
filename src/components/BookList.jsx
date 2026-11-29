import { extrairAno } from '../utils/extrairAno.js'

// Lista: apenas título e ano de publicação (RF03).
export default function BookList({ livros, selecionadoId, onSelect }) {
  return (
    <ul className="book-list">
      {livros.map((livro) => {
        const ano = extrairAno(livro.releaseDate)
        const ativo = livro.index === selecionadoId
        return (
          <li key={livro.index ?? livro.title}>
            <button
              type="button"
              className="book-item"
              aria-pressed={ativo}
              onClick={() => onSelect(livro)}
            >
              <span className="book-item__title">{livro.title}</span>
              <span className="book-item__year">{ano ?? 'Ano não informado'}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
