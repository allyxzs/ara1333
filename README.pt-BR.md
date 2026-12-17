# ARA 1333 · Explorador de Literatura

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1333 Explorador de Literatura](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1333" width="96" align="left">

**Doze autores clássicos tecidos numa teia só — siga os fios de
influência, temas em comum, épocas e línguas, e colecione uma
curiosidade em cada nó.**

O ARA 1333 · Explorador de Literatura (família 13xx Cultura, Memória &
Futuro) traz um catálogo local fixo e pequeno de 12 autores clássicos —
Camões, Cervantes, Shakespeare, Sor Juana, Austen, Tolstói, Machado de
Assis, Woolf, Pessoa, Borges, Clarice Lispector e García Márquez — com
obras-chave, temas, época, país e uma curiosidade para cada um, ligados
por 22 arestas tipadas. Explore um autor para ver conexões ranqueadas,
explore um tema para ver quem o carrega, ou peça o caminho mais curto
entre dois autores quaisquer na teia. Tudo roda na sua máquina: sem
conta, sem telemetria, sem rede externa, zero dependências (só a
biblioteca padrão do Node 22+).

<br clear="left">

![A página da teia de autores com Machado de Assis selecionado](assets/print.png)

## O que ele faz

- **A teia de autores** — uma rede SVG interativa de nós clicáveis (o
  componente-herói da página); selecionar um autor acende os fios dele
  e abre seu cartão: obras, temas, curiosidade e conexões ranqueadas.
- **Conexões ranqueadas** — cada outro autor pontuado de forma
  transparente: `10 × peso da aresta + 3 × temas em comum + 2 se mesma
  época`, arestas diretas rotuladas por tipo (influência / tema em
  comum / época / língua) com uma nota de uma linha nos três idiomas.
- **Explorar por tema** — 12 temas (identidade, tempo, morte, amor,
  poder, memória, loucura, liberdade, sociedade, natureza, linguagem,
  fé); autores que carregam um tema, ranqueados pelo quanto são
  conectados.
- **Caminho mais curto (BFS)** — por exemplo Camões → Pessoa → Borges →
  García Márquez em 3 saltos, cada passo explicado.
- **Curiosidades** — uma por autor, em inglês, português e espanhol.
- **Página trilíngue** — interface completa em inglês (padrão),
  português e espanhol, seletor EN/PT/ES visível, preferência salva em
  `localStorage`, visual escuro turquesa premium.

![A teia de autores, gerada pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1333 demo
ARA 1333 Literature Explorer — demo (fixed local catalog, 2026-12-17)
Catalog: 12 authors · 22 edges · 12 themes · most connected: Virginia Woolf (5 edges)

Exploring Machado de Assis (1839–1908) — Dom Casmurro; Memórias Póstumas de Brás Cubas
Ranked connections (score = 10×edge weight + 3×shared themes + 2 same era):
  Clarice Lispector          score  43  language  [identity]
  Jane Austen                score  36  theme  [love, society]
  Jorge Luis Borges          score  36  theme  [identity, memory]
  Leo Tolstoy                score   8  shared themes only  [love, society]
  Gabriel García Márquez     score   6  shared themes only  [memory, society]
Curiosity: A self-taught typographer's apprentice, he founded the Brazilian Academy of Letters and still fuels the 'did Capitu betray Bentinho?' debate.

Theme "memory" — authors in the web: Virginia Woolf (5) · Jorge Luis Borges (4) · Gabriel García Márquez (3) · Machado de Assis (3)

Shortest path Camões → García Márquez: 3 hops
  Luís de Camões → Fernando Pessoa → Jorge Luis Borges → Gabriel García Márquez
  1. [influence] Pessoa rewrote Camões' epic myth in Mensagem.
  2. [theme] Invented authors: heteronyms meet fictional librarians.
  3. [theme] Latin American fabulation: labyrinths meet Macondo.

Note: curiosities come from a small fixed local catalog of 12
authors — a tasting menu, not a complete bibliographic database.
```

(A CLI fala inglês; a página e estes READMEs cobrem os três idiomas.)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, sem dependências.

```console
./bin/ara1333 demo                            # demo offline determinística
./bin/ara1333 demo --json                     # a mesma demo em JSON
./bin/ara1333 explore exemplo/consulta.json   # explorar a partir de uma consulta JSON
./bin/ara1333 explore arquivo.json --json     # resultado completo em JSON
./bin/ara1333 grafico                         # imprime assets/grafico.svg
./bin/ara1333 serve                           # página + API em 127.0.0.1:13330
./bin/ara1333 --version
make test                                     # node --test tests/*.test.ts
make check                                    # testes + diff do gráfico + demo + exemplo
```

Consulta JSON: `{"autor":"machado"}` · `{"tema":"memory"}` ·
`{"de":"camoes","para":"garcia-marquez"}` — as chaves em inglês
(`author`/`theme`/`from`/`to`) também funcionam, além de
`limite`/`limit` opcional (1–11). Ids dos autores: `camoes`,
`cervantes`, `shakespeare`, `sor-juana`, `austen`, `tolstoi`,
`machado`, `woolf`, `pessoa`, `borges`, `clarice`, `garcia-marquez`.

## API local

O servidor escuta **só em 127.0.0.1:13330**.

| Rota | O que devolve |
| --- | --- |
| `GET /` | Página trilíngue da teia de autores (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1333","porta":13330}` |
| `GET /api/demo` | A demo determinística em JSON |
| `POST /api/explore` | Corpo = consulta JSON; conexões ranqueadas / autores do tema / caminho mais curto |

```console
curl -s http://127.0.0.1:13330/api/health
curl -s -X POST http://127.0.0.1:13330/api/explore \
  -H 'content-type: application/json' \
  -d '{"de":"sor-juana","para":"clarice"}'
```

## Testes

```console
make test
```

O test runner embutido do Node cobre os invariantes do catálogo (12
autores, 22 arestas, curiosidades/notas trilíngues, teia conectada),
conexões ranqueadas, caminhos mais curtos por BFS (incluindo toda
aresta direta = 1 salto), validação de consultas, a API HTTP e o
contrato trilíngue: dicionários EN/PT/ES com conjuntos de chaves
idênticos, rótulo para cada tema/época/tipo de aresta nos três
idiomas, seletor de idioma com inglês padrão e `localStorage`, e os
três READMEs linkando uns aos outros.

## Privacidade

Local e privado por desenho: o servidor escuta só em
`127.0.0.1:13330`, a página não carrega CDN nem recurso externo, não
há telemetria e nada do que você digita sai da sua máquina. O catálogo
vai dentro do código; as consultas são respondidas a partir dele,
offline.

## Limites honestos

- O catálogo é **pequeno e fixo**: 12 autores, 22 arestas, uma
  curiosidade cada. É um menu de degustação para descoberta, **não uma
  base bibliográfica completa** — sem bibliografias completas, sem
  edições, sem aparato acadêmico.
- Pesos das arestas e pontuações de conexão são escolhas editoriais
  para exploração, não influência literária medida.
- As curiosidades são anedotas curtas e conhecidas; datas com "c." são
  aproximadas. Para estudo, confira uma obra de referência de verdade.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
