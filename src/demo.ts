// demo.ts — deterministic offline demo over the fixed local catalog.
import { explorar, catalogo } from "./literatura.ts";

export const DATA_REFERENCIA = "2026-12-17";

export function executarDemo(): Record<string, unknown> {
  const cat = catalogo();
  return {
    referenceDate: DATA_REFERENCIA,
    catalog: {
      authors: (cat.authors as unknown[]).length,
      edges: (cat.edges as unknown[]).length,
      themes: (cat.themes as unknown[]).length,
      mostConnected: cat.mostConnected,
    },
    exploreMachado: explorar({ autor: "machado", limite: 5 }),
    themeMemory: explorar({ tema: "memory" }),
    path: (explorar({ de: "camoes", para: "garcia-marquez" }) as { path: unknown }).path,
  };
}

interface ConexaoDemo {
  id: string; name: string; score: number; direct: boolean;
  edgeTypes: string[]; sharedThemes: string[];
}

export function relatorioDemo(demo: Record<string, unknown> = executarDemo()): string {
  const cat = demo.catalog as { authors: number; edges: number; themes: number;
    mostConnected: { name: string; degree: number } };
  const machado = demo.exploreMachado as {
    author: { name: string; years: string; works: string[]; curiosity: { en: string } };
    connections: ConexaoDemo[];
  };
  const memoria = demo.themeMemory as {
    themeAuthors: { name: string; degree: number }[];
  };
  const caminho = demo.path as {
    hops: number; path: { name: string }[];
    steps: { type: string; note: { en: string } }[];
  };
  const lines = [
    `ARA 1333 Literature Explorer — demo (fixed local catalog, ${DATA_REFERENCIA})`,
    `Catalog: ${cat.authors} authors · ${cat.edges} edges · ${cat.themes} themes · most connected: ${cat.mostConnected.name} (${cat.mostConnected.degree} edges)`,
    "",
    `Exploring ${machado.author.name} (${machado.author.years}) — ${machado.author.works.join("; ")}`,
    "Ranked connections (score = 10×edge weight + 3×shared themes + 2 same era):",
    ...machado.connections.map((c) =>
      `  ${c.name.padEnd(26)} score ${String(c.score).padStart(3)}  ${c.direct ? c.edgeTypes.join("+") : "shared themes only"}` +
      (c.sharedThemes.length ? `  [${c.sharedThemes.join(", ")}]` : "")),
    `Curiosity: ${machado.author.curiosity.en}`,
    "",
    `Theme "memory" — authors in the web: ${memoria.themeAuthors.map((a) => `${a.name} (${a.degree})`).join(" · ")}`,
    "",
    `Shortest path Camões → García Márquez: ${caminho.hops} hops`,
    `  ${caminho.path.map((p) => p.name).join(" → ")}`,
    ...caminho.steps.map((s, i) => `  ${i + 1}. [${s.type}] ${s.note.en}`),
    "",
    "Note: curiosities come from a small fixed local catalog of 12",
    "authors — a tasting menu, not a complete bibliographic database.",
  ];
  return lines.join("\n") + "\n";
}

export function relatorioConsulta(r: Record<string, unknown>, titulo: string): string {
  const lines = [`ARA 1333 Literature Explorer — ${titulo}`];
  const autor = r.author as { name: string; years: string; works: string[];
    curiosity: { en: string } } | undefined;
  if (autor) {
    lines.push(`Author: ${autor.name} (${autor.years}) — ${autor.works.join("; ")}`);
    const conexoes = (r.connections ?? []) as ConexaoDemo[];
    lines.push("Ranked connections:");
    for (const c of conexoes) {
      lines.push(`  ${c.name.padEnd(26)} score ${String(c.score).padStart(3)}  ` +
        `${c.direct ? c.edgeTypes.join("+") : "shared themes only"}` +
        (c.sharedThemes.length ? `  [${c.sharedThemes.join(", ")}]` : ""));
    }
    lines.push(`Curiosity: ${autor.curiosity.en}`);
  }
  if (r.theme) {
    const autores = (r.themeAuthors ?? []) as { name: string; years: string; degree: number }[];
    lines.push(`Theme "${r.theme as string}" — ${autores.length} authors:`);
    for (const a of autores) lines.push(`  ${a.name.padEnd(26)} ${a.years}  degree ${a.degree}`);
  }
  const caminho = r.path as { hops: number; path: { name: string }[];
    steps: { type: string; note: { en: string } }[] } | undefined;
  if (caminho) {
    lines.push(`Shortest path: ${caminho.hops} hops`);
    lines.push(`  ${caminho.path.map((p) => p.name).join(" → ")}`);
    caminho.steps.forEach((s, i) => lines.push(`  ${i + 1}. [${s.type}] ${s.note.en}`));
  }
  return lines.join("\n") + "\n";
}
