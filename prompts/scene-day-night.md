# scene-day-night — Block 10 "See it at night."

| Field | Value |
|---|---|
| Status | approved |
| Tool | Google Flow — image edit (Nano Banana Pro) |
| Mode | small local edits of `master-hero.jpg`, one per stage (always from the master) |
| Aspect / size | 16:9, same as master |
| References | `assets-src/tower/master-hero.jpg` |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/scenes/day-night/dusk.jpg`, `blue-hour.jpg`, `night.jpg` (+ master-hero = day) |

## Approach
Same technique as `construction`: locked-camera stills edited from the master, crossfaded by scroll (0–70 % of the pin), with windows lighting up progressively stage by stage. Robust to the camera drift / morphing seen in generated videos, and reuses the construction code. Lesson from construction: phrase each edit as a **small local change** and list what must stay.

| Stage | Sky / light | Windows |
|---|---|---|
| day | `master-hero.jpg` as is | none lit |
| dusk | sun just below the horizon, warm orange-pink afterglow, soft shadows gone | a few scattered windows warmly lit; podium arches start to glow |
| blue hour | deep blue sky, last warm band on the horizon, sea darker | about half the windows warmly lit; podium arches, reflecting pools and rooftop pool glowing |
| night | dark navy sky, city skyline lights on the horizon | most windows warmly lit, rooftop pavilion glowing, palms uplit, pools lit |

## Prompts (attach `master-hero.jpg` each time)

### dusk → `dusk.jpg`
```
Make a small local edit to this photograph, not a new photo: the same scene about twenty minutes after sunset. Keep the camera, framing, tower, plaza, palms, beach, sea and skyline exactly the same, in the same place and at the same size. Change only the light: the sun has just set below the horizon, the sky has a soft orange-pink afterglow, no hard shadows. A few scattered windows of the tower are lit with warm light, and the arches of the podium start to glow softly. Photorealistic.
Avoid: moving the camera, changing the tower or the surroundings, people, text, logos, lens flare.
```

### blue hour → `blue-hour.jpg`
```
Make a small local edit to this photograph, not a new photo: the same scene at blue hour, about forty minutes after sunset. Keep the camera, framing, tower, plaza, palms, beach, sea and skyline exactly the same, in the same place and at the same size. Change only the light: a deep blue sky with a thin warm band on the horizon, the sea darker and calm. About half of the tower windows are lit with warm light, the podium arches glow warmly, the reflecting pools and the rooftop pool are softly lit. Photorealistic.
Avoid: moving the camera, changing the tower or the surroundings, people, text, logos, lens flare.
```

### night → `night.jpg`
```
Make a small local edit to this photograph, not a new photo: the same scene at night. Keep the camera, framing, tower, plaza, palms, beach, sea and skyline exactly the same, in the same place and at the same size. Change only the light: a dark navy night sky, the distant city skyline lit up on the horizon. Most of the tower windows are lit with warm light, the rooftop glass pavilion glows, the podium arches glow, palms are gently uplit, the reflecting pools and the rooftop pool are lit. Calm, elegant, not overexposed. Photorealistic night architectural photography.
Avoid: moving the camera, changing the tower or the surroundings, fireworks, neon colours, people, text, logos, lens flare, stars.
```

## Must have
- Difference overlay vs master: only light changes, geometry identical.
- Lit-window count grows dusk → blue hour → night.
- Warm window light (not white/blue), no neon.

## Reject if
- Camera or tower shape changed; new buildings; readable text/logos.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-06 | dusk / blue hour / night, one edit each from master-hero | All three accepted. 50/50 overlay vs master: no ghosting on crown, slabs, palms — light only. Lit windows grow few → ~half → most; warm light; cyan only on pool water (OK). → `dusk.jpg`, `blue-hour.jpg`, `night.jpg` |
