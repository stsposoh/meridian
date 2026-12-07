"""
@file: gen-plans.py
@description: Generates 2D unit plans (SVG) used as references for the cutaway renders and as the 2D view in Explorer.
@dependencies: none (stdlib only); output -> assets-src/explorer/plans/
@created: 2026-12-05

Units in metres. y grows towards the sea; the sea facade is the bottom edge.
Typical floor plate: 30 x 17 m rounded rectangle (r = 5 m), balcony slab 1.8 m around the facade.
"""
import math
import os
import sys
from xml.sax.saxutils import escape

OUT = sys.argv[1] if len(sys.argv) > 1 else "assets-src/explorer/plans"
S = 40  # px per metre
PAD = 3.2  # metres around the outline (balcony + labels)
SLAB = 1.8

C = {
    "bg": "#EDEEEA",
    "room": "#F7F6F2",
    "wall": "#0E1A24",
    "slab": "#D6CCBD",
    "glass": "#8A979E",
    "text": "#0E1A24",
    "muted": "#8A979E",
    "core": "#C9C3B8",
    "pool": "#9FC3C4",
}


def rounded_rect_path(x0, y0, x1, y1, r, corners):
    """corners: set of 'tl','tr','br','bl' that are rounded."""
    def rr(c):
        return r if c in corners else 0
    tl, tr, br, bl = rr("tl"), rr("tr"), rr("br"), rr("bl")
    p = [f"M{x0 + tl},{y0}", f"L{x1 - tr},{y0}"]
    if tr:
        p.append(f"A{tr},{tr} 0 0 1 {x1},{y0 + tr}")
    p.append(f"L{x1},{y1 - br}")
    if br:
        p.append(f"A{br},{br} 0 0 1 {x1 - br},{y1}")
    p.append(f"L{x0 + bl},{y1}")
    if bl:
        p.append(f"A{bl},{bl} 0 0 1 {x0},{y1 - bl}")
    p.append(f"L{x0},{y0 + tl}")
    if tl:
        p.append(f"A{tl},{tl} 0 0 1 {x0 + tl},{y0}")
    return " ".join(p) + " Z"


def inside_rounded(px, py, x0, y0, x1, y1, r, corners):
    if not (x0 <= px <= x1 and y0 <= py <= y1):
        return False
    for c, cx, cy in (("tl", x0 + r, y0 + r), ("tr", x1 - r, y0 + r), ("br", x1 - r, y1 - r), ("bl", x0 + r, y1 - r)):
        if c not in corners:
            continue
        in_x = px < cx if c in ("tl", "bl") else px > cx
        in_y = py < cy if c in ("tl", "tr") else py > cy
        if in_x and in_y and math.hypot(px - cx, py - cy) > r:
            return False
    return True


def area(rect, outline):
    """Numeric area of rect clipped by the rounded outline."""
    x0, y0, x1, y1 = rect
    n, step = 0, 0.05
    y = y0 + step / 2
    while y < y1:
        x = x0 + step / 2
        while x < x1:
            if inside_rounded(x, y, *outline):
                n += 1
            x += step
        y += step
    return n * step * step


def plan_svg(unit):
    ox0, oy0, ox1, oy1, r, corners = unit["outline"]
    facades = unit["facades"]  # subset of 'top','bottom','left','right'
    w = (ox1 - ox0) + 2 * PAD
    h = (oy1 - oy0) + 2 * PAD + 2.6  # room for title
    tx, ty = PAD - ox0, PAD - oy0 + 2.6

    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w * S:.0f} {h * S:.0f}" width="{w * S:.0f}" height="{h * S:.0f}" font-family="Hanken Grotesk, Helvetica, Arial, sans-serif">',
        f'<rect width="100%" height="100%" fill="{C["bg"]}"/>',
        f'<g transform="scale({S})">',
        f'<text x="{PAD}" y="1.3" font-size="0.75" fill="{C["text"]}">{escape(unit["title"])}</text>',
        f'<text x="{PAD}" y="2.15" font-size="0.42" fill="{C["muted"]}">{escape(unit["subtitle"])}</text>',
        f'<g transform="translate({tx},{ty})">',
    ]

    # balcony slab: outline grown by SLAB on facade sides
    gx0 = ox0 - (SLAB if "left" in facades else 0)
    gy0 = oy0 - (SLAB if "top" in facades else 0)
    gx1 = ox1 + (SLAB if "right" in facades else 0)
    gy1 = oy1 + (SLAB if "bottom" in facades else 0)
    out.append(f'<path d="{rounded_rect_path(gx0, gy0, gx1, gy1, r + SLAB if r else 0, corners)}" fill="{C["slab"]}"/>')

    clip_id = f'clip-{unit["id"]}'
    outline_d = rounded_rect_path(ox0, oy0, ox1, oy1, r, corners)
    out.append(f'<clipPath id="{clip_id}"><path d="{outline_d}"/></clipPath>')

    for extra in unit.get("extras", []):
        out.append(extra)

    out.append(f'<g clip-path="url(#{clip_id})">')
    for room in unit["rooms"]:
        x0, y0, x1, y1 = room["rect"]
        fill = C[room.get("fill", "core" if room.get("core") else "room")]
        dash = ' stroke-dasharray="0.25 0.18"' if room.get("open") else ""
        sw = 0.05 if room.get("open") else 0.12
        out.append(f'<rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}" fill="{fill}" stroke="{C["wall"]}" stroke-width="{sw}"{dash}/>')
    # openings between rooms: painted over the shared wall
    for x0, y0, x1, y1 in unit.get("openings", []):
        out.append(f'<rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}" fill="{C["room"]}"/>')
    out.append("</g>")

    # facade glass line just inside the outline, on facade sides only
    out.append(f'<path d="{outline_d}" fill="none" stroke="{C["wall"]}" stroke-width="0.22"/>')
    glass = []
    inset = 0.0
    if "bottom" in facades:
        glass.append((ox0 + (r if "bl" in corners else 0), oy1 + 0.18, ox1 - (r if "br" in corners else 0), oy1 + 0.18))
    if "top" in facades:
        glass.append((ox0 + (r if "tl" in corners else 0), oy0 - 0.18, ox1 - (r if "tr" in corners else 0), oy0 - 0.18))
    if "left" in facades:
        glass.append((ox0 - 0.18, oy0 + (r if "tl" in corners else 0), ox0 - 0.18, oy1 - (r if "bl" in corners else 0)))
    if "right" in facades:
        glass.append((ox1 + 0.18, oy0 + (r if "tr" in corners else 0), ox1 + 0.18, oy1 - (r if "br" in corners else 0)))
    for x0, y0, x1, y1 in glass:
        out.append(f'<line x1="{x0}" y1="{y0}" x2="{x1}" y2="{y1}" stroke="{C["glass"]}" stroke-width="0.08"/>')
    for c in corners:
        if r and ({"tl": {"top", "left"}, "tr": {"top", "right"}, "br": {"bottom", "right"}, "bl": {"bottom", "left"}}[c] & set(facades)):
            rg = r + 0.18
            cx = ox0 + r if c in ("tl", "bl") else ox1 - r
            cy = oy0 + r if c in ("tl", "tr") else oy1 - r
            a0 = {"tl": 180, "tr": 270, "br": 0, "bl": 90}[c]
            p0 = (cx + rg * math.cos(math.radians(a0)), cy + rg * math.sin(math.radians(a0)))
            p1 = (cx + rg * math.cos(math.radians(a0 + 90)), cy + rg * math.sin(math.radians(a0 + 90)))
            out.append(f'<path d="M{p0[0]:.3f},{p0[1]:.3f} A{rg},{rg} 0 0 1 {p1[0]:.3f},{p1[1]:.3f}" fill="none" stroke="{C["glass"]}" stroke-width="0.08"/>')

    total = 0.0
    for room in unit["rooms"]:
        x0, y0, x1, y1 = room["rect"]
        a = area(room["rect"], unit["outline"])
        if not (room.get("core") or room.get("noarea")):
            total += a
        room["area"] = a
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        cx += room.get("dx", 0)
        cy += room.get("dy", 0)
        fs = room.get("fs", 0.42)
        out.append(f'<text x="{cx:.2f}" y="{cy - 0.05:.2f}" font-size="{fs}" text-anchor="middle" fill="{C["text"]}">{escape(room["name"])}</text>')
        if not (room.get("core") or room.get("noarea")):
            out.append(f'<text x="{cx:.2f}" y="{cy + fs + 0.05:.2f}" font-size="{fs * 0.8:.2f}" text-anchor="middle" fill="{C["muted"]}">{a:.0f} m²</text>')

    ex, ey, rot = (*unit["entry"], 0)[:3]
    out.append(f'<g transform="translate({ex},{ey}) rotate({rot})"><path d="M-0.35,-0.7 L0,-0.15 L0.35,-0.7" fill="none" stroke="{C["wall"]}" stroke-width="0.08"/><text x="0.55" y="-0.3" font-size="0.32" fill="{C["muted"]}">Entry</text></g>')

    sea_y = (gy1 if "bottom" in facades else oy1) + 0.9
    out.append(f'<text x="{(ox0 + ox1) / 2}" y="{sea_y}" font-size="0.36" text-anchor="middle" fill="{C["muted"]}">Sea ↓</text>')

    out.append("</g></g></svg>")
    return "\n".join(out), total


UNITS = [
    {
        "id": "1br",
        "title": "1 BR + Study",
        "subtitle": "Floors 3–12 · sea-facing, mid facade",
        "outline": (0, 0, 7.8, 10, 0, set()),
        "facades": ["bottom"],
        "entry": (1.45, 0),
        "rooms": [
            {"name": "Living & dining", "rect": (0, 5.0, 4.7, 10)},
            {"name": "Bedroom", "rect": (4.7, 5.0, 7.8, 10)},
            {"name": "Kitchen", "rect": (0, 2.2, 2.9, 5.0), "open": True},
            {"name": "Entry", "rect": (0, 0, 2.9, 2.2), "fs": 0.34},
            {"name": "Study", "rect": (2.9, 0, 5.3, 5.0)},
            {"name": "Bath", "rect": (5.3, 2.3, 7.8, 5.0), "fs": 0.36},
            {"name": "Wardrobe", "rect": (5.3, 0, 7.8, 2.3), "fs": 0.32},
        ],
        "openings": [(0.5, 2.1, 2.4, 2.3)],
    },
    {
        "id": "2br",
        "title": "2 BR",
        "subtitle": "Floors 3–24 · sea-facing, mid facade",
        "outline": (0, 0, 14, 8, 0, set()),
        "facades": ["bottom"],
        "entry": (4.9, 0),
        "rooms": [
            {"name": "Living & dining", "rect": (0, 3.4, 6.2, 8)},
            {"name": "Master bedroom", "rect": (6.2, 3.4, 10.4, 8), "fs": 0.38},
            {"name": "Bedroom 2", "rect": (10.4, 3.4, 14, 8), "fs": 0.38},
            {"name": "Kitchen", "rect": (0, 0, 3.6, 3.4), "open": True},
            {"name": "Entry", "rect": (3.6, 0, 6.2, 3.4), "fs": 0.34},
            {"name": "Master bath", "rect": (6.2, 0, 8.6, 2.3), "fs": 0.3},
            {"name": "Wardrobe", "rect": (8.6, 0, 10.4, 2.3), "fs": 0.28},
            {"name": "Bath", "rect": (10.4, 0, 12.4, 2.3), "fs": 0.32},
            {"name": "Laundry", "rect": (12.4, 0, 14, 2.3), "fs": 0.28},
            {"name": "Hall", "rect": (6.2, 2.3, 14, 3.4), "fs": 0.3},
        ],
        "openings": [(6.1, 2.37, 6.3, 3.33), (4.1, 3.3, 5.7, 3.5)],
    },
    {
        "id": "3br",
        "title": "3 BR Corner",
        "subtitle": "Floors 13–24 · tower end, three facades",
        "outline": (0, 0, 10.6, 17, 5, {"tl", "bl"}),
        "facades": ["top", "left", "bottom"],
        "entry": (10.6, 5.6, 90),
        "rooms": [
            {"name": "Living & dining", "rect": (0, 9.5, 6.4, 17), "dx": 0.6},
            {"name": "Kitchen", "rect": (6.4, 11.5, 10.6, 17), "open": True},
            {"name": "Pantry & powder", "rect": (6.4, 9.5, 10.6, 11.5), "fs": 0.32},
            {"name": "Master bedroom", "rect": (0, 0, 4.6, 6.0), "dx": 0.4, "dy": 0.6, "fs": 0.36},
            {"name": "Bedroom 2", "rect": (4.6, 0, 7.8, 4.2), "fs": 0.34},
            {"name": "Bedroom 3", "rect": (7.8, 0, 10.6, 4.2), "fs": 0.34},
            {"name": "Master bath", "rect": (0, 6.0, 3.2, 9.5), "dx": 0.3, "fs": 0.3},
            {"name": "Dressing", "rect": (3.2, 6.0, 4.6, 9.5), "fs": 0.26},
            {"name": "Bath", "rect": (4.6, 4.2, 7.0, 7.0), "fs": 0.32},
            {"name": "Entry", "rect": (7.0, 4.2, 10.6, 7.0), "fs": 0.34},
            {"name": "Hall", "rect": (4.6, 7.0, 10.6, 9.5), "fs": 0.34, "open": True},
        ],
    },
    {
        "id": "penthouse-l1",
        "title": "Penthouse · level 1",
        "subtitle": "Floor 25 · full floor, four facades",
        "outline": (0, 0, 30, 17, 5, {"tl", "tr", "br", "bl"}),
        "facades": ["top", "left", "bottom", "right"],
        "entry": (15, 4.5),
        "rooms": [
            {"name": "Great room", "rect": (7, 9.5, 19, 17), "fs": 0.5},
            {"name": "Chef's kitchen", "rect": (19, 9.5, 25, 17), "fs": 0.42},
            {"name": "Master suite", "rect": (0, 9.5, 7, 17), "dx": 0.5, "fs": 0.42},
            {"name": "Master bath", "rect": (0, 4.0, 4.5, 9.5), "dx": 0.4, "fs": 0.34},
            {"name": "Dressing", "rect": (4.5, 4.0, 7, 9.5), "fs": 0.3},
            {"name": "Study", "rect": (0, 0, 7, 4.0), "dx": 0.8, "dy": 0.4, "fs": 0.38},
            {"name": "Media room", "rect": (7, 0, 12.5, 4.0), "fs": 0.36},
            {"name": "Lift & stair", "rect": (12.5, 0, 17.5, 4.5), "core": True, "fs": 0.34},
            {"name": "Gallery", "rect": (7, 4.0, 12.5, 9.5), "open": True, "fs": 0.36},
            {"name": "Foyer", "rect": (12.5, 4.5, 17.5, 9.5), "open": True, "fs": 0.36},
            {"name": "Stair to roof", "rect": (17.5, 4.5, 20, 7.5), "fs": 0.24},
            {"name": "Powder", "rect": (20, 4.5, 22, 7.5), "fs": 0.26},
            {"name": "Pantry", "rect": (22, 4.5, 25, 7.5), "fs": 0.3},
            {"name": "Staff & laundry", "rect": (17.5, 0, 25, 4.5), "fs": 0.34},
            {"name": "Guest suite 1", "rect": (25, 9.5, 30, 17), "dx": -0.5, "fs": 0.36},
            {"name": "Guest suite 2", "rect": (25, 0, 30, 7.5), "dx": -0.6, "dy": 0.4, "fs": 0.36},
            {"name": "Hall", "rect": (17.5, 7.5, 30, 9.5), "fs": 0.3},
        ],
        "openings": [(17.4, 7.57, 17.6, 9.43)],
    },
    {
        "id": "penthouse-l2",
        "title": "Penthouse · level 2 (roof)",
        "subtitle": "Floor 26 · glass pavilion + private pool terrace",
        "outline": (0, 0, 30, 17, 5, {"tl", "tr", "br", "bl"}),
        "facades": [],
        "entry": (18.75, 4.6),
        "extras": [],
        "rooms": [
            {"name": "Roof terrace", "rect": (0, 0, 30, 17), "noarea": True, "fill": "slab", "dy": -5.6, "dx": -10, "fs": 0.42},
            {"name": "Sky lounge (glass pavilion)", "rect": (9, 3, 21, 10), "fs": 0.42},
            {"name": "Stair", "rect": (17.5, 4.5, 20, 7.5), "noarea": True, "fs": 0.26},
            {"name": "Infinity pool", "rect": (5, 12, 25, 15.2), "noarea": True, "fill": "pool", "fs": 0.42},
        ],
    },
]


def main():
    os.makedirs(OUT, exist_ok=True)
    for u in UNITS:
        svg, total = plan_svg(u)
        path = os.path.join(OUT, f'{u["id"]}.svg')
        with open(path, "w") as f:
            f.write(svg)
        rooms = ", ".join(f'{r["name"]} {r["area"]:.0f}' for r in u["rooms"] if not (r.get("core") or r.get("noarea")))
        print(f'{u["id"]}: total {total:.0f} m² | {rooms}')


if __name__ == "__main__":
    main()
