# Asset checklist

Originals go to `assets-src/` (not deployed). Processed web files go to `public/assets/` in task 0.16.
Status: ☐ todo · ◐ in progress · ☑ approved

| Task | Asset | Output (`assets-src/…`) | Target | Prompt file | Status |
|---|---|---|---|---|---|
| 0.2 | Tower master — hero 3/4 | `tower/master-hero.*` | 16:9, ≥2560 px | `tower-master.md` | ☑ |
| 0.2 | Tower master — elevation ref | `tower/master-elevation.*` | 16:9 or 9:16 | `tower-master.md` | ☑ |
| 0.3 | Interior style master | `style/interior-master.*` | 16:9, ≥2560 px | `style-interior.md` | ☑ |
| 0.4 | Scene tower-arrive | `scenes/tower-arrive/` | video 16:9, 6–10 s | `scene-tower-arrive.md` | ☑ |
| 0.5 | Scene drone | `scenes/drone/` | video 16:9, 6–10 s | `scene-drone.md` | ☑ |
| 0.6 | Scene construction (5 stage stills + master) | `scenes/construction/stage-1..5.jpg` | 16:9 stills | `scene-construction.md` | ☑ |
| 0.7 | Scene lobby | `scenes/lobby/` | video 16:9, 6–10 s | `scene-lobby.md` | ☑ |
| 0.8 | Scene day-night (dusk, blue hour, night stills) | `scenes/day-night/` | 16:9 stills | `scene-day-night.md` | ☑ |
| 0.9 | Explorer tower photo (evening, near-frontal) | `explorer/tower/tower-evening.*` | ≥2560×1440 | `explorer-tower.md` | ☑ |
| 0.10 | 2D plans ×4 (+ penthouse roof) (SVG, by Claude) | `explorer/plans/{1br,2br,3br,penthouse-l1,penthouse-l2}.svg` | SVG | `scripts/gen-plans.py` | ☑ |
| 0.11 | Unit cutaways ×4 | `explorer/units/{1br,2br,3br,penthouse}.*` | 16:9, 2752×1536 | `units-cutaway.md` | ☑ |
| 0.12 | 2 BR rooms ×3 (living, kitchen, master-bedroom) | `explorer/rooms/2br/` | ≥2560×1440 | `rooms-2br.md` | ☑ |
| 0.13 | Penthouse rooms ×4 evening + ×4 morning | `explorer/rooms/penthouse/` | ≥2560×1440 | `rooms-penthouse.md` | ☑ |
| 0.14 | Floor views ×3 (low, mid, high) | `explorer/views/` | ≥1920×1080 | `floor-views.md` | ☑ |
| 0.15 | Amenities overview + 5 zones | `explorer/amenities/` | start-a size / 1600×1200 | `amenities.md` | ☑ |
| 0.16 | Frames + compression + thumbnails | `public/assets/…` | see spec → Assets | — | ☐ |
