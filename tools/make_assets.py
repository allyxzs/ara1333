#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif for ARA 1333.

Draws the dark-turquoise author-web page with PIL: the SVG node web
(same fixed positions as src/literatura.ts), the author detail card
and the path result. The GIF lights the shortest path
Camões -> Pessoa -> Borges -> García Márquez step by step.
Deterministic, offline, no external assets.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (2, 24, 26)
PANEL = (6, 47, 46)
LINE = (20, 110, 102)
TEAL = (45, 212, 191)
TEAL2 = (94, 234, 212)
INK = (236, 254, 255)
MUTED = (143, 216, 207)
GOLD = (250, 204, 21)
CORES = {"influence": TEAL, "theme": (56, 189, 248),
         "era": GOLD, "language": (244, 114, 182)}

# id -> (short name, x, y) in the 1000x640 web space of the page.
NOS = {
    "camoes": ("Camões", 120, 300), "cervantes": ("Cervantes", 300, 170),
    "shakespeare": ("Shakespeare", 500, 110), "sor-juana": ("Sor Juana", 180, 500),
    "austen": ("Austen", 690, 150), "tolstoi": ("Tolstoy", 850, 300),
    "machado": ("Machado", 640, 470), "woolf": ("Woolf", 820, 120),
    "pessoa": ("Pessoa", 330, 360), "borges": ("Borges", 480, 330),
    "clarice": ("Clarice", 800, 500), "garcia-marquez": ("García Márquez", 500, 520),
}
ARESTAS = [
    ("camoes", "pessoa", "influence"), ("camoes", "cervantes", "era"),
    ("camoes", "sor-juana", "era"), ("cervantes", "shakespeare", "era"),
    ("cervantes", "sor-juana", "language"), ("cervantes", "borges", "influence"),
    ("shakespeare", "austen", "influence"), ("shakespeare", "tolstoi", "influence"),
    ("austen", "woolf", "influence"), ("austen", "machado", "theme"),
    ("austen", "tolstoi", "theme"), ("tolstoi", "garcia-marquez", "theme"),
    ("tolstoi", "woolf", "theme"), ("machado", "borges", "theme"),
    ("machado", "clarice", "language"), ("woolf", "clarice", "theme"),
    ("woolf", "pessoa", "theme"), ("pessoa", "borges", "theme"),
    ("pessoa", "clarice", "language"), ("borges", "garcia-marquez", "theme"),
    ("garcia-marquez", "clarice", "theme"), ("sor-juana", "woolf", "theme"),
]
CAMINHO = ["camoes", "pessoa", "borges", "garcia-marquez"]


def font(size, bold=False):
    for nome in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
                 else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
                 "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
                 else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"):
        try:
            return ImageFont.truetype(nome, size)
        except OSError:
            continue
    return ImageFont.load_default()


def grau(autor):
    return sum(1 for a, b, _ in ARESTAS if autor in (a, b))


def desenha_teia(d, ox, oy, escala, selecionado, caminho_aceso=()):
    def xy(autor):
        _, x, y = NOS[autor]
        return (ox + x * escala, oy + y * escala)
    pares_acesos = set(zip(caminho_aceso, caminho_aceso[1:]))
    for a, b, tipo in ARESTAS:
        aceso = (a, b) in pares_acesos or (b, a) in pares_acesos
        quente = selecionado in (a, b)
        cor = GOLD if aceso else CORES[tipo]
        largura = 5 if aceso else (3 if quente else 1)
        d.line([xy(a), xy(b)], fill=cor if (aceso or quente) else (14, 74, 72),
               width=largura)
    for autor, (nome, _, _) in NOS.items():
        cx, cy = xy(autor)
        r = (13 + grau(autor) * 2.2) * escala
        borda = GOLD if autor == selecionado or autor in caminho_aceso else TEAL
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(4, 33, 31),
                  outline=borda, width=3)
        d.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=(153, 246, 228))
        f = font(max(11, int(15 * escala)), True)
        largura = d.textlength(nome, font=f)
        d.text((cx - largura / 2, cy + r + 4), nome, font=f, fill=(204, 251, 241))


def cartao(d, caixa):
    d.rounded_rectangle(caixa, radius=20, fill=PANEL, outline=LINE, width=2)


def quadro_print():
    img = Image.new("RGB", (1240, 780), BG)
    d = ImageDraw.Draw(img)
    d.text((36, 26), "ARA 1333 · Literature Explorer", font=font(38, True), fill=INK)
    d.text((38, 74), "Twelve classic authors, one web of influence, themes, eras and languages.",
           font=font(17), fill=MUTED)
    for i, rotulo in enumerate(["EN", "PT", "ES"]):
        x = 1020 + i * 62
        d.rounded_rectangle([x, 30, x + 54, 66], radius=18,
                            fill=TEAL if i == 0 else PANEL, outline=LINE)
        d.text((x + 14, 38), rotulo, font=font(16, True),
               fill=(2, 44, 34) if i == 0 else MUTED)
    stats = [("12", "authors"), ("22", "edges"), ("12", "themes"), ("Woolf", "most connected · 5")]
    for i, (valor, rotulo) in enumerate(stats):
        x = 36 + i * 296
        cartao(d, [x, 112, x + 280, 188])
        d.text((x + 18, 122), valor, font=font(30, True), fill=TEAL2)
        d.text((x + 18, 158), rotulo, font=font(14), fill=MUTED)
    cartao(d, [36, 204, 836, 744])
    d.text((58, 220), "The author web", font=font(20, True), fill=INK)
    d.text((58, 248), "Click any node — its strongest threads light up.",
           font=font(14), fill=MUTED)
    desenha_teia(d, 66, 282, 0.72, "machado")
    cartao(d, [852, 204, 1204, 744])
    x = 876
    d.text((x, 222), "Author", font=font(15, True), fill=MUTED)
    d.text((x, 246), "Machado de Assis", font=font(27, True), fill=INK)
    d.text((x, 284), "1839–1908 · Brazil · Realism", font=font(15), fill=TEAL2)
    d.text((x, 322), "KEY WORKS", font=font(12, True), fill=MUTED)
    d.text((x, 344), "Dom Casmurro", font=font(16), fill=INK)
    d.text((x, 368), "Memórias Póstumas de", font=font(16), fill=INK)
    d.text((x, 390), "Brás Cubas", font=font(16), fill=INK)
    d.text((x, 428), "CURIOSITY", font=font(12, True), fill=MUTED)
    for i, linha in enumerate(["A self-taught typographer's",
                               "apprentice who founded the",
                               "Brazilian Academy of Letters."]):
        d.text((x, 450 + i * 22), linha, font=font(15), fill=(215, 249, 243))
    d.text((x, 528), "RANKED CONNECTIONS", font=font(12, True), fill=MUTED)
    for i, (nome, pontos) in enumerate([("Clarice Lispector", "43"),
                                        ("Jane Austen", "36"),
                                        ("Jorge Luis Borges", "36")]):
        y = 554 + i * 52
        d.rounded_rectangle([x, y, 1180, y + 42], radius=12,
                            fill=(3, 39, 38), outline=LINE)
        d.text((x + 12, y + 11), nome, font=font(15, True), fill=INK)
        d.text((1136, y + 11), pontos, font=font(15, True), fill=GOLD)
    return img


def quadro_gif(passo):
    img = Image.new("RGB", (900, 620), BG)
    d = ImageDraw.Draw(img)
    d.text((30, 22), "ARA 1333 · Literature Explorer", font=font(30, True), fill=INK)
    d.text((32, 60), "Shortest path: Camões → García Márquez",
           font=font(18), fill=TEAL2)
    cartao(d, [24, 96, 876, 560])
    aceso = CAMINHO[: passo + 1]
    desenha_teia(d, 60, 118, 0.78, aceso[-1], aceso)
    rotulos = ["Click Camões (c. 1524–1580)",
               "1 hop — Pessoa rewrote Camões' epic myth",
               "2 hops — invented authors: heteronyms meet Borges",
               "3 hops — labyrinths meet Macondo: García Márquez"]
    d.text((32, 576), rotulos[passo], font=font(19, True), fill=GOLD)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    quadro_print().save(ASSETS / "print.png")
    quadros = [quadro_gif(p) for p in range(4)]
    quadros += [quadros[-1]] * 2  # hold the finished path
    quadros[0].save(ASSETS / "demo.gif", save_all=True,
                    append_images=quadros[1:], duration=1100, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
