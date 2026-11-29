// Carregamento (RF06) e erro com nova tentativa (RF07).
export function Loading() {
  return (
    <p className="msg" role="status">
      Buscando livros...
    </p>
  )
}

export function ErrorMessage({ onRetry }) {
  return (
    <div className="msg msg--error" role="alert">
      <p>Não foi possível buscar os livros. Verifique sua conexão e tente novamente.</p>
      <button type="button" className="btn" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  )
}
