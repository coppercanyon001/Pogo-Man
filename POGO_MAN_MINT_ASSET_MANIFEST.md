# Pogo Man — Mint Asset Manifest

Date: 2026-07-23

## Product

`Pogo Man` is a one-button, side-view 3D arcade game. A young city rider
automatically rebounds on a pogo stick while traffic approaches from the right.
Holding jump compresses the next bounce for extra height. Clean clears score;
close clears build a combo; one collision ends the run.

## User-Locked Character Rule

- Pogo Man must be authored by Mint as one complete character asset containing
  both the rider and pogo stick.
- The rider, handlebars, shaft, spring, pegs, and tip may not be assembled from
  separate runtime models.
- Pogo Man must read as a strict side profile at all times and face the
  direction of travel.
- Both hands must remain visibly connected to the handlebars and both feet must
  remain visibly connected to the pegs.
- Animation should be as limited as possible. Whole-asset bounce physics is
  preferred over broad body animation.
- These are direct user requirements, not optional recommendations. The former
  empty-handed humanoid plus separate pogo-stick route is superseded and may
  not return to a published build.

## Original Visual Language

- Polished stylized 3D toy-diorama with chunky rounded forms and crisp side
  silhouettes.
- Warm golden-hour presentation with cobalt, tangerine, taxi yellow, coral,
  cream, charcoal, and restrained silver accents.
- Human proportions are believable but softened for friendly arcade
  readability.
- Clean PBR materials, modest surface detail, no readable generated text, no
  third-party logos, no copied characters, and no procedural visible assets.
- Gameplay camera is an orthographic-like side view. Every obstacle must remain
  recognizable at a 390 × 844 mobile viewport.

## Production Boundary

Mint owns every visible and audible production asset. Three.js may load,
normalize, place, light, animate, collide, recycle, and render Mint artifacts.
CSS and DOM own deterministic title text, score, meters, buttons, accessible
instructions, and state overlays.

The original visible road, sidewalk, buildings, trees, lampposts, and skyline
were owned by one modular Mint street-segment model. That building-heavy route
is superseded for the next published revision at the user's request.

The Gaussian-splat revision is superseded after the user's gameplay recording:
the world looked static, jumping remained too delicate, and the floating
fly-bys hurt the presentation. The former single solid street module is also
superseded because repeating it exposed pale road end caps and kept the
buildings too short relative to Pogo Man.

The current revision separates the scene into three Mint-authored owners: one
fixed continuous dark road, a repeating row of tall buildings, and a slowly
moving 3D cloud family against a solid blue renderer backdrop. No runtime
floor, road, building, vehicle, effect, cloud, fly-by object, or character
geometry may substitute for a missing Mint artifact.

## Gaussian-Splat Revision Contract — Superseded 2026-07-23

- Remove every copy of the former modular downtown segment from the runtime.
- Use one Mint-authored Gaussian-splat city world as a static or gently
  parallaxed backdrop; it owns no gameplay collision.
- Do not duplicate, nonuniformly stretch, deeply bury, or mask the splat to
  simulate an endless map.
- Keep a player-facing placement editor with position X/Y/Z, yaw, uniform
  scale, render toggle, reset-preview, save, and copy actions.
- Persist the saved transform under a Pogo-Man-specific storage key and load it
  before the authored seed. Never overwrite a saved player transform
  automatically.
- Apply gameplay collision only to deterministic lane bounds and vehicle
  bounds. The splat collider is loaded under the exact same transform for
  calibration provenance but remains invisible and non-colliding.
- Keep birds, balloons, and windblown street objects behind the traffic lane,
  occasional, non-colliding, and small enough that they never obscure Pogo Man
  or an incoming vehicle.

## Landing-Queued Movement Contract — Superseded 2026-07-23

- Automatic rebounds must be faster, lower, and visually close to the ground.
- A normal rebound should feel like pogo cadence rather than a full jump.
- Charged input should resolve from the next readable ground-contact window so
  the player does not appear to jump again while already high in the air.
- Traffic models and their measured collision bounds must scale down together.
- The 200,000-spawn stress test remains mandatory after vehicle-scale and
  recovery-window changes.

## Solid-World Control Revision Contract — 2026-07-23

- The Gaussian-splat build is rejected after the user's gameplay recording:
  its fixed photographic framing makes the runner read as stationary.
- Return to a solid Mint-authored 3D street module with a long horizontal
  side-scrolling silhouette, open sky, restrained low-rise architecture, and a
  clean road plane that can move left behind the fixed gameplay camera.
- Do not restore the former dense brick-building wall unchanged. The
  replacement must be lower, simpler, more open, and readable as a moving
  streetscape from the actual gameplay camera.
- Remove pigeons, balloons, newspapers, and every other floating fly-by from
  the runtime. They remain provenance-only.
- A jump press must create an immediate upward response. It may not wait for a
  later landing window while an obstacle continues toward the player.
- Keep a small automatic pogo cadence between inputs, but prioritize forgiving
  control and a readable reaction window over physical purity.

## Blue-Sky Layered Revision Contract — 2026-07-23

- Do not restore a Gaussian splat. The user explicitly selected a solid blue
  backdrop with moving 3D sky assets instead.
- The road, building row, and cloud family must be isolated Mint GLBs so a road
  end cap can never travel through the gameplay lane with a building repeat.
- Use one oversized stationary road model as the authoritative visible ground.
  Its uniform asphalt has no pale end blocks, markings, or repeated joins in
  the production camera.
- Repeat and scroll the taller building row behind the action lane. Buildings
  must read as several times taller than Pogo Man while retaining an open strip
  of blue sky.
- Repeat the Mint cloud family at varied positions, scales, depths, and slower
  parallax speeds. Clouds remain decorative, non-colliding, and behind every
  building, vehicle, and gameplay element.
- Reduce the complete integrated Pogo Man asset as one unit. Increase all three
  vehicle widths and their measured collision inputs together; never detach or
  independently scale the rider and pogo stick.

## Scale And Orientation Contract

- Shared visible road baseline: `floorSurfaceY = 0`.
- Hero height target: approximately 1.78 m before pogo assembly.
- Vehicle wheels and pogo tip are grounded from measured local bounds.
- Gameplay movement is rightward while the camera remains side-on.
- Vehicles are authored in a left-facing side profile and move left through the
  lane.
- The pogo stick is authored vertical with its handle centered above its tip.
- Model origin, pivot, scale, and authored axes must be measured after download;
  none are trusted from the generation prompt alone.

## Production Families

| Family | Semantic asset | Expected output | Required acceptance | Runtime destination | Status |
| --- | --- | --- | --- | --- | --- |
| Hero | Integrated Pogo Man rider and pogo | One complete Mint GLB | Strict right-facing side profile, hands fixed to handlebars, feet fixed to pegs, thick mobile-readable shaft, no separate prop | `public/models/pogo-man/pogo-man-integrated.glb` | Accepted and integrated |
| Hero | Former empty-handed humanoid | Rigged GLB plus animation GLBs | Retained locally only for rollback provenance; forbidden from the next published build | `public/models/pogo-man/hero-rigged.glb` and `public/animations/pogo-man/` | Superseded |
| Hero | Former separate pogo stick | GLB | Retained locally only for rollback provenance; forbidden from the next published build | `public/models/pogo-man/pogo-stick.glb` | Superseded |
| Downtown | Modular street segment | GLB | Road, sidewalk, facade, skyline ownership in one horizontal module; no people, cars, or generated text | `public/models/pogo-man/downtown-segment.glb` | Superseded and absent from runtime |
| Downtown V2 | Gaussian-splat side-view city world | Remote RAD stream plus collider manifest | Detailed warm city depth, open side-view composition, clean road horizon, no dominant baked vehicles or people, stable production-camera framing | Remote Mint RAD stream plus `public/models/pogo-man/splat-city-collider.glb` | Superseded and absent from runtime |
| Downtown V2 | Crisp side-view road strip | GLB | Long clean asphalt-and-curb strip, no buildings, signs, people, or vehicles; grounded and horizontally tileable | `public/models/pogo-man/road-strip.glb` | Accepted structurally; superseded and absent from runtime |
| Downtown V3 | Open scrolling 3D street module | GLB | Long side-profile street, clean road, restrained low-rise buildings, open sky, clean horizontal repetition, no people, vehicles, text, or floating objects | `public/models/pogo-man/scrolling-street-v3.glb` | Superseded and absent from runtime |
| Downtown V4 | Tall building row | GLB | Crisp four-to-six-story facades, flat baseline, no road, sky, people, vehicles, text, or large horizontal gaps | `public/models/pogo-man/tall-buildings-v4.glb` | Accepted and integrated |
| Downtown V4 | Continuous asphalt road | GLB | Uniform dark road with no pale end caps, lane markings, text, or embedded environment | `public/models/pogo-man/continuous-road-v4.glb` | Accepted and integrated |
| Downtown V4 | Arcade cloud family | GLB | Three rounded white and pale-blue cloud forms, no sky plane, floor, birds, rain, or text | `public/models/pogo-man/cloud-family-v4.glb` | Accepted and integrated |
| Traffic | Yellow taxi | GLB | Clean left-facing profile, readable wheels, grounded baseline | `public/models/pogo-man/taxi.glb` | Accepted |
| Traffic | Coral sedan | GLB | Family-matched left-facing profile and grounded wheels | `public/models/pogo-man/sedan.glb` | Accepted |
| Traffic | Cobalt bus | GLB | Family-matched taller silhouette and grounded wheels | `public/models/pogo-man/bus.glb` | Accepted |
| Background life | Pigeon flock | GLB | Compact side-readable flock silhouette, no ground, no text, non-colliding fly-by | `public/models/pogo-man/flyby-pigeons.glb` | Superseded and absent from runtime |
| Background life | Balloon cluster | GLB | Small colorful tied balloon cluster, no person or readable text, non-colliding fly-by | `public/models/pogo-man/flyby-balloons.glb` | Superseded and absent from runtime |
| Background life | Windblown newspaper | GLB | One folded fluttering paper form with no readable text or logos, non-colliding fly-by | `public/models/pogo-man/flyby-newspaper.glb` | Superseded and absent from runtime |
| Audio | Downtown loop | MP3 | Audible 30-second instrumental, suitable loop, no vocals | `public/audio/pogo-man/downtown-loop.mp3` | Accepted |
| Audio | Pogo boing | MP3 | Short, dry spring launch/landing sound | `public/audio/pogo-man/pogo-boing.mp3` | Accepted |
| Audio | Traffic crash | MP3 | Short comedic nonviolent collision sound | `public/audio/pogo-man/traffic-crash.mp3` | Accepted |
| Audio | Perfect clear | MP3 | Short celebratory score/combo chime | `public/audio/pogo-man/perfect-clear.mp3` | Accepted |
| Social | Pogo Man social card | PNG, 1376 × 768 | Exact title and subtitle, cohesive character/traffic/city composition | `public/og.png` | Accepted |

## Hero Runtime Contract

The next published runtime must load exactly one integrated Pogo Man GLB.
Three.js may normalize, ground, translate, tilt slightly during impact, and
apply deterministic vertical bounce physics to the complete asset. It may not
attach a second pogo model, rotate the rider toward the camera, procedurally
deform limbs, or hide the pogo separately during a crash.

## Gameplay Acceptance

- Space, pointer, and touch input all charge and release a bounce.
- Automatic low rebounds keep the character alive without rapid tapping.
- Traffic spawn spacing is always physically clearable.
- A deterministic stress test must validate at least 200,000 escalating
  obstacle spawns against both the geometric road gap and the minimum
  post-obstacle recovery interval.
- The start flow includes a readable three-second countdown.
- Temporary collision boxes are available with the `H` QA key and remain
  hidden by default.
- Score, distance, best score, combo, and charge feedback update immediately.
- Taxi, sedan, and bus hitboxes are measured from their loaded bounds.
- Restart works without reloading the page.
- Music starts only after a user gesture and mute state is user-controlled.
- Desktop and mobile views keep the hero, incoming traffic, score, and controls
  readable without horizontal overflow.
- Production build, console, network, asset-path, collision, and fail-state
  checks pass.

## Provenance Log

| Family | Mint generation | Decision |
| --- | --- | --- |
| Hero and animation | [Mint chat](https://mint.gg/chat/ph791y50cw30x3g43p813kpchn8b27aq) | Character preview accepted; 24-bone rig, regular-jump clip, and fall-down clip completed as one compatible batch |
| Pogo stick | [Mint chat](https://mint.gg/chat/ph77m8nk4j4nm3nejgs6w223018b350x) | Accepted after preview and grounded GLB inspection |
| Integrated side-profile Pogo Man V1 | [Mint chat](https://mint.gg/chat/ph7crd60chv177x56rrh9g1f8n8b38xd) | Rejected: the Mint-chat page supplied as an image reference resolved to an unrelated pink hat/rug-like object |
| Integrated side-profile Pogo Man V2 | [Mint chat](https://mint.gg/chat/ph75j92sw2tx0zcbq8xe33ae5x8b29bm) | Corrected with the approved Pogo social-card artifact; initial preview retained two cars and a three-quarter torso, then the accepted revision removed all secondary objects and produced one clean right-facing integrated rider/pogo silhouette. Final GLB completed and replaced the split runtime |
| Downtown segment | [Mint chat](https://mint.gg/chat/ph77rmwzqbgcdhjmbnp335h36h8b3mnj) | Accepted as the sole owner of the road, sidewalk, buildings, trees, lamps, and skyline |
| Gaussian-splat city V1 | [Mint chat](https://mint.gg/chat/ph74c53m1fjh7gknd5svw0x74n8b2x6k) | Generation failed before a usable preview or runtime artifact; rejected |
| Gaussian-splat city V2 | [Mint chat](https://mint.gg/chat/ph71ht2grmn41fcsqh2748h1ph8b2ged) | Compact retry accepted as “Golden Hour City Block”; 39 MB RAD stream and collider integrated at the Mint capture origin with a Z-axis correction and 180° authored side-view yaw |
| Street-life pack | [Mint chat](https://mint.gg/chat/ph75sztjhz65s58y7gvjbnp0p98b3yky) | Pigeons, balloons, newspaper, and road strip completed; OAuth expired during manifest retrieval and was reconnected without losing the finished artifacts. The three small fly-bys were integrated; the road strip was rejected from runtime after visible tiling seams |
| Open scrolling street V3 | [Mint chat](https://mint.gg/chat/ph7fkpqek8syzv34gxm1c4jyas8b36s0) | First solid candidate accepted: sharp low-rise storefronts, open sky, grounded road, and visible horizontal motion replaced the static splat |
| Seamless street correction | [Mint chat](https://mint.gg/chat/ph7fkpqek8syzv34gxm1c4jyas8b36s0) | Rejected after live-camera review because the attempted end-cap correction produced blurrier buildings and a larger center seam than the first candidate |
| Blue-sky city kit V4 | [Mint chat](https://mint.gg/chat/ph7egjrasm2r3s1jm034m78wad8b29aj) | Tall building row, continuous asphalt road, and arcade cloud family completed as three isolated GLBs; accepted after preview and structural inspection |
| Taxi | [Mint chat](https://mint.gg/chat/ph762q1p22kjh48b2tqbzq9d098b207f) | Accepted as the first readable traffic obstacle |
| Sedan | [Mint chat](https://mint.gg/chat/ph7cpde1cb7w2t72vdf3csbcfd8b3et3) | Accepted as the medium traffic variant |
| Bus | [Mint chat](https://mint.gg/chat/ph7d91fkrsp2sre9d4nqz8fjpn8b3cpm) | Accepted as the tall charged-jump obstacle |
| Downtown music | [Mint chat](https://mint.gg/chat/ph784d99w79dtpyq1hp4rm7vcn8b26a8) | Accepted 30.04-second instrumental |
| Pogo boing | [Mint chat](https://mint.gg/chat/ph77wj80qwcekj4c6cckw9vxs98b3nng) | Accepted 2.04-second action sound |
| Traffic crash | [Mint chat](https://mint.gg/chat/ph7d04ng0gshsztke0f8zsgwtx8b2c51) | Accepted 2.04-second nonviolent impact sound |
| Perfect clear | [Mint chat](https://mint.gg/chat/ph7a69gh5az381bfda1hczh79n8b2rj0) | Accepted 2.04-second scoring sound |
| Social card | [Mint chat](https://mint.gg/chat/ph74xa1m3yzz2q8sz9cf029r098b3xr7) | Accepted at 1376 × 768 with exact title and subtitle |

## Completed Structural Validation

- All seven production runtime GLBs have valid GLB headers and nonzero bounds:
  integrated hero, three V4 environment layers, and three traffic vehicles.
- Each V4 environment GLB contains one scene, one node, one mesh, one material,
  three embedded textures, and zero animations.
- The building row is 1,082,444 bytes with normalized bounds of approximately
  `0.998 × 0.693 × 0.428`.
- The continuous road is 557,204 bytes with normalized bounds of approximately
  `0.998 × 0.150 × 0.998`.
- The cloud family is 387,880 bytes with normalized bounds of approximately
  `0.998 × 0.346 × 0.236`.
- The hero and both animation GLBs contain one skinned mesh, 24 bones, and 72
  compatible animation tracks.
- The regular-jump clip is 1.933 seconds; fall-down is 2.3 seconds.
- All four MP3s are audible files with the expected 30.04- or 2.04-second
  durations.
- Every path in `app/pogoManMintAssets.ts` exists locally.

## Superseded Runtime Validation — Solid Scrolling V3 Build

- Production build passes.
- Desktop live-camera QA confirms the splat and every floating fly-by are
  absent, the low-rise street scrolls left continuously, and Pogo Man remains
  side-on and grounded against the visible road.
- Every pointer, touch, or keyboard press applies an immediate jump impulse.
  Normal automatic pogo motion remains low at 1.8 m/s under 11.5 m/s² gravity;
  deliberate jumps use 9.6–11.4 m/s for a forgiving traffic-clear window.
- Vehicle collision uses 72% of measured visual width and 64% of measured
  visual height; Pogo Man's box is narrowed to the readable central silhouette.
  A late jump matching the user's recording clears the first taxi and scores
  after the minimum arc was extended to eliminate trailing-edge collisions.
- The first taxi starts farther to the right, giving a longer post-countdown
  reaction window.
- The 200,000-spawn stress test passes after the smaller vehicle widths.
- The 390 × 844 mobile view keeps Pogo Man, score, objective, charge meter, and
  `TAP TO JUMP` control within the viewport. A late tap clears the first taxi
  and scores on mobile.
- Browser console has no warnings or application errors.
- Pending, failed, rejected, or superseded artifacts are absent from the
  runtime map.

## Completed Runtime Validation — Blue-Sky V4 Build

- Desktop live-camera QA confirms a solid blue sky, slow Mint cloud parallax,
  a faster scrolling Mint building row, and one stationary Mint road.
- The new buildings read as four-to-six-story architecture and remain several
  times taller than the complete integrated Pogo Man asset.
- Pogo Man is reduced as one intact side-profile model. Taxi, sedan, and bus
  widths increase to `1.70`, `1.90`, and `2.45` world units respectively.
- The road is one oversized fixed model rotated to present its authored dark
  asphalt surface to the side camera. No repeat or pale end cap crosses the
  action lane.
- A deliberate jump triggered at 10 meters clears the enlarged first taxi,
  scores 100 points, and continues beyond 26 meters.
- The deterministic 200,000-spawn spacing test passes with the larger vehicle
  widths.
- The 390 × 844 gameplay view keeps the full four-story building scale, moving
  clouds, Pogo Man, road, score, charge meter, and `TAP TO JUMP` control
  readable without horizontal overflow.
- Production build and runtime-path verification pass. Deployment smoke
  testing and production-console inspection remain required before publication.

## Double-Jump Scale Revision Contract

- The one complete Mint-authored Pogo Man model is fitted to `1.42` world units
  tall, down from `1.72`; no rider or pogo-stick part is split, hidden, or
  regenerated.
- Taxi, sedan, and bus widths are increased to `2.05`, `2.25`, and `2.90`
  world units. Their measured collision boxes scale with the complete vehicles.
- Pogo Man receives exactly two manual jump impulses per landing cycle. The
  first jump launches immediately, the second resets upward velocity for a
  readable airborne jump, and a third attempt is ignored with a `LAND TO
  RECHARGE` cue.
- Ground contact restores both jumps before the normal low automatic pogo
  rebound. The HUD always shows `2/2`, `1/2`, or `0/2` jumps remaining.
- The deterministic 200,000-spawn stress test remains mandatory because wider
  traffic increases the geometric corridor required between vehicles.

The validation above applies to the superseded split-character rough and does
not approve it for publication. The integrated replacement requires fresh
structural, gameplay-camera, desktop, mobile, collision, and deployment QA
after its final GLB becomes available.

## Integrated-Rough Work Completed Before Final Conversion

- The V2 Mint preview has one isolated rider/pogo object, a strict right-facing
  profile, connected hands and feet, and a mobile-readable pogo silhouette.
- The start countdown uses wall-clock time and transitions from `3` to `GO!`
  after three seconds even when rendering is throttled.
- The `H` QA key shows the current hero and traffic collision bounds; helpers
  are hidden by default.
- The deterministic spacing test passed 200,000 escalating spawns and retained
  both the geometric open-road allowance and the 1.7-second minimum recovery
  window.
- The Pogo-specific tests pass, the production build passes, and live browser
  QA reports no console warnings or errors.
- No new site has been created or deployed yet. The existing Memory
  Constellation site remains untouched; Pogo Man will receive its own new Sites
  project only after the integrated GLB is validated.

## Integrated Hero Structural Validation

- `pogo-man-integrated.glb` is a valid 1,003,676-byte GLB whose declared length
  matches its downloaded size.
- The artifact contains one scene, one node, one mesh, one material, three
  embedded textures, no cameras, no skin, and no animation clips.
- Its accessor bounds are nonzero and normalized to approximately
  `0.314 × 0.998 × 0.393` before runtime fitting.
- The complete rider/pogo asset owns the hands, handlebars, shaft, spring,
  pegs, shoes, and rubber tip. No separate hero, pogo-stick, or animation file
  is referenced by the runtime.
- Three.js applies only whole-asset vertical physics, a restrained airborne
  lean, and a crash tilt.
