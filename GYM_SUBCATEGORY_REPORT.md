# Gym Equipment subcategories

Branch: codex/feat-gym-catalogue-filters. Recoverable baseline: b6edd27.

The catalogue contains 406 published products in eight top-level categories, including 137 Gym Equipment items before and after the change. No staged PDF products are part of the published catalogue.

Inspected all 137 primary images and 14 additional gallery views. Classified 124 items and marked 13 for human review. No products are missing from the audit or from All Equipment.

The evidence is in GYM_EQUIPMENT_CLASSIFICATION.json. Supplemental PDF matches were used only where the pictured equipment matched. Some low-resolution images and crowded workshop photos obscured the resistance system. The two range photos show equipment from more than one subcategory.

## Equipment types

| Type | Products |
| --- | ---: |
| Cardio Equipment | 8 |
| Selectorized Strength Machines | 22 |
| Plate-Loaded Machines | 29 |
| Cable & Functional Trainers | 6 |
| Smith Machines & Power Racks | 10 |
| Benches | 22 |
| Free Weights | 12 |
| Storage & Weight Racks | 2 |
| Multi-Station Gyms | 7 |
| Gym Accessories | 1 |
| Bodyweight & Core Stations | 5 |
| Pending review | 13 |

Bodyweight & Core Stations covers pull-up and dip frames, assisted bodyweight stations, a waist twister and a kneeling core carriage. The other equipment types follow the supplied taxonomy. Assisted dip stations are grouped with their bodyweight counterparts even when they use a counterweight.

## Training focuses

A product can count towards more than one focus. Unresolved products and equipment without a verified specific exercise, such as loose weights and storage, have no training focus assigned.

| Focus | Products |
| --- | ---: |
| Chest | 20 |
| Back | 15 |
| Shoulders | 7 |
| Biceps | 1 |
| Triceps | 4 |
| Legs | 18 |
| Glutes | 3 |
| Calves | 1 |
| Core | 6 |
| Full Body | 23 |
| Cardio | 8 |

## Corrections and unresolved products

U345 now displays as Seated Tricep Dip Machine. The operating posture, downward side press handles and layout match the seated tricep dip pictured in corecap 2.pdf, page 6. The old product slug is retained. There were no main category changes.

| Product | Reason for review |
| --- | --- |
| U005 Seated Leg Press Machine | Padded seat faces leg press platform; loading mechanism partly obscured |
| U029 Incline Chest Press Machine (Angled bench beneath paired lever arms) | Press bench under paired lever arms; resistance cannot be isolated visually |
| U038 Incline Chest Press Machine (Inclined seat and paired press arms) | Incline pad and linked press arms; dark view obscures resistance |
| U061 Seated Calf Raise Machine (Seat, knee pad and low foot lever) | Knee pad and foot lever suggest seated calf raise; loading is unclear |
| U067 Indoor Gym Installation | Installation overview with multiple separate products |
| U073 Preacher Curl Station | Angled preacher pad, but seat and loading mechanism are unclear |
| U086 Seated Chest Press Machine (Seat and forward lever handles on compact frame) | Seat and paired press levers, with loading points obscured |
| U097 Seated Chest Press Machine (Yellow paired press arms around upright padded seat) | Yellow lever arms and press seat; loading not clear |
| U152 Seated Chest Press Machine (Upright seat and paired forward press levers) | Paired chest press levers and upright pad; loading points unclear |
| U211 Leg Extension Machine (Seated lever unit with lower-leg rollers) | Front rollers and red levers overlap other equipment. The exact exercise and resistance mechanism need confirmation. |
| U257 Seated Preacher Curl Machine | Angled arm pad and seated curl lever; resistance origin unclear |
| U262 Indoor Strength Machine Range | Room showing separate strength equipment |
| U325 Multi-Function Home Gym | One compact seat with several padded levers; loading and supported uses unclear |

## Browsing behaviour

Equipment types and training focuses accept multiple selections. Within a group, any selected value can match. Across groups and search, all active conditions must match. The filter runs on the full results and renders 24 cards per load. Changing the query, filters, category, tag or sort resets pagination. The Gym Equipment URL preserves filter selections and ignores unknown values. Product details link back to a filtered category page. Related gym products prioritise the same primary type, then shared training focuses.

## Files and regeneration

- GYM_EQUIPMENT_CLASSIFICATION.json and GYM_CLASSIFICATION_PROGRESS.json record the per-product review and its coverage.
- scripts/record-gym-review.mjs records visual batches. npm run build:gym-classification generates the public classification map from the reviewed data.
- src/data/gym-registry.json, src/data/gym-classification.ts, src/data/gym-classification.generated.json, src/data/products.ts and src/data/catalog-schema.ts define, store and validate structured classification. The catalogue builder generates the base catalogue independently, so rebuilding it preserves the classification overlay.
- src/components/CatalogBrowser.tsx and src/components/catalog-filters.ts implement the filters, search and pagination.
- src/app/products/[slug]/page.tsx shows verified classification and links to the filtered category.
- scripts/validate-catalog.mjs, scripts/test-gym-filters.mjs and package.json provide validation and test commands.

## Complete classification

| ID | Published product name | Type | Training focuses | Confidence | Evidence or review reason |
| --- | --- | --- | --- | --- | --- |
| U001 | Dumbbell Pair (Black Hexagonal, Flat Pair) | Free Weights | — | high | Pair of fixed hex dumbbells |
| U002 | Weight Plate Set | Free Weights | — | high | Three loose grip plates |
| U004 | Seated Row Machine (Low seat and cable row frame) | Selectorized Strength Machines | Back | medium | Low pulley and seat on blue weight-stack frame |
| U005 | Seated Leg Press Machine | Pending review | — | low | Padded seat faces leg press platform; loading mechanism partly obscured |
| U006 | Cable Crossover Machine (Twin adjustable cable towers and overhead bar) | Cable & Functional Trainers | Full Body | high | Twin adjustable pulleys on linked stack towers |
| U007 | Adjustable Weight Bench (Padded two-part bench with adjustment frame) | Benches | — | high | Split pad and ladder adjustment |
| U008 | Weight Plate Pair | Free Weights | — | high | Pair of loose hand-grip weight plates |
| U009 | Smith and Cable Machine (Guided bar inside cable frame) | Smith Machines & Power Racks | Full Body | high | Guided horizontal bar inside cable rack |
| U011 | Lat Pulldown Machine (Seat and overhead pull handles on weight-stack frame) | Selectorized Strength Machines | Back | medium | Overhead pulling station with seat and stack |
| U012 | Dumbbell Rack with Dumbbells | Storage & Weight Racks | — | high | Tiered dumbbell storage rack shown stocked |
| U282 | Smith and Cable Machine (Guided bar, pulley towers and attachments) | Smith Machines & Power Racks | Full Body | high | Guided bar, catches and tall cable towers |
| U036 | Smith and Cable Machine (Red and black guided-bar cable frame) | Smith Machines & Power Racks | Full Body | high | Guided bar inside red-and-black rack |
| U015 | Leg Extension Machine (Seated machine with lower-leg rollers) | Plate-Loaded Machines | Legs | medium | Seated leg extension lever and visible loading peg |
| U050 | Flat Chest Press Machine (Flat bench below red lever arms) | Plate-Loaded Machines | Chest | high | Flat bench with pivoting press arms and external loading points |
| U017 | Multi-Station Gym (Bench, guided bar and overhead cable attachments) | Multi-Station Gyms | Full Body | high | Combined guided bar, bench and multiple cable positions |
| U018 | Multi-Station Gym (Red frame with several seats and weight stacks) | Multi-Station Gyms | Full Body | high | Several distinct stations around red stack towers |
| U019 | Dumbbell Pair (Black Hexagonal, Upright Pair) | Free Weights | — | high | Two fixed hex dumbbells, one upright |
| U020 | Spin Bike (Stationary bike with saddle, handlebars and enclosed drive) | Cardio Equipment | Cardio | high | Enclosed drive, cranks, saddle and handlebar |
| U021 | Spin Bike (Stationary bike with flywheel and adjustable saddle) | Cardio Equipment | Cardio | high | Exposed flywheel stationary bike |
| U025 | Multi-Station Gym (Yellow frame with several seats and cable stacks) | Multi-Station Gyms | Full Body | high | Yellow connected weight towers and several seats |
| U026 | Adjustable Cable Pulley Machine | Cable & Functional Trainers | Full Body | high | One stack tower with adjustable height pulley, same configuration as corecap 2 page 18 |
| U027 | Seated Chest Press Machine (Reclined seat and paired forward lever handles) | Plate-Loaded Machines | Chest | medium | Inclined seat and paired press levers with external loading peg |
| U028 | Squat Machine (Shoulder pads above angled standing platform) | Plate-Loaded Machines | Legs, Glutes | medium | Angled foot platform, shoulder pads and plate loading posts |
| U029 | Incline Chest Press Machine (Angled bench beneath paired lever arms) | Pending review | — | low | Press bench under paired lever arms; resistance cannot be isolated visually |
| U030 | Lat Pulldown Machine (Long overhead bar, cable tower and seat) | Selectorized Strength Machines | Back | high | Long pulldown bar on dedicated black stack tower |
| U031 | Lat Pulldown Machine (Overhead bar, seat and thigh pads) | Selectorized Strength Machines | Back | high | Overhead cable bar, thigh pads and stack |
| U032 | Smith Machine (Guided bar with hooks inside tall frame) | Smith Machines & Power Racks | Full Body | high | Guided bar and racking points on tall frame |
| U033 | Weightlifting Platform | Gym Accessories | — | high | Flat freestanding lifting platform without an exercise mechanism |
| U034 | Adjustable Bench Press Station (Adjustable bench between barbell supports) | Benches | Chest | high | Adjustable bench integrated with barbell uprights |
| U035 | Dumbbell Set (Several shiny fixed dumbbells) | Free Weights | — | high | Loose fixed chrome dumbbells |
| U037 | Seated Shoulder Press Machine (Upright seat and overhead lever handles) | Plate-Loaded Machines | Shoulders | medium | High press handles with direct pivot arms and loading pegs |
| U038 | Incline Chest Press Machine (Inclined seat and paired press arms) | Pending review | — | low | Incline pad and linked press arms; dark view obscures resistance |
| U040 | Back Extension Bench (Inclined torso pad with lower leg supports) | Benches | Core | medium | Torso pad and lower-leg anchors on angled platform |
| U042 | Stair Climber | Cardio Equipment | Cardio | high | Moving staircase with handrails and console |
| U043 | Decline Sit-Up Bench (Sloping bench with raised leg rollers) | Benches | Core | high | Declined pad with paired ankle rollers |
| U044 | Decline Sit-Up Bench (Angled padded bench with ankle rollers) | Benches | Core | high | Angled sit-up pad and anchor rollers |
| U045 | Preacher Curl Machine | Plate-Loaded Machines | Biceps | medium | Preacher pad with linked curl arm and horizontal loading sleeve |
| U046 | Seated Shoulder Press Machine (Upright seat below two overhead lever arms) | Plate-Loaded Machines | Shoulders | medium | Overhead press arms with loading sleeves and upright seat |
| U047 | Smith Machine (Red frame with guided bar and storage pegs) | Smith Machines & Power Racks | Full Body | high | Red frame with guided bar and plate storage |
| U049 | Barbell Storage Rack | Storage & Weight Racks | — | high | Several parallel bars stored at shallow staggered heights |
| U051 | Squat Machine (Shoulder and back pads above angled foot platform) | Plate-Loaded Machines | Legs, Glutes | high | Squat foot platform, shoulder pads and side loading projections |
| U052 | Flat Weight Bench | Benches | — | high | Flat padded platform on two supports |
| U053 | Adjustable Weight Bench (Raised backrest and lower leg rollers) | Benches | — | high | Adjustable backrest above roller support |
| U056 | Flat Bench Press Station (Flat bench between barbell supports) | Benches | Chest | high | Flat press bench and paired bar supports |
| U057 | Incline Bench Press Station (Inclined bench between barbell supports) | Benches | Chest | high | Incline press pad between bar uprights |
| U058 | Flat Bench Press Station (Flat bench with racked barbell and plates) | Benches | Chest | high | Flat press bench with racked barbell |
| U059 | Decline Bench Press Station | Benches | Chest | high | Lowered bench with leg rollers and racked bar |
| U060 | Incline Bench Press Station (Inclined bench with separate upright supports) | Benches | Chest | high | Incline bench in dedicated barbell press frame |
| U061 | Seated Calf Raise Machine (Seat, knee pad and low foot lever) | Pending review | — | low | Knee pad and foot lever suggest seated calf raise; loading is unclear |
| U062 | Manual Treadmill with Exercise Attachments | Cardio Equipment | Cardio | high | Sloped manual running belt and upright grips |
| U063 | Smith Machine (Green and black frame with guided bar) | Smith Machines & Power Racks | Full Body | high | Green guided-bar frame with vertical rails |
| U064 | Pec Deck Machine (Yellow Arms) | Selectorized Strength Machines | Chest | medium | Paired pec fly arms and integrated stack |
| U067 | Indoor Gym Installation | Pending review | — | low | Installation overview with multiple separate products |
| U068 | Lat Pulldown Machine (Overhead bar, weight stack and padded seat) | Selectorized Strength Machines | Back | high | Overhead pull lever and thigh supports at stack |
| U072 | Multi-Grip Barbell | Free Weights | — | high | Loose bar with enclosed multi-grip frame |
| U073 | Preacher Curl Station | Pending review | — | low | Angled preacher pad, but seat and loading mechanism are unclear |
| U076 | Multi-Station Gym (White frame with several seats and cable stacks) | Multi-Station Gyms | Full Body | high | One interconnected white gym with multiple stations |
| U077 | Hip Adductor or Abductor Machine (Grey Frame) | Selectorized Strength Machines | Legs | medium | Selectable stack and padded thigh arms; inward versus outward loading unclear |
| U081 | Cable Crossover Machine (Two weight stacks and adjustable pulley columns) | Cable & Functional Trainers | Full Body | high | Two pulley columns and adjustable grips |
| U083 | Incline Leg Press Machine (Inclined rails, footplate and padded carriage) | Plate-Loaded Machines | Legs | high | Inclined sled with external plates and foot platform |
| U084 | Assisted Dip and Pull-Up Machine (Tall frame with overhead grips and assisted support) | Bodyweight & Core Stations | Back, Triceps | medium | Overhead pull-up handles, dip grips and assistance pad |
| U085 | Pull-Up and Dip Station | Bodyweight & Core Stations | Back, Triceps | high | Fixed dip bars and overhead pull-up grips |
| U086 | Seated Chest Press Machine (Seat and forward lever handles on compact frame) | Pending review | — | low | Seat and paired press levers, with loading points obscured |
| U087 | Smith and Cable Machine (Guided bar inside dual cable frame) | Smith Machines & Power Racks | Full Body | high | Guided bar and adjustable cables in a shared frame |
| U089 | Leg Extension Machine (Seated weight-stack unit with large shin rollers) | Selectorized Strength Machines | Legs | medium | Shin roller and seat in front of stack tower |
| U090 | Adjustable Weight Bench (Yellow frame with adjustable backrest) | Benches | — | high | Split adjustable pad on yellow notched frame |
| U091 | Incline Leg Press Machine (Blue inclined rails with large footplate) | Plate-Loaded Machines | Legs | high | Blue sled frame with inclined rails and external load sleeve |
| U092 | Incline Leg Press Machine (Red inclined frame with footplate and padded seat) | Plate-Loaded Machines | Legs | high | Red padded inclined carriage and external loading posts |
| U093 | Weight Plate (Round plate with three hand-grip openings) | Free Weights | — | high | Single grip-hole weight plate |
| U094 | Seated Chest Press Machine (Back-supported seat between two lever handles) | Plate-Loaded Machines | Chest | medium | Paired front press levers with side loading sleeve |
| U095 | Squat Rack | Smith Machines & Power Racks | Full Body | high | Free-standing rack with stepped bar catches |
| U097 | Seated Chest Press Machine (Yellow paired press arms around upright padded seat) | Pending review | — | low | Yellow lever arms and press seat; loading not clear |
| U098 | Treadmill | Cardio Equipment | Cardio | high | Running deck and electronic display |
| U099 | Abdominal Coaster Machine | Bodyweight & Core Stations | Core | medium | Kneeling carriage on curved rail and upper hand supports |
| U102 | Manual Treadmill | Cardio Equipment | Cardio | high | Manual red moving belt and simple rail |
| U103 | Multi-Station Gym (Several cable stacks, seats and overhead bars) | Multi-Station Gyms | Full Body | high | Several exercise positions on interconnected stack frames |
| U104 | Lat Pulldown Machine (White cable tower, overhead bar and seat) | Selectorized Strength Machines | Back | high | Overhead pulldown, thigh roller and stack frame |
| U105 | Prone Leg Curl Machine (Horizontal padded bench with leg rollers and stack) | Selectorized Strength Machines | Legs | medium | Prone bench with lower roller and separate stack |
| U129 | Seated Chest Press Machine (Reclined seat and forward lever handles) | Selectorized Strength Machines | Chest | medium | Reclined press seat and lever handles beside selector tower |
| U148 | Chest-Supported Row Machine (Angled chest pad, footplate and pulling lever) | Plate-Loaded Machines | Back | medium | Chest-support pad, footplate and direct loading sleeve on row lever |
| U149 | Seated Shoulder Press Machine (Upright seat below overhead lever handles) | Plate-Loaded Machines | Shoulders | medium | Round plates mounted on raised shoulder press levers |
| U150 | Adjustable Weight Bench (Red frame with adjustable black backrest) | Benches | — | high | Adjustable split bench on red notched frame |
| U151 | Seated and Standing Waist Twister | Bodyweight & Core Stations | Core | high | Seated and standing twist discs with fixed support |
| U152 | Seated Chest Press Machine (Upright seat and paired forward press levers) | Pending review | — | low | Paired chest press levers and upright pad; loading points unclear |
| U172 | Multi-Station Gym (Several weight stacks, seats and cable attachments) | Multi-Station Gyms | Full Body | high | Joint cable towers with several distinct seats and stations |
| U178 | Smith and Cable Machine (Guided bar, pulley handles and weight bench) | Smith Machines & Power Racks | Full Body | high | Guided bar and cable grips in frame with bench |
| U211 | Leg Extension Machine (Seated lever unit with lower-leg rollers) | Pending review | — | low | Front rollers and red levers overlap other equipment. The exact exercise and resistance mechanism need confirmation. |
| U212 | Flat Chest Press Machine (Flat bench and paired red press arms) | Plate-Loaded Machines | Chest | medium | Flat press bench and external plate sleeves on red press arms |
| U213 | Seated Shoulder Press Machine (Upright seat below paired high lever handles) | Plate-Loaded Machines | Shoulders | medium | High press arms with projecting sleeves either side of upright pad |
| U214 | Adjustable Bench Press Station (Adjustable bench between tall bar supports) | Benches | Chest | high | Incline-adjustable bench between bar supports |
| U215 | Incline Chest Press Machine (Inclined backrest beneath angled lever arms) | Plate-Loaded Machines | Chest | medium | Incline seat and externally loaded orange press arms |
| U216 | Incline Chest Press Machine (Inclined seat and red plate-loaded levers) | Plate-Loaded Machines | Chest | medium | Round plates visibly mounted on red incline press arms |
| U217 | Seated Shoulder Press Machine (Upright seat below angled lever arms) | Plate-Loaded Machines | Shoulders | medium | Overhead press handles and projecting loading sleeve |
| U244 | Incline Leg Press Machine (Inclined rails with seat, footplate and plates) | Plate-Loaded Machines | Legs | high | Inclined sled with plates mounted on axle |
| U245 | Chest-Supported Row Machine (Padded support above paired pulling levers) | Plate-Loaded Machines | Back | medium | Chest-support pad and paired levers with loading plates |
| U246 | Adjustable Weight Bench Pair | Benches | — | high | Two split adjustable benches with roller supports |
| U247 | Weight Plate (Round plate with three grip openings) | Free Weights | — | high | Loose triangular-centre plate with hand grips |
| U248 | Cable Crossover Machine (Twin adjustable cable towers joined overhead) | Cable & Functional Trainers | Full Body | high | Adjustable pulley columns on twin cable towers |
| U249 | Dumbbell Set (Many round fixed dumbbells on floor) | Free Weights | — | high | Loose set of round fixed dumbbells |
| U250 | Adjustable Weight Bench (Red and black adjustable bench) | Benches | — | high | Split red and black adjustable bench |
| U252 | Barbell Bar Set (Three unloaded straight lifting bars) | Free Weights | — | high | Three loose straight bars with weight sleeves |
| U256 | Upright Weight Bench (Compact padded seat with upright backrest) | Benches | — | high | Freestanding upright bench with short seat |
| U257 | Seated Preacher Curl Machine | Pending review | — | low | Angled arm pad and seated curl lever; resistance origin unclear |
| U258 | Hip Adductor or Abductor Machine (Green Seat) | Selectorized Strength Machines | Legs | medium | Thigh pads and shrouded stack frame; inward versus outward loading unclear |
| U259 | Seated Calf Raise Machine (Low seat and knee pads over foot lever) | Plate-Loaded Machines | Calves | medium | Knee pad, low foot support and angled loading horn |
| U260 | Leg Extension and Curl Machine (Seat with adjustable lever and leg rollers) | Selectorized Strength Machines | Legs | medium | Adjustable knee-height lever and rollers on selector stack |
| U261 | Incline Leg Press Machine (Sloped rails, loaded plates and reclined seat) | Plate-Loaded Machines | Legs | high | Inclined leg sled with externally mounted circular plates |
| U262 | Indoor Strength Machine Range | Pending review | — | low | Room showing separate strength equipment |
| U263 | Elliptical Trainer | Cardio Equipment | Cardio | high | Elliptical linked pedals, handles and flywheel |
| U265 | Lat Pulldown Machine (Cable tower, overhead bar and long padded seat) | Selectorized Strength Machines | Back | high | Dedicated overhead pulley and seat on weight tower |
| U298 | Spin Bike Pair | Cardio Equipment | Cardio | high | Two stationary bikes with saddles and enclosed drive |
| U300 | Upright Weight Bench (Padded upright seat on freestanding frame) | Benches | — | high | Separate upright seat and back pad on curved bench frame |
| U301 | Hack Squat Machine | Plate-Loaded Machines | Legs, Glutes | medium | Inclined shoulder-pad sled and lower foot platform with external loading |
| U302 | Seated Shoulder Press Machine (Upright seat below high press levers) | Plate-Loaded Machines | Shoulders | medium | High lever arms with sleeves either side of upright seat |
| U304 | Seated Shoulder Press Machine (Upright seat with overhead press levers) | Plate-Loaded Machines | Shoulders | medium | Overhead blue press levers with side plate sleeves |
| U305 | Incline Leg Press Machine (Reclined seat facing inclined footplate) | Plate-Loaded Machines | Legs | high | Inclined sled and large footplate facing a low reclined seat |
| U308 | Flat Bench Press Station (Bench beneath racked barbell) | Benches | Chest | high | Flat bench below racked free bar |
| U309 | Pec Deck Machine (Black Frame) | Selectorized Strength Machines | Chest | medium | Paired pec fly arms, upright pads and weight tower |
| U312 | Pec Deck Machine (Compact seat between upright pivoting arms) | Selectorized Strength Machines | Chest | medium | Pivoting paired fly arms on compact selector tower |
| U313 | Leg Extension and Curl Machine (Seated machine with adjustable roller lever) | Selectorized Strength Machines | Legs | medium | Adjustable roller lever attached to selectorized tower |
| U314 | Pec Deck Machine (Upright seat below paired pivoting arms) | Selectorized Strength Machines | Chest | medium | Paired pivoting arms above upright seat with weight tower |
| U317 | Seated Row Machine (Long seat and cable-linked pulling handles) | Selectorized Strength Machines | Back | medium | Low seat and chest-level pulling handles on a dedicated stack frame |
| U319 | Multi-Station Gym (Black cable towers, seats and several attachments) | Multi-Station Gyms | Full Body | high | Multiple handles and seats on one cable gym |
| U320 | Flat Bench Press Station (Flat bench between barbell uprights) | Benches | Chest | high | Flat pad below dedicated barbell supports |
| U321 | Lat Pulldown Machine (High cable bar above seat and thigh rollers) | Selectorized Strength Machines | Back | high | High pulldown arm, thigh pads and stack tower |
| U322 | Prone Leg Curl Machine (Long padded bench with ankle roller lever) | Selectorized Strength Machines | Legs | medium | Horizontal bench with roller and a stack tower |
| U325 | Multi-Function Home Gym | Pending review | — | low | One compact seat with several padded levers; loading and supported uses unclear |
| U334 | Cable Crossover Machine (Blue twin weight-stack columns with pulleys) | Cable & Functional Trainers | Full Body | high | Twin adjustable cable columns joined overhead |
| U335 | Cable Crossover Machine (Twin cable towers joined overhead) | Cable & Functional Trainers | Full Body | high | Tall adjustable cable columns and joined overhead frame |
| U345 | Seated Tricep Dip Machine | Selectorized Strength Machines | Triceps | medium | Selectorized seated dip with downward grips at the sides of upright pad |
| U346 | Back Extension Bench (Angled hip pads, ankle supports and footplate) | Benches | Core | high | Angled hip pads and fixed lower leg supports |
| U347 | Smith Machine (Guided bar inside tall frame) | Smith Machines & Power Racks | Full Body | high | Guided lifting bar between tall rails and stops |
| U348 | Chest-Supported Row Machine (Angled torso pad above paired pulling levers) | Plate-Loaded Machines | Back | medium | Paired row levers loaded with red plates and torso support |
| U349 | Incline Leg Press Machine (Sloped rails with seat and large footplate) | Plate-Loaded Machines | Legs | high | Inclined leg sled with visible loaded plates |
| U350 | Assisted Dip and Pull-Up Machine (Overhead grips and assisted knee platform) | Bodyweight & Core Stations | Back, Triceps | high | Overhead grips, dip handles and assistance platform; matches corecap 2 page 2 |
| U352 | Dumbbell | Free Weights | — | high | Single round fixed dumbbell; pictured in CORECAP FITNESS page 33 |
| U355 | Barbell Bar Set (Several straight and shaped weightlifting bars) | Free Weights | — | high | Assorted loose straight, curved and enclosed-grip bars |

## Validation results

| Check | Result |
| --- | --- |
| npx tsc --noEmit | Passed |
| npm run lint | Passed |
| npm run validate:catalog | Passed. 406 products and all existing safeguards. |
| npm run test:gym-filters | All seven tests passed. |
| npm run build | Passed. 427 static pages generated. |
| Baseline comparison | Base products, category registry, redirects and image assets match b6edd27. |

## Browser verification

- The desktop preview exposed all 11 equipment types and all 11 training focuses. Each filter was selected separately and returned the documented count. Loading every page under All Equipment showed 137 cards with 137 distinct product URLs.
- Load More increased the initial view from 24 to 48 products. Changing filters returned to the first page. Multiple equipment selections and muscle selections are also covered by the automated tests.
- Selecting Plate-Loaded Machines with Legs and Glutes returned 11 products. Adding Chest returned 17. Browser back, forward and refresh restored the appropriate filters. Searching for incline leg press with those filters returned seven. An impossible search showed the empty state, and Clear restored 24 of 137.
- At 390 px the filter panel collapsed, showed the active count, and used controls at least 44 px high. The tested page had no horizontal overflow.
- The Seated Tricep Dip Machine detail page resolved at its existing URL, displayed Selectorized Strength Machines and Triceps, and added the product to the local enquiry list. The test item was removed without submitting an enquiry.
