# rooms-penthouse — Block 8 Explorer, penthouse rooms (evening + morning)

| Field | Value |
|---|---|
| Status | approved — all 4 rooms, evening + morning |
| Tool | Google Flow — image (Nano Banana Pro) with references; morning = image edit of the approved evening still |
| Mode | evening: text-to-image + 2 references · morning: small local edit (light only) |
| Aspect / size | 16:9, max resolution (2752×1536) |
| References | style: `assets-src/explorer/rooms/2br/living.jpg` (same materials and photo look; **not** `interior-master.jpg` — it contains the cane chairs Flow keeps copying) · layout: crops of `penthouse.jpg` in `assets-src/explorer/rooms/penthouse/refs/` (`great-room-top.jpg`, `kitchen-top.jpg`, `master-suite-top.jpg`) · roof: `refs/roof-hero.jpg` (crop of master-hero) |
| Seed | — |
| Date | 2026-12-06 |
| Output | `assets-src/explorer/rooms/penthouse/{great-room,kitchen,master-suite,terrace}.jpg` + `…-morning.jpg` |

## Purpose
Full-screen room photos for the penthouse (Explorer level 3). Penthouse rooms have a morning / evening light toggle that **crossfades** → each morning still must be a light-only edit of its evening still (pixel-aligned, checked with a difference overlay, as in `scene-day-night`). Rooms must match `penthouse.jpg`.

## Room facts (from `penthouse.jpg`, plan `penthouse-l1.svg` / `-l2.svg`)
- **Great room** (90 m², centre of the sea facade, straight glass wall to the sea + balcony). Back wall: long fluted pale limestone wall with a long low linear fireplace. Left half: conversation group — four curved white bouclé sofas around two square stone coffee tables, sculptural lamps on small dark side tables, deep indigo rug. Right half: long pale oak dining table for ten with sculptural white upholstered chairs on a second indigo rug.
- **Chef's kitchen** (45 m², right of the great room, sea glass in front). Back wall: full-height pale oak cabinetry with a lit stone-lined niche and twin black built-in ovens; long island with a white stone top, a black induction hob, four pale oak counter stools.
- **Master suite** (47 m², rounded west end of the tower). Curved floor-to-ceiling glass corner wrapping the sea side and the end; curved balcony slab outside. Bed with a low wide curved upholstered headboard and round bedside tables against the back wall, facing the sea; large deep indigo rug; one abstract navy-and-sand painting on the back wall; pale oak doors.
- **Terrace with pool** (roof, level 2). Glass pavilion (sky lounge) in the middle of the roof under a large flat cantilevered white canopy with louvred panels; long infinity pool along the sea edge with a glass edge; pale limestone deck; low loungers.

## Evening prompts

### Great room → `great-room.jpg` (attach `living.jpg` + `refs/great-room-top.jpg`)
```
Interior photograph of the great room of a luxury penthouse on top of a Dubai beachfront tower, at golden hour in the evening. A different, much larger room than the attached photo, but with exactly the same materials, light and photographic style. Eye-level camera standing near the floor-to-ceiling glass wall at the dining end of the room, looking diagonally across the room toward the back wall, with the glass wall, the balcony and the sea running along the left side of the frame. The furniture and its placement follow the attached top view exactly: in the foreground a long pale oak dining table for ten with sculptural white upholstered chairs on a deep indigo rug; beyond it a conversation group of four curved white bouclé sofas around two square stone coffee tables on a second deep indigo rug, with sculptural table lamps on small dark side tables; along the back a long wall of fluted pale limestone with a long low linear fireplace burning softly. Honed ivory travertine floor, salt-white lime plaster, a ceiling of pale white oak slats with a concealed warm cove light, thin brushed brass details. Outside: a straight pale limestone balcony slab with a frameless glass balustrade, a calm sea and a warm evening sky. Warm low sunlight across the floor, lamps on, soft long shadows. Quiet luxury, architectural interior photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: repeating the attached photo, top-down or cutaway view, text, logos, artwork with text, people, television, clutter, chandeliers, glossy marble, gold overload, cane chairs, wooden chairs with V-shaped legs, famous designer furniture, mustard or yellow upholstery, warped windows or furniture, floating furniture, CGI look.
```

### Chef's kitchen → `kitchen.jpg` (attach `living.jpg` + `refs/kitchen-top.jpg`)
```
Interior photograph of the chef's kitchen of a luxury penthouse on top of a Dubai beachfront tower, in the evening. A different room than the attached photo, with exactly the same materials, light and photographic style. Eye-level camera standing at the open side of the kitchen, toward the great room, looking into the kitchen, with the floor-to-ceiling glass wall, the balcony and the sea along the right side of the frame. The kitchen follows the attached top view exactly: a back wall of full-height flat pale white oak cabinetry with a lit stone-lined niche with a few objects and twin black built-in ovens; in front of it a long island with a thick white stone top with soft grey veining, a black induction hob, and four pale oak counter stools on the sea side of the island. Honed ivory travertine floor, salt-white lime plaster, a ceiling of pale white oak slats with a concealed warm cove light, thin brushed brass handles. Warm low evening sunlight from the sea side across the island, soft shadows. Quiet luxury, architectural interior photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: repeating the attached photo, top-down or cutaway view, text, logos, brand names on appliances, people, clutter, upper glass cabinets, range hood, chandeliers, gold overload, cane chairs, famous designer furniture, warped cabinetry, floating objects, CGI look.
```

### Master suite → `master-suite.jpg` (attach `living.jpg` + `refs/master-suite-top.jpg`)
```
Interior photograph of the master suite of a luxury penthouse at the rounded end of a Dubai beachfront tower, at golden hour in the evening. A different room than the attached photo, with exactly the same materials, light and photographic style. Eye-level camera standing near the inner wall by the door, looking toward the rounded corner of the room: a curved floor-to-ceiling glass wall wraps around the sea side and the end of the room, with a curved pale limestone balcony slab, a frameless glass balustrade, the sea and a warm evening sky outside. The room follows the attached top view exactly: against the back wall on the right, a bed with a low, wide, softly curved upholstered sand headboard and round bedside tables with glowing lamps, facing the sea; crisp white and sand linen bedding with a folded throw; a large deep indigo rug under the bed; one abstract painting in navy and sand tones on the back wall; pale oak doors. Honed ivory travertine floor, salt-white lime plaster walls, a ceiling with a concealed warm cove light, thin brushed brass details. Warm low sunlight across the bedding, soft shadows. Quiet, calm, architectural interior photography, 24 mm lens at eye height, vertical lines straight, smooth regular curved glass, natural colours, photorealistic, high detail.
Avoid: repeating the attached photo, top-down or cutaway view, text, logos, people, television, clutter, chandeliers, canopy bed, glossy marble, gold overload, cane chairs, wooden lounge chairs with V-shaped legs, famous designer furniture, mustard or yellow upholstery, warped or faceted glass, floating furniture, CGI look.
```

### Terrace with pool → `terrace.jpg` (attach `living.jpg` + `refs/roof-hero.jpg`)
```
Architectural photograph of the private roof terrace of a luxury penthouse on top of a Dubai beachfront tower, at golden hour in the evening. The roof is the one in the attached exterior photo: a large flat cantilevered white canopy with louvred panels floating over a glass pavilion, and a long infinity pool with a glass edge along the sea side. Eye-level camera standing on the terrace deck at one end of the pool, looking along the infinity pool toward the sea: the still water of the pool merges with the calm sea far below and the warm evening sky; on one side the glass pavilion with a warm lit lounge interior under the canopy; pale limestone deck, two low loungers in sand linen with a small stone side table, a few olive trees in large stone planters. Materials and light consistent with the attached interior photo: pale limestone, pale white oak, brushed brass, warm cove light under the canopy. Warm low evening sunlight, soft long shadows, calm water. Quiet luxury, architectural photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: city rooftops in the foreground, other buildings close by, text, logos, people, umbrellas with branding, inflatable toys, clutter, neon light, wooden lounge chairs with V-shaped legs, famous designer furniture, warped canopy, CGI look.
```

## Morning variant (one per room, after its evening still is approved)
Attach the approved evening still; result → `<room>-morning.jpg`.
```
Make a small local edit to this photograph, not a new photo: the same scene in the early morning. Keep the camera, framing, room, every piece of furniture, all materials and objects exactly the same, in the same place and at the same size. Change only the light: a bright, fresh sunny morning — clear soft daylight from the sea side, a clear light-blue morning sky, a bright turquoise sea, crisp short sunlit patches on the floor; the materials keep their natural warm colours (ivory travertine, pale oak, sand fabrics), not grey. All table lamps and cove lights switched off, the fireplace off and dark.
Avoid: moving the camera, changing or moving anything except the light, grey or desaturated look, overcast sky, dusk, lit lamps, fire, sun in frame, people, text.
```

### Master suite morning (room-specific)
```
Make a small local edit to this photograph, not a new photo: the same scene in the early morning. Keep the camera, framing, room, the curved glass wall, the balcony, the bed and bedding, bedside tables, rug, painting, curtains, doors, all materials and objects exactly the same, in the same place and at the same size. Change only the light: a bright, fresh sunny morning — clear soft daylight from the sea side, a clear light-blue morning sky, a bright turquoise sea, crisp short sunlit patches on the floor and the bedding; the materials keep their natural warm colours (ivory travertine, pale oak, sand fabrics, white plaster), not grey. Both bedside lamps and the ceiling cove light switched off.
Avoid: moving the camera, changing or moving anything except the light, grey or desaturated look, overcast sky, dusk, pink or orange sky, lit lamps, glowing cove light, sun in frame, people, text.
```
### Kitchen morning (room-specific)
```
Make a small local edit to this photograph, not a new photo: the same scene in the early morning. Keep the camera, framing, room, the cabinetry, the stone niche and the objects in it, the ovens, the island with the hob and the bowl, the four stools, the glass wall, the balcony, all materials exactly the same, in the same place, at the same size and in the same colour. Change only the light: a bright, fresh sunny morning — clear soft daylight from the sea side, a clear light-blue morning sky, a bright turquoise sea, crisp short sunlit patches on the floor and the island; the materials keep their natural warm colours (pale oak, white veined stone, ivory travertine), not grey. The niche light and the ceiling cove light switched off.
Avoid: moving the camera, changing or moving anything except the light, changing the colour of any object, grey or desaturated look, overcast sky, dusk, pink or orange sky, glowing niche or cove light, sun in frame, people, text.
```

### Terrace morning (room-specific)
```
Make a small local edit to this photograph, not a new photo: the same scene in the early morning. Keep the camera, framing, the canopy with its louvres, the glass pavilion and the furniture inside it, the pool and its glass edge, the deck, the loungers, the side table, the olive trees and planters, all materials exactly the same, in the same place, at the same size and in the same colour. Change only the light: a bright, fresh sunny morning — clear soft daylight, a clear light-blue morning sky, a bright turquoise sea, clear turquoise pool water, crisp short shadows on the deck; the materials keep their natural warm colours (pale limestone, sand fabrics, white canopy), not grey. The lights inside the pavilion and under the canopy switched off.
Avoid: moving the camera, changing or moving anything except the light, changing the colour of any object, grey or desaturated look, overcast sky, dusk, pink or orange sky, glowing interior or cove light, sun in frame, people, text.
```

Fix edit (if lamps change colour): attach the morning result.
```
Make a small local edit to this photograph: change only the two bedside table lamps. Make both lamp shades and bases white opal glass, switched off — matte milky white, not glowing, not black. Keep the lamps' exact shape, size and position, and keep everything else in the photo exactly the same: camera, light, bed, bedding, bedside tables, rug, painting, walls, window, sea and sky.
Avoid: black or dark lamps, glowing lamps, moving anything, changing the light, text.
```

## Must have
- Room matches its place in `penthouse.jpg` (furniture, glass side, curved glass only in the master suite).
- Morning ↔ evening: difference overlay = light only (crossfade-safe).
- Materials readable at hotspot size; no text, brands, people.

## Reject if
- The style reference repeated, top-down / cutaway look.
- Cane / V-leg chairs, mustard upholstery, warped glass or furniture.
- Morning still with moved camera or changed objects.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-06 | Great room evening | `be2ddc5e` approved → `great-room.jpg`: sea glass on the left, dining for ten in the foreground, sofa group beyond, fluted limestone back wall with the linear fireplace on the right — matches `penthouse.jpg`; slat ceiling, evening light, no text, no cane chairs. `b5f199c1` rejected: copied the 2 BR living room (kitchen island, small dining, same window) and pasted the penthouse dining table in. |
| 2 | 2026-12-06 | Great room morning edit | `3fc65cd8`: pixel-aligned with evening (overlay: no ghosting, only light differs) — crossfade-safe. But reads as a grey overcast dawn: travertine and oak turn grey, fireplace still burning. Prompt revised (bright fresh sunny morning, natural warm material colours, lamps and fire off) → retry. Kept as fallback. |
| 3 | 2026-12-06 | Great room morning, revised prompt | `d15d39bf` approved → `great-room-morning.jpg`: anaglyph vs evening — no ghosting on furniture/edges, only the lamp glow differs (crossfade-safe). Bright light-blue sky, turquoise sea, warm travertine/oak, lamps and fireplace off. |
| 4 | 2026-12-06 | Master suite evening | `79230c46` approved → `master-suite.jpg`: smooth curved glass corner ahead, curved balcony slab, headboard on the solid back wall (right) with round bedside tables and glowing lamps, indigo rug, navy-and-sand painting, pale oak doors on the left — matches the cutaway geometry. Minor: painting partly behind the headboard (accepted). `19d17678` rejected: curved glass stands inside the room like a freestanding screen (floor continues outside), two paintings, extra floor lamp. |
| 5 | 2026-12-06 | Master suite morning (room-specific prompt: no fireplace, keep glass/painting/curtains, no pink sky) | `ff24c871`: pixel-aligned (no ghosting), bright light-blue sky, turquoise sea, warm materials, cove off. Defect: Flow replaced the white opal bedside lamps with black ones (object change, visible in crossfade) → local fix edit on `ff24c871`. |
| 6 | 2026-12-06 | Lamp fix edit on `ff24c871` | `5a1d08fc` approved → `master-suite-morning.jpg`: lamps white opal and unlit; rest unchanged (diff vs ff24c871 YAVG 3.0). Lamps ~20 % larger than in the evening still and the small stone object on the right table is gone — small at full-screen size, accepted. |
| 7 | 2026-12-06 | Chef's kitchen evening | `f6fb61e4` approved → `kitchen.jpg`: lit stone niche + twin black ovens on the back wall, white veined stone island with hob and bowl (as in the cutaway), four oak stools on the sea side, tall oak units, same slat ceiling as the great room, sea glass on the right. Deviation: niche wall seen straight ahead with the glass at the side (cutaway: glass opposite the niche) — like the 2 BR kitchen, accepted. Tiny unreadable badges on the ovens → soften in 0.16 if visible. `09597298` rejected: odd stepped island, only 2–3 stools under the overhang. |
| 8 | 2026-12-06 | Kitchen morning (room-specific prompt, "same colour" lock) | `5995eb68` approved → `kitchen-morning.jpg`: 50/50 overlay vs `kitchen.jpg` crisp, no doubling (diff YAVG 6.9 = light only); objects unchanged; light-blue sky, turquoise sea, warm oak and stone; niche and cove lights off. |
| 9 | 2026-12-06 | Terrace evening | `86969486` approved → `terrace.jpg`: thick white canopy with a rounded corner and a louvred insert (as in `master-hero`), glass pavilion with a lit lounge (bouclé sofas, indigo rug — same language as the great room), infinity pool with glass edge along the sea, limestone deck, two loungers with a stone side table, olive trees in stone planters; no text, no city. `8a397bc9` rejected: pool runs between two decks instead of along the sea edge, coastline with buildings on the horizon. |
| 10 | 2026-12-06 | Terrace morning (room-specific prompt) | `01b7b4ac` approved → `terrace-morning.jpg`: 50/50 overlay crisp, no doubling (diff YAVG 18 — mostly the large sky area changing colour); objects unchanged; light-blue sky, turquoise sea and pool, warm limestone; pavilion and canopy lights off. 0.13 closed. |
