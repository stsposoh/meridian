# scene-drone — Block 2 location scene

| Field | Value |
|---|---|
| Status | approved — `drone-720.mp4` (single-image animation of `end.jpg`) |
| Tool | Google Flow — image (Nano Banana Pro) → video (Veo) |
| Mode | step 1: image with refs · step 2: video with two reference images (first / last) |
| Aspect / size | 16:9; video max length, 1080p download |
| References | `assets-src/tower/master-hero.jpg`, `assets-src/scenes/tower-arrive/start-a.jpg` |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/scenes/drone/end.*`, `assets-src/scenes/drone/drone.mp4` |

## Purpose
Block 2 "Where the city meets the coast." The drone leaves the tower and flies along the coast. Hotspots are pinned to objects while they are in frame: **Beach (2 min), Marina (5 min), Golf club (8 min)**. Business district (12 min) = the distant skyline; Airport (25 min) has no object — shown as a direction label at the frame edge. So the flight must clearly pass: beach → marina with yachts → golf course by the sea, skyline visible on the horizon.

Geography (keep in all later shots, incl. floor views 0.14), as in `end.jpg`: looking along the coast toward the tower, land on the left and sea on the right; the golf course and the marina lie on one side of the tower, the city skyline on the other side, beyond it. From a sea-facing balcony: golf + marina to the right, skyline to the left.

## Step 1 — end frame (image)
Refs: `master-hero.jpg` (tower look), `start-a.jpg` (coastline and light).
```
Aerial drone photograph along the same Dubai coastline as the reference images, morning, clear sky, soft warm sunlight. Camera about 120 m high, looking forward along the coast. In the foreground, a small marina with white yachts moored along curved stone piers; just beyond it, a green seaside golf course with fairways, bunkers and palm groves running along the beach; on the right, a calm turquoise sea with a long white sand beach. On the horizon, a distant city skyline in light haze. The tower from the reference images is visible small in the far left background, recognisable by its curved balcony slabs and rooftop canopy. Photorealistic aerial photography, natural colours, high detail.
Avoid: text, logos, signage, readable boat names, famous landmarks in focus, people close up, cars in focus, tilt-shift, oversaturation, warped geometry.
```

## Step 2 — video (two reference images)
Attach **image 1 = `assets-src/scenes/tower-arrive/start-a.jpg`**, **image 2 = `assets-src/scenes/drone/end.jpg`**, in this order.
Note: in `end.jpg` the camera looks back at the tower from further along the coast (marina in the foreground, tower + skyline behind) → the move is a **pull-back**, not a fly-past.
```
Use the two reference images as the first and the last frame of one continuous drone shot. The video starts exactly on image 1: a close aerial view of the tower, land on the left, sea on the right. The camera then flies smoothly backwards and upwards along the coastline, away from the tower, while always keeping the tower in view. As it retreats, the long white beach, then the green golf course with palm groves, and finally the marina with white yachts slide into view beneath the camera. The video ends exactly on image 2: the marina in the foreground, the golf course and beach beyond it, the tower small on the left and the city skyline on the horizon. Smooth, constant speed, no cuts, no shaking, no zoom jumps. Morning light, calm sea with small waves, palms barely moving. Photorealistic aerial cinematography.
Avoid: cuts, morphing buildings, the tower changing shape, sudden speed changes, camera shake, birds, text, logos.
```

## Must have
- Beach, marina and golf course each stay in frame long enough (≥ 1.5 s) to anchor a hotspot.
- Smooth constant speed; one continuous shot.
- Coast orientation consistent with the tower scenes (sea on the right).

## Reject if
- Readable text / logos / boat names; real landmark recognisable up close.
- Buildings morphing; jitter; hard cut.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-05 | Step 1, 2 variants | `4846d99f` → `end.jpg` (user pick, larger marina): marina / golf / beach / skyline all clear, tower left background. Round-marina variant deleted. Step 2 rewritten as pull-back to match the end-frame viewpoint. |
| 2 | 2026-12-05 | Two-ref video (start-a + end) | Rejected: hard cut, second half from another viewpoint. |
| 3 | 2026-12-05 | end.jpg only, fly to tower | Rejected: invented two extra towers. |
| 4 | 2026-12-05 | end.jpg as literal start frame, short forward move over marina → golf, tower stays background | Approved: 720p, 190 fr, 7.9 s, max scene score 0.029, no cuts. Marina in frame ~0–5 s, golf + beach + tower + skyline throughout. Only low-rise buildings appear on the left edge. |
