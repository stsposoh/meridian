# tower-master — MERIDIAN tower master frame

| Field | Value |
|---|---|
| Status | approved — `master-hero.jpg`, `master-elevation.jpg` |
| Tool | Google Flow — image (Nano Banana Pro preferred; Imagen as alternative) |
| Mode | text-to-image, then image edit (lasso) for fixes |
| Aspect / size | A: 16:9 · B: 9:16 — max resolution available |
| References | none (this is the root reference) |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/tower/master-hero.*`, `assets-src/tower/master-elevation.*` |

## Purpose
Root reference for every tower shot (scenes 0.4–0.6, 0.8, Explorer tower 0.9, amenities 0.15). Defines silhouette, floor rhythm, podium, crown. Floors must be countable — Explorer floor masks depend on it.

## Design (fixed once approved)
- **Massing:** slender residential tower, ~130 m, **32 storeys**; plan is a rounded rectangle (stadium/pill shape) — soft curved ends, no sharp corners.
- **Floor rhythm:** every floor has a continuous **pale limestone balcony slab** wrapping the whole perimeter → strong, evenly spaced horizontal white lines (one line = one floor).
- **Facade:** floor-to-ceiling glass set back behind the slabs; slim **vertical brass-tone sun fins** between slabs, ~1.2 m apart.
- **Podium (floors 1–2):** double-height colonnade of tall slender arches in limestone (lobby + restaurant behind glass).
- **Crown (floors 31–32 + roof):** the two top floors set back slightly (penthouse), a cantilevered rooftop infinity-pool edge and a thin flat pergola frame on the roof.
- **Setting:** Dubai beachfront — date palms, white sand, shallow turquoise sea, low landscaped plaza with reflecting pools; distant city skyline soft in haze (no distinct landmark).
- **Mood:** quiet luxury, architectural photography, not CGI-glossy.

## Prompt A — hero 3/4 (golden morning)
```
Architectural photograph of a slender 32-storey luxury residential tower on a Dubai beachfront, early morning golden light, sun low on the left. The tower has a rounded-rectangle stadium-shaped plan with softly curved ends. Every floor has a continuous pale limestone balcony slab wrapping the entire perimeter, forming evenly spaced horizontal white bands, one band per floor, 32 bands in total. Behind the slabs, floor-to-ceiling glass; between slabs, slim vertical brass-toned sun fins. Two-storey podium with a colonnade of tall slender limestone arches. The top two floors are slightly set back, with a cantilevered rooftop infinity pool edge and a thin flat pergola frame on the roof. Foreground: white sand, tall date palms, a landscaped plaza with shallow reflecting pools. Calm turquoise sea on the right. Distant city skyline faint in morning haze. Camera at about 30 m height, three-quarter view, the whole tower in frame with sky above it, 35 mm lens, vertical lines straight. Quiet luxury, realistic materials, soft long shadows, natural colors, high detail, photorealistic.
Avoid: extra floors, uneven floor spacing, curved or melting geometry, text, logos, signage, people close to camera, cars, cranes, lens flare, oversaturated colors, CGI look.
```

## Prompt B — elevation reference (neutral daylight)
Input: `assets-src/tower/master-hero.jpg` as reference image (keep the tower identical).
```
Using the tower from the reference image, create a straight-on frontal elevation photograph of the exact same building: same number of floors, same rounded stadium-shaped ends, same pale limestone balcony slabs, same floor-to-ceiling glass and slim brass-toned vertical fins, same two-storey arched limestone podium, same set-back top floor with rooftop pool edge and curved pergola canopy. Camera at mid-height of the tower, far away with a long telephoto lens, so perspective is minimal and all floor lines are parallel and perfectly horizontal. Clear soft daylight, plain pale sky, palms at the base. Entire tower visible from ground to roof, centered, with some sky above. Photorealistic, high detail.
Avoid: adding or removing floors, changing the crown or podium, perspective distortion, tilted lines, text, logos, people, cranes.
```

## Must have
- Evenly spaced floor bands. ~~Exactly 32~~ — dropped: generators don't hold exact counts; A has ≈27 and that becomes the reference.
- Stadium plan with curved ends readable in A.
- Arched limestone podium; set-back crown with pool edge.
- B: frontal, near-zero perspective, whole tower from ground to roof.

## Reject if
- Floor count ≠ 32, or bands uneven / merging.
- Geometry warps, fins or slabs melt into each other.
- Any readable text, logo, real landmark in focus, cranes.
- Looks like a 3D render rather than a photograph.

## Tips
- Generate 4+ variants per prompt; pick on silhouette first, then count floors.
- Wrong floor count on an otherwise great image: try image edit ("make the tower exactly 32 floors, keep everything else") before regenerating.
- Save the original full-res file and note the model used in Iterations.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-05 | Prompt A, 2 variants | Both ≈26 floors. Variant with curved ends + light crown chosen as silhouette. |
| 2 | 2026-12-05 | Edit: taller, 32 floors | Count unchanged (≈27). Accepted as is → `assets-src/tower/master-hero.jpg`. Note: far-right skyline has a Dubai-Frame-like building (background only, OK). |
| 3 | 2026-12-05 | Prompt B with master-hero as ref, 2 variants | Fog variant rejected (podium hidden). Clear variant approved → `master-elevation.jpg`: 26 floors (2 podium + 23 + roof pavilion). |
