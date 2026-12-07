# explorer-tower — Block 6 Explorer, tower level

| Field | Value |
|---|---|
| Status | approved |
| Tool | Google Flow — image edit (Nano Banana Pro) |
| Mode | small local edit of `master-elevation.jpg` (light only) |
| Aspect / size | 16:9, same as master (2752×1536 ≥ 2560×1440) |
| References | `assets-src/tower/master-elevation.jpg` |
| Seed | — |
| Date | 2026-12-06 |
| Output | `assets-src/explorer/tower/tower-evening.jpg` |

## Purpose
Full-screen background of the Explorer tower level. 26 floor masks (SVG) are generated from the facade's corners in `tower-geometry.js`, so the photo must stay near-frontal with straight, evenly spaced floor bands — that is why we edit the elevation master instead of generating a new view. Evening / golden hour per the time-of-day map. The site darkens it slightly under the UI; the active floor is highlighted in `--c-sun`, so the facade itself should read calm, not busy.

## Prompt (attach `master-elevation.jpg`)
```
Make a small local edit to this photograph, not a new photo: the same scene at golden hour, shortly before sunset. Keep the camera, framing, lens, tower, every balcony slab, the podium arches, the roof, palms, beach, sea and sky area exactly the same, in the same place and at the same size. Change only the light: warm low evening sun from the left, a soft warm glow on the limestone slabs and brass fins, the sky warm amber near the horizon fading to soft blue above, the sea calm and darker. A few scattered windows are warmly lit from inside. Crisp, straight horizontal floor bands. Photorealistic architectural photography.
Avoid: moving or tilting the camera, perspective change, changing the tower or the number of floors, merging or bending slabs, lens flare, sun in frame, people, text, logos, heavy shadows across the facade.
```

### Fallback (if the tower geometry drifts)
Same prompt, add after the first sentence:
```
This is a technical elevation view: the facade must stay exactly frontal and every floor line must stay at the same height as in the original.
```

## Must have
- Difference overlay vs `master-elevation.jpg`: light only; slab edges, roof and podium align.
- 26 floors countable (2 podium + 23 typical + roof pavilion), bands straight and evenly spaced.
- Facade evenly lit — no hard shadow or glare covering some floors (masks must read on every floor).
- Warm evening light, few lit windows (not night).

## Reject if
- Camera, perspective or floor count changed; slabs bent or merged.
- Sun/flare over the tower, strong reflections that hide floor lines.
- Readable text/logos, people.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-06 | Main prompt, one variant | `28d7317e` accepted → `tower-evening.jpg`. 50/50 overlay vs master-elevation: pixel-aligned (slabs, roof, arches), floor pitch ≈ 49 px, 26 floors. Even warm light on the facade, amber → blue sky, ~15 lit windows, no flare/text. |
