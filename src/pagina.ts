// pagina.ts — trilingual (EN default / PT / ES) dark-turquoise page.
// The hero is the author web itself: an SVG network of clickable nodes.
// Every UI string comes from DICIONARIOS (same key set in the 3
// languages); theme/era/edge labels live there too (theme_*, era_*,
// edge_*). Author curiosities and countries are localized in the
// catalog. Language choice persists in localStorage.
import { catalogo } from "./literatura.ts";

export const DICIONARIOS: Record<"en" | "pt" | "es", Record<string, string>> = {
  en: {
    title: "Literature Explorer",
    subtitle: "Twelve classic authors, one web of influence, themes, eras and languages. Click a node to explore.",
    badge: "ARA 1333 · local & private",
    webTitle: "The author web",
    webHint: "Click any node — its strongest threads light up.",
    detailTitle: "Author",
    works: "Key works",
    themes: "Themes",
    curiosity: "Curiosity",
    connections: "Ranked connections",
    score: "score",
    sharedOnly: "shared themes only",
    themeTitle: "Explore by theme",
    themeHint: "Pick a theme to see which authors carry it.",
    themeAuthors: "authors carry this theme",
    pathTitle: "Shortest path in the web",
    from: "From",
    to: "To",
    findPath: "Find path",
    hops: "hops",
    hop: "hop",
    statAuthors: "authors",
    statEdges: "edges",
    statThemes: "themes",
    statHub: "most connected",
    footer: "Curiosities come from a small fixed local catalog — a tasting menu, not a complete bibliographic database. Everything runs on your machine; nothing leaves it.",
    edge_influence: "influence", edge_theme: "shared theme", edge_era: "same era", edge_language: "same language",
    era_renaissance: "Renaissance", era_goldenAge: "Golden Age", era_baroque: "Baroque",
    era_regency: "Regency", era_realism: "Realism", era_modernism: "Modernism", era_magicRealism: "Magic realism",
    theme_identity: "identity", theme_time: "time", theme_death: "death", theme_love: "love",
    theme_power: "power", theme_memory: "memory", theme_madness: "madness", theme_freedom: "freedom",
    theme_society: "society", theme_nature: "nature", theme_language: "language", theme_faith: "faith",
  },
  pt: {
    title: "Explorador de Literatura",
    subtitle: "Doze autores clássicos, uma teia de influência, temas, épocas e línguas. Clique num nó para explorar.",
    badge: "ARA 1333 · local e privado",
    webTitle: "A teia de autores",
    webHint: "Clique em qualquer nó — os fios mais fortes dele acendem.",
    detailTitle: "Autor",
    works: "Obras-chave",
    themes: "Temas",
    curiosity: "Curiosidade",
    connections: "Conexões ranqueadas",
    score: "pontos",
    sharedOnly: "só temas em comum",
    themeTitle: "Explorar por tema",
    themeHint: "Escolha um tema para ver quais autores o carregam.",
    themeAuthors: "autores carregam este tema",
    pathTitle: "Caminho mais curto na teia",
    from: "De",
    to: "Para",
    findPath: "Achar caminho",
    hops: "saltos",
    hop: "salto",
    statAuthors: "autores",
    statEdges: "arestas",
    statThemes: "temas",
    statHub: "mais conectado",
    footer: "As curiosidades vêm de um catálogo local fixo e pequeno — um menu de degustação, não uma base bibliográfica completa. Tudo roda na sua máquina; nada sai dela.",
    edge_influence: "influência", edge_theme: "tema em comum", edge_era: "mesma época", edge_language: "mesma língua",
    era_renaissance: "Renascimento", era_goldenAge: "Século de Ouro", era_baroque: "Barroco",
    era_regency: "Regência", era_realism: "Realismo", era_modernism: "Modernismo", era_magicRealism: "Realismo mágico",
    theme_identity: "identidade", theme_time: "tempo", theme_death: "morte", theme_love: "amor",
    theme_power: "poder", theme_memory: "memória", theme_madness: "loucura", theme_freedom: "liberdade",
    theme_society: "sociedade", theme_nature: "natureza", theme_language: "linguagem", theme_faith: "fé",
  },
  es: {
    title: "Explorador de Literatura",
    subtitle: "Doce autores clásicos, una red de influencia, temas, épocas y lenguas. Haz clic en un nodo para explorar.",
    badge: "ARA 1333 · local y privado",
    webTitle: "La red de autores",
    webHint: "Haz clic en cualquier nodo: sus hilos más fuertes se iluminan.",
    detailTitle: "Autor",
    works: "Obras clave",
    themes: "Temas",
    curiosity: "Curiosidad",
    connections: "Conexiones ordenadas",
    score: "puntos",
    sharedOnly: "solo temas en común",
    themeTitle: "Explorar por tema",
    themeHint: "Elige un tema para ver qué autores lo llevan.",
    themeAuthors: "autores llevan este tema",
    pathTitle: "Camino más corto en la red",
    from: "Desde",
    to: "Hasta",
    findPath: "Buscar camino",
    hops: "saltos",
    hop: "salto",
    statAuthors: "autores",
    statEdges: "aristas",
    statThemes: "temas",
    statHub: "más conectado",
    footer: "Las curiosidades vienen de un catálogo local fijo y pequeño: un menú de degustación, no una base bibliográfica completa. Todo corre en tu máquina; nada sale de ella.",
    edge_influence: "influencia", edge_theme: "tema en común", edge_era: "misma época", edge_language: "misma lengua",
    era_renaissance: "Renacimiento", era_goldenAge: "Siglo de Oro", era_baroque: "Barroco",
    era_regency: "Regencia", era_realism: "Realismo", era_modernism: "Modernismo", era_magicRealism: "Realismo mágico",
    theme_identity: "identidad", theme_time: "tiempo", theme_death: "muerte", theme_love: "amor",
    theme_power: "poder", theme_memory: "memoria", theme_madness: "locura", theme_freedom: "libertad",
    theme_society: "sociedad", theme_nature: "naturaleza", theme_language: "lenguaje", theme_faith: "fe",
  },
};

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  const dados = JSON.stringify(catalogo()).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1333 · Literature Explorer</title>
<style>
  :root{--bg:#02181a;--panel:rgba(6,47,46,.72);--line:rgba(45,212,191,.28);
    --teal:#2dd4bf;--teal2:#5eead4;--ink:#ecfeff;--muted:#8fd8cf;--gold:#facc15}
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);
    background:radial-gradient(900px 520px at 18% -8%,#0b3b3a 0,transparent 60%),
      radial-gradient(800px 500px at 95% 0,#083344 0,transparent 55%),var(--bg);
    min-height:100vh;padding:22px clamp(12px,3vw,36px) 40px}
  header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between;max-width:1240px;margin:0 auto}
  .badge{display:inline-block;padding:5px 12px;border:1px solid var(--line);border-radius:999px;
    color:var(--teal2);font-size:12.5px;letter-spacing:.06em;background:rgba(45,212,191,.08)}
  h1{font-size:clamp(30px,4.6vw,48px);margin:10px 0 6px;line-height:1.05;
    background:linear-gradient(92deg,#99f6e4,#2dd4bf 55%,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent}
  .sub{color:var(--muted);max-width:640px;margin:0;font-size:16px;line-height:1.5}
  .langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px;backdrop-filter:blur(8px)}
  .langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;
    font-weight:700;cursor:pointer;font-size:14px}
  .langs button.on{background:linear-gradient(92deg,#0d9488,#14b8a6);color:#022c22}
  .stats{display:flex;flex-wrap:wrap;gap:10px;max-width:1240px;margin:20px auto 0}
  .stat{flex:1 1 140px;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:12px 16px;backdrop-filter:blur(8px)}
  .stat b{display:block;font-size:30px;color:var(--teal2)}
  .stat span{color:var(--muted);font-size:13px}
  main{max-width:1240px;margin:16px auto 0;display:grid;gap:16px;
    grid-template-columns:minmax(0,1.9fr) minmax(280px,1fr)}
  @media (max-width:860px){main{grid-template-columns:minmax(0,1fr)}}
  .card{background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:18px;backdrop-filter:blur(10px)}
  .card h2{margin:0 0 4px;font-size:19px}
  .hint{color:var(--muted);font-size:13.5px;margin:0 0 10px}
  svg.web{width:100%;height:auto;display:block}
  .node{cursor:pointer}
  .node circle.core{fill:#04211f;stroke:var(--teal);stroke-width:2.5;transition:stroke .15s}
  .node:hover circle.core,.node.sel circle.core{stroke:var(--gold);stroke-width:3.5}
  .node text{fill:#ccfbf1;font-weight:700}
  .node .yrs{fill:var(--teal2);font-weight:400}
  .edge{opacity:.5}
  .edge.hot{opacity:1}
  .edge.dim{opacity:.12}
  .legend{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:8px;color:var(--muted);font-size:13px}
  .legend i{display:inline-block;width:22px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px}
  .author-name{font-size:25px;font-weight:800;margin:2px 0}
  .meta{color:var(--teal2);font-size:14px;margin-bottom:12px}
  h3{font-size:13px;letter-spacing:.09em;text-transform:uppercase;color:var(--muted);margin:16px 0 7px}
  .pills{display:flex;flex-wrap:wrap;gap:7px}
  .pill{border:1px solid var(--line);background:rgba(45,212,191,.09);color:var(--ink);
    border-radius:999px;padding:5px 12px;font-size:13.5px}
  button.pill{cursor:pointer}
  button.pill.on{background:linear-gradient(92deg,#0d9488,#14b8a6);color:#022c22;font-weight:700;border-color:transparent}
  .curio{line-height:1.55;color:#d7f9f3;background:rgba(2,24,26,.55);border-left:3px solid var(--gold);
    border-radius:0 12px 12px 0;padding:10px 13px;margin:0}
  ul.conn{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  ul.conn li{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:baseline;justify-content:space-between;
    background:rgba(2,24,26,.5);border:1px solid rgba(45,212,191,.16);border-radius:14px;padding:9px 12px;cursor:pointer}
  ul.conn .nm{font-weight:700}
  ul.conn .why{color:var(--muted);font-size:12.5px;width:100%}
  ul.conn .sc{color:var(--gold);font-weight:800;white-space:nowrap}
  .below{max-width:1240px;margin:16px auto 0;display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))}
  .pathrow{display:flex;flex-wrap:wrap;gap:9px;align-items:end}
  .pathrow label{display:grid;gap:5px;color:var(--muted);font-size:13px;flex:1 1 130px;min-width:0}
  select{width:100%;background:#032726;color:var(--ink);border:1px solid var(--line);
    border-radius:12px;padding:10px;font-size:14.5px}
  .go{border:0;border-radius:12px;padding:11px 18px;font-weight:800;cursor:pointer;
    background:linear-gradient(92deg,#0d9488,#2dd4bf);color:#022c22;font-size:14.5px}
  .pathout{margin-top:13px;line-height:1.6}
  .pathout .route{font-size:17px;font-weight:800;color:var(--teal2);overflow-wrap:anywhere}
  .pathout ol{margin:8px 0 0;padding-left:20px;color:#d7f9f3}
  footer{max-width:1240px;margin:20px auto 0;color:var(--muted);font-size:13.5px;line-height:1.55}
</style>
</head>
<body>
<header>
  <div>
    <span class="badge" data-i18n="badge"></span>
    <h1 data-i18n="title"></h1>
    <p class="sub" data-i18n="subtitle"></p>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>
<section class="stats" id="stats"></section>
<main>
  <section class="card">
    <h2 data-i18n="webTitle"></h2>
    <p class="hint" data-i18n="webHint"></p>
    <div id="web"></div>
    <div class="legend" id="legend"></div>
  </section>
  <aside class="card" id="detail"></aside>
</main>
<section class="below">
  <div class="card">
    <h2 data-i18n="themeTitle"></h2>
    <p class="hint" data-i18n="themeHint"></p>
    <div class="pills" id="themePills"></div>
    <div id="themeOut"></div>
  </div>
  <div class="card">
    <h2 data-i18n="pathTitle"></h2>
    <div class="pathrow">
      <label><span data-i18n="from"></span><select id="fromSel"></select></label>
      <label><span data-i18n="to"></span><select id="toSel"></select></label>
      <button type="button" class="go" id="pathBtn" data-i18n="findPath"></button>
    </div>
    <div class="pathout" id="pathOut"></div>
  </div>
</section>
<footer data-i18n="footer"></footer>
<script id="i18n-data" type="application/json">${i18n}</script>
<script id="catalog-data" type="application/json">${dados}</script>
<script>
"use strict";
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var CAT = JSON.parse(document.getElementById("catalog-data").textContent);
var CORES = { influence:"#2dd4bf", theme:"#38bdf8", era:"#facc15", language:"#f472b6" };
var lang = localStorage.getItem("ara1333-lang") || "en";
if (!I18N[lang]) lang = "en";
var sel = "machado", temaSel = "memory";
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function autor(id){ return CAT.authors.filter(function(a){return a.id===id;})[0]; }
function grau(id){ return CAT.edges.filter(function(e){return e.a===id||e.b===id;}).length; }
function curto(nome){
  var mapa = {"Gabriel García Márquez":"García Márquez","Sor Juana Inés de la Cruz":"Sor Juana",
    "Miguel de Cervantes":"Cervantes","William Shakespeare":"Shakespeare","Luís de Camões":"Camões",
    "Fernando Pessoa":"Pessoa","Jorge Luis Borges":"Borges","Virginia Woolf":"Woolf",
    "Jane Austen":"Austen","Leo Tolstoy":"Tolstoy","Clarice Lispector":"Clarice","Machado de Assis":"Machado"};
  return mapa[nome] || nome;
}
function conexoes(id){
  var origem = autor(id), diretas = {};
  CAT.edges.forEach(function(e){
    if (e.a===id || e.b===id){
      var outro = e.a===id ? e.b : e.a;
      (diretas[outro] = diretas[outro] || []).push(e);
    }
  });
  return CAT.authors.filter(function(a){return a.id!==id;}).map(function(a){
    var arestas = diretas[a.id] || [];
    var peso = arestas.reduce(function(s,e){return s+e.weight;},0);
    var comuns = origem.themes.filter(function(x){return a.themes.indexOf(x)>=0;}).sort();
    var tipos = [];
    arestas.forEach(function(e){ if (tipos.indexOf(e.type)<0) tipos.push(e.type); });
    return { id:a.id, name:a.name, direct:arestas.length>0, types:tipos.sort(),
      shared:comuns, notes:arestas.map(function(e){return e.note;}),
      score:peso*10 + comuns.length*3 + (a.era===origem.era?2:0) };
  }).filter(function(c){return c.score>0;})
    .sort(function(x,y){ return y.score-x.score || (y.direct-x.direct) || x.name.localeCompare(y.name); })
    .slice(0,6);
}
function caminho(de, para){
  if (de===para) return { path:[de], steps:[] };
  var anterior = {}, vistos = {}, fila = [de]; vistos[de] = true;
  while (fila.length){
    var atual = fila.shift();
    var viz = CAT.edges.filter(function(e){return e.a===atual||e.b===atual;})
      .map(function(e){ return { id:e.a===atual?e.b:e.a, e:e }; })
      .sort(function(x,y){ return y.e.weight-x.e.weight || autor(x.id).name.localeCompare(autor(y.id).name); });
    for (var i=0;i<viz.length;i++){
      if (vistos[viz[i].id]) continue;
      vistos[viz[i].id] = true;
      anterior[viz[i].id] = { via:atual, e:viz[i].e };
      if (viz[i].id===para){ fila = []; break; }
      fila.push(viz[i].id);
    }
  }
  if (!anterior[para]) return null;
  var ids = [para], steps = [], cursor = para;
  while (cursor!==de){
    var p = anterior[cursor];
    steps.unshift({ from:p.via, to:cursor, type:p.e.type, note:p.e.note });
    cursor = p.via; ids.unshift(cursor);
  }
  return { path:ids, steps:steps };
}
function renderStats(){
  var hub = CAT.mostConnected;
  document.getElementById("stats").innerHTML =
    [["statAuthors", CAT.authors.length],["statEdges", CAT.edges.length],["statThemes", CAT.themes.length]]
      .map(function(p){ return '<div class="stat"><b>'+p[1]+'</b><span>'+esc(t(p[0]))+'</span></div>'; }).join("") +
    '<div class="stat"><b style="font-size:21px;padding-top:5px">'+esc(curto(hub.name))+'</b><span>'+
      esc(t("statHub"))+" · "+hub.degree+"</span></div>";
}
function renderWeb(){
  var linhas = CAT.edges.map(function(e){
    var a = autor(e.a), b = autor(e.b);
    var hot = e.a===sel || e.b===sel;
    return '<line class="edge '+(hot?"hot":"dim")+'" x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+
      '" stroke="'+CORES[e.type]+'" stroke-width="'+(0.8+e.weight*0.55).toFixed(2)+'"/>';
  }).join("");
  var nos = CAT.authors.map(function(a){
    var r = 13 + grau(a.id)*2.2;
    return '<g class="node'+(a.id===sel?" sel":"")+'" data-id="'+a.id+'" tabindex="0" role="button" aria-label="'+esc(a.name)+'">' +
      '<circle class="core" cx="'+a.x+'" cy="'+a.y+'" r="'+r.toFixed(1)+'"/>' +
      '<circle cx="'+a.x+'" cy="'+a.y+'" r="4" fill="#99f6e4"/>' +
      '<text x="'+a.x+'" y="'+(a.y+r+17)+'" font-size="14" text-anchor="middle">'+esc(curto(a.name))+'</text>' +
      '<text class="yrs" x="'+a.x+'" y="'+(a.y+r+33)+'" font-size="11" text-anchor="middle">'+esc(a.years)+'</text></g>';
  }).join("");
  document.getElementById("web").innerHTML =
    '<svg class="web" viewBox="0 0 1000 640" role="img">'+linhas+nos+"</svg>";
  document.getElementById("legend").innerHTML = Object.keys(CORES).map(function(tipo){
    return '<span><i style="background:'+CORES[tipo]+'"></i>'+esc(t("edge_"+tipo))+"</span>";
  }).join("");
  Array.prototype.forEach.call(document.querySelectorAll(".node"), function(n){
    n.addEventListener("click", function(){ sel = n.getAttribute("data-id"); renderAll(); });
    n.addEventListener("keydown", function(ev){
      if (ev.key==="Enter" || ev.key===" "){ ev.preventDefault(); sel = n.getAttribute("data-id"); renderAll(); }
    });
  });
}
function renderDetail(){
  var a = autor(sel);
  var conn = conexoes(sel).map(function(c){
    var why = c.direct ? c.types.map(function(x){return t("edge_"+x);}).join(" + ") : t("sharedOnly");
    if (c.shared.length) why += " · " + c.shared.map(function(x){return t("theme_"+x);}).join(", ");
    var nota = c.notes.length ? '<div class="why">'+esc(c.notes[0][lang])+"</div>" : "";
    return '<li data-id="'+c.id+'"><span class="nm">'+esc(c.name)+'</span><span class="sc">'+c.score+" "+esc(t("score"))+
      '</span><div class="why">'+esc(why)+"</div>"+nota+"</li>";
  }).join("");
  document.getElementById("detail").innerHTML =
    "<h2>"+esc(t("detailTitle"))+"</h2>" +
    '<div class="author-name">'+esc(a.name)+"</div>" +
    '<div class="meta">'+esc(a.years)+" · "+esc(a.country[lang])+" · "+esc(t("era_"+a.era))+"</div>" +
    "<h3>"+esc(t("works"))+"</h3><div class='pills'>"+
      a.works.map(function(w){return '<span class="pill">'+esc(w)+"</span>";}).join("")+"</div>" +
    "<h3>"+esc(t("themes"))+"</h3><div class='pills'>"+
      a.themes.map(function(x){return '<span class="pill">'+esc(t("theme_"+x))+"</span>";}).join("")+"</div>" +
    "<h3>"+esc(t("curiosity"))+'</h3><p class="curio">'+esc(a.curiosity[lang])+"</p>" +
    "<h3>"+esc(t("connections"))+'</h3><ul class="conn">'+conn+"</ul>";
  Array.prototype.forEach.call(document.querySelectorAll("ul.conn li"), function(li){
    li.addEventListener("click", function(){ sel = li.getAttribute("data-id"); renderAll(); });
  });
}
function renderTema(){
  document.getElementById("themePills").innerHTML = CAT.themes.map(function(x){
    return '<button type="button" class="pill'+(x===temaSel?" on":"")+'" data-tema="'+x+'">'+esc(t("theme_"+x))+"</button>";
  }).join("");
  var com = CAT.authors.filter(function(a){return a.themes.indexOf(temaSel)>=0;})
    .sort(function(x,y){ return grau(y.id)-grau(x.id) || x.name.localeCompare(y.name); });
  document.getElementById("themeOut").innerHTML =
    '<p class="hint" style="margin-top:12px"><b style="color:var(--teal2)">'+com.length+"</b> "+esc(t("themeAuthors"))+"</p>" +
    '<ul class="conn">'+com.map(function(a){
      return '<li data-id="'+a.id+'"><span class="nm">'+esc(a.name)+'</span><span class="sc">'+grau(a.id)+
        '</span><div class="why">'+esc(a.years)+" · "+esc(a.works.join("; "))+"</div></li>";
    }).join("")+"</ul>" +
    (com.length ? "<h3>"+esc(t("curiosity"))+'</h3><p class="curio">'+esc(com[0].curiosity[lang])+"</p>" : "");
  Array.prototype.forEach.call(document.querySelectorAll("#themePills button"), function(b){
    b.addEventListener("click", function(){ temaSel = b.getAttribute("data-tema"); renderTema(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("#themeOut li"), function(li){
    li.addEventListener("click", function(){ sel = li.getAttribute("data-id"); renderAll(); });
  });
}
function renderPath(){
  var de = document.getElementById("fromSel").value;
  var para = document.getElementById("toSel").value;
  var r = caminho(de, para);
  if (!r){ document.getElementById("pathOut").innerHTML = ""; return; }
  var n = r.steps.length;
  document.getElementById("pathOut").innerHTML =
    '<div class="route">'+r.path.map(function(id){return esc(curto(autor(id).name));}).join(" → ")+"</div>" +
    "<div>"+n+" "+esc(n===1 ? t("hop") : t("hops"))+"</div>" +
    "<ol>"+r.steps.map(function(s){
      return "<li>["+esc(t("edge_"+s.type))+"] "+esc(s.note[lang])+"</li>";
    }).join("")+"</ol>";
}
function preencherSelects(){
  var opts = CAT.authors.map(function(a){
    return '<option value="'+a.id+'">'+esc(a.name)+"</option>";
  }).join("");
  var de = document.getElementById("fromSel"), para = document.getElementById("toSel");
  var vDe = de.value || "camoes", vPara = para.value || "garcia-marquez";
  de.innerHTML = opts; para.innerHTML = opts;
  de.value = vDe; para.value = vPara;
}
function aplicarLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1333 · " + t("title");
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function(b){
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
}
function renderAll(){
  aplicarLang(); renderStats(); renderWeb(); renderDetail(); renderTema(); renderPath();
}
Array.prototype.forEach.call(document.querySelectorAll(".langs button"), function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1333-lang", lang);
    renderAll();
  });
});
document.getElementById("pathBtn").addEventListener("click", renderPath);
document.getElementById("fromSel").addEventListener("change", renderPath);
document.getElementById("toSel").addEventListener("change", renderPath);
preencherSelects();
renderAll();
</script>
</body>
</html>
`;
}
