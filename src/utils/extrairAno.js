// A API retorna releaseDate como texto (ex.: "Jun 26, 1997").
// Para não depender de um formato único, procura o primeiro grupo de
// quatro dígitos, o que também funciona para "1997-06-26" ou "26/06/1997".
export function extrairAno(releaseDate) {
  if (releaseDate === null || releaseDate === undefined) return null
  const match = String(releaseDate).match(/\b(\d{4})\b/)
  return match ? match[1] : null
}
