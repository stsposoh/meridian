# scene-lobby — Block 4 "Welcome to Meridian"

| Field | Value |
|---|---|
| Status | approved — `lobby-720.mp4`, **use frames 0–110 only** |
| Tool | Google Flow — image (Nano Banana Pro) → video (Veo, literal start frame) |
| Mode | step 1: image with refs · step 2: animate image as starting frame (single image) |
| Aspect / size | 16:9; video 720p (plan max) |
| References | `assets-src/style/interior-master.jpg` |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/scenes/lobby/start.jpg`, `assets-src/scenes/lobby/lobby-720.mp4` |

## Purpose
Block 4, noon. Entered through an arch-mask reveal; scroll drives a slow push-in. Copy "Welcome to Meridian" + one line about the 24/7 concierge sits bottom-left → keep the lower-left third calm (floor, shadow), no busy objects there.

Lobby = inside the two-storey arched limestone podium seen on the tower: double-height space, tall slender arches along the glass façade, noon sun casting hard arch-shaped shadows across the floor — that shadow pattern is the hero of the shot.

## Step 1 — start frame (image)
Ref: `interior-master.jpg` (materials, palette).
```
Interior photograph of the double-height entrance lobby of a luxury residential tower on a Dubai beachfront, noon. Along the left side, a colonnade of tall slender limestone arches with floor-to-ceiling glass between them; strong midday sun streams through and casts sharp arch-shaped shadows and bright light shapes across a large-format honed ivory travertine floor. Walls of fluted pale limestone, a ceiling of pale white oak slats with a concealed warm cove light. In the depth of the space, a monolithic travertine concierge desk with a thin brushed brass edge, a low sculptural sand-coloured linen bench, one large olive tree in a stone planter. Calm, almost empty, few objects. The same materials, colours and quiet luxury mood as the reference image, but shot as a real photograph with natural light falloff and subtle imperfections, not a 3D render. Camera at eye height in the centre of the lobby looking towards the concierge desk, 24 mm lens, vertical lines straight. Architectural interior photography, photorealistic, high detail.
Avoid: people, text, logos, signage, artwork with readable text, chandeliers, glossy marble, gold overload, clutter, warped arches, curved verticals, CGI look.
```

## Step 2 — video (single image as literal start frame)
Attach only `start.jpg`, choose "animate image as starting frame".
```
Animate this interior photograph as one continuous shot, no cuts. The video starts exactly on this frame. The camera glides very slowly and smoothly straight forward along the centre of the lobby towards the concierge desk, at eye height, constant speed. The arch-shaped sun shadows on the floor stay still, only a very subtle shimmer of light; the olive tree leaves barely move. The architecture stays exactly the same: arches, columns, ceiling slats and desk keep their shape and do not morph. No people. Photorealistic interior cinematography.
Avoid: cuts, camera rotation, zoom jumps, shaking, people appearing, morphing arches, new objects, text, logos.
```

## Must have
- Hard arch-shaped noon shadows on the floor (the signature of the shot).
- Arches match the tower podium (tall, slender, limestone).
- Lower-left third calm for copy.
- Video: straight slow dolly, no cuts, geometry stable.

## Reject if
- Generic hotel lobby look (chandeliers, glossy marble, gold).
- Warped arches/columns; people; readable text.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-05 | Step 1, 2 variants | `5819b695` picked (long arcade, clear arch shadows) but both showed a high-floor view with balcony — wrong for a ground-floor lobby. |
| 2 | 2026-12-05 | Small local edit: only the view through windows → ground-level plaza, pools, palms, sea | `a5b33b58`: difference overlay shows interior untouched, only exterior changed → `start.jpg`. Originals deleted. |
| 3 | 2026-12-05 | Step 2, start.jpg as literal start frame | 720p, 190 fr, smooth (max scene 0.0195), no cuts. Second half degrades: right fluted wall turns into scratchy flat stone, white specks on walls, bench fabric → stone. First ~110 frames clean → approved with trim 0–110 (≈4.6 s, enough for 150 vh pin). |
