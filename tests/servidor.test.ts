import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

let server: Server;
let base: string;

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  base = `http://127.0.0.1:${addr.port}`;
});

after(() => server.close());

test("default port is 13330", () => {
  assert.equal(PORTA_PADRAO, 13330);
});

test("GET /api/health", async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, agente: "ara1333", porta: 13330 });
});

test("GET / serves the trilingual author-web page", async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.ok(html.includes('<html lang="en">'));
  assert.ok(html.includes("catalog-data"));
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "no external resources/CDN");
});

test("GET /api/demo is deterministic", async () => {
  const a = await (await fetch(`${base}/api/demo`)).json() as {
    referenceDate: string; catalog: { authors: number } };
  const b = await (await fetch(`${base}/api/demo`)).json();
  assert.deepEqual(a, b);
  assert.equal(a.referenceDate, "2026-12-17");
  assert.equal(a.catalog.authors, 12);
});

test("POST /api/explore by author, theme and path; errors are 400", async () => {
  const ok = await fetch(`${base}/api/explore`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ autor: "machado", limite: 3 }),
  });
  assert.equal(ok.status, 200);
  const corpo = await ok.json() as { connections: { id: string }[] };
  assert.equal(corpo.connections[0].id, "clarice");

  const caminho = await fetch(`${base}/api/explore`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ de: "camoes", para: "garcia-marquez" }),
  });
  assert.equal(((await caminho.json()) as { path: { hops: number } }).path.hops, 3);

  for (const body of ["{oops", JSON.stringify({ autor: "ninguem" }), JSON.stringify({})]) {
    const res = await fetch(`${base}/api/explore`, {
      method: "POST", headers: { "content-type": "application/json" }, body,
    });
    assert.equal(res.status, 400, body);
  }
  assert.equal((await fetch(`${base}/api/nada`)).status, 404);
});
