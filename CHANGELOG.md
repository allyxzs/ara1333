# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1333 Explorador de Literatura (Literature
  Explorer), family 13xx Cultura, Memória & Futuro.
- Fixed local catalog of 12 classic authors (Camões, Cervantes,
  Shakespeare, Sor Juana, Austen, Tolstoy, Machado de Assis, Woolf,
  Pessoa, Borges, Clarice Lispector, García Márquez) with works,
  themes, era, country, trilingual curiosities and 22 typed edges
  (influence / shared theme / era / language).
- Ranked connections per author, theme exploration and BFS shortest
  path between any two authors.
- CLI: `demo`, `explore <consulta.json>`, `grafico`, `serve`,
  `--version`.
- Local API on 127.0.0.1:13330 (`/api/health`, `/api/demo`,
  `POST /api/explore`) and a trilingual dark-turquoise page (EN
  default, PT, ES) whose hero is the clickable author web, with the
  language preference saved in `localStorage`.
- Deterministic demo (fixed catalog, 2026-12-17) and chart.
