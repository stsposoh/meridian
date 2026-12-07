# scene-tower-arrive — Block 1 hero scene

| Field | Value |
|---|---|
| Status | approved — `tower-arrive-720.mp4` (720p is the Flow plan max; upscale later only if needed) |
| Tool | Google Flow — image (Nano Banana Pro) → video (Veo) |
| Mode | step 1: image with refs · step 2: frames-to-video (start + end frame) |
| Aspect / size | 16:9, max resolution; video 8 s, no audio needed |
| References | `assets-src/tower/master-hero.jpg`, `assets-src/tower/master-elevation.jpg` |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/scenes/tower-arrive/start.*`, `assets-src/scenes/tower-arrive/tower-arrive.mp4` |

## Purpose
Scroll-scrubbed hero (Block 1, early morning). Camera comes down from the sky and arcs around the tower, landing exactly on the master-hero framing. Copy sits bottom-left and a big numeral right — keep the lower-left and right thirds calm (sky/sand, no busy detail).

Idea: **end frame = `master-hero.jpg`** itself, so the tower in the last frames is the approved one; the model only has to invent the approach.

## Step 1 — start frame (image)
Refs: `master-hero.jpg` + `master-elevation.jpg`.
```
High aerial photograph of the same tower from the reference images, seen from far above and slightly to the left of the tower, camera about 300 m high looking down at roughly 50 degrees. Same building exactly: rounded stadium-shaped plan, pale limestone balcony slabs on every floor, brass-toned vertical fins, rooftop with glass pavilion, infinity pool and curved pergola canopy clearly visible from above, two-storey arched podium with reflecting pools and palm plaza. Dubai beachfront: white sand, turquoise shallow sea, date palms; city faint in morning haze. Early morning golden light, sun low on the left, long soft shadows towards the right. Same colours and light as the reference. Photorealistic aerial photography, high detail.
Avoid: different building, extra towers in the foreground, text, logos, cars, people, cranes, tilt-shift, oversaturation.
```

## Step 2 — video (frames-to-video)
Start frame: `start.*` from step 1 · End frame: `master-hero.jpg`.
```
One continuous drone shot, no cuts. The camera slowly descends from high above the tower and glides in a smooth arc around it to the left, lowering to about 30 m height, ending on a three-quarter view of the whole tower with sky above. Constant slow speed, no shaking, no zoom jumps. The building stays exactly the same throughout: same number of floors, same balconies, fins, rooftop and arched podium; floor lines stay straight and do not morph. Early morning golden light, sun low on the left, gentle sea movement, palms barely moving. Photorealistic aerial cinematography.
Avoid: cuts, morphing architecture, floors appearing or disappearing, camera shake, birds, people, cars, text.
```

## Must have
- Single continuous move; the last ~1 s visually lands on the master-hero framing.
- Tower identical to masters in every frame (pause and check start / middle / end).
- Smooth, constant camera speed (scrubbing reveals any jitter).

## Reject if
- Architecture morphs mid-shot (floors sliding, crown changing, podium melting).
- Hard cut, speed jumps, flicker.
- Busy detail where copy sits (lower-left, right third) throughout the last half.

## Step 2b — video via two reference images (Flow has no start/end-frame mode)
Attach **image 1 = `start-a.jpg`** (or `start-b.jpg`), **image 2 = `master-hero.jpg`**, in this order. The model doesn't see file names, so the prompt identifies the images by order and content.
```
Use the two reference images as the first and the last frame of one continuous drone shot. The video starts exactly on image 1: a high aerial view looking down at the tower, rooftop pool and canopy visible, land on the left, sea on the right. The video ends exactly on image 2: a lower three-quarter view of the same tower from about 30 m height, whole tower in frame with sky above, palms and sand in the foreground. Between them, the camera slowly and smoothly descends and glides forward, with a gentle arc, at a constant slow speed. No cuts, no shaking, no zoom jumps. The building stays exactly the same throughout: same number of floors, same curved balcony slabs, brass fins, rooftop canopy and arched podium; floor lines stay straight and never morph. Early morning golden light, sun low on the left, gentle sea movement, palms barely moving. Photorealistic aerial cinematography.
Avoid: cuts, morphing architecture, floors appearing or disappearing, a different building, camera shake, birds, people, cars, text.
```

## If frames-to-video is not available / fails
- Fall back to image-to-video from `master-hero.jpg` with a "camera pulls up and back" move, then reverse the clip in post (we play it by scroll anyway).

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-05 | Step 1, 2 variants | `start-a.jpg` (55ca4763): lower/closer, crown + curved canopy match master-hero best → primary start. `start-b.jpg` (0ba30070): higher, roof fully visible, more dramatic, but crown is boxier (morph risk), canopy visually merges with the breakwater line, small painted text "13 0" on sand bottom-left → backup. Try video with both. |
| 2 | 2026-12-05 | Step 2b with start-a + master-hero | 1280×720, 24 fps, 190 frames, 7.9 s. Tower stable (crown/podium consistent), no cuts, max scene score 0.022 — smooth. Gentle descent, little orbit. Approved; needs 1080p. Saved as `tower-arrive-720.mp4`. |
