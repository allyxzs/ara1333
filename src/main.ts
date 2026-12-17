// main.ts — CLI of ARA 1333 · Explorador de Literatura
// (Literature Explorer).
//
//   bin/ara1333 demo [--json]
//   bin/ara1333 explore exemplo/consulta.json [--json]
//   bin/ara1333 grafico [file.svg]
//   bin/ara1333 serve [--porta 13330]
//   bin/ara1333 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { explorar, ErroLiteratura, AUTORES, TEMAS } from "./literatura.ts";
import { executarDemo, relatorioDemo, relatorioConsulta } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1333 · Literature Explorer ${VERSAO}
Explorador de Literatura — a web of classic authors, local and private.

A fixed local catalog of 12 classic authors (Camões to García Márquez)
woven by influence, shared themes, eras and languages. Explore an
author for ranked connections and curiosities, explore a theme, or ask
for the shortest path between two authors in the web. The catalog is a
tasting menu, not a complete bibliographic database.

Usage:
  ./bin/ara1333 demo                          offline demo (fixed catalog)
  ./bin/ara1333 demo --json                   the same demo as JSON
  ./bin/ara1333 explore exemplo/consulta.json explore from a JSON query file
  ./bin/ara1333 explore file.json --json      full result as JSON
  ./bin/ara1333 grafico                       print assets/grafico.svg
  ./bin/ara1333 grafico out.svg               write the chart to out.svg
  ./bin/ara1333 serve                         page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1333 --version                     version
  ./bin/ara1333 help                          this help

Query JSON: {"autor":"machado"} · {"tema":"memory"} ·
{"de":"camoes","para":"garcia-marquez"} (English keys author/theme/
from/to also work; optional "limite"/"limit" 1–11).
Author ids: ${AUTORES.map((a) => a.id).join(", ")}
Themes: ${TEMAS.join(", ")}
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1333 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "explore" || cmd === "explorar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroLiteratura("usage: ara1333 explore <consulta.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroLiteratura(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const resultado = explorar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(resultado, null, 2)
        : relatorioConsulta(resultado, `exploration of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroLiteratura("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
