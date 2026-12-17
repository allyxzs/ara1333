// literatura.ts — core of ARA 1333 · Explorador de Literatura
// (Literature Explorer). A small, fixed, local catalog of 12 classic
// authors woven into a web of edges (influence / shared theme / era /
// language). Explore by author or theme for ranked connections and
// curiosities, or ask for the shortest path (BFS) between two authors.
// Pure and deterministic: no network, no clock, no randomness.

export class ErroLiteratura extends Error {}

export type Lang = "en" | "pt" | "es";
export type TipoAresta = "influence" | "theme" | "era" | "language";

export interface Autor {
  id: string;
  name: string;
  country: Record<Lang, string>;
  era: string; // key, translated by the page dictionary (era_<key>)
  years: string;
  works: string[];
  themes: string[]; // keys, translated by the page dictionary
  curiosity: Record<Lang, string>;
  x: number; // fixed position in the web (0..1000 x 0..640)
  y: number;
}

export interface Aresta {
  a: string;
  b: string;
  type: TipoAresta;
  weight: number; // 1..5, strength of the documented link
  note: Record<Lang, string>;
}

export const TEMAS = [
  "identity", "time", "death", "love", "power", "memory",
  "madness", "freedom", "society", "nature", "language", "faith",
] as const;

export const AUTORES: Autor[] = [
  { id: "camoes", name: "Luís de Camões", years: "c. 1524–1580", era: "renaissance", x: 120, y: 300,
    country: { en: "Portugal", pt: "Portugal", es: "Portugal" },
    works: ["Os Lusíadas", "Rimas (sonnets)"],
    themes: ["nature", "faith", "love", "death"],
    curiosity: {
      en: "He lost an eye in battle in Ceuta and, legend says, saved the manuscript of Os Lusíadas from a shipwreck by holding it above the water.",
      pt: "Perdeu um olho em combate em Ceuta e, conta a lenda, salvou o manuscrito de Os Lusíadas de um naufrágio segurando-o acima da água.",
      es: "Perdió un ojo en combate en Ceuta y, cuenta la leyenda, salvó el manuscrito de Os Lusíadas de un naufragio sosteniéndolo sobre el agua." } },
  { id: "cervantes", name: "Miguel de Cervantes", years: "1547–1616", era: "goldenAge", x: 300, y: 170,
    country: { en: "Spain", pt: "Espanha", es: "España" },
    works: ["Don Quijote de la Mancha", "Novelas ejemplares"],
    themes: ["madness", "freedom", "identity"],
    curiosity: {
      en: "Cervantes and Shakespeare both died in April 1616 — but ten days apart, because Spain and England used different calendars.",
      pt: "Cervantes e Shakespeare morreram em abril de 1616 — mas com dez dias de diferença, porque Espanha e Inglaterra usavam calendários distintos.",
      es: "Cervantes y Shakespeare murieron en abril de 1616, pero con diez días de diferencia, porque España e Inglaterra usaban calendarios distintos." } },
  { id: "shakespeare", name: "William Shakespeare", years: "1564–1616", era: "renaissance", x: 500, y: 110,
    country: { en: "England", pt: "Inglaterra", es: "Inglaterra" },
    works: ["Hamlet", "Macbeth", "King Lear"],
    themes: ["power", "death", "madness", "love"],
    curiosity: {
      en: "About half of his plays survived only because two fellow actors published the First Folio in 1623, seven years after his death.",
      pt: "Cerca de metade das peças dele só sobreviveu porque dois colegas atores publicaram o First Folio em 1623, sete anos após sua morte.",
      es: "Cerca de la mitad de sus obras solo sobrevivió porque dos compañeros actores publicaron el First Folio en 1623, siete años después de su muerte." } },
  { id: "sor-juana", name: "Sor Juana Inés de la Cruz", years: "1648–1695", era: "baroque", x: 180, y: 500,
    country: { en: "New Spain (Mexico)", pt: "Nova Espanha (México)", es: "Nueva España (México)" },
    works: ["Respuesta a Sor Filotea", "Primero sueño"],
    themes: ["language", "faith", "freedom", "power"],
    curiosity: {
      en: "Barred from university as a woman, she entered a convent to keep studying — and built one of the largest private libraries of her world.",
      pt: "Impedida de entrar na universidade por ser mulher, entrou num convento para continuar estudando — e montou uma das maiores bibliotecas privadas do seu mundo.",
      es: "Impedida de entrar en la universidad por ser mujer, ingresó en un convento para seguir estudiando, y reunió una de las mayores bibliotecas privadas de su mundo." } },
  { id: "austen", name: "Jane Austen", years: "1775–1817", era: "regency", x: 690, y: 150,
    country: { en: "England", pt: "Inglaterra", es: "Inglaterra" },
    works: ["Pride and Prejudice", "Emma", "Sense and Sensibility"],
    themes: ["love", "society", "freedom"],
    curiosity: {
      en: "Her novels were published anonymously as 'By a Lady'; her name only appeared in print after her death, in a note by her brother.",
      pt: "Os romances dela saíram anonimamente como 'By a Lady' ('Por uma Senhora'); o nome só apareceu impresso após sua morte, numa nota do irmão.",
      es: "Sus novelas se publicaron anónimamente como «By a Lady»; su nombre solo apareció impreso tras su muerte, en una nota de su hermano." } },
  { id: "tolstoi", name: "Leo Tolstoy", years: "1828–1910", era: "realism", x: 850, y: 300,
    country: { en: "Russia", pt: "Rússia", es: "Rusia" },
    works: ["War and Peace", "Anna Karenina"],
    themes: ["society", "death", "faith", "love"],
    curiosity: {
      en: "Late in life he renounced his copyrights and his estate, and died at a small railway station after leaving home at 82.",
      pt: "No fim da vida, renunciou aos direitos autorais e às terras, e morreu numa pequena estação de trem depois de sair de casa aos 82 anos.",
      es: "Al final de su vida renunció a sus derechos de autor y a sus tierras, y murió en una pequeña estación de tren tras salir de casa a los 82 años." } },
  { id: "machado", name: "Machado de Assis", years: "1839–1908", era: "realism", x: 640, y: 470,
    country: { en: "Brazil", pt: "Brasil", es: "Brasil" },
    works: ["Dom Casmurro", "Memórias Póstumas de Brás Cubas"],
    themes: ["society", "identity", "memory", "love"],
    curiosity: {
      en: "A self-taught typographer's apprentice, he founded the Brazilian Academy of Letters and still fuels the 'did Capitu betray Bentinho?' debate.",
      pt: "Aprendiz de tipógrafo autodidata, fundou a Academia Brasileira de Letras e até hoje alimenta o debate 'Capitu traiu ou não traiu Bentinho?'.",
      es: "Aprendiz de tipógrafo autodidacta, fundó la Academia Brasileña de Letras y aún alimenta el debate de si Capitu traicionó o no a Bentinho." } },
  { id: "woolf", name: "Virginia Woolf", years: "1882–1941", era: "modernism", x: 820, y: 120,
    country: { en: "England", pt: "Inglaterra", es: "Inglaterra" },
    works: ["Mrs Dalloway", "To the Lighthouse", "A Room of One's Own"],
    themes: ["time", "identity", "memory", "freedom"],
    curiosity: {
      en: "With her husband Leonard she ran the Hogarth Press from home, hand-setting type that published T. S. Eliot and Freud in English.",
      pt: "Com o marido Leonard, tocava a editora Hogarth Press em casa, compondo tipos à mão que publicaram T. S. Eliot e Freud em inglês.",
      es: "Con su esposo Leonard dirigía la editorial Hogarth Press desde casa, componiendo tipos a mano que publicaron a T. S. Eliot y a Freud en inglés." } },
  { id: "pessoa", name: "Fernando Pessoa", years: "1888–1935", era: "modernism", x: 330, y: 360,
    country: { en: "Portugal", pt: "Portugal", es: "Portugal" },
    works: ["Livro do Desassossego", "Mensagem"],
    themes: ["identity", "language", "faith"],
    curiosity: {
      en: "He wrote under dozens of heteronyms — invented authors with their own biographies, styles and even astrological charts.",
      pt: "Escrevia sob dezenas de heterônimos — autores inventados, com biografia, estilo e até mapa astral próprios.",
      es: "Escribía bajo decenas de heterónimos: autores inventados con biografía, estilo y hasta carta astral propios." } },
  { id: "borges", name: "Jorge Luis Borges", years: "1899–1986", era: "modernism", x: 480, y: 330,
    country: { en: "Argentina", pt: "Argentina", es: "Argentina" },
    works: ["Ficciones", "El Aleph"],
    themes: ["time", "memory", "language", "identity"],
    curiosity: {
      en: "Going blind, he became director of Argentina's National Library — 'God gave me books and night at the same time', he wrote.",
      pt: "Ficando cego, tornou-se diretor da Biblioteca Nacional da Argentina — 'Deus me deu os livros e a noite ao mesmo tempo', escreveu.",
      es: "Al quedarse ciego, se convirtió en director de la Biblioteca Nacional de Argentina: «Dios me dio los libros y la noche a la vez», escribió." } },
  { id: "clarice", name: "Clarice Lispector", years: "1920–1977", era: "modernism", x: 800, y: 500,
    country: { en: "Brazil (born in Ukraine)", pt: "Brasil (nascida na Ucrânia)", es: "Brasil (nacida en Ucrania)" },
    works: ["A Hora da Estrela", "Perto do Coração Selvagem"],
    themes: ["identity", "language", "freedom"],
    curiosity: {
      en: "Born in a Ukrainian village during her family's flight, she reached Brazil as a baby and insisted she was 'a Brazilian, period'.",
      pt: "Nascida numa aldeia ucraniana durante a fuga da família, chegou ao Brasil bebê e insistia: 'sou brasileira, ponto final'.",
      es: "Nacida en una aldea ucraniana durante la huida de su familia, llegó a Brasil de bebé e insistía: «soy brasileña, punto»." } },
  { id: "garcia-marquez", name: "Gabriel García Márquez", years: "1927–2014", era: "magicRealism", x: 500, y: 520,
    country: { en: "Colombia", pt: "Colômbia", es: "Colombia" },
    works: ["Cien años de soledad", "El amor en los tiempos del cólera"],
    themes: ["memory", "time", "society", "nature"],
    curiosity: {
      en: "He pawned his car and household goods to mail the manuscript of One Hundred Years of Solitude to the publisher in two halves.",
      pt: "Penhorou o carro e os móveis para enviar pelo correio, em duas metades, o manuscrito de Cem Anos de Solidão à editora.",
      es: "Empeñó su coche y los muebles para enviar por correo, en dos mitades, el manuscrito de Cien años de soledad a la editorial." } },
];

const nota = (en: string, pt: string, es: string): Record<Lang, string> => ({ en, pt, es });

export const ARESTAS: Aresta[] = [
  { a: "camoes", b: "pessoa", type: "influence", weight: 5, note: nota("Pessoa rewrote Camões' epic myth in Mensagem.", "Pessoa reescreveu o mito épico de Camões em Mensagem.", "Pessoa reescribió el mito épico de Camões en Mensagem.") },
  { a: "camoes", b: "cervantes", type: "era", weight: 3, note: nota("Iberian Renaissance contemporaries, both soldiers who wrote.", "Contemporâneos do Renascimento ibérico, ambos soldados que escreviam.", "Contemporáneos del Renacimiento ibérico, ambos soldados que escribían.") },
  { a: "camoes", b: "sor-juana", type: "era", weight: 2, note: nota("Iberian Baroque verse inherits Camões' sonnet craft.", "O verso barroco ibérico herda o ofício do soneto de Camões.", "El verso barroco ibérico hereda el oficio del soneto de Camões.") },
  { a: "cervantes", b: "shakespeare", type: "era", weight: 4, note: nota("Both died in April 1616, ten calendar days apart.", "Ambos morreram em abril de 1616, a dez dias de calendário de distância.", "Ambos murieron en abril de 1616, a diez días de calendario de distancia.") },
  { a: "cervantes", b: "sor-juana", type: "language", weight: 4, note: nota("Spanish Golden Age letters, on both sides of the Atlantic.", "Letras do Século de Ouro espanhol, dos dois lados do Atlântico.", "Letras del Siglo de Oro español, a ambos lados del Atlántico.") },
  { a: "cervantes", b: "borges", type: "influence", weight: 5, note: nota("Borges' Pierre Menard rewrites Don Quijote word for word.", "O Pierre Menard de Borges reescreve o Dom Quixote palavra por palavra.", "El Pierre Menard de Borges reescribe el Quijote palabra por palabra.") },
  { a: "shakespeare", b: "austen", type: "influence", weight: 3, note: nota("Austen's heroines quote and judge Shakespeare on stage and page.", "As heroínas de Austen citam e julgam Shakespeare no palco e na página.", "Las heroínas de Austen citan y juzgan a Shakespeare en escena y en la página.") },
  { a: "shakespeare", b: "tolstoi", type: "influence", weight: 3, note: nota("Tolstoy wrote a whole essay arguing against Shakespeare's fame.", "Tolstói escreveu um ensaio inteiro contra a fama de Shakespeare.", "Tolstói escribió un ensayo entero contra la fama de Shakespeare.") },
  { a: "austen", b: "woolf", type: "influence", weight: 4, note: nota("Woolf praised Austen as a master of the sentence and of irony.", "Woolf elogiou Austen como mestra da frase e da ironia.", "Woolf elogió a Austen como maestra de la frase y de la ironía.") },
  { a: "austen", b: "machado", type: "theme", weight: 3, note: nota("Both dissect manners and marriage markets with a smile.", "Ambos dissecam costumes e mercados de casamento com um sorriso.", "Ambos diseccionan costumbres y mercados matrimoniales con una sonrisa.") },
  { a: "austen", b: "tolstoi", type: "theme", weight: 2, note: nota("Love and society weighed in drawing rooms and ballrooms.", "Amor e sociedade pesados em salas de visita e salões de baile.", "Amor y sociedad pesados en salones de visita y de baile.") },
  { a: "tolstoi", b: "garcia-marquez", type: "theme", weight: 3, note: nota("Family sagas that carry a whole society's memory.", "Sagas de família que carregam a memória de uma sociedade inteira.", "Sagas familiares que cargan la memoria de una sociedad entera.") },
  { a: "tolstoi", b: "woolf", type: "theme", weight: 2, note: nota("Time, death and the inner life, at epic and intimate scale.", "Tempo, morte e vida interior, em escala épica e íntima.", "Tiempo, muerte y vida interior, a escala épica e íntima.") },
  { a: "machado", b: "borges", type: "theme", weight: 3, note: nota("Unreliable narrators and metaphysical irony, in Portuguese and Spanish.", "Narradores não confiáveis e ironia metafísica, em português e espanhol.", "Narradores no fiables e ironía metafísica, en portugués y español.") },
  { a: "machado", b: "clarice", type: "language", weight: 4, note: nota("Two peaks of Brazilian prose, a century apart.", "Dois cumes da prosa brasileira, separados por um século.", "Dos cumbres de la prosa brasileña, separadas por un siglo.") },
  { a: "woolf", b: "clarice", type: "theme", weight: 4, note: nota("Stream of consciousness as a way of knowing the self.", "O fluxo de consciência como forma de conhecer o eu.", "El flujo de conciencia como forma de conocer el yo.") },
  { a: "woolf", b: "pessoa", type: "theme", weight: 3, note: nota("Selves that dissolve and multiply on the page.", "Eus que se dissolvem e se multiplicam na página.", "Yoes que se disuelven y se multiplican en la página.") },
  { a: "pessoa", b: "borges", type: "theme", weight: 4, note: nota("Invented authors: heteronyms meet fictional librarians.", "Autores inventados: heterônimos encontram bibliotecários fictícios.", "Autores inventados: heterónimos y bibliotecarios ficticios.") },
  { a: "pessoa", b: "clarice", type: "language", weight: 3, note: nota("Portuguese bent inward, toward identity and language itself.", "O português voltado para dentro, rumo à identidade e à própria linguagem.", "El portugués vuelto hacia dentro, hacia la identidad y el lenguaje mismo.") },
  { a: "borges", b: "garcia-marquez", type: "theme", weight: 3, note: nota("Latin American fabulation: labyrinths meet Macondo.", "Fabulação latino-americana: labirintos encontram Macondo.", "Fabulación latinoamericana: laberintos y Macondo.") },
  { a: "garcia-marquez", b: "clarice", type: "theme", weight: 2, note: nota("Twentieth-century Latin American prose, magic and intimate.", "Prosa latino-americana do século XX, mágica e íntima.", "Prosa latinoamericana del siglo XX, mágica e íntima.") },
  { a: "sor-juana", b: "woolf", type: "theme", weight: 3, note: nota("Women claiming a room — and a library — of their own.", "Mulheres reivindicando um quarto — e uma biblioteca — só seus.", "Mujeres que reclaman una habitación —y una biblioteca— propias.") },
];

const porId = new Map(AUTORES.map((a) => [a.id, a]));

export function autorPorId(id: string): Autor {
  const a = porId.get(id.trim().toLowerCase());
  if (!a) {
    throw new ErroLiteratura(
      `unknown author "${id}". Known ids: ${AUTORES.map((x) => x.id).join(", ")}`);
  }
  return a;
}

export function vizinhos(id: string): { autor: Autor; aresta: Aresta }[] {
  autorPorId(id);
  return ARESTAS
    .filter((e) => e.a === id || e.b === id)
    .map((e) => ({ autor: porId.get(e.a === id ? e.b : e.a)!, aresta: e }));
}

export function temasCompartilhados(a: Autor, b: Autor): string[] {
  return a.themes.filter((t) => b.themes.includes(t)).sort();
}

export interface Conexao {
  id: string;
  name: string;
  score: number;
  direct: boolean;
  edgeTypes: TipoAresta[];
  sharedThemes: string[];
  notes: Record<Lang, string>[];
}

/** Ranked connections for one author: direct edges first by strength,
 *  then non-neighbours that share themes. Score = 10*edgeWeight +
 *  3 per shared theme (+2 if same era key). Deterministic tie-breaks. */
export function conexoesDe(id: string, limite = 8): Conexao[] {
  const origem = autorPorId(id);
  const diretas = new Map<string, Aresta[]>();
  for (const { autor, aresta } of vizinhos(id)) {
    const lista = diretas.get(autor.id) ?? [];
    lista.push(aresta);
    diretas.set(autor.id, lista);
  }
  const todas: Conexao[] = AUTORES
    .filter((a) => a.id !== id)
    .map((a) => {
      const arestas = diretas.get(a.id) ?? [];
      const compartilhados = temasCompartilhados(origem, a);
      const peso = arestas.reduce((s, e) => s + e.weight, 0);
      const score = peso * 10 + compartilhados.length * 3 + (a.era === origem.era ? 2 : 0);
      return {
        id: a.id, name: a.name, score,
        direct: arestas.length > 0,
        edgeTypes: [...new Set(arestas.map((e) => e.type))].sort() as TipoAresta[],
        sharedThemes: compartilhados,
        notes: arestas.map((e) => e.note),
      };
    })
    .filter((c) => c.score > 0)
    .sort((x, y) => y.score - x.score || Number(y.direct) - Number(x.direct) ||
      x.name.localeCompare(y.name));
  return todas.slice(0, Math.max(1, Math.min(limite, AUTORES.length - 1)));
}

/** Shortest path (BFS) between two authors; neighbours visited in a
 *  fixed order (edge weight desc, then name) so results are stable. */
export function caminhoMaisCurto(de: string, para: string): {
  from: string; to: string; hops: number;
  path: { id: string; name: string }[];
  steps: { from: string; to: string; type: TipoAresta; note: Record<Lang, string> }[];
} {
  const origem = autorPorId(de);
  const destino = autorPorId(para);
  if (origem.id === destino.id) {
    return { from: origem.id, to: destino.id, hops: 0,
      path: [{ id: origem.id, name: origem.name }], steps: [] };
  }
  const anterior = new Map<string, { via: string; aresta: Aresta }>();
  const visitados = new Set([origem.id]);
  const fila = [origem.id];
  while (fila.length > 0) {
    const atual = fila.shift()!;
    const viz = vizinhos(atual).sort((x, y) =>
      y.aresta.weight - x.aresta.weight || x.autor.name.localeCompare(y.autor.name));
    for (const { autor, aresta } of viz) {
      if (visitados.has(autor.id)) continue;
      visitados.add(autor.id);
      anterior.set(autor.id, { via: atual, aresta });
      if (autor.id === destino.id) fila.length = 0;
      else fila.push(autor.id);
    }
  }
  if (!anterior.has(destino.id)) {
    throw new ErroLiteratura(`no path in the web between ${origem.id} and ${destino.id}`);
  }
  const ids: string[] = [destino.id];
  const steps: { from: string; to: string; type: TipoAresta; note: Record<Lang, string> }[] = [];
  let cursor = destino.id;
  while (cursor !== origem.id) {
    const passo = anterior.get(cursor)!;
    steps.unshift({ from: passo.via, to: cursor, type: passo.aresta.type, note: passo.aresta.note });
    cursor = passo.via;
    ids.unshift(cursor);
  }
  return {
    from: origem.id, to: destino.id, hops: steps.length,
    path: ids.map((id) => ({ id, name: porId.get(id)!.name })),
    steps,
  };
}

export interface Consulta {
  autor?: string; author?: string;
  tema?: string; theme?: string;
  de?: string; from?: string;
  para?: string; to?: string;
  limite?: number; limit?: number;
}

export function explorar(consulta: unknown): Record<string, unknown> {
  if (typeof consulta !== "object" || consulta === null || Array.isArray(consulta)) {
    throw new ErroLiteratura("query must be a JSON object, e.g. {\"autor\":\"machado\"} or {\"tema\":\"memory\"} or {\"de\":\"camoes\",\"para\":\"garcia-marquez\"}");
  }
  const q = consulta as Consulta;
  const autorId = q.autor ?? q.author;
  const tema = (q.tema ?? q.theme)?.trim().toLowerCase();
  const de = q.de ?? q.from;
  const para = q.para ?? q.to;
  const limiteRaw = q.limite ?? q.limit ?? 8;
  if (typeof limiteRaw !== "number" || !Number.isInteger(limiteRaw) || limiteRaw < 1 || limiteRaw > 11) {
    throw new ErroLiteratura("limite/limit must be an integer between 1 and 11");
  }
  if (!autorId && !tema && !(de && para)) {
    throw new ErroLiteratura("give autor/author, tema/theme, or de+para (from+to) for a shortest path");
  }
  if ((de && !para) || (para && !de)) {
    throw new ErroLiteratura("a path needs both de/from and para/to");
  }
  const resultado: Record<string, unknown> = {
    catalog: {
      authors: AUTORES.length,
      edges: ARESTAS.length,
      themes: TEMAS.length,
    },
  };
  if (autorId) {
    const autor = autorPorId(String(autorId));
    const conexoes = conexoesDe(autor.id, limiteRaw);
    resultado.author = autor;
    resultado.connections = conexoes;
    resultado.curiosities = [autor, ...conexoes.slice(0, 3).map((c) => porId.get(c.id)!)]
      .map((a) => ({ id: a.id, name: a.name, curiosity: a.curiosity }));
  }
  if (tema) {
    if (!(TEMAS as readonly string[]).includes(tema)) {
      throw new ErroLiteratura(`unknown theme "${tema}". Known themes: ${TEMAS.join(", ")}`);
    }
    const comTema = AUTORES.filter((a) => a.themes.includes(tema))
      .map((a) => ({ autor: a, degree: vizinhos(a.id).length }))
      .sort((x, y) => y.degree - x.degree || x.autor.name.localeCompare(y.autor.name));
    resultado.theme = tema;
    resultado.themeAuthors = comTema.map(({ autor, degree }) => ({
      id: autor.id, name: autor.name, years: autor.years, degree,
      works: autor.works, themes: autor.themes,
    }));
    resultado.curiosities = comTema.slice(0, 4)
      .map(({ autor }) => ({ id: autor.id, name: autor.name, curiosity: autor.curiosity }));
  }
  if (de && para) {
    resultado.path = caminhoMaisCurto(String(de), String(para));
  }
  return resultado;
}

export function catalogo(): Record<string, unknown> {
  const graus = AUTORES.map((a) => ({ id: a.id, name: a.name, degree: vizinhos(a.id).length }))
    .sort((x, y) => y.degree - x.degree || x.name.localeCompare(y.name));
  return {
    authors: AUTORES,
    edges: ARESTAS,
    themes: [...TEMAS],
    mostConnected: graus[0],
    degrees: graus,
  };
}
