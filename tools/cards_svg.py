"""Generator of the card sheet: one A4 page to cut into 6 cards of 95 x 94 mm:
five carrier licences, with the fares and room for the fuel dice, and the title
card of the game.

For both languages (EN, PL) it writes:
  cards/cards[_pl].svg  - the sheet
  cards/cards[_pl].pdf  - the same for printing (A4 portrait, scale 100%)

Colours, fonts and the board on the title card follow the Hayabusa board
(https://github.com/bsulkowski/hayabusa, tools/board_svg.py).

Requires: Python 3, segno (QR code); rsvg-convert for the PDF and the Exo 2 and
Orbitron fonts installed (Google Fonts, OFL licence).

    pip install segno
    python tools/cards_svg.py
"""
import math
import os
import subprocess

import segno

RULES_VERSION = "0.8"

# --- sheet (millimetres) -----------------------------------------------------
PAGE_W, PAGE_H = 210, 297
CARD_W, CARD_H = 95, 94
LEFT, TOP = (PAGE_W - 2 * CARD_W) / 2, (PAGE_H - 3 * CARD_H) / 2
EDGE = 3.5                              # white edge around the frame: room for an uneven cut
W, H = CARD_W - 2 * EDGE, CARD_H - 2 * EDGE     # the frame; cards are drawn in its coordinates

NAVY, ORANGE, SUN = "#000040", "#ff8000", "#ffff60"
PALE = "#e0e0ff"
EXO, ORBITRON = "'Exo 2', sans-serif", "Orbitron, sans-serif"

# Outposts as in the interactive example game (bsulkowski.pl/solar-shuttle-service/example)
PIECES = ["#ffffff", "#ffe14a", "#ff9a1f"]
RED, PURPLE = "#ff3b30", "#b45cff"
FARES = [10, 13, 16, 20, 25, 32, 40, 50, 64, 80, 100, 125]  # higher ones hardly ever happen

TEXT = {
    "en": dict(url="bsulkowski.pl/s3", title="Carrier licence", scope="for servicing outposts in the asteroid belt", fares="Fares in S₡", fuel="Fuel",
               rules=f"rules v{RULES_VERSION}"),
    "pl": dict(url="bsulkowski.pl/s3-pl", title="Licencja przewoźnika",
               scope="na obsługę placówek w pasie planetoid", fares="Stawki w S₡", fuel="Paliwo",
               rules=f"zasady v{RULES_VERSION}"),
}


def fmt(x):
    return f"{x:.3f}".rstrip("0").rstrip(".")


def text(x, y, s, size, fill=NAVY, font=EXO, weight=400, anchor="start", extra=""):
    """Text on the baseline y."""
    return (f'<text x="{fmt(x)}" y="{fmt(y)}" font-family="{font}" font-size="{fmt(size)}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}"{extra}>{s}</text>')


def logo(x, y, size, fill, accent):
    """S with a raised 3 (Orbitron has no superscript 3)."""
    return (text(x, y, "S", size, fill, ORBITRON, 700)
            + text(x + size * 0.86, y - size * 0.36, "3", size * 0.52, accent, ORBITRON, 700))


def hexagon(cx, cy, s, attrs):
    pts = " ".join(f"{fmt(cx + s * math.sin(math.radians(60 * i)))},{fmt(cy - s * math.cos(math.radians(60 * i)))}"
                   for i in range(6))
    return f'<polygon points="{pts}" {attrs}/>'


def piece(cx, cy, level, scale, fare=True):
    """An outpost with the piece colour and the ring of its fare level, or both rings."""
    rings = [(), ((5.5, RED),), ((5.5, PURPLE),), ((5.5, RED), (7.2, PURPLE))][level // 3]
    out = [f'<circle r="{r}" fill="none" stroke="{colour}" stroke-width="1.5"/>' for r, colour in rings]
    out.append(f'<circle r="4.4" fill="{PIECES[level % 3]}" stroke="#000020" stroke-width="0.5"/>')
    if fare:
        out.append(text(0, 1.55 if FARES[level] < 100 else 1.4, FARES[level], 4.4 if FARES[level] < 100 else 3.9, "#101030", weight=700, anchor="middle"))
    return f'<g transform="translate({fmt(cx)} {fmt(cy)}) scale({scale})">{"".join(out)}</g>'


def qr_path(url, x, y, size, fill):
    m = segno.make(url, error="m", boost_error=False).matrix
    u = size / len(m)
    d = "".join(f"M{fmt(x + c * u)},{fmt(y + r * u)}h{fmt(u)}v{fmt(u)}h{fmt(-u)}z"
                for r, row in enumerate(m) for c, v in enumerate(row) if v)
    return f'<path d="{d}" fill="{fill}"/>'


# --- the licence -------------------------------------------------------------
BAND = 13.0                             # height of the header band
FRAME = f'<rect width="{W}" height="{H}" rx="2" fill="none" stroke="{NAVY}" stroke-width="0.5"/>'


def licence(lang):
    t = TEXT[lang]
    sx, sy = W - 9, BAND / 2
    el = [f'<g clip-path="url(#card)"><rect width="{W}" height="{BAND}" fill="{NAVY}"/><g clip-path="url(#band)">']
    # turned orbits around a Sun: the security pattern of the document
    for i in range(22):
        r = 5 + i * 2.1
        el.append(f'<ellipse cx="{fmt(sx)}" cy="{fmt(sy)}" rx="{fmt(r)}" ry="{fmt(r * 0.6)}" fill="none" '
                  f'stroke="#8080ff" stroke-width="0.2" stroke-opacity="{fmt(max(0.1, 0.9 - i * 0.045))}" '
                  f'transform="rotate({i * 8} {fmt(sx)} {fmt(sy)})"/>')
    el += [f'<circle cx="{fmt(sx)}" cy="{fmt(sy)}" r="2" fill="{SUN}"/></g></g>',
           logo(4.5, 10.1, 10, "#ffffff", ORANGE),
           text(20.5, 6, "SOLAR SHUTTLE", 3.4, "#ffffff", ORBITRON, 500),
           text(20.5, 10.1, "SERVICE", 3.4, "#ffffff", ORBITRON, 500),
           text(4.5, 19.8, t["title"], 6.6, weight=600),
           text(4.5, 23.7, t["scope"], 3.1),
           fares(3, 26.3, 60.7, 57.7, t["fares"]),
           tanks(65.2, 26.3, 19.8, 57.7, t["fuel"]),
           FRAME]
    return "".join(el)


def panel(x, y, w, h, heading):
    return (f'<rect x="{fmt(x)}" y="{fmt(y)}" width="{w}" height="{h}" rx="1.5" fill="{NAVY}"/>'
            + text(x + 1.8, y + 4.3, heading, 3.4, "#ffffff", weight=600))


DIE, SLOT = 16, 16.7                    # a d6 of 16 mm and its slot


def tanks(left, top, width, height, heading):
    """The fuel gauge: slots for three d6, a tank each; without a die it reads 0."""
    out, x, gap = [panel(left, top, width, height, heading)], left + (width - SLOT) / 2, 0.5
    for i in range(3):
        y = top + height - 1 - (3 - i) * SLOT - (2 - i) * gap
        out.append(f'<rect x="{fmt(x)}" y="{fmt(y)}" width="{SLOT}" height="{SLOT}" rx="1.8" fill="{PALE}"/>')
        out.append(text(x + SLOT / 2, y + SLOT / 2 + 3.15, "0", 9, "#7070c0", weight=600, anchor="middle"))
    return "".join(out)


def fares(left, top, width, height, heading):
    """The twelve fares on a panel of space, linked in the order of raising:
    down each column, then to the top of the next one."""
    scale, dy, side = 0.86, 16.6, 2.2
    y0 = top + height - 9.3 - 2 * dy
    out = [panel(left, top, width, height, heading)]

    def reach(level):                       # outer radius of a drawn piece
        return scale * (4.65, 6.25, 6.25, 7.95)[level // 3]
    # columns with equal gaps between the drawn pieces
    radii = [reach(3 * c) for c in range(4)]
    gap = (width - 2 * side - 2 * sum(radii)) / 3
    xs = [left + side + 2 * sum(radii[:c]) + radii[c] + c * gap for c in range(4)]
    line = 'fill="none" stroke="#a0a0ff" stroke-width="0.35" stroke-linejoin="round"'
    for level in range(len(FARES) - 1):
        c, r = divmod(level, 3)
        x, y = xs[c], y0 + r * dy
        if r < 2:                           # an arrowhead in the middle of the gap below
            m = y + dy / 2
            out.append(f'<path d="M{fmt(x - 1.2)},{fmt(m - 0.5)}h2.4l-1.2,1.2z" fill="#a0a0ff"/>')
        else:                               # up between the columns
            a, b = x + reach(level) + 0.6, xs[c + 1] - reach(level + 1) - 0.6
            m, y1, k = (a + b) / 2, y0, 1
            out.append(f'<path d="M{fmt(a)},{fmt(y)}H{fmt(m - k)}Q{fmt(m)},{fmt(y)} {fmt(m)},{fmt(y - k)}'
                       f'V{fmt(y1 + k)}Q{fmt(m)},{fmt(y1)} {fmt(m + k)},{fmt(y1)}H{fmt(b - 0.9)}" {line}/>'
                       f'<path d="M{fmt(b - 1.1)},{fmt(y1 - 1.2)}v2.4l1.1,-1.2z" fill="#a0a0ff"/>')
    for level in range(len(FARES)):
        c, r = divmod(level, 3)
        out.append(piece(xs[c], y0 + r * dy, level, scale))
    return "".join(out)


# --- the title card ----------------------------------------------------------
# A cut of the Hayabusa board with a flight from its example routes: from the
# Earth at 1 o'clock to belt field 11/5. Hexes are in axial coordinates, the Sun
# at (0, 0); own moves are solid, the drift with ring 3 is dotted.
RING_FILL = {0: "#6060ff", 1: "#3030ff", 2: "#0000ff", 3: "#000080"}
SUN_AT, HEX = (63.0, 65.0), 6.6
EARTH, MOVES, DRIFT, TARGET = (2, -2), [((2, -2), (2, -3)), ((1, -3), (1, -4)), ((1, -4), (1, -5))], \
    ((2, -3), (1, -3)), (1, -5)


def at(h):
    q, r = h
    return SUN_AT[0] + math.sqrt(3) * (q + r / 2) * HEX, SUN_AT[1] + 1.5 * r * HEX


def title_card(lang):
    t = TEXT[lang]
    el = [f'<g clip-path="url(#card)"><rect width="{W}" height="{H}" fill="{NAVY}"/>']
    for q in range(-6, 7):
        for r in range(max(-6, -6 - q), min(6, 6 - q) + 1):
            k = max(abs(q), abs(r), abs(q + r))
            el.append(hexagon(*at((q, r)), HEX, f'fill="{RING_FILL.get(k, NAVY)}" stroke="#a0a0ff" '
                                                f'stroke-opacity="0.35" stroke-width="0.2"'))
    # the board fades out under the name
    el.append(f'<rect width="{W / 2}" height="{H}" fill="url(#fade)"/>')
    x, y = at((0, 0))
    el.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="2.6" fill="{SUN}"/>')

    def line(a, b, extra=""):
        (x1, y1), (x2, y2) = at(a), at(b)
        return (f'<path d="M{fmt(x1)},{fmt(y1)}L{fmt(x2)},{fmt(y2)}" fill="none" stroke="{ORANGE}" stroke-width="0.9" '
                f'stroke-linecap="round"{extra}/>')
    el += [line(a, b) for a, b in MOVES]
    el.append(line(*DRIFT, ' stroke-dasharray="0.01 1.9"'))
    for h in {h for m in MOVES for h in m} - {EARTH, TARGET}:
        x, y = at(h)
        el.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="1" fill="{ORANGE}"/>')
    x, y = at(EARTH)
    el.append(f'<circle cx="{fmt(x)}" cy="{fmt(y)}" r="2.6" fill="#ffffff"/><circle cx="{fmt(x)}" cy="{fmt(y)}" r="2" fill="#3a78c8"/>')
    x, y = at(TARGET)
    el.append(piece(x, y, 4, 0.75))
    el += [f'<rect y="{H - 8}" width="{W}" height="8" fill="{NAVY}"/></g>',
           logo(5, 20, 20, "#ffffff", ORANGE),
           text(5, 28.5, "SOLAR", 5.4, "#ffffff", ORBITRON, 500),
           text(5, 34.8, "SHUTTLE", 5.4, "#ffffff", ORBITRON, 500),
           text(5, 41.1, "SERVICE", 5.4, "#ffffff", ORBITRON, 500),
           f'<rect x="5" y="48.5" width="26" height="26" rx="1" fill="{PALE}"/>',
           qr_path("https://" + t["url"], 7.3, 50.8, 21.4, NAVY),
           text(5, H - 3, t["url"], 3.4, "#ffffff", weight=500),
           text(W - 5, H - 3, t["rules"], 2.6, "#a0a0ff", anchor="end"),
           FRAME]
    return "".join(el)


# --- the sheet ---------------------------------------------------------------
def sheet(lang):
    el = [f'<rect width="{PAGE_W}" height="{PAGE_H}" fill="#ffffff"/>']
    cut = 'stroke="#808080" stroke-width="0.2" stroke-dasharray="2 1.5"'
    for i in range(3):
        el.append(f'<path d="M{fmt(LEFT + i * CARD_W)},4V{PAGE_H - 4}" {cut}/>')
    for i in range(4):
        el.append(f'<path d="M4,{fmt(TOP + i * CARD_H)}H{PAGE_W - 4}" {cut}/>')
    for i in range(6):
        card = licence(lang) if i < 5 else title_card(lang)
        el.append(f'<g transform="translate({fmt(LEFT + i % 2 * CARD_W + EDGE)} {fmt(TOP + i // 2 * CARD_H + EDGE)})">{card}</g>')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{PAGE_W}mm" height="{PAGE_H}mm" '
            f'viewBox="0 0 {PAGE_W} {PAGE_H}"><defs><clipPath id="card"><rect width="{W}" height="{H}" rx="2"/></clipPath>'
            f'<clipPath id="band"><rect width="{W}" height="{BAND}"/></clipPath>'
            f'<linearGradient id="fade"><stop offset="0.45" stop-color="{NAVY}"/>'
            f'<stop offset="1" stop-color="{NAVY}" stop-opacity="0"/></linearGradient></defs>' + "\n".join(el) + "</svg>\n")


def main():
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "cards")
    os.makedirs(out, exist_ok=True)
    for lang, suffix in (("en", ""), ("pl", "_pl")):
        base = os.path.join(out, "cards" + suffix)
        with open(base + ".svg", "w", encoding="utf-8") as f:
            f.write(sheet(lang))
        subprocess.run(["rsvg-convert", "-f", "pdf", "-o", base + ".pdf", base + ".svg"], check=True)


if __name__ == "__main__":
    main()
