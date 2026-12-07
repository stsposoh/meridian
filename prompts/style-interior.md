# style-interior — interior style master

| Field | Value |
|---|---|
| Status | approved — `interior-master.jpg` (former alt `c78cc1cd`) |
| Tool | Google Flow — image (Nano Banana Pro) |
| Mode | text-to-image (+ optional reference: `assets-src/tower/master-hero.jpg` for the facade seen through the glass) |
| Aspect / size | 16:9, max resolution |
| References | `assets-src/tower/master-hero.jpg` (optional) |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/style/interior-master.*` |

## Purpose
Root reference for every interior: lobby (0.7), unit cutaways (0.11), room photos (0.12–0.13), amenities (0.15). Fixes materials, palette, furniture language and light. Shown on site as the penthouse Great room, so it should be usable as a final image too.

## Material list (fixed once approved)
- **Floor:** large-format honed travertine, warm ivory, matte, subtle veining.
- **Walls:** lime plaster, salt-white with soft mottling; one feature wall in fluted pale limestone.
- **Wood:** pale white oak — ceiling slats in key rooms, cabinetry, door frames.
- **Metal:** brushed brass, used sparingly (fixtures, thin profiles) — echoes the facade fins.
- **Textiles:** natural linen, wool bouclé in sand tones; one deep indigo accent per room (rug, cushion or throw) — ties to the site's Night color.
- **Glass:** floor-to-ceiling, ceiling height 3.2 m; outside — the tower's curved limestone balcony slab with frameless glass balustrade, then sea and sky.
- **Furniture:** low, generous, softly rounded, architectural; few objects; no clutter.
- **Light:** natural late-afternoon sun entering low across the floor; warm concealed cove lighting in ceiling recesses, on but subtle.

## Prompt
```
Interior photograph of the great room of a luxury penthouse on a Dubai beachfront tower, late afternoon. Floor-to-ceiling glass along the whole wall, ceiling height 3.2 metres; outside, a curved pale limestone balcony slab with a frameless glass balustrade, then a calm turquoise sea and a soft sky. Floor of large-format honed ivory travertine. Walls in salt-white lime plaster; one wall of fluted pale limestone. Ceiling with pale white oak slats and a concealed warm cove light. Low, generous, softly rounded sofa in sand-coloured linen, a sculptural travertine coffee table, a pair of oak lounge chairs, a single deep indigo wool rug. Thin brushed brass details on a floor lamp. Few objects, no clutter. Warm low sunlight falls across the floor in long soft shapes. Quiet luxury, architectural interior photography, 24 mm lens at eye height, vertical lines straight, natural colours, photorealistic, high detail.
Avoid: text, logos, artwork with readable text, people, clutter, chandeliers, gold overload, glossy marble, oversaturated colours, curved or warped walls and windows, floating furniture, CGI look.
```

## Must have
- All materials from the list are readable.
- Sea visible through glass; curved balcony slab edge visible (links interior to the tower facade).
- Straight verticals; furniture sits on the floor with correct contact shadows.

## Reject if
- Generic "luxury" look: glossy marble, gold, chandeliers.
- Warped window frames, melting furniture, impossible geometry.
- Readable text or brands anywhere.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-05 | Prompt as written, 2 variants | `69ae146f` → master: photographic, golden low sun, curved slab outside; minor odd curved form outside right of the sliding door (fix with lasso if this image is used on site). `c78cc1cd` → alt: cleanest material read (fluted wall, slats, travertine) but render-like; chairs are a famous design replica — avoid in later prompts. |
| 2 | 2026-12-05 | User review | Former master `69ae146f` rejected: balcony slab outside waves upward (facade slabs are flat, curved only in plan) + odd curved form. Former alt `c78cc1cd` promoted to `interior-master.jpg` (correct flat curved slab). Mitigations in later prompts: ask for photographic (not render) look; no famous design chairs. |
