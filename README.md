# Catálogo Harry Potter — React

## Descrição
Aplicação frontend em React que consome a PotterAPI e apresenta um catálogo dos livros do universo Harry Potter. Projeto de revisão da disciplina de Coding: componentes, estado, eventos, listas, consumo de API, renderização condicional, testes e versionamento.

## Funcionalidades
- Botão **Buscar Livros**: a consulta só ocorre ao clicar (a lista não carrega sozinha).
- Lista com **somente título e ano de publicação**.
- Clique em um livro abre um **card** com capa, título, ano, descrição e número de páginas.
- Botão **Fechar** no card: volta à lista sem nova busca.
- Mensagem "Buscando livros..." durante a requisição.
- Mensagem de erro com botão **Tentar novamente**.
- Layout responsivo (computador e celular).

## Tecnologias utilizadas
React 18, JavaScript (JSX), Vite, Fetch API, CSS, Node.js (`node --test`), Git e GitHub.

## API
- Repositório e documentação: https://github.com/fedeperin/potterapi
- Endpoint consumido: `https://potterapi-fedeperin.vercel.app/pt/books`
- Campos usados: `title`, `releaseDate`, `description`, `pages`, `cover`, `index`.
- O ano é extraído de `releaseDate` pela função `extrairAno` (procura o primeiro grupo de quatro dígitos).

## Como instalar
Pré-requisitos: Node.js 18 ou superior e npm.
```bash
git clone (https://github.com/vitor22pro/coding-potter-books.git)
cd coding-potter-books
npm install
```

## Como executar
```bash
npm run dev    # http://localhost:5173
npm test       # testes da função extrairAno
npm run build  # build de produção
```

## Estrutura
```
src/
  App.jsx                    estado (livros, carregando, erro, selecionado) e eventos
  components/                BookList · BookCard · StatusMessage
  services/potterApi.js      requisição GET e conversão para JSON
  utils/extrairAno.js        (+ testes)
```

## Equipe
<!-- PREENCHER com os nomes reais. Mínimo: 1 Scrum Master, 2 Desenvolvedores, 2 Testadores. -->
| Integrante | Papel | Contribuições |
|------------|-------|---------------|
| Vitor Alves| Scrum Master | coordenação e documentação |
| Lucas Jaques | Desenvolvedor |desenvolveu boa parte do projeto|
| João Pedro | Desenvolvedor | desenvolveu parte do projeto|
| Rodrigo Santana | Testador | teste |
| Anderson Matias | Testador | teste |

Tarefas registradas em: _[link para Issues/quadro do GitHub]_.

## Processo de desenvolvimento com Git
<!-- Ajustar para refletir o que a equipe realmente fez. -->
- `main`: versão estável e pronta para entrega.
- Uma branch por tarefa (ex.: `feature-buscar-livros`, `feature-card-detalhes`, `fix-tratamento-erro`).
- Integração por Pull Request com revisão de outro integrante.
- Commits pequenos e descritivos; testadores validam antes do merge.

## Testes realizados
**Não preencha resultados sem ter executado o teste.**

| Teste | Cenário / Resultado esperado | Resultado | Observações |
|-------|------------------------------|-----------|-------------|
| T01 | Abrir a aplicação: botão "Buscar Livros" exibido | pronto| |
| T02 | Clicar no botão: API consultada e lista exibida |pronto | |
| T03 | Item da lista mostra título e ano, sem capa/sinopse | pronto | |
| T04 | Selecionar livro: card aparece |pronto | |
| T05 | Card com título, ano, descrição, capa e páginas | pronto| |
| T06 | Fechar card: lista permanece acessível |pronto| |
| T07 | Durante a consulta: indicador de carregamento | pronto | |
| T08 | Falha de API: erro claro e nova tentativa | pronto| |
| T09 | Clicar de novo no botão: nova busca sem quebrar | pronto | |
| T10 | Tela estreita (celular): conteúdo legível | pronto | |

Como simular falha (T08): no navegador, DevTools → aba Network → "Offline", clique em Buscar Livros; depois volte para "Online" e clique em Tentar novamente.

Defeitos: registrar com descrição, passos para reproduzir, resultado esperado, resultado obtido e status da correção.

## Capturas de tela
_Adicionar imagem da listagem e do card de detalhes (pasta `docs/`)._
