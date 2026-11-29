import { extrairAno } from '../utils/extrairAno.js'

// Card de detalhes: título, ano, capa, descrição e páginas (RF04/RF05).
export default function BookCard({ livro, onClose }) {
  const ano = extrairAno(livro.releaseDate)
  return (
    <article className="book-card" aria-label={`Detalhes de ${livro.title}`}>
      <button type="button" className="book-card__close" onClick={onClose}>
        Fechar
      </button>
      {livro.cover && (
        <img
          className="book-card__cover"
          src={livro.cover}
          alt={`Capa do livro ${livro.title}`}
        />
      )}
      <div className="book-card__info">
        <h2>{livro.title}</h2>
        <p className="book-card__meta">
          Publicado em {ano ?? 'ano não informado'}
          {livro.pages ? ` · ${livro.pages} páginas` : ''}
        </p>
        <p>{livro.description || 'Descrição não disponível.'}</p>
      </div>
    </article>
  )
}
