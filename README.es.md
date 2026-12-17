# ARA 1333 · Explorador de Literatura

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1333 Explorador de Literatura](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1333" width="96" align="left">

**Doce autores clásicos tejidos en una sola red: sigue los hilos de
influencia, temas en común, épocas y lenguas, y colecciona una
curiosidad en cada nodo.**

El ARA 1333 · Explorador de Literatura (familia 13xx Cultura, Memoria
y Futuro) trae un catálogo local fijo y pequeño de 12 autores clásicos
—Camões, Cervantes, Shakespeare, Sor Juana, Austen, Tolstói, Machado
de Assis, Woolf, Pessoa, Borges, Clarice Lispector y García Márquez—
con obras clave, temas, época, país y una curiosidad para cada uno,
unidos por 22 aristas tipadas. Explora un autor para ver conexiones
ordenadas, explora un tema para ver quién lo lleva, o pide el camino
más corto entre dos autores cualesquiera de la red. Todo corre en tu
máquina: sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![La página de la red de autores con Machado de Assis seleccionado](assets/print.png)

## Qué hace

- **La red de autores** — una red SVG interactiva de nodos clicables
  (el componente héroe de la página); seleccionar un autor ilumina sus
  hilos y abre su tarjeta: obras, temas, curiosidad y conexiones
  ordenadas.
- **Conexiones ordenadas** — cada otro autor puntuado de forma
  transparente: `10 × peso de la arista + 3 × temas en común + 2 si es
  la misma época`, aristas directas etiquetadas por tipo (influencia /
  tema en común / época / lengua) con una nota de una línea en los
  tres idiomas.
- **Explorar por tema** — 12 temas (identidad, tiempo, muerte, amor,
  poder, memoria, locura, libertad, sociedad, naturaleza, lenguaje,
  fe); autores que llevan un tema, ordenados por lo conectados que
  están.
- **Camino más corto (BFS)** — por ejemplo Camões → Pessoa → Borges →
  García Márquez en 3 saltos, cada paso explicado.
- **Curiosidades** — una por autor, en inglés, portugués y español.
- **Página trilingüe** — interfaz completa en inglés (por defecto),
  portugués y español, selector EN/PT/ES visible, preferencia guardada
  en `localStorage`, estilo oscuro turquesa premium.

![La red de autores, generada por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

(La CLI habla inglés; la página y estos README cubren los tres idiomas.)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, sin dependencias.

```console
./bin/ara1333 demo                            # demo offline determinística
./bin/ara1333 demo --json                     # la misma demo en JSON
./bin/ara1333 explore ejemplo/consulta.json   # explorar desde una consulta JSON
./bin/ara1333 explore archivo.json --json     # resultado completo en JSON
./bin/ara1333 grafico                         # imprime assets/grafico.svg
./bin/ara1333 serve                           # página + API en 127.0.0.1:13330
./bin/ara1333 --version
make test                                     # node --test tests/*.test.ts
make check                                    # pruebas + diff del gráfico + demo + ejemplo
```

Consulta JSON: `{"autor":"machado"}` · `{"tema":"memory"}` ·
`{"de":"camoes","para":"garcia-marquez"}` — las claves en inglés
(`author`/`theme`/`from`/`to`) también funcionan, además de
`limite`/`limit` opcional (1–11). Ids de autores: `camoes`,
`cervantes`, `shakespeare`, `sor-juana`, `austen`, `tolstoi`,
`machado`, `woolf`, `pessoa`, `borges`, `clarice`, `garcia-marquez`.

## API local

El servidor escucha **solo en 127.0.0.1:13330**.

| Ruta | Qué devuelve |
| --- | --- |
| `GET /` | Página trilingüe de la red de autores (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1333","porta":13330}` |
| `GET /api/demo` | La demo determinística en JSON |
| `POST /api/explore` | Cuerpo = consulta JSON; conexiones ordenadas / autores del tema / camino más corto |

```console
curl -s http://127.0.0.1:13330/api/health
curl -s -X POST http://127.0.0.1:13330/api/explore \
  -H 'content-type: application/json' \
  -d '{"de":"sor-juana","para":"clarice"}'
```

## Pruebas

```console
make test
```

El test runner integrado de Node cubre los invariantes del catálogo
(12 autores, 22 aristas, curiosidades/notas trilingües, red conectada),
conexiones ordenadas, caminos más cortos por BFS (incluyendo toda
arista directa = 1 salto), validación de consultas, la API HTTP y el
contrato trilingüe: diccionarios EN/PT/ES con conjuntos de claves
idénticos, etiqueta para cada tema/época/tipo de arista en los tres
idiomas, selector de idioma con inglés por defecto y `localStorage`, y
los tres README enlazándose entre sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:13330`, la página no carga CDN ni recursos externos, no hay
telemetría y nada de lo que escribes sale de tu máquina. El catálogo va
dentro del código; las consultas se responden desde él, sin conexión.

## Límites honestos

- El catálogo es **pequeño y fijo**: 12 autores, 22 aristas, una
  curiosidad cada uno. Es un menú de degustación para descubrir, **no
  una base bibliográfica completa**: sin bibliografías completas, sin
  ediciones, sin aparato académico.
- Los pesos de las aristas y las puntuaciones de conexión son
  elecciones editoriales para explorar, no influencia literaria medida.
- Las curiosidades son anécdotas cortas y conocidas; las fechas con
  «c.» son aproximadas. Para estudiar, consulta una obra de referencia
  de verdad.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
