# floor-views — Block 7 Explorer, view from the floor (low / mid / high)

| Field | Value |
|---|---|
| Status | approved — low, mid, high |
| Tool | Google Flow — image (Nano Banana Pro) |
| Mode | image with `drone/end.jpg` as geography reference (not copied: diff vs end.jpg YAVG ≈ 40) |
| Aspect / size | 16:9, max resolution (2752×1536 ≥ 1920×1080) |
| References | `assets-src/scenes/drone/end.jpg` |
| Seed | — |
| Date | 2026-12-06 |
| Output | `assets-src/explorer/views/{low,mid,high}.jpg` |

## Purpose
Side panel of the unit level: "view from this floor" — low (floors 3–12), mid (13–24), high (25–26). The three images are compared with each other, so they share one viewpoint direction, one framing and one light; only the height changes, and the difference must be obvious at a glance. Evening / golden hour (Explorer time of day).

## Geography (from `tower-arrive/start-a.jpg`, `drone/end.jpg` and the drone video)
- One long, almost straight wide white beach; the tower stands right on it, resort pool and palm plaza at its foot.
- On one side of the tower, along the beach: the city skyline far away (a thin breakwater spit near it).
- On the other side, along the beach: first a green golf course behind a belt of palms, then a **rectangular marina** — a long straight stone breakwater parallel to the shore, straight piers, white yachts; low-rise villas inland.
- From a sea-facing balcony: skyline to the left, golf + marina to the right. A 24 mm frame cannot hold both → **look diagonally to the right along the beach toward the golf course and the marina** (the drone's view reversed): sea on the left, beach running into the distance, golf and marina on the right; skyline out of frame.

## Prompts

### High → `high.jpg` (attach `assets-src/scenes/drone/end.jpg` — geography only)
```
Photograph from the balcony of a penthouse at the top of a 26-storey beachfront tower, about 90 metres above the ground, at golden hour in the evening. This is the same coastline as the attached aerial photo, but seen from the tower itself, looking the opposite way: from the tower along the beach toward the golf course and the marina. Not an aerial photo — an eye-level camera standing on the balcony. In the lower left corner: the pale limestone floor of the balcony; a frameless glass balustrade with a thin brushed brass handrail runs diagonally across the bottom of the frame. Directly below: the tower's palm plaza with a curved resort pool by the beach. A long, almost straight wide white sand beach runs from below the tower into the distance; the calm turquoise sea on the left up to a clean horizon. To the right of the beach, behind a belt of palms: the green golf course with bunkers, exactly as in the attached photo; beyond it, at the shore, the rectangular marina with a long straight stone breakwater parallel to the beach, straight piers and white yachts; low-rise villas and greenery inland on the right. Seen from high above, everything small and clear. Warm low evening sunlight, a warm sky fading to soft blue above. Photorealistic architectural photography, 24 mm lens, horizon straight, natural colours, high detail.
Avoid: repeating the attached aerial view, the tower itself in frame, round or curved marina, deep bay, city skyline in front, text, logos, signage, people close up, other towers close by, interior of the apartment, furniture, warped balustrade, lens flare, sun in frame, oversaturation, tilt-shift, CGI look.
```

### Mid → `mid.jpg` (attach `assets-src/scenes/drone/end.jpg` — geography only)
```
Photograph from the balcony of an apartment in the middle of a 26-storey beachfront tower, about 50 metres above the ground, at golden hour in the evening. This is the same coastline as the attached aerial photo, but seen from the tower itself, looking the opposite way: from the tower along the beach toward the golf course and the marina. Not an aerial photo — an eye-level camera standing on the balcony. In the lower left corner: the pale limestone floor of the balcony; a frameless glass balustrade with a thin brushed brass handrail runs diagonally across the bottom of the frame. Below, well above the palm tops but not far: the tower's curved resort pool with sun loungers among palms. A long, almost straight wide white sand beach runs from below the tower into the distance; the calm turquoise sea on the left up to a clean horizon in the upper third of the frame. To the right of the beach, behind a belt of palms: the green golf course with bunkers, clearly visible; beyond it, at the shore, the rectangular marina with a long straight stone breakwater and white yachts, seen at a low angle near the horizon. Warm low evening sunlight, a warm sky fading to soft blue above. Photorealistic architectural photography, 24 mm lens, horizon straight, natural colours, high detail.
Avoid: repeating the attached aerial view, view from very high, the tower itself or its walls in frame, round or curved marina, deep bay, text, logos, signage, people close up, other towers close by, interior of the apartment, furniture, warped balustrade, lens flare, sun in frame, oversaturation, tilt-shift, CGI look.
```

### Low → `low.jpg` (attach `assets-src/scenes/drone/end.jpg` — geography only)
```
Photograph from the balcony of an apartment on a low floor of a beachfront tower, about 20 metres above the ground, just above the tops of the palms, at golden hour in the evening. This is the same coastline as the attached aerial photo, but seen from the tower itself, looking the opposite way: from the tower along the beach toward the golf course and the marina. Not an aerial photo — an eye-level camera standing on the balcony. In the lower left corner: the pale limestone floor of the balcony; a frameless glass balustrade with a thin brushed brass handrail runs diagonally across the bottom of the frame. Close below: palm crowns right under the balcony and the tower's curved resort pool with sun loungers, large and detailed. A wide white sand beach runs from below the tower into the distance; the calm turquoise sea on the left, close and large, the horizon in the middle of the frame. To the right, behind a belt of tall palms: only glimpses of the green golf course; the marina far along the beach is just a thin line of breakwater and a few yacht masts on the horizon. Warm low evening sunlight, a warm sky fading to soft blue above. Photorealistic architectural photography, 24 mm lens, horizon straight, natural colours, high detail.
Avoid: repeating the attached aerial view, view from high above, the tower itself in frame, round or curved marina, deep bay, text, logos, signage, people close up, other towers close by, interior of the apartment, furniture, warped balustrade, lens flare, sun in frame, oversaturation, tilt-shift, CGI look.
```

## Must have
- Same direction of view and framing in all three; balcony edge + balustrade in the same place.
- Height difference obvious: low = palms and pool close below; mid = beach and coast laid out; high = wide coast, sea dominant.
- Geography as in the drone scene: golf + marina to the right, skyline to the left.
- Evening golden light, same in all three.

## Reject if
- Different direction or coastline between the three; skyline on the wrong side.
- Mid / low copies `high.jpg` without a visible height change.
- Text, logos, recognisable landmarks up close; warped balustrade; interior in frame.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-06 | High, text only | `62b7bb76` approved → `high.jpg`: skyline far left, curved beach below left, marina with breakwater and golf course right — matches `end.jpg` geography; reads clearly high (wide coast, sea dominant); golden light from the left, no sun in frame, no text. Balustrade runs diagonally with the balcony floor bottom-left (keep in mid/low). `ec800932` rejected: lower-looking (reads as mid), crowded beach with people and cars, neighbouring wall at the left edge. |
| 2 | 2026-12-06 | Mid with `high.jpg` as reference | `0bece009` rejected: the ground (palms, golf, marina) is pixel-identical to `high.jpg`, only the sky is stretched and the horizon pushed down — no real height change. Mid / low rewritten as text-only prompts that describe the high framing (diagonal balustrade, balcony floor lower left). |
| 3 | 2026-12-06 | Geography check vs drone folder (user) | `high.jpg` (62b7bb76) **does not match** the established coast: deep curved bay instead of the straight beach, round crescent marina instead of the rectangular one, golf in a palm forest right under the tower, no resort pool plaza. Geography section rewritten from `start-a.jpg` / `end.jpg` / drone video; high regenerated looking along the beach toward golf + marina, with `end.jpg` as reference. Mid / low prompts to be rewritten after the new high. |
| 4 | 2026-12-06 | High redo with `end.jpg` as reference | Not copied (diff vs end.jpg ≈ 40). `1ca091db` approved → `high.jpg` (replaces 62b7bb76): straight beach, resort pool below, golf with bunkers behind palms, rectangular marina with a long straight breakwater — matches the drone; reads clearly high. Low-rise podium roofs lower right — accepted. `bdf6139c`: same geography but reads lower, own tower wall at the left → kept as the mid candidate. |
| 5 | 2026-12-06 | Low with `end.jpg` as reference | `1e38bd5b` approved → `low.jpg`: balcony floor lower left as in high, palm crowns and the resort pool close below, wide beach, golf in glimpses on the right, marina only a breakwater line with masts on the horizon — clearly low. `dd26e510` rejected: mirrored framing (balcony floor lower right, slab overhead). Mid candidate `bdf6139c` no longer in the folder → mid prompt written (50 m). |
| 6 | 2026-12-06 | Mid with `end.jpg` as reference | `4f23d223` approved → `mid.jpg`: same framing as high/low (balcony floor lower left), single curved pool below, golf clearly visible, marina low near the horizon — sits between high and low. `5471966e` rejected: odd double pool, frosted panel at the left edge. 0.14 closed. |
