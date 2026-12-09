# Catalogue fix report

Generated from PRODUCT_AUDIT.md by scripts/build-catalog-from-audit.mjs.

## Rollback checkpoint

Branch: codex/fix-catalogue-audit. Pre-change checkpoint: 1cb6fad. Originals are read-only inputs.

## Coverage and counts

1,034 parsed rows = 545 distinct U IDs + 489 exact-copy rows. No U ID skipped.

Published products: 406. Merged distinct records: 71. Held for review: 62. Excluded non-products: 6. Exact-copy rows excluded from product creation: 489.

| Category | Published |
| --- | ---: |
| outdoor-play | 88 |
| multiplay-systems | 18 |
| outdoor-gym | 97 |
| indoor-play | 0 |
| gym-equipment | 137 |
| pool-slides | 0 |
| park-furniture | 6 |
| accessories-other | 60 |

## Decisions and audit differences

No proposed category was overridden. The user's decisions resolve the audit's taxonomy questions. U193 is named Park Bench Range because its catalogue page contains multiple products. Repeated names gain a visual phrase from the audit or a short visually checked colour/shape qualifier; these are not model codes. Name collisions without distinguishing evidence are held.

Low-resolution-only products remain accessible on their detail page at natural size with lowRes:true, but their cards use a photo placeholder and they cannot be featured or category covers. Tiny gallery alternates are omitted when a better view exists. All approved gallery files are JPEG quality 80, maximum 1600 px, without enlargement.

Additional images with people, unverified watermarks, or unresolved business scope flagged by the audit are held conservatively. U254/U331 and U140/U287 are not merged: the visible tile sets and station details differ. Individual animal crops are not merged into the mixed range U157. Other visually unconfirmed similarities remain separate.

Six clean high-confidence featured sources: U020, U055, U124, U171, U382, U544 across six categories. Pool slides and indoor play have no approved products and retain coming-soon states. Category covers and home/solution images use approved catalogue records.

## Required old-record replacements

| Old slug | Source | New name/category | Destination |
| --- | --- | --- | --- |
| outdoor-single-leg-press-station-7 | U017 | Multi-Station Gym (Bench, guided bar and overhead cable attachments) / gym-equipment | /products/multi-station-gym-bench-guided-bar-and-overhead-cable-attachments |
| outdoor-parallel-bar-station-8 | U018 | Multi-Station Gym (Red frame with several seats and weight stacks) / gym-equipment | /products/multi-station-gym-red-frame-with-several-seats-and-weight-stacks |
| outdoor-pull-up-bar-9 | U019 | Dumbbell Pair (Black Hexagonal, Upright Pair) / gym-equipment | /products/dumbbell-pair-black-hexagonal-upright-pair |
| outdoor-sky-walker-10 | U020 | Spin Bike (Stationary bike with saddle, handlebars and enclosed drive) / gym-equipment | /products/spin-bike-stationary-bike-with-saddle-handlebars-and-enclosed-drive |
| outdoor-air-walker-station-32 | U042 | Stair Climber / gym-equipment | /products/stair-climber |
| weight-plates-12 | U022 | Outdoor Cross Trainer (Standing pedals linked to upright handles) / outdoor-gym | /products/outdoor-cross-trainer-standing-pedals-linked-to-upright-handles |
| straight-playground-slide-13 | U023 | Outdoor Parallel Bar Station (Post-mounted paired curved handrails) / outdoor-gym | /products/outdoor-parallel-bar-station-post-mounted-paired-curved-handrails |
| garden-bench-65 | U071 | Cable Curl Bar Attachment (Angled handle with central swivel and dark grips) / accessories-other | /products/cable-curl-bar-attachment-angled-handle-with-central-swivel-and-dark-grips |

## Needs human review (including excluded assets)

| Source | Audit name | Disposition | Reason |
| --- | --- | --- | --- |
| U024 | Smith and Cable Machine | review | Unverified third-party watermark: obtain clean original. Prefer clean original; avoid this version as product hero: Watermark |
| U039 | Wrist Curl Machine | review | Low confidence: needs human identification. Hold precise product naming pending confirmation: Exact exercise function needs confirmation; background equipment |
| U069 | Standing Lateral Raise Machine | review | Low confidence: needs human identification. Prefer product-only photo; confirm permission before publishing identifiable people: Best visual guess; person face prominent; workshop clutter |
| U074 | Double Slide | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person visible; Low resolution/detail risk (591×444 px) |
| U075 | Lever Strength Machine | review | Low confidence: needs human identification. Hold precise product naming pending confirmation: Exact exercise and completeness unclear; workshop clutter |
| U088 | Cable Crossover Machine | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person visible; clutter |
| U162 | Four-Seat Seesaw | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person in background |
| U163 | Paint Colour Samples | review | Paint tins: business relevance unconfirmed. Hold for business/product confirmation: Material illustration, not equipment; confirm business relevance |
| U173 | No Product Photo | excluded | Non-product or sensitive document. Exclude from product listings: Do not use; no visible product; baked-in specifications; not a fitness-station photograph; Low resolution/detail risk (691×199 px) |
| U175 | Climbing Frame with Slide | review | People flagged by the audit: permission unconfirmed. Prefer clean original; avoid this version as product hero: Catalogue text; children and faces; multiple background products |
| U201 | Outdoor Pendulum Station | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person partly cropped; face not visible |
| U218 | Incline Chest Press Machine | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person partially visible; background equipment |
| U221 | Cable Crossover Machine | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People and multiple machines in background |
| U238 | Outdoor Parallel Bars | review | Unverified third-party watermark: obtain clean original. Prefer clean original; avoid this version as product hero: Watermark across equipment; Low resolution/detail risk (500×390 px) |
| U240 | Seated Shoulder Press Machine | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person partly visible; other machines |
| U251 | Barbell with Weight Plates | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person cropped; multiple components; lifestyle crop; Low resolution/detail risk (699×233 px) |
| U267 | Swimming Pool Slide | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People and faces; low detail; Low resolution/detail risk (348×237 px) |
| U268 | Wave Slide Chute | review | People flagged by the audit: permission unconfirmed. Prefer clean original; avoid this version as product hero: Catalogue text; cropped child; unverified dimensions; Low resolution/detail risk (267×264 px) |
| U274 | Straight Slide | review | Unverified third-party watermark: obtain clean original. Prefer clean original; avoid this version as product hero: Repeated watermark across image |
| U288 | Wave Slide | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Photo of screen or print; severe pixelation; replace |
| U289 | Four-Seat Merry-Go-Round | review | Another supplier’s watermark/contact details. Prefer clean original; avoid this version as product hero: Prominent supplier watermark and contact details |
| U290 | Merry-Go-Round | review | Another supplier’s watermark/contact details. Prefer clean original; avoid this version as product hero: Supplier watermark; Low resolution/detail risk (532×597 px) |
| U292 | Bench Swing | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Screenshot-like borders and clipped graphic |
| U294 | Group Rocker | review | Another supplier’s watermark/contact details. Prefer clean original; avoid this version as product hero: Supplier watermark; person and second rocker |
| U306 | Seated Row Machine | review | Low confidence: needs human identification. Hold precise product naming pending confirmation: Best visual guess; seat partly obscured |
| U318 | Play Tower with Slide and Swing | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Photographed screen; severe moire; replace; Low resolution/detail risk (395×367 px) |
| U323 | Swimming Pool Spiral Slide | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Children and faces; people in swimwear |
| U324 | Swimming Pool Spiral Slide | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Children and faces; alternate crop/view of 323 |
| U343 | No Product Photo | excluded | Non-product or sensitive document. Exclude from product listings: Personal contact details; unrelated to product listing; exclude |
| U354 | Multi-Station Gym | review | Unverified third-party watermark: obtain clean original. Prefer clean original; avoid this version as product hero: Watermark; multiple stations |
| U369 | Mirrored Decorative Vase | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People and partial faces; busy background |
| U371 | Shell-Shaped Decorative Seat | review | Low confidence: needs human identification. Hold for business/product confirmation: Confirm seat versus fountain; unfinished workshop item |
| U373 | Decorative Entrance Facade | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People; installation, not individual product |
| U375 | Elephant Sculpture | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone screenshot; black borders |
| U379 | Decorative Elephant Display | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone screen photographed; interface; people |
| U380 | Giraffe Sculpture | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone screenshot with interface |
| U384 | Giraffe Sculpture Group | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Multiple products; screenshot-style black borders |
| U385 | Decorative Console and Mirror | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Child face prominent; do not use as product hero |
| U386 | Giraffe Sculpture | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone gallery screenshot and interface |
| U389 | Decorative Console and Mirror | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Near duplicate of 385; child face |
| U397 | Flamingo Sculpture | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone screenshot; people; interface |
| U413 | Lotus Decorative Light | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Photo of screen or glossy image; verify light function |
| U416 | Decorative Lighting Catalogue | review | Low confidence: needs human identification. Hold for business/product confirmation: Photographed brochure; person holding it; multiple products; not usable hero |
| U422 | No Individual Product | excluded | Brand asset: not a product. Exclude from product listings: Brand text; multiple products; use only as branding |
| U423 | No Product Photo | excluded | Brand asset: not a product. Exclude from product listings: Brand asset; exclude from product catalogue |
| U424 | No Product Photo | excluded | Brand asset: not a product. Exclude from product listings: Brand asset; exclude from product catalogue |
| U425 | No Product Photo | excluded | Non-product or sensitive document. Exclude from product listings: Business/contact/payment information; exclude |
| U429 | Circular Monkey Bars | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone social screenshot; text; interface; multiple clipped products |
| U430 | Four-Seat Merry-Go-Round | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone screenshot; black borders; clutter |
| U432 | Merry-Go-Round | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone social screenshot; interface; black borders |
| U433 | Seesaw Frame | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People; partial occlusion; tilted photo |
| U443 | Four-Seat Seesaw | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person face; dark night photo; timestamp |
| U444 | Four-Seat Seesaw | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Dark; cropped equipment; person partly visible; related to 443 |
| U445 | Aeroplane Play Structure Shell | review | Business scope or product completeness unconfirmed. Hold for business/product confirmation: Incomplete structure; painted text |
| U451 | Duck-Seat Merry-Go-Round | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People and faces; timestamp |
| U453 | Two-Seat Seesaw | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person face prominent; clutter |
| U454 | Duck-Seat Merry-Go-Round | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People and faces; alternate view of 451; timestamp |
| U467 | Twin-Tower Play System | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person face; alternate view of 466 |
| U469 | Dome Climber | review | People flagged by the audit: permission unconfirmed. Prefer clean original; avoid this version as product hero: Phone watermark; person partly visible |
| U470 | Twin-Tower Play System | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person on equipment; alternate view of 466 |
| U473 | Connected Play Towers | review | Phone/social screenshot or photographed screen: clean original required. Replace with original clean photo before use as product hero: Phone gallery screenshot; same installation as 463/476 |
| U481 | Basketball Hoop Stand | review | People flagged by the audit: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person in background |
| U503 | Outdoor Fitness Station Range | review | Low confidence: needs human identification. Hold precise product naming pending confirmation: Multiple products; packaging obscures exact functions |
| U527 | Twin-Tower Play System | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person face; alternate view of 467 |
| U532 | Multi-Tower Play System | review | Another supplier’s watermark/contact details. Prefer clean original; avoid this version as product hero: Supplier logo and model text; rendering; Low resolution/detail risk (512×402 px) |
| U534 | Twin-Tower Play System | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person face; alternate view of 466 |
| U535 | Twin-Tower Play System | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: Person face; installation debris; timestamp |
| U540 | Play Towers with Slides | review | Identifiable people/children: permission unconfirmed. Prefer product-only photo; confirm permission before publishing identifiable people: People and faces; tilted photo; timestamp |

## Visually confirmed merges

| Merged source | Primary source | Published slug |
| --- | --- | --- |
| U010 | U009 | smith-and-cable-machine-guided-bar-inside-cable-frame |
| U013 | U282 | smith-and-cable-machine-guided-bar-pulley-towers-and-attachments |
| U014 | U036 | smith-and-cable-machine-red-and-black-guided-bar-cable-frame |
| U016 | U050 | flat-chest-press-machine-flat-bench-below-red-lever-arms |
| U041 | U020 | spin-bike-stationary-bike-with-saddle-handlebars-and-enclosed-drive |
| U096 | U037 | seated-shoulder-press-machine-upright-seat-and-overhead-lever-handles |
| U106 | U103 | multi-station-gym-several-cable-stacks-seats-and-overhead-bars |
| U110 | U101 | two-seat-seesaw-single-pivoting-beam-with-red-seats |
| U119 | U228 | outdoor-air-walker-two-suspended-pedals-inside-upright-frame |
| U121 | U054 | spiral-slide-red-spiral-chute-with-access-ladder |
| U130 | U101 | two-seat-seesaw-single-pivoting-beam-with-red-seats |
| U133 | U359 | outdoor-double-cross-trainer |
| U144 | U156 | outdoor-pull-up-and-dip-station |
| U145 | U142 | outdoor-cross-trainer-standing-pedals-linked-to-tall-handles |
| U167 | U123 | spiral-slide-yellow-spiral-chute-with-access-ladder |
| U179 | U055 | park-bench-slatted-seat-and-back-with-ornate-armrests |
| U183 | U118 | four-seat-seesaw-two-parallel-pivoting-beams-with-four-red-seats |
| U184 | U101 | two-seat-seesaw-single-pivoting-beam-with-red-seats |
| U185 | U117 | glider-swing |
| U187 | U181 | double-swing-set-two-suspended-seats-beneath-curved-end-frame |
| U207 | U137 | outdoor-double-chest-press-two-seats-with-paired-lever-arms |
| U210 | U208 | play-tower-with-slides-and-swings-roofed-platform-with-three-chutes-and-attached-swings |
| U222 | U141 | outdoor-sit-up-bench-curved-slatted-exercise-bench-with-rollers |
| U223 | U525 | outdoor-shoulder-wheel-station-large-green-hand-wheels-on-black-post |
| U231 | U112 | outdoor-cross-trainer-pedals-linked-to-tall-moving-handles |
| U233 | U194 | merry-go-round-round-platform-with-benches-and-white-rails |
| U253 | U033 | weightlifting-platform |
| U255 | U276 | outdoor-seated-leg-extension |
| U264 | U260 | leg-extension-and-curl-machine-seat-with-adjustable-lever-and-leg-rollers |
| U275 | U100 | merry-go-round-red-circular-platform-with-upright-handrails |
| U278 | U181 | double-swing-set-two-suspended-seats-beneath-curved-end-frame |
| U280 | U182 | wave-slide-black-ladder |
| U291 | U115 | outdoor-sit-up-bench-station |
| U295 | U279 | merry-go-round-grey-round-platform-with-green-handrails |
| U303 | U006 | cable-crossover-machine-twin-adjustable-cable-towers-and-overhead-bar |
| U307 | U090 | adjustable-weight-bench-yellow-frame-with-adjustable-backrest |
| U310 | U265 | lat-pulldown-machine-cable-tower-overhead-bar-and-long-padded-seat |
| U311 | U244 | incline-leg-press-machine-inclined-rails-with-seat-footplate-and-plates |
| U353 | U076 | multi-station-gym-white-frame-with-several-seats-and-cable-stacks |
| U356 | U342 | outdoor-seated-leg-press-single-seat-facing-central-foot-supports |
| U357 | U124 | outdoor-parallel-bar-station-central-post-supporting-two-curved-handrails |
| U374 | U364 | patterned-elephant-sculpture |
| U392 | U390 | cartoon-figure-sculptures-two-large-stylised-human-figures |
| U404 | U398 | mirrored-elephant-sculpture-reflective-elephant-with-raised-trunk |
| U408 | U394 | deer-sculpture-pair-two-antlered-deer-figures |
| U409 | U395 | giraffe-sculpture-pair-white-and-purple-long-necked-figures |
| U411 | U410 | flamingo-sculpture-group-several-blue-bird-figures-on-bases |
| U417 | U414 | flamingo-sculpture-group-pink-reflective-birds-on-white-bases |
| U442 | U438 | car-seat-seesaw |
| U447 | U446 | aeroplane-play-system-aeroplane-body-with-two-slides-and-access-ladders |
| U459 | U426 | animal-spring-rider |
| U461 | U426 | animal-spring-rider |
| U463 | U476 | connected-play-towers |
| U466 | U536 | twin-tower-play-system-roofed-towers-with-spiral-twin-open-and-tube-slides |
| U468 | U464 | multi-tower-play-system |
| U472 | U464 | multi-tower-play-system |
| U474 | U464 | multi-tower-play-system |
| U479 | U436 | bird-seat-merry-go-round |
| U480 | U545 | twin-tower-play-system-roofed-towers-with-climbing-wall-and-tube-slide |
| U496 | U156 | outdoor-pull-up-and-dip-station |
| U498 | U499 | outdoor-exercise-bike-green-saddle-and-crank-with-fixed-handlebar |
| U509 | U154 | outdoor-double-waist-twister |
| U526 | U536 | twin-tower-play-system-roofed-towers-with-spiral-twin-open-and-tube-slides |
| U528 | U464 | multi-tower-play-system |
| U529 | U464 | multi-tower-play-system |
| U530 | U464 | multi-tower-play-system |
| U533 | U464 | multi-tower-play-system |
| U537 | U478 | twin-tower-play-system-roofed-towers-joined-by-bridge-with-spiral-slide |
| U538 | U462 | play-towers-with-slides-connected-roofed-towers-with-spiral-and-straight-slides |
| U542 | U544 | twin-tower-play-system-connected-towers-with-straight-spiral-and-tube-slides |
| U543 | U544 | twin-tower-play-system-connected-towers-with-straight-spiral-and-tube-slides |

## Complete 301 redirect map

| Old URL | Destination | Status |
| --- | --- | --- |
| /products/garden-slide | /products/straight-slide-single-green-chute-with-access-ladder | 301 |
| /products/assisted-dip-and-chin-up-station-1 | /products/lat-pulldown-machine-seat-and-overhead-pull-handles-on-weight-stack-frame | 301 |
| /products/butterfly-chest-press-machine-2 | /products/dumbbell-rack-with-dumbbells | 301 |
| /products/dumbbell-set-3 | /products/smith-and-cable-machine-guided-bar-pulley-towers-and-attachments | 301 |
| /products/indoor-gym-equipment-range-4 | /products/smith-and-cable-machine-red-and-black-guided-bar-cable-frame | 301 |
| /products/multi-station-home-gym-5 | /products/leg-extension-machine-seated-machine-with-lower-leg-rollers | 301 |
| /products/olympic-barbell-rods-6 | /products/flat-chest-press-machine-flat-bench-below-red-lever-arms | 301 |
| /products/outdoor-single-leg-press-station-7 | /products/multi-station-gym-bench-guided-bar-and-overhead-cable-attachments | 301 |
| /products/outdoor-parallel-bar-station-8 | /products/multi-station-gym-red-frame-with-several-seats-and-weight-stacks | 301 |
| /products/outdoor-pull-up-bar-9 | /products/dumbbell-pair-black-hexagonal-upright-pair | 301 |
| /products/outdoor-sky-walker-10 | /products/spin-bike-stationary-bike-with-saddle-handlebars-and-enclosed-drive | 301 |
| /products/dumbbells-11 | /products/spin-bike-stationary-bike-with-flywheel-and-adjustable-saddle | 301 |
| /products/weight-plates-12 | /products/outdoor-cross-trainer-standing-pedals-linked-to-upright-handles | 301 |
| /products/straight-playground-slide-13 | /products/outdoor-parallel-bar-station-post-mounted-paired-curved-handrails | 301 |
| /products/flat-weight-bench-17 | /products/seated-chest-press-machine-reclined-seat-and-paired-forward-lever-handles | 301 |
| /products/weight-plates-18 | /products/squat-machine-shoulder-pads-above-angled-standing-platform | 301 |
| /products/dumbbell-rack-22 | /products/smith-machine-guided-bar-with-hooks-inside-tall-frame | 301 |
| /products/stationary-exercise-cycle-31 | /products/spin-bike-stationary-bike-with-saddle-handlebars-and-enclosed-drive | 301 |
| /products/outdoor-air-walker-station-32 | /products/stair-climber | 301 |
| /products/indoor-rowing-machine-37 | /products/smith-machine-red-frame-with-guided-bar-and-storage-pegs | 301 |
| /products/outdoor-merry-go-round-58 | /products/smith-machine-red-frame-with-guided-bar-and-storage-pegs | 301 |
| /products/weight-lifting-platform-43 | /products/flat-weight-bench | 301 |
| /products/garden-bench-65 | /products/cable-curl-bar-attachment-angled-handle-with-central-swivel-and-dark-grips | 301 |
| /products/manual-treadmill-75 | /products/merry-go-round-red-circular-platform-with-four-seats | 301 |
| /products/outdoor-multi-seat-spinner-230 | /products/incline-leg-press-machine-inclined-rails-footplate-and-padded-carriage | 301 |
| /products/double-slide-88 | /products/incline-leg-press-machine-red-inclined-frame-with-footplate-and-padded-seat | 301 |
| /products/circular-merry-go-round-92 | /products/seated-shoulder-press-machine-upright-seat-and-overhead-lever-handles | 301 |
| /products/outdoor-air-walker-93 | /products/seated-chest-press-machine-yellow-paired-press-arms-around-upright-padded-seat | 301 |
| /products/four-seat-merry-go-round-97 | /products/two-seat-seesaw-single-pivoting-beam-with-red-seats | 301 |
| /products/seesaw-seat-with-handle-281 | /products/prone-leg-curl-machine-horizontal-padded-bench-with-leg-rollers-and-stack | 301 |
| /products/outdoor-fitness-station-216 | /products/multi-station-gym-several-cable-stacks-seats-and-overhead-bars | 301 |
| /products/cross-trainer-station | /products/outdoor-cross-trainer-pedals-linked-to-tall-moving-handles | 301 |
| /products/outdoor-rotating-platform-110 | /products/curved-monkey-bars | 301 |
| /products/outdoor-playground-slide-290 | /products/curved-monkey-bars | 301 |
| /products/outdoor-fitness-equipment-291 | /products/curved-monkey-bars | 301 |
| /products/seated-trainer-station | /products/outdoor-seated-row-station-post-mounted-seat-and-paired-pulling-handles | 301 |
| /products/duck-rocker | /products/duck-seat-merry-go-round-four-duck-shaped-seats-on-radial-rotating-frame | 301 |
| /products/round-playground-spinner-116 | /products/outdoor-air-walker-two-suspended-pedals-inside-upright-frame | 301 |
| /products/outdoor-swing-frame-119 | /products/canopy-bench-swing | 301 |
| /products/multi-seat-seesaw-120 | /products/spiral-slide-yellow-spiral-chute-with-access-ladder | 301 |
| /products/duck-spring-rider-126 | /products/seated-chest-press-machine-reclined-seat-and-forward-lever-handles | 301 |
| /products/swing-frame-127 | /products/two-seat-seesaw-single-pivoting-beam-with-red-seats | 301 |
| /products/outdoor-air-walker-129 | /products/outdoor-shoulder-wheel-station-two-hand-wheels-on-upright-post | 301 |
| /products/outdoor-surf-board-trainer-131 | /products/outdoor-double-cross-trainer | 301 |
| /products/outdoor-abdominal-bench-132 | /products/outdoor-double-cross-trainer | 301 |
| /products/chicken-rider-seesaw-133 | /products/outdoor-double-cross-trainer | 301 |
| /products/outdoor-rotary-climber-134 | /products/outdoor-exercise-rider-saddle-linked-to-handlebar-and-foot-supports | 301 |
| /products/outdoor-air-walker-station-136 | /products/outdoor-triple-waist-twister-three-standing-discs-around-central-handrail | 301 |
| /products/climbing-frame-137 | /products/outdoor-shoulder-wheel-station-four-hand-wheels-on-central-post | 301 |
| /products/double-seesaw-138 | /products/outdoor-double-chest-press-two-seats-with-paired-lever-arms | 301 |
| /products/arch-swing-set-139 | /products/merry-go-round-circular-play-platform-wrapped-for-transport | 301 |
| /products/spiral-tube-slide-140 | /products/outdoor-exercise-rider-seat-with-linked-pull-handle-and-foot-supports | 301 |
| /products/outdoor-leg-press-142 | /products/outdoor-sit-up-bench-curved-slatted-exercise-bench-with-rollers | 301 |
| /products/four-seat-merry-go-round-300 | /products/outdoor-cross-trainer-standing-pedals-linked-to-tall-handles | 301 |
| /products/outdoor-air-walker-144 | /products/outdoor-air-walker-and-twister-station | 301 |
| /products/outdoor-tai-chi-wheels-146 | /products/outdoor-pull-up-and-dip-station | 301 |
| /products/outdoor-chest-press-148 | /products/outdoor-double-chest-press-two-seats-and-paired-lever-handles | 301 |
| /products/outdoor-abdominal-bench-151 | /products/outdoor-rowing-station | 301 |
| /products/outdoor-cross-trainer-155 | /products/adjustable-weight-bench-red-frame-with-adjustable-black-backrest | 301 |
| /products/outdoor-chin-up-bar-154 | /products/seated-and-standing-waist-twister | 301 |
| /products/outdoor-rower-157 | /products/seated-chest-press-machine-upright-seat-and-paired-forward-press-levers | 301 |
| /products/outdoor-air-walker-158 | /products/spiral-slide-blue-spiral-chute-with-red-access-ladder | 301 |
| /products/outdoor-abdominal-bench-162 | /products/animal-spring-rider-range | 301 |
| /products/curved-chute-slide-163 | /products/monkey-bars-straight-overhead-ladder-and-end-ladders | 301 |
| /products/spring-rider-range-167 | /catalog/outdoor-play | 301 |
| /products/outdoor-parallel-bars-168 | /catalog/accessories-other | 301 |
| /products/outdoor-seesaw-172 | /products/spiral-slide-yellow-spiral-chute-with-access-ladder | 301 |
| /products/outdoor-seesaw-174 | /products/duck-spring-rider-blue-duck-shaped-seat-on-coil-spring | 301 |
| /products/bear-spring-rider-175 | /products/wave-slide-yellow-ladder | 301 |
| /products/horse-spring-rider-176 | /products/wave-slide-yellow-ladder | 301 |
| /products/curved-slide-178 | /products/multi-station-gym-several-weight-stacks-seats-and-cable-attachments | 301 |
| /products/double-twister-station-179 | /catalog/accessories-other | 301 |
| /products/outdoor-swing-set-181 | /catalog/outdoor-play | 301 |
| /products/monkey-bar-climber-183 | /products/duck-spring-rider-orange-duck-shaped-spring-rider | 301 |
| /products/climbing-ladder-184 | /products/smith-and-cable-machine-guided-bar-pulley-handles-and-weight-bench | 301 |
| /products/outdoor-seesaw-187 | /products/double-swing-set-two-suspended-seats-beneath-curved-end-frame | 301 |
| /products/garden-bench-189 | /products/four-seat-seesaw-two-parallel-pivoting-beams-with-four-red-seats | 301 |
| /products/multi-seat-seesaw | /products/four-seat-seesaw-two-parallel-pivoting-beams-with-four-red-seats | 301 |
| /products/three-seat-seesaw-193 | /products/roller-slide-long-chute-formed-from-coloured-rollers | 301 |
| /products/double-swing-set | /products/double-swing-set-two-suspended-seats-beneath-curved-end-frame | 301 |
| /products/duck-spring-rider-194 | /products/curved-slide | 301 |
| /products/spiral-playground-slide-195 | /products/six-seat-merry-go-round | 301 |
| /products/outdoor-swing-set-197 | /products/horse-spring-rider-red-horse-shaped-seat-on-coil-spring | 301 |
| /products/spring-rider-horse | /products/horse-spring-rider-red-horse-shaped-seat-on-coil-spring | 301 |
| /products/curved-playground-slide-198 | /products/straight-slide-long-blue-chute-with-red-access-ladder | 301 |
| /products/outdoor-fitness-station-199 | /products/park-bench-range | 301 |
| /products/horse-spring-rider-201 | /products/merry-go-round-round-platform-with-benches-and-white-rails | 301 |
| /products/outdoor-straight-slide-202 | /products/cat-spring-rider-yellow-cat-shaped-seat-on-spring | 301 |
| /products/duck-spring-rider-200 | /products/climbing-wall-and-rope-net | 301 |
| /products/four-seat-merry-go-round-204 | /products/outdoor-pendulum-station-suspended-double-foot-platform-beneath-handrail | 301 |
| /products/duck-spring-rider-205 | /products/outdoor-exercise-rider-saddle-linked-to-pulling-handle-and-footrests | 301 |
| /products/playground-climbing-wall-206 | /products/outdoor-exercise-rider-saddle-linked-to-pulling-handle-and-footrests | 301 |
| /products/spiral-slide-207 | /products/outdoor-double-chest-press-flower-top | 301 |
| /products/outdoor-seesaw-208 | /products/outdoor-double-chest-press-flower-top | 301 |
| /products/park-bench-212 | /products/outdoor-parallel-bar-station-fixed-paired-curved-handrails-on-post | 301 |
| /products/outdoor-balance-trainer-213 | /products/outdoor-shoulder-wheel-station-two-large-hand-wheels-on-upright-post | 301 |
| /products/outdoor-rotary-wheel-station-215 | /products/outdoor-double-chest-press-two-seats-with-paired-lever-arms | 301 |
| /products/double-slide-set-218 | /products/play-tower-with-slides-and-swings-roofed-platform-several-chutes-and-swing-frame | 301 |
| /products/outdoor-playground-system-219 | /products/play-tower-with-slides-and-swings-roofed-platform-with-three-chutes-and-attached-swings | 301 |
| /products/four-seat-merry-go-round-221 | /products/flat-chest-press-machine-flat-bench-and-paired-red-press-arms | 301 |
| /products/duck-spring-rider-222 | /products/seated-shoulder-press-machine-upright-seat-below-paired-high-lever-handles | 301 |
| /products/straight-playground-slide-223 | /products/adjustable-bench-press-station-adjustable-bench-between-tall-bar-supports | 301 |
| /products/outdoor-fitness-station-224 | /products/incline-chest-press-machine-inclined-backrest-beneath-angled-lever-arms | 301 |
| /products/spring-rider-set-276 | /products/seated-shoulder-press-machine-upright-seat-below-angled-lever-arms | 301 |
| /products/outdoor-abdominal-bench-231 | /catalog/gym-equipment | 301 |
| /products/outdoor-rotary-wheel-station-232 | /products/outdoor-sit-up-bench-curved-slatted-exercise-bench-with-rollers | 301 |
| /products/outdoor-tai-chi-wheel-233 | /products/outdoor-sit-up-bench-curved-slatted-exercise-bench-with-rollers | 301 |
| /products/outdoor-multiplay-structure-237 | /products/spiral-slide-blue-spiral-chute-and-red-ladder | 301 |
| /products/playground-slide-238 | /products/double-wave-slide | 301 |
| /products/multiplay-structure-with-slides-239 | /products/outdoor-air-walker-two-suspended-pedals-inside-upright-frame | 301 |
| /products/indoor-gym-setup-240 | /products/outdoor-air-walker-two-suspended-pedals-inside-upright-frame | 301 |
| /products/outdoor-swing-set-244 | /products/outdoor-exercise-rider-seat-linked-to-handlebar-and-footrests | 301 |
| /products/outdoor-climber-with-slide-245 | /products/outdoor-double-chest-press-two-seats-and-lever-arms-on-shared-frame | 301 |
| /products/outdoor-climbing-frame-247 | /products/outdoor-double-chest-press-two-seats-and-lever-arms-on-shared-frame | 301 |
| /products/outdoor-chin-up-bars-248 | /products/outdoor-cross-trainer-pedals-linked-to-tall-moving-handles | 301 |
| /products/arch-climbing-frame-249 | /products/outdoor-cross-trainer-pedals-linked-to-tall-moving-handles | 301 |
| /products/outdoor-merry-go-round-252 | /products/merry-go-round-round-platform-with-benches-and-white-rails | 301 |
| /products/weight-lifting-platform-263 | /products/incline-leg-press-machine-inclined-rails-with-seat-footplate-and-plates | 301 |
| /products/gym-flooring-tiles-264 | /products/chest-supported-row-machine-padded-support-above-paired-pulling-levers | 301 |
| /products/swimming-pool-slide-277 | /products/upright-weight-bench-compact-padded-seat-with-upright-backrest | 301 |
| /products/straight-playground-slide-278 | /products/seated-preacher-curl-machine | 301 |
| /products/seesaw-seat-279 | /products/hip-adductor-or-abductor-machine-green-seat | 301 |
| /products/rubber-coated-swing-chain-282 | /products/seated-calf-raise-machine-low-seat-and-knee-pads-over-foot-lever | 301 |
| /products/swing-seat-without-hook-280 | /products/leg-extension-and-curl-machine-seat-with-adjustable-lever-and-leg-rollers | 301 |
| /products/swing-hook-assembly-283 | /products/incline-leg-press-machine-sloped-rails-loaded-plates-and-reclined-seat | 301 |
| /products/straight-slide-284 | /products/indoor-strength-machine-range | 301 |
| /products/outdoor-fitness-trainer-287 | /products/lat-pulldown-machine-cable-tower-overhead-bar-and-long-padded-seat | 301 |
| /products/outdoor-multi-station-293 | /products/seesaw-seat | 301 |
| /products/outdoor-play-system-294 | /products/swing-seat | 301 |
| /products/pull-up-bar-295 | /products/seesaw-seat-with-handle | 301 |
| /products/outdoor-horizontal-bars-296 | /products/swing-chain | 301 |
| /products/outdoor-leg-press-station-297 | /products/swing-hanger | 301 |
| /products/playground-slide-298 | /catalog/outdoor-play | 301 |
| /products/outdoor-playground-system-299 | /products/merry-go-round-red-circular-platform-with-upright-handrails | 301 |
| /products/outdoor-surf-board-trainer-301 | /products/outdoor-seated-leg-extension | 301 |
| /products/outdoor-swing-set-302 | /products/outdoor-seated-row-station-twin-back-pads | 301 |
| /products/outdoor-seesaw-303 | /products/double-swing-set-two-suspended-seats-beneath-curved-end-frame | 301 |
| /products/outdoor-seesaw-304 | /products/merry-go-round-grey-round-platform-with-green-handrails | 301 |
| /products/outdoor-seated-trainer-305 | /products/wave-slide-black-ladder | 301 |
| /products/outdoor-swing-set-306 | /products/bench-swing | 301 |
| /products/outdoor-slide-307 | /products/smith-and-cable-machine-guided-bar-pulley-towers-and-attachments | 301 |
| /products/outdoor-play-system-328 | /products/cable-crossover-machine-twin-adjustable-cable-towers-and-overhead-bar | 301 |
| /products/outdoor-air-walker-349 | /products/cable-crossover-machine-twin-adjustable-cable-towers-and-overhead-bar | 301 |
| /products/foam-roller-336 | /products/incline-leg-press-machine-inclined-rails-with-seat-footplate-and-plates | 301 |
| /products/exercise-ball-337 | /products/pec-deck-machine-compact-seat-between-upright-pivoting-arms | 301 |
| /products/ab-roller-338 | /products/leg-extension-and-curl-machine-seated-machine-with-adjustable-roller-lever | 301 |
| /products/push-up-bars-339 | /products/pec-deck-machine-upright-seat-below-paired-pivoting-arms | 301 |
| /products/outdoor-air-walker-346 | /products/pec-deck-machine-upright-seat-below-paired-pivoting-arms | 301 |
| /products/dumbbell-set-340 | /products/outdoor-pendulum-station-post-mounted-handrails-and-suspended-foot-platforms | 301 |
| /products/gym-floor-mat-341 | /products/outdoor-seated-and-standing-twister-seat-and-standing-disc-beside-circular-handrail | 301 |
| /products/outdoor-air-walker-station-342 | /products/seated-row-machine-long-seat-and-cable-linked-pulling-handles | 301 |
| /products/outdoor-cross-trainer-343 | /catalog/multiplay-systems | 301 |
| /products/multi-gym-machine-344 | /products/multi-station-gym-black-cable-towers-seats-and-several-attachments | 301 |
| /products/outdoor-tai-chi-wheel-station-347 | /products/lat-pulldown-machine-high-cable-bar-above-seat-and-thigh-rollers | 301 |
| /products/outdoor-chin-up-bar-348 | /products/prone-leg-curl-machine-long-padded-bench-with-ankle-roller-lever | 301 |
| /products/outdoor-abdominal-bench-350 | /catalog/pool-slides | 301 |
| /products/outdoor-gym-station-353 | /products/exercise-mat | 301 |
| /products/seated-exercise-station | /products/outdoor-seated-leg-press-single-seat-facing-central-foot-supports | 301 |
| /products/arm-exercise-station | /products/outdoor-parallel-bar-station-central-post-supporting-two-curved-handrails | 301 |
| /products/horizontal-bar-set | /products/outdoor-horizontal-bar-set | 301 |
| /products/cross-walker-station | /products/outdoor-double-cross-trainer | 301 |
| /products/decorative-elephant-sculpture-2 | /products/elephant-sculpture | 301 |
| /products/garden-lawn-sculpture-3 | /products/reclining-figure-sculpture | 301 |
| /products/decorative-elephant-statue-4 | /products/decorative-elephant-sculpture | 301 |
| /products/decorative-elephant-sculpture-5 | /products/patterned-elephant-sculpture | 301 |
| /products/garden-deer-sculpture-6 | /products/deer-sculpture-pair-pink-and-pale-purple-standing-deer-figures | 301 |
| /products/decorative-fountain-7 | /products/decorative-console-and-mirror | 301 |
| /products/decorative-statue-set-8 | /products/decorative-vase-range-several-ornate-painted-pedestal-vases | 301 |
| /products/decorative-swan-sculpture-9 | /products/mirrored-decorative-vases | 301 |
| /products/decorative-garden-sculpture-10 | /catalog/accessories-other | 301 |
| /products/decorative-swan-pair-11 | /products/bird-sculpture-set | 301 |
| /products/shell-garden-fountain-12 | /catalog/accessories-other | 301 |
| /products/decorative-figurines-13 | /products/welcome-figure-sculptures | 301 |
| /products/outdoor-gateway-sculpture-15 | /products/patterned-elephant-sculpture | 301 |
| /products/garden-giraffe-sculpture-16 | /catalog/accessories-other | 301 |
| /products/decorative-elephant-sculpture-42 | /catalog/accessories-other | 301 |
| /products/decorative-animal-sculpture-20 | /products/camel-sculpture-pair | 301 |
| /products/decorative-giraffe-sculpture-21 | /products/giraffe-sculpture-pair-two-tall-blue-patterned-giraffes | 301 |
| /products/decorative-cow-sculpture-22 | /products/cow-and-calf-sculptures | 301 |
| /products/garden-giraffe-statue-26 | /products/giraffe-sculpture-brown-and-cream-standing-giraffe | 301 |
| /products/blue-giraffe-sculpture-27 | /products/giraffe-sculpture-blue-and-white-giraffe-on-base | 301 |
| /products/decorative-swan-sculpture-32 | /products/elephant-sculpture-pair-two-grey-elephants-with-raised-trunks | 301 |
| /products/decorative-lion-head-37 | /products/lion-head-sculpture | 301 |
| /products/decorative-deer-sculpture-38 | /products/deer-sculpture-pair-two-antlered-deer-figures | 301 |
| /products/decorative-giraffe-pair-39 | /products/giraffe-sculpture-pair-white-and-purple-long-necked-figures | 301 |
| /products/decorative-animal-sculpture-40 | /products/decorative-face-stands | 301 |
| /products/decorative-garden-sculpture-43 | /products/mirrored-elephant-sculpture-reflective-elephant-with-raised-trunk | 301 |
| /products/decorative-swan-statues-45 | /products/elephant-sculpture-pair-two-white-elephants-with-ornamental-patterns | 301 |
| /products/garden-deer-sculpture-49 | /products/rearing-horse-sculpture | 301 |
| /products/garden-elephant-sculpture-50 | /products/mirrored-elephant-sculpture-reflective-elephant-with-raised-trunk | 301 |
| /products/decorative-elephant-set-53 | /products/decorative-elephant-pair | 301 |
| /products/decorative-deer-sculpture-54 | /products/deer-sculpture-pair-two-antlered-deer-figures | 301 |
| /products/blue-horse-sculpture-58 | /products/flamingo-sculpture-group-several-blue-bird-figures-on-bases | 301 |
| /products/blue-bird-sculpture-59 | /products/flamingo-sculpture-group-several-blue-bird-figures-on-bases | 301 |
| /products/decorative-bird-sculpture-60 | /products/balloon-shaped-decorative-stands | 301 |
| /products/lotus-fountain-61 | /catalog/accessories-other | 301 |
| /products/pink-flamingo-sculpture-62 | /products/flamingo-sculpture-group-pink-reflective-birds-on-white-bases | 301 |
| /products/blue-fish-sculpture-63 | /products/guitar-playing-figure-sculpture | 301 |
| /products/pink-flamingo-sculpture-65 | /products/flamingo-sculpture-group-pink-reflective-birds-on-white-bases | 301 |
| /products/metal-decorative-vases-66 | /products/decorative-vase-range-four-ornate-pedestal-vases | 301 |
| /products/garden-peacock-sculpture-68 | /products/peacock-sculpture-blue-and-green-seated-peacock-figure | 301 |
| /products/peacock-sculpture-69 | /products/peacock-sculpture-tall-blue-and-gold-coloured-peacock-figure | 301 |
| /products/aeroplane-play-structure | /products/aeroplane-play-system-aircraft-themed-structure-with-slide-and-suspended-swing | 301 |
| /products/multiplay-tower-system-a | /products/multi-tower-play-system | 301 |
| /products/multiplay-tower-system-b | /products/multi-tower-play-system | 301 |
| /products/mushroom-canopy-play-system | /products/twin-tower-play-system-roofed-towers-with-climbing-wall-and-tube-slide | 301 |
| /products/basketball-goal-system | /catalog/accessories-other | 301 |
| /catalog/gym-accessories | /catalog/accessories-other | 301 |
| /catalog/sports-equipment | /catalog/accessories-other | 301 |
| /catalog/decorative-items | /catalog/accessories-other | 301 |

## Retained existing slugs

Only exact audit-confirmed name/category matches retain their previous slug.

- merry-go-round

## Re-running

Run npm run build:catalog, npm run validate:catalog, npx tsc --noEmit, npm run lint and npm run build. PRODUCT_INFO_ROOT can override the source-image root on another machine. Generated ledger accounts for every distinct U ID. Browser/build acceptance results are recorded in CATALOG_VALIDATION.md.
