import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AUTORES, ARESTAS, TEMAS, autorPorId, vizinhos, conexoesDe,
  caminhoMaisCurto, explorar, catalogo, ErroLiteratura,
} from "../src/literatura.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("catalog: 12 authors, 22 edges, 12 themes, all fields trilingual", () => {
  assert.equal(AUTORES.length, 12);
  assert.equal(ARESTAS.length, 22);
  assert.equal(TEMAS.length, 12);
  const ids = new Set(AUTORES.map((a) => a.id));
  assert.equal(ids.size, 12);
  for (const a of AUTORES) {
    assert.ok(a.works.length >= 2, a.id);
    assert.ok(a.themes.length >= 3, a.id);
    for (const tema of a.themes) assert.ok((TEMAS as readonly string[]).includes(tema));
    for (const lang of ["en", "pt", "es"] as const) {
      assert.ok(a.curiosity[lang].length > 40, `${a.id} curiosity ${lang}`);
      assert.ok(a.country[lang].length > 0, `${a.id} country ${lang}`);
    }
  }
  for (const e of ARESTAS) {
    assert.ok(ids.has(e.a) && ids.has(e.b) && e.a !== e.b);
    assert.ok(e.weight >= 1 && e.weight <= 5);
    for (const lang of ["en", "pt", "es"] as const) assert.ok(e.note[lang].length > 10);
  }
});

test("the web is connected: every author reaches every other", () => {
  for (const a of AUTORES) {
    assert.ok(vizinhos(a.id).length >= 2, `${a.id} degree`);
    for (const b of AUTORES) {
      const caminho = caminhoMaisCurto(a.id, b.id);
      assert.equal(caminho.path[0].id, a.id);
      assert.equal(caminho.path[caminho.path.length - 1].id, b.id);
      assert.equal(caminho.hops, caminho.steps.length);
    }
  }
});

test("ranked connections for Machado: Clarice first, scores descending", () => {
  const conexoes = conexoesDe("machado", 5);
  assert.equal(conexoes[0].id, "clarice");
  assert.equal(conexoes[0].score, 43); // 4*10 + 1 shared theme*3
  assert.deepEqual(conexoes[0].edgeTypes, ["language"]);
  for (let i = 1; i < conexoes.length; i++) {
    assert.ok(conexoes[i - 1].score >= conexoes[i].score);
  }
  assert.ok(conexoes.some((c) => !c.direct), "shared-theme-only authors included");
  assert.equal(conexoesDe("machado", 3).length, 3);
});

test("shortest path Camões → García Márquez is 3 hops via Pessoa/Borges", () => {
  const caminho = caminhoMaisCurto("camoes", "garcia-marquez");
  assert.equal(caminho.hops, 3);
  assert.deepEqual(caminho.path.map((p) => p.id),
    ["camoes", "pessoa", "borges", "garcia-marquez"]);
  assert.equal(caminhoMaisCurto("borges", "borges").hops, 0);
  // BFS sanity: no direct edge may be reported as more than 1 hop.
  for (const e of ARESTAS) assert.equal(caminhoMaisCurto(e.a, e.b).hops, 1);
});

test("explorar by author, theme and path (PT and EN keys)", () => {
  const porAutor = explorar({ autor: "clarice" }) as {
    author: { id: string }; connections: unknown[]; curiosities: unknown[] };
  assert.equal(porAutor.author.id, "clarice");
  assert.ok(porAutor.connections.length > 0);
  assert.equal(porAutor.curiosities.length, 4);
  const porTema = explorar({ theme: "memory" }) as {
    theme: string; themeAuthors: { id: string }[] };
  assert.equal(porTema.theme, "memory");
  assert.deepEqual(porTema.themeAuthors.map((a) => a.id).sort(),
    ["borges", "garcia-marquez", "machado", "woolf"]);
  const porCaminho = explorar({ from: "sor-juana", to: "clarice" }) as {
    path: { hops: number } };
  assert.ok(porCaminho.path.hops >= 2);
});

test("explorar rejects bad queries with ErroLiteratura", () => {
  assert.throws(() => explorar({}), ErroLiteratura);
  assert.throws(() => explorar({ autor: "ninguem" }), ErroLiteratura);
  assert.throws(() => explorar({ tema: "dragons" }), ErroLiteratura);
  assert.throws(() => explorar({ de: "camoes" }), ErroLiteratura);
  assert.throws(() => explorar({ autor: "machado", limite: 99 }), ErroLiteratura);
  assert.throws(() => explorar("machado"), ErroLiteratura);
  assert.throws(() => autorPorId(""), ErroLiteratura);
});

test("demo and chart are deterministic", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  const relatorio = relatorioDemo();
  assert.ok(relatorio.includes("Machado de Assis"));
  assert.ok(relatorio.includes("2026-12-17"));
  assert.equal(gerarGrafico(), gerarGrafico());
  const svg = gerarGrafico();
  assert.ok(svg.startsWith("<svg"));
  for (const nome of ["Camões", "Machado", "Clarice", "García Márquez", "Sor Juana"]) {
    assert.ok(svg.includes(nome), `grafico shows ${nome}`);
  }
  const cat = catalogo() as { mostConnected: { degree: number } };
  assert.equal(cat.mostConnected.degree, 5);
});
