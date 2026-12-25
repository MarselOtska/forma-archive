# Forma · implementation prompt

Build a self-contained exhibition for design students, collectors and art directors. The success event is opening a full print and following its source. Use the provisional name Forma and editorial titles. No sign-in, autoplay, sales copy or simulated checkout. Keep the files independently usable from disk.

## Evidence and selection

Inspect the 15 unique source links in sources.json. The duplicated bird pin appears once. The Monaco prints use pale margins and architectural framing. Torino pairs blue engraving with dense small text. Discipline puts a diagonal mint line across a heavy monochrome silhouette. Verge puts a single small figure below bright lettering. The bird print supplies a large red field and luminous gold detail. These are observations of stills. Camera, material, scroll, mobile and timing choices below are proposed. No motion can be inferred reliably from the stills. Public page metadata was reachable for Awwwards, Godly, MotionSites, Unicorn Studio, Lusion, Active Theory, Immersive Garden and Resn. Metadata alone establishes no animation behavior. No design claims rely on inaccessible or challenge pages.

Compare directions on legibility, discovery, ease of production and source conversion, each out of five. Scores are design judgments.

* Print fan — 4/5/5/5. A hand of prints spreads from monochrome Discipline to red and blue neighbours. Curiosity becomes inspection. Ivory, ink, Inter, DOM planes, 15 scans. Low difficulty. Visitors can see alternatives while choosing a print.
* Lightbox — 5/2/5/4. One luminous Verge doorway in charcoal space, white serif captions, dissolved photographs. Stillness becomes focus. Crossfade two scans with CSS. Low difficulty. Strong detail, fewer visible choices.
* City walk — 3/3/2/3. Travel through Monaco arches toward Torino. Sky blue, ochre, narrow grotesk. Drag through masked depth layers from distance to arrival. Requires licensed cutouts and depth maps. High difficulty. Strong geographic narrative for only part of the collection.

Choose the fan. Keep all original type inside the images. Give the visitor an uncluttered reading surface in detail mode.

## Opening exhibition

Start in Exhibit mode. Use the ordered series in exhibit.js for all 15 chapter titles, captions, grounds and inks. Set Big Shoulders 900 at 47vh and stretch each word to 94vw behind a circular ground and a complete 65vh print. On portrait phones use 27vh lettering and a print up to 49dvh. Each 500px interval wipes the incoming panel upward with bottom coverage 0%, 25%, 50%, 75%, 100%. Keep both compositions fixed while the edge crosses them. On desktop while stationary reveal the next chapter through a rectangular pointer window outside the print. Disable this in reduced motion. Clicking a print opens detail. Gallery selects the original fan described below. The validation images show Exhibit.

## Gallery layout contract

At 1440 × 900 align the outer controls 48 px from each edge. Header top 23 px, black slanted stripes and Forma at left, centered Gallery and Grid, Info + at right. At 390 × 844 use 19.5 px margins and center navigation at 56%. Place Poster Archive with raised (15) at y108 desktop or y135 mobile. Inter variable 550, tracking −.088em, leading 1, size min(9vw,13.8vh), 12.5vw below 751 px. Logo 29/720, mobile 21. Controls 14/500, mobile 12. Caption 20/580, tracking −.045em. Index 12 monospace. Spacing scale 4, 8, 12, 16, 22, 26, 48 px. Use #f5f4ef paper, #191917 ink, #65645f secondary, #aaa9a4 rules and #b23314 focus. Flat paper, no added grain. Two downward shadows with offsets 12 and 2, blur 22 and 6, brown at 13% and 11%. Use solid 16 px pictograms, 46 px outlined arrow circles.

Stage center (720,490.5), mobile (195,434.7). Central sheet height min(46vh,32vw), mobile min(43dvh,84vw), width .68 height. Crop previews centrally with cover. Preserve original ratio and every edge in detail. Position caption controls at 85% height, 81% mobile. Footer inset 2.4% from bottom with wheel cue, 15 ticks and viewer link. Hide ticks on mobile. Grid uses four equal columns with 2vw gaps or two columns with 14px gaps. Header and footer layer 20 above stage stacking context, controls 2, modal in browser top layer.

## Choreography and physics

Use a stationary camera looking down negative Z at the stage origin, CSS perspective 1500 px. No geometry, environment map, shader, video, lights or GPU postprocessing. All illumination belongs to the source photographs. Flat projection preserves printed text. Use centered pivots. One scroll segment is 500 CSS px, total 7000. Sequence of source indices is 10,6,0,9,12,4,1,7,13,11,2,14,8,5,3. Repeat this shot for each neighbouring pair. Keep title, navigation, footer and background fixed.

For each card compute signed shortest circular distance d from current scrollY/500. Let a=abs(d), W=sheet width. Translate x by d × min(.159 viewport width,.89W), adding sign(d) × .4W × min(a,1) on mobile. Translate y by W(.065a+.016a²−.04). Rotate 6.6d degrees, scale 1−.087a, depth order round(1000−100a). Fade at distances 3–4. Hide beyond. Read W from a visible sheet. At equal distance DOM order breaks ties.

|Shot and objective|0%|25%|50%|75%|100%|
|---|---|---|---|---|---|
|Browse, reveal next print over 500px|selected d=0|−.25|−.5, change caption|−.75|−1, next centered|
|Inspect, isolate a print over 580ms|−2°, .84 scale, .65 opacity|upright, opaque|.922 scale|.968 scale|1, whole print|
|Grid, compare all prints|instant replacement|static|static|static|static|

During inspection remove surrounding sheets from view behind the opaque paper dialog. Center the original within 85vw, 540px maximum width and 76dvh height. Put caption and Original pin beneath. Escape or × restores the fan or grid immediately. Info uses the same modal shell. Grid and Info require no animated camera. No ambient loops, springs, stagger or delay.

Use one GSAP ticker. Advance Lenis with milliseconds, wheel lerp .115, native touch momentum. Map arrows to 720ms smoothstep travel, direct wrap at endpoints, rest after 180ms idle. Later input supersedes the destination. No extra kinetic fling. Horizontal release over 40px and greater than vertical travel moves one print. Cancel on pointercancel. Preserve vertical pan. Normalize pointer to [−1,1] per viewport axis. Return to zero on leave. Each frame use current += (target−current)(1−exp(−5 dt)) with seconds. Multiply by 5° yaw and −3° pitch and by 1−smoothstep(a). Use s(t)=clamp(t,0,1)²(3−2clamp(t,0,1)). For inspection evaluate s((p−start)/(end−start)) over 0–.25 for rotation and opacity, .25–.65 for .12 expansion and .65–1 for .04 final approach. Closing interrupts visually. Reduced motion skips the tween and tilt and selects whole slides. Hover changes ink immediately.

## Production and delivery

Use sources.json as the asset table. Each entry supplies pin, downloaded source, original and preview dimensions, ratio, description and byte ceilings in original/preview order. Per-entry production instruction — use the description to match the supplied still, preserve all original lettering, geometry, grain, lighting and framing, resize proportionally within 840 × 1200, WebP quality 84, opaque, target sRGB. No generative replacement. Use local JPEG as fallback and on inspection. Prioritize visible sheets, defer others. Licenses unverified, obtain clearance before publishing. Inter Latin variable WOFF2 under OFL, fallback Arial. Inline SVG logo and navigation are original vectors. No further visual assets required.

Use index.html for semantic controls and dialog, style.css for layout, app.js for state and transforms, all.html for script-free access. Vendor GSAP 3.15.1 for transforms and clock, Lenis 1.3.32 for wheel smoothing, Inter 5.3.2 and Playwright 1.66.1 for Chrome QA. Keep one state owner for progress, rounded selection, pending destination, drag origin, pointer, mode and dialog. No additional runtime. Build in order of source ingestion, static index, stage layout, progress mapping, input, dialog, then QA.

Target ≤60 KiB gzip initial JS, ≤1.5 MiB visible previews, ≤512 KiB per original, ≤64 MiB active decoded image memory, 16.7ms desktop and 33.3ms mobile frame times. Zero custom WebGL calls, models, textures and video payload. Browser manages compositing and image eviction. Skip unchanged frames. Test on a midrange phone before release. Budget figures are targets.

Run npm ci, install Playwright FFmpeg and run npm test with Chrome installed. Compare all four sizes at 0,10,25,50,75,90,100 percent. Check lettering, crop, shadows, counter, exposed neighbours, no empty rectangles, no control overlap. Review WebM at normal speed and frame by frame for jumps. Tab to controls, use arrows, Home, End, Enter and Escape. Require visible focus, descriptive full-image alt text, 4.5:1 normal text contrast, 44px touch targets, dialog focus containment and return. Test reduced motion, native touch and offline loading. Deliver local files, source manifest, screenshots and recording. Record any unmet tests separately.
