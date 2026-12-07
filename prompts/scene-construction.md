# scene-construction — Block 3 "Rising since 2025."

| Field | Value |
|---|---|
| Status | approved — `stage-1.jpg` … `stage-5.jpg` + `master-hero.jpg` as stage 6 |
| Tool | Google Flow — image edit (Nano Banana Pro) |
| Mode | image edit of `master-hero.jpg`, one edit per stage (always from the master, not chained) |
| Aspect / size | 16:9, same as master |
| References | `assets-src/tower/master-hero.jpg` |
| Seed | — |
| Date | 2026-12-05 |
| Output | `assets-src/scenes/construction/stage-1.jpg … stage-5.jpg` (+ master-hero = stage 6) |

## Approach (changed from video)
Flow has no start/end-frame video mode and two-reference videos cut or invent buildings, so a video time-lapse between stages is not reliable. Instead: **6 stills from one locked camera** (5 edits of `master-hero.jpg` + the master itself). On the site, scroll drives a bottom-to-top mask wipe between consecutive stages (the building "grows"), with a slow push-in on top. Locked framing is what makes this work — every stage must keep camera, horizon, sea, beach, skyline and light identical to the master.

## Stages
| # | Year mark | What is on site |
|---|---|---|
| 1 | early 2025 | Fenced sandy plot, excavation pit, piling rigs, site cabins. No plaza, pools or palms on the plot. |
| 2 | mid 2025 | Foundation done; two-storey concrete podium frame with arch formwork; one tower crane erected; concrete core a few floors up. |
| 3 | late 2025 | Bare concrete structure ~10 floors, slab edges exposed, core rising above, crane taller, safety screens on top floors. |
| 4 | Q2 2026 | Structure topped out at full height with the roof slab; lower half has glass and limestone slabs installed, upper half bare concrete; crane at the top. |
| 5 | 2027 | Facade complete, crown canopy and pool edge installed, crane being dismantled; plaza is graded sand with first palms being planted. |
| 6 | Q4 2027 | `master-hero.jpg` (finished). |

## Prompt template (edit of `master-hero.jpg`)
Replace `<STAGE>` with the line for each stage below.
```
Edit this photograph. Keep the camera position, framing, lens, horizon, sky, sun position, light, sea, beach, background city skyline and the surrounding streets and palms outside the building plot exactly the same. Only change the building and its plot to show it under construction: <STAGE>. Realistic construction site, photorealistic, same golden morning light and colours as the original.
Avoid: changing the camera angle, changing the background, text, logos or brand names on cranes, hoardings and machinery, people close up, warped geometry.
```

### `<STAGE>` lines
1. `an early construction site: a fenced sandy plot with a deep excavation pit, two piling rigs, a few site cabins and stacked materials; no building yet, no plaza, no pools and no palms on the plot`
2. `the foundation is finished; a two-storey bare concrete podium frame with timber formwork for tall arches; a concrete core rising a few floors above it; one tall tower crane next to it; the plot around is bare sand with site fencing`
3. `a bare concrete tower structure about ten floors high with exposed curved slab edges, the concrete core rising above it, green safety screens on the top floors, a tall tower crane; the arched podium frame at the base; the plot is bare sand with site fencing`
4. `the concrete structure has reached its full height with the roof slab; the lower half of the tower already has its glass and pale limestone balcony slabs installed, the upper half is still bare concrete with safety screens; a tower crane at the top; site fencing around a sandy plot`
5. ~~sand plaza~~ → revised: building and plaza exactly as the original (finished); only a tower crane being dismantled next to the top (stage 4 already shows the finished plaza).

## Must have
- Identical framing across all stages (overlay check: horizon, beach line, skyline match within a few px).
- Building footprint and position match the master in every stage.
- Progress reads clearly from 1 → 6.

## Reject if
- Camera/horizon shifts, background changes, sea or skyline differ.
- Readable text/logos on cranes or hoardings.
- Structure taller than the finished tower or in a different position.

## Iterations
| # | Date | Change | Verdict |
|---|---|---|---|
| 1 | 2026-12-05 | 5 full-frame edits of master | Difference overlay vs master: `d3cd20da` (stage 3) and `6ace58ff` (stage 4) align perfectly → `stage-3.jpg`, `stage-4.jpg`. Stages 1, 2, 5 changed camera entirely → rejected, deleted. Fix: lasso-select building + plot only. Stage 5 revised to finished plaza + crane. Stage 4 top safety screens are yellow/blue — acceptable, could recolour to green later. |
| 2 | 2026-12-05 | No lasso in Flow → minimal-change prompts. Stage 5 from master ("same photograph, add crane") | `f5b361e6` aligns perfectly (only crane differs), no text on crane → `stage-5.jpg`. Stage 2 from stage-3, stage 1 from approved stage-2. |
| 3 | 2026-12-05 | Stage 2 from stage-3 | `a5e6947f` aligns with master (background identical); podium with arches + core + crane → `stage-2.jpg`. |
| 4 | 2026-12-05 | Stage 1 from stage-2, generic "few months earlier" prompt | Rejected: camera moved, logo banners on fence. |
| 5 | 2026-12-05 | Stage 1 as "small local edit": replace only podium+core, keep crane/fence/cabins, horizon pinned | Both variants aligned. `2ac52afb` (larger rigs, readable pit, no text) → `stage-1.jpg`; other deleted. Lesson: phrase edits as small local changes and list what must stay. |
