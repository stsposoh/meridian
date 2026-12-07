# Task Tracker: MERIDIAN Residences demo
> Scroll-story demo site for a fictional Dubai tower + interactive Explorer (tower → unit → room). Spec: `docs/spec.md`.

Workflow for Phase 0: orchestrator writes a Flow brief in `prompts/<asset>.md` → user generates in Google Flow → orchestrator reviews against spec acceptance (consistency, no AI artifacts, no real brands) → approve or iterate. Approved files go to `assets-src/` (originals, not deployed).

## Phase 0: Assets (orchestrator + user, no code)
- [x] 0.1 — Asset pipeline setup: `prompts/` template, `assets-src/` layout, asset checklist | Deps: none | Files: `prompts/_template.md`, `prompts/_checklist.md`, `assets-src/`
  - AC: template has fields tool / prompt / refs / seed / date / status; checklist lists every asset from spec → Assets with target size.
- [x] 0.2 — **Tower master frame** (exterior, frontal-ish, 32 floors, golden morning light, Dubai coast) | Deps: 0.1
  - AC: floors countable = 32; silhouette, crown, facade rhythm and podium approved by user; becomes reference for all tower shots. | Files: `assets-src/tower/master-hero.jpg`, `master-elevation.jpg` (26 floors; 32 dropped)
- [x] 0.3 — **Interior style master** (one hero interior: materials, palette, light) | Deps: 0.1
  - AC: material list fixed (stone, wood, metal, textiles) and written into `prompts/style-interior.md`; approved. | Files: `assets-src/style/interior-master.jpg` (former alt; original master rejected — wavy balcony slab)
- [x] 0.4 — Scene `tower-arrive` (keyframes → video) | Deps: 0.2 | Files: `assets-src/scenes/tower-arrive/tower-arrive-720.mp4`, `start-a.jpg`
  - AC: same tower as 0.2; camera descends and orbits; 6–10 s, no cuts; no warping of floors.
- [x] 0.5 — Scene `drone` (tower → coast, marina, golf) | Deps: 0.2
  - AC: continuous flight; beach, marina, golf course clearly visible for hotspot anchoring; no readable real signage. | Files: `assets-src/scenes/drone/drone-720.mp4`, `end.jpg`
- [x] 0.6 — Scene `construction` (5 stage stills edited from master-hero, locked camera; wipe transitions in code) | Deps: 0.2
  - AC: identical framing across stages (horizon/beach/skyline overlay match); footprint matches master; progress reads 1 → 6. | Files: `assets-src/scenes/construction/stage-1..5.jpg` (+ master-hero)
- [x] 0.7 — Scene `lobby` (noon, hard column shadows, slow push-in) | Deps: 0.3
  - AC: matches interior style master; geometry stays stable during push-in. | Files: `assets-src/scenes/lobby/lobby-720.mp4` (trim frames 0–110), `start.jpg`
- [x] 0.8 — Scene `day-night` (3 light-stage stills edited from master-hero; crossfade in code) | Deps: 0.2
  - AC: difference overlay = light only; lit windows grow dusk → blue hour → night. | Files: `assets-src/scenes/day-night/{dusk,blue-hour,night}.jpg` (+ master-hero)
- [x] 0.9 — Explorer tower photo (evening, near-frontal for floor masks; light edit of `master-elevation.jpg`) | Deps: 0.2
  - AC: 2560×1440 or larger; all 26 floor lines readable; minimal perspective distortion. | Files: `assets-src/explorer/tower/tower-evening.jpg` (2752×1536)
- [x] 0.10 — 2D plans ×4 (SVG, by orchestrator) as references for cutaways | Deps: none
  - AC: room names + areas sum ≈ unit area; windows/terrace placed; user approves layouts. | Approved 2026-12-06 (2 BR: Hall + entry → living opening added): `assets-src/explorer/plans/{1br,2br,3br,penthouse-l1,penthouse-l2}.svg`, generator `scripts/gen-plans.py`
- [x] 0.11 — Unit cutaways ×4 (isometric 45°, no ceiling, furnished) | Deps: 0.3, 0.10
  - AC: layout matches its plan; consistent camera angle and style across the 4 types. | Files: `assets-src/explorer/units/{1br,2br,3br,penthouse}.jpg` (2 BR / 3 BR camera turned ~20°, 1 BR / penthouse frontal — accepted)
- [x] 0.12 — Room photos: 2 BR (Living, Kitchen, Master bedroom) | Deps: 0.11
  - AC: each room matches its place in the cutaway (windows, furniture, materials); evening light. | Files: `assets-src/explorer/rooms/2br/{living,kitchen,master-bedroom}.jpg` (living mirrored to match cutaway)
- [x] 0.13 — Room photos: Penthouse (Great room, Chef's kitchen, Master suite, Terrace with pool) + morning variants ×4 | Deps: 0.11
  - AC: as 0.12; morning/evening pairs share identical framing (crossfade-safe). | Files: `assets-src/explorer/rooms/penthouse/{great-room,kitchen,master-suite,terrace}.jpg` + `…-morning.jpg` (master-suite morning: bedside lamps ~20 % larger — accepted)
- [x] 0.14 — Floor views ×3 (low / mid / high) | Deps: 0.5
  - AC: same direction of view; height difference obvious; consistent with drone scene geography. | Files: `assets-src/explorer/views/{low,mid,high}.jpg` (view along the beach toward golf + marina; skyline out of frame)
- [x] 0.15 — Amenities overview (sunset edit of `start-a`) + 5 zone photos | Deps: 0.2, 0.3
  - AC: overview pixel-aligned with `start-a` (light only), podium lit from inside, resort pool readable; 5 zone photos (resort pool, residents' lounge, restaurant, spa & gym, lobby) match style master. | Files: `assets-src/explorer/amenities/{overview,resort-pool,lounge,restaurant,spa-gym,lobby}.jpg` (resort-pool = re-rendered crop of overview; lobby = sunset edit of `scenes/lobby/start.jpg`)
- [x] 0.16 — Processing: frames extraction (lg 1920 / sm 1280 WebP, 90–120 frames), image compression, thumbnails | Deps: 0.4–0.15
  - AC: per-frame ≤ ~100 KB; scene folder sizes logged; first scene + intro ≤ 5 MB. Frames at native 720p; upscale is a separate decision after the site is built. | Done: `scripts/extract-frames.sh` (lg 1280×720 q75 / sm 854×480; tower-arrive + drone every 2nd frame → 95, lobby frames 0–110 → 111) and `scripts/process-images.sh` (stills lg 2560 / sm 1280, zone photos cropped 4:3 at native 2048, room + zone thumbs 480). Max frame 93 KB. Scene sizes lg/sm: tower-arrive 6.8/3.5 MB, drone 7.9/3.9, lobby 5.6/2.9, construction 1.4 (both), day-night 0.9, explorer 5.4. Full lg tower-arrive > 5 MB → initial payload relies on progressive loading (every 8th frame first ≈ 0.9 MB).

## Phase 1: Scaffolding (orchestrator)
- [x] 1.1 — Vite + vanilla JS + SCSS, GSAP/ScrollTrigger/Flip, Lenis; fonts (Bodoni Moda, Hanken Grotesk WOFF2); tokens in `_tokens.scss` | Deps: none
  - AC: `npm run dev` / `npm run build` work; tokens match spec → Design foundation. | Done: Vite 8, gsap 3.15, lenis 1.3, sass; fonts = latin variable WOFF2 from fontsource (Bodoni opsz+wght 46 KB, Hanken wght 35 KB) in `src/assets/fonts/` + OFL; `src/styles/{main,_fonts,_tokens,_base}.scss`; build bundles go to `dist/bundle/` (`assetsDir`) so they don't mix with `public/assets/`.
- [x] 1.2 — `core/*` (scroll, loader, cover, frame-scene, hotspots, debug) + `data/*` stubs | Deps: 1.1
  - AC: a test scene scrubs forward/back at 60 fps on desktop; `?debug` shows frame index and logs % coords on click. | Done: + `core/pinned-scene.js` (pin + scrub + load/release within one screen), wired for all `[data-scene]` in `main.js`. Checked in Playwright @1440: tower-arrive scrubs 25 → 48 → 39 → 10, scenes outside range released, debug click logs `{scene, f, x, y}`. 60 fps on M1 still to confirm by eye. Data: room areas from `gen-plans.py`; focal points, hotspot keys, room outlines/hotspots, facade corners left empty for Phase 2–3; penthouse terrace area = null (no area in plans).
- [x] 1.3 — `index.html` skeleton: all blocks with static copy, `data-theme`, pinned section shells; GitHub Pages workflow + `base: './'` | Deps: 1.1
  - AC: page readable without JS; `npm run build` output opens from a sub-path. | Done: every scene has a poster `<img>` (hidden once canvas draws) so it reads without JS; Explorer/room links are real `?unit&room` URLs; form inline in Block 10 (`#contact`). `.github/workflows/deploy.yml` (Vite docs template). Build served from `/meridian/` — all assets/fonts load. Placeholder copy to approve: concierge line, footer address/phone/socials.

## Phase 2: Shell + cinematic blocks (implementer → reviewer)
- [x] 2.1 — Header + sun-path progress/clock + theme switching | Deps: 1.3
  - AC: hides on scroll down / shows on up; color flips over light sections; clock maps 06:00 → 22:00 across page. | Done: `src/sections/header.js`. Clock is piecewise by section `data-time` anchors (follows the time-of-day map: Location 08:00, Rising 09:30, Lobby 12:00, Everyday 14:30, Explorer 17:30, Amenities 19:00, Final 20:00 → 22:00 at page end) — linear mapping put Everyday at 18:00 because pinned scenes take ~70 % of the page. Light theme = salt background; dark scenes get a top scrim for legibility. Mobile: nav + logo arc hidden (sun-path stays). Lenis `anchors: true` for nav links.
- [x] 2.2 — Block 0 Intro | Deps: 2.1
  - AC: arc draws → name → arc expands into mask revealing Block 1, ≤ 3 s; preloads first scene; skipped on deep link and reduced motion. | Done: `src/sections/intro.js` — arc draws while the sun dot climbs to the zenith, name, 0.4 s hold, arch-shaped SVG mask scales open (≈ 2.6 s total). Reveal waits for the hero poster. `scrollRestoration = manual` (page always starts at top). Also: Flow frames carry 3 px black bars top/bottom → `trim` per scene in `scenes.js`, poster overscanned 0.6 %.
- [x] 2.3 — Block 1 Hero (`tower-arrive`) | Deps: 1.2
  - AC: "26" counts 1→26 in first 20 %; copy appears at 60 %; mobile focal crop correct at 390. | Done: `src/sections/hero.js`; numeral right / copy left on the horizon line, bottom scrim for legibility; tower stays at x ≈ 0.5 in all frames → sm focal [0.51, 0.5]. h1 has a static visually-hidden "26 floors above the sea" (animated numeral aria-hidden). Fixed: `scrollbar-gutter: stable` — the intro scroll lock removed the scrollbar and pins measured 15 px too wide.
- [x] 2.4 — Block 2 Location (`drone` + keyframed points) | Deps: 1.2
  - AC: 5 points track their objects across frames at 1440/1024/768; mobile shows list under scene. | Done: `src/sections/location.js`; keys authored on frame contact sheets (checked by overlaying interpolated points), appear in order marina → beach → golf → business → airport. Airport is not in frame → edge marker on the horizon with "→". Markers aria-hidden; the static `<ul>` is the accessible version (visually hidden on desktop, list under the scene ≤ 767). Block hooks now return `{ update, draw }`; `placeHotspots` toggles `.is-off` (fade) instead of `hidden`.
- [x] 2.5 — Block 3 Rising (`construction`) | Deps: 1.2
  - AC: facts at 33/66/100 %; year scale tracks progress. | Done: `src/core/still-scene.js` (shared with day-night: `mode: 'wipe' | 'fade'`, 15 % hold per stage, 8 % push-in, thin salt line on the wipe edge, srcset sm/lg) + `src/sections/rising.js` (one fact at a time on the right of the horizon line; facts at 0.33 / 0.66 / 0.97 — pin progress never quite hits 1). `pinStage()` extracted in `pinned-scene.js`.
- [x] 2.6 — Block 4 Lobby (mask reveal + `lobby`) | Deps: 2.5
  - AC: reveal opens from center on entry; push-in scrubs both directions. | Done: `src/sections/lobby.js` — stage `clip-path: inset(22% 28%) → 0` scrubbed while the section enters (top bottom → top top); push-in = frame scene. Stronger bottom scrim for the bright stone interior.

## Phase 3: Light section + Explorer (implementer → reviewer)
- [x] 3.1 — Block 5 Step inside (arch cards) | Deps: 1.3
  - AC: hover widens one card, others narrow; click opens that room in Explorer; mobile swipe. | Done: flex-grow 1 → 1.8 on hover/focus-within; true semicircle arch via container query units (`border-radius: 50cqi`) so it stays round while widening; mobile = scroll-snap row (72vw cards). Cards are real `?unit&room` links, intercepted by the Explorer (3.2).
- [x] 3.2 — Explorer state machine + URL sync + mini-map | Deps: 1.2
  - AC: `?floor&unit&room` deep links restore state; Back/Esc go up one level; scroll locked while layer open. | Done: `src/explorer/{explorer,bar,minimap}.js` (+ unit/room view shells). State is normalized (invalid unit → tower; partial types drop `room`; default floor per type). Child levels pushState (tower → room pushes a unit entry too, so Back/Esc go up one level at a time); up() = history.back() when we pushed, else replaceState. Any `a[href^="?unit…"]` on the page is intercepted (Everyday cards, type list). Focus moves into the layer and returns on close. Deep link: `ScrollTrigger.refresh()` + native jump to Block 6 (Lenis held a stale limit).
- [x] 3.3 — Block 6 Explorer tower (floor masks, tooltip, filter, amenity hotspots) | Deps: 3.2
  - AC: masks align with floors at all breakpoints; Tab/Enter selects floors; mobile type list. | Done: `src/explorer/tower.js` + `tower-geometry.js`. Photo is near-frontal and slabs are evenly spaced (brightness-profile check: 23 typical floors between podium top 88.8 % and roof cap 13.51 %), so floors are generated rectangles instead of 4-corner perspective; verified by overlay. SVG uses `preserveAspectRatio="xMidYMid slice"` = same math as `object-fit: cover`, so masks align without JS. Roving tabindex (one floor in Tab order, ↑/↓ move, Enter opens). Floor click opens the filtered type if present, else the first full type (2 BR). Podium floors + 3 amenity hotspots scroll to Amenities (resort pool is off-photo → hotspot on the beach side). Mobile: stage 142vw high (whole tower), type list.
- [x] 3.4 — Block 7 Explorer unit (cutaway, outlines, panel, tabs, 3D/2D, floor view) | Deps: 3.3
  - AC: floor zoom → cutaway transition 0.8–1.2 s; room outlines on hover/focus; partial types show no room links. | Done: `src/explorer/unit.js`. Tower stage scales ×2.4 toward the floor (1 s, power3.inOut) while the layer fades in from 0.35 s; reverse on close. Room outlines authored on the cutaways (2 BR iso, penthouse frontal; roof terrace has no outline — list only), hover/focus on outline or list highlights both + label. Panel: area, floors, status on this floor, price, room list (full types), floor view thumbnail → full view (Esc closes it first), Request floor plan / Book a viewing (`data-book` + `data-unit`, wired in 4.3). 2D shows the SVG plans (penthouse L1 + L2). Stage colour sampled per cutaway + radial mask. Global `[hidden] { display: none !important }`.
- [x] 3.5 — Block 8 Explorer room (photo, hotspots, thumbs, arrows/swipe, light toggle, parallax) | Deps: 3.4
  - AC: arrows/thumbs/swipe switch rooms; hotspot cards open/close by click and keyboard; penthouse light toggle crossfades. | Done: `src/explorer/room.js`. Enter from unit: the photo frame opens from the room outline's screen rect (clip-path inset → 0, 1 s power3.inOut); roof terrace (no outline) fades. 3 material hotspots per room (authored on the photos, copy from the interior material list), card closes on ×/Esc (Esc closes card before leaving the level). Room switch = replaceState + photo crossfade; ←/→ keys, arrows, thumbs, touch swipe. Mouse parallax ±3 % (`gsap.quickTo`), off for reduced motion. Penthouse Evening/Morning crossfade 1.2 s. Mobile: photo 62svh, hotspots as a list.

## Phase 4: Amenities + final (implementer → reviewer)
- [x] 4.1 — Block 9 Amenities | Deps: 1.3
  - AC: hotspots open zone photo; mobile cutaway + carousel. | Done: `src/sections/amenities.js`, `src/styles/sections/_amenities.scss`. Overview cropped to the podium (canvas wrapper keeps hotspot % in source space, positions verified by overlay); 5 hotspots + text tabs share `aria-pressed`, zone photo crossfades in an arch frame with name/copy (`aria-live`). Mobile: overview + scroll-snap carousel of zone cards. Static HTML readable without JS.
- [x] 4.2 — Block 10 Final (`day-night`) + footer | Deps: 1.2
  - AC: day → night over 0–70 %, form panel enters 70–100 %; mobile form under scene. | Done: `src/sections/final.js`; still-scene takes `span` (day-night: 0.7) so the fade finishes at 70 %. Desktop (≥1024): the panel moves into the pinned stage (`.final--overlay`) and slides/fades in over 70–100 %; "See it at night." fades in 45–65 %; header "Contact" link scrolls to the pin end (Lenis anchor handler bypassed). Mobile/no-JS/reduced motion: panel stays in the flow under the scene. Form restyled (2-col grid, underline fields).
- [x] 4.3 — Booking form dialog | Deps: 4.2
  - AC: opens from every CTA with unit type pre-filled; validation messages; thank-you state; nothing sent. | Done: `src/sections/booking.js`. Native `<dialog>` (showModal) cloned from the #contact form; any `[data-book]` opens it with `data-unit` pre-selected; `data-intent="plan"` switches title/lead/submit copy. Constraint API with custom messages (required, email type, phone pattern), inline errors via `aria-describedby`/`aria-invalid`, focus on first invalid; thank-you note replaces the form and takes focus. Same validation on the inline #contact form. Esc/×/backdrop close; focus returns to the trigger; scroll locked only if not already locked by Explorer (Esc inside Explorer closes the dialog only). Nothing is sent.

## Phase 5: Polish + deploy
- [x] 5.5 — Motion language (user 2026-12-06: shader polish alone didn't read as premium; chose a site-wide motion language)
  - [x] 5.5a — headline chars / lead lines rise from line masks (`src/motion/reveal.js`, GSAP SplitText, autoSplit)
  - [x] 5.5b — custom cursor (dot + trailing ring, labelled disc on `data-cursor`), magnetic buttons (`src/motion/cursor.js`, `_cursor.scss`); native cursor back inside the booking dialog
  - [x] 5.5c — theme flips open as an arch (`src/motion/arches.js`): clip-path arch → full width, page behind takes the previous section's colour; cleared outside the range and while Explorer layers are open
  - [x] 5.5d — velocity marquee above the footer (`src/motion/marquee.js`): speed and direction from Lenis velocity, skews with speed
  - [x] 5.5e — preloader inside the intro: the sun climbs the arc with real loading (poster + every 8th hero frame), 000→100 counter, name rises by chars
  - [x] 5.5f — `src/webgl/arches.js`: Everyday arches in one canvas inside the section (so the arch section reveal clips it): vertex bend + RGB split from Lenis velocity, noisy reveal from the bottom with zoom settle, arch mask in the shader, hover lens; replaces `hover.js`
  - [x] 5.5g — hero: full-width MERIDIAN wordmark (chars rise from line masks after the intro arch opens, leave upward from the centre on scroll), eyebrow, meta row, scroll cue; numeral now counts 14–34 %
  - [x] 5.5h — header redesign: nav left in spaced caps with text-roll hover, centred arch mark + tracked wordmark, clock + outline CTA with sun fill; hairline draws in after the intro, items stagger in
  - [x] 5.5i — script accents (Great Vibes, self-hosted, OFL): one phrase per H2 written in with a pen-like clip wipe after the Bodoni chars; "by the sea" over the hero wordmark; final "at night." scrubbed; marquee
- [ ] 5.1 — Reduced motion + keyboard/focus pass | Deps: Phase 4
  - AC: reduced motion → static key frames + crossfades; full Explorer flow by keyboard; visible focus.
- [ ] 5.2 — Performance pass | Deps: Phase 4
  - AC: LCP ≤ 2.5 s, initial ≤ 5 MB, 60 fps on M1 at 1440; no memory growth across full scroll.
- [x] 5.3 — three.js effects | Deps: Phase 4 (user decision 2026-12-06: do it, before 5.2; effects at my discretion, the richer the better)
  - AC: fallback without WebGL / reduced motion = current behaviour; fps budget kept; contexts created lazily, disposed off-screen. | Done: `src/webgl/` — `gl.js` (shader-quad layer on the gsap ticker, `webglEnabled` = WebGL2 && !reduced motion && !`?nogl`), `glsl.js` (simplex/fbm, cover helpers). Fallbacks verified with `?nogl` and reduced motion (no GL canvases, DOM path unchanged).
  - [x] 5.3a — water: `water.js` draws the frame scene's current image (frame-scene now exposes `image`/`crop`) with a colour-keyed water mask, noise ripples finer toward the horizon and sparse horizontal glints on the lit sea (hero, location).
  - [x] 5.3b — night: `night.js` replaces the day-night crossfade: sky darkens top-down, lights (mask = night − blue hour) switch on cell by cell from the ground up with a warm flash. `stillWeights()` shared with still-scene.
  - [x] 5.3c — `gl-image.js`: liquid dissolve with a thin sunlit seam (room → room, unit tab switch, amenities zones), light sweep from the window side (evening/morning), cutaway materialises from nothing each time the unit level opens. Texture cache capped at 3.
  - [x] 5.3d — hover lens (bulge, ripple ring, slight chromatic split): Everyday arches later moved into `arches.js` (5.5f); amenities view has its own.
  - Follow-ups for 5.2: three adds ~530 kB to the bundle → dynamic-import `src/webgl/*`; explorer/night contexts are created at init → create on first use; dispose water/night contexts when far off-screen.
- [ ] 5.4 — SEO (title, description, OG, favicon) + GitHub Pages deploy | Deps: 5.2
  - AC: live URL works incl. deep links; OG preview renders.
