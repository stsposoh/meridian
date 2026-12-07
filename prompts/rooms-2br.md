# rooms-2br — Block 8 Explorer, 2 BR rooms

| Field | Value |
|---|---|
| Status | approved — `living.jpg`, `kitchen.jpg`, `master-bedroom.jpg` |
| Tool | Google Flow — image (Nano Banana Pro) with references |
| Mode | text-to-image + 2 references |
| Aspect / size | 16:9, max resolution (2752×1536) |
| References | `assets-src/style/interior-master.jpg` (materials, light, photo look) + a crop of `2br.jpg` for the room (furniture placement): `assets-src/explorer/rooms/2br/refs/living-kitchen-top.jpg`, `master-bedroom-top.jpg` |
| Seed | — |
| Date | 2026-12-06 |
| Output | `assets-src/explorer/rooms/2br/{living,kitchen,master-bedroom}.jpg` |

## Purpose
Full-screen room photos opened from the 2 BR cutaway (Explorer level 3). Each must read as the same room seen in `2br.jpg` from eye level: same furniture, colours and window side. 2–3 material hotspots per photo (travertine floor, oak joinery, brass/linen details), so materials must be large and readable. Evening light (time-of-day map, blocks 6–8). Mouse parallax ±3 % → keep important content away from the edges.

## Room facts (from `2br.jpg`)
- Mid-facade unit: **one glass wall, facing the sea**, straight (not curved) limestone balcony slab with frameless glass balustrade and two loungers outside; other walls solid salt-white plaster.
- **Living & kitchen** — one open space. Back wall: full-length pale oak kitchen (tall units at both ends, stone worktop with warm under-cabinet light, black induction hob, built-in oven); long pale stone island with an undermount sink and brass tap. Living zone by the glass: curved sand bouclé sofa, two low oak-framed armchairs upholstered in sand linen facing it, oval travertine coffee table, small stone side table, large deep indigo rug. Dining table for six (pale stone top, oak chairs) between the living zone and the bedroom wall.
- **Master bedroom** — bed with a tall padded sand headboard against the back wall, facing the sea; oak bedside tables with mushroom-shaped lamps on both sides; dark charcoal-indigo rug under the bed; plaster walls; glass wall to the balcony and sea in front of the bed.

## Prompts

### Living → `living.jpg` (attach `interior-master.jpg` + `living-kitchen-top.jpg`)
```
Interior photograph of the living room of a luxury apartment in a Dubai beachfront tower, at golden hour in the evening. Eye-level camera standing beside the kitchen island, looking toward the floor-to-ceiling glass wall and the sea. The furniture and its placement follow the attached top view exactly: a curved sand bouclé sofa, two low armchairs with pale oak frames and sand linen cushions facing it, an oval travertine coffee table, a small stone side table, all on a large deep indigo rug; to the right a dining table for six with a pale stone top and oak chairs. Through the glass: a straight pale limestone balcony slab with a frameless glass balustrade and two loungers, then a calm sea and a warm evening sky. Materials as in the attached interior photo: honed ivory travertine floor, salt-white lime plaster walls, a ceiling of pale white oak slats with a concealed warm cove light, thin brushed brass details. Warm low evening sun, table lamps on, soft long shadows. Quiet luxury, architectural interior photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: top-down or cutaway view, text, logos, artwork with text, people, television, clutter, chandeliers, glossy marble, gold overload, curved balcony slab, warped windows or furniture, floating furniture, wooden slatted lounge chairs, famous designer furniture, CGI look.
```

### Kitchen → `kitchen.jpg` (attach `living.jpg` + `living-kitchen-top.jpg`)
Same open space as the approved living photo → `living.jpg` replaces the interior master as the material/light reference, so ceiling, curtains, cabinetry and chairs match.
```
Interior photograph of the open kitchen of a luxury apartment in a Dubai beachfront tower, in the evening. This is the same open living space as the attached photo, seen in the opposite direction — do not repeat that view. Eye-level camera standing in the living area near the glass wall, looking back at the kitchen, so the sea is behind the camera and its warm evening light falls on the kitchen. The kitchen follows the attached top view exactly: a long wall of flat pale white oak cabinetry with tall units at both ends, a pale stone worktop with a warm concealed under-cabinet light, a black induction hob and a built-in oven; in front of it a long pale stone island with an undermount sink and a thin brushed brass tap; the edge of the dining table with oak chairs at one side of the frame. Materials exactly as in the attached photo: honed ivory travertine floor, salt-white lime plaster walls, the same ceiling of pale white oak slats with a concealed warm cove light, the same pale oak cabinetry with long brushed brass handles. A few objects only: a stone bowl, a small vase with a branch. Warm low evening sunlight across the island, soft shadows. Quiet luxury, architectural interior photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: repeating the view of the attached photo, sea view straight ahead, top-down or cutaway view, text, logos, brand names on appliances, people, clutter, upper glass cabinets, chandeliers, glossy marble, gold overload, cane chairs, chairs with V-shaped wooden legs, mustard or yellow upholstery, warped cabinetry, floating objects, CGI look.
```

### Master bedroom → `master-bedroom.jpg` (attach `interior-master.jpg` + `master-bedroom-top.jpg`)
```
Interior photograph of the master bedroom of a luxury apartment in a Dubai beachfront tower, at golden hour in the evening. Eye-level camera standing in a corner next to the floor-to-ceiling glass wall, looking diagonally across the room at the bed, with the glass wall, the balcony and the sea along one side of the frame. The room follows the attached top view exactly: a bed with a tall padded sand-coloured headboard against the back wall, facing the sea, crisp white and sand linen bedding with a folded throw; pale white oak bedside tables on both sides with mushroom-shaped table lamps glowing; a dark charcoal-indigo rug under the bed. Salt-white lime plaster walls, honed ivory travertine floor, a ceiling with a concealed warm cove light, thin brushed brass details. Outside: a straight pale limestone balcony slab with a frameless glass balustrade, a calm sea and a warm evening sky. Warm low sunlight across the bedding, soft shadows. Quiet, calm, architectural interior photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: top-down or cutaway view, text, logos, artwork with text, people, television, clutter, chandeliers, canopy bed, glossy marble, gold overload, cane chairs, wooden lounge chairs with V-shaped legs, famous designer furniture, mustard or yellow upholstery, curved balcony slab, warped windows or furniture, floating furniture, CGI look.
```

## Must have
- Room matches its place in `2br.jpg`: furniture types, colours and positions; single glass wall to the sea.
- Materials from `style-interior.md` readable at hotspot size (floor, oak, plaster, brass, linen).
- Evening light; sea visible through the glass.

## Reject if
- Cutaway / top-down look, or the reference images pasted into the scene.
- Furniture different from the cutaway (e.g. no island, different sofa), extra windows on side walls.
- Readable text, brands on appliances, people; warped geometry.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-06 | Living, 2 variants | `8605e5b3` → base: matches cutaway (island in foreground left, glass + sea straight ahead, sofa centre, armchairs left, dining right), oak slat ceiling with cove, evening light, clean geometry. Defect: the two armchairs are a famous cane/V-leg design replica → local edit. Glass also on the left wall (corner) — consistent with the accepted 2br.jpg. `ea5d0440` rejected: sea on the side, far wall solid — doesn't match cutaway orientation; same chairs. |
| 2 | 2026-12-06 | Living edits on `8605e5b3`: replace cane chairs; then recolour + remove extra chair | `79e5d630`: camera locked, chairs replaced by rounded upholstered ones, but three instead of two and mustard. `8e1b7113` (from 79e5d630): recolour to sand worked, removal ignored → approved as `living.jpg` (3 sand armchairs vs 2 in cutaway; side table/floor lamp hidden — accepted). |
| 3 | 2026-12-06 | Kitchen with `living.jpg` + top view as refs | Not copied (diff vs living 39–45). `586931c1` approved → `kitchen.jpg`: kitchen on the solid back wall, island, tall oak units with brass handles, same slat ceiling, dining chairs right, side glass wall left — matches `2br.jpg` orientation; no brand on appliances. `2c6394b0` rejected: no side glass, less consistent. Found `living.jpg` mirrored vs cutaway (looking to the sea, dining must be left and the side glass right) → `living.jpg` flipped horizontally (no text in frame, safe). |
| 4 | 2026-12-06 | Master bedroom | `8f278967` approved → `master-bedroom.jpg`: glass + sea on the left, headboard on the back wall (right) so the bed faces the sea as in the cutaway, solid far wall, charcoal-indigo rug, oak bedside tables with glowing lamps, cove ceiling, no chairs. `21516374` rejected: cane V-leg chairs, glass on the far wall too (master is a mid room). No door in frame — consistent: plans draw no doors and the cutaway shows none for this room. 0.12 closed. |
