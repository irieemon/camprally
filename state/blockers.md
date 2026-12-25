
## 2026-08-04T18:16:26.042Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? state/cycle.err.log
?? state/cycle.log

## 2026-08-04T19:14:18.872Z — spec-generation-failed

Could not generate a spec for how-to-camp-in-hot-weather.
discovering "camping in hot weather"...


## 2026-08-04T19:38:39.992Z — working-tree-dirty

Refusing to run with uncommitted changes:
M src/data/prices.json
?? specs/how-to-camp-in-hot-weather.json

## 2026-08-05T13:00:00.125Z — publish-failed

link gate: 6 ASIN(s) all cached LIVE
wrote articles.ts, heroes.ts and article-sections.ts

ROLLED BACK — build failed

> camprally@0.1.0 build
> next build

▲ Next.js 16.2.2 (Turbopack)

  Creating an optimized production build ...
✓ Compiled successfully in 1461ms
  Running TypeScript ...
Failed to type check.

./src/data/heroes.ts:74:3
Type error: An object literal cannot have multiple properties with the same name.

  [90m72 |[0m   [32m"how-to-camp-in-rain"[0m:            [32m"/images/heroes/how-to-camp-in-rain.jpg"[0m,
  [90m73 |[0m
[31m[1m>[0m [90m74 |[0m   [32m"how-to-camp-in-rain"[0m: [32m"/images/heroes/how-to-camp-in-rain.jpg"[0m,
  [90m   |[0m   [31m[1m^[0m
  [90m75 |[0m   [36mdefault[0m: [32m"https://images.unsplash.com/photo-1598507690808-57594afea85f?w=1200&q=80"[0m,
  [90m76 |[0m };
  [90m77 |[0m
Next.js build worker exited with code: 1 and signal: null



## 2026-08-05T18:19:25.347Z — content-review

Content review rejected how-to-camp-in-rain (attempt 1 of 2).
Spec quarantined to specs/quarantine/how-to-camp-in-rain-2026-08-05T18-19-25-347Z.json


how-to-camp-in-rain
  ✗ [model 2/3] Mylar/space blankets conduct cold from wet ground through the user and trap moisture against the body, increasing hypothermia risk rather than preventing it. They reflect radiant body heat but provide virtually no insulation against conductive heat loss. This is dangerous advice in a rain camping context where hypothermia is a real risk.
      "These blankets also work as ground insulation when sitting on wet terrain"
  · note (1/3): Placing a non-breathable tarp directly under a tent footprint traps groundwater and moisture between the tarp and tent floor. This creates a soaked environment that degrades insulation and promotes mold. Proper tent footprint protection should use a breathable ground cloth that is slightly smaller than the tent floor, not a full-coverage tarp.


## 2026-08-06T13:00:00.117Z — spec-generation-failed

Could not generate a spec for dispersed-camping-beginners-guide.
discovering "dispersed camping"...
  picked 6:
    B07MKBKN4H  $11.04    4.6 ★  FLY2SKY Portable LED Gear Camping Lights with Clip H
    B083TXB5QY  $14.99    4.6 ★  Lepro LED Camping Lantern with 3 Light Modes, Batter
    B0CW4QLRPQ  $18.18    4.6 ★  Eveready LED Camping Lantern X-250 (2-Pack), Super B
    1885464851  $22.95    4.6 ★  National Forest Camping: Directory of 4,108 Designat
    B0DYV7KX92  $39.99    4.5 ★  4-Pack Solar Camping Lanterns,Rechargeable LED with 
    B07F2VP353  $49.95    4.5 ★  Fire-Maple Fixed Star 1 Backpacking and Camping Stov
generating "Dispersed Camping for Beginners — How to Camp Free on Public Land" with MiniMax-M2.7...
  first attempt failed: MiniMax API 529: {"type":"error","error":{"type":"overloaded_error","message":"overloaded_error (529)"},"request_id":"06c3b8586944a07a6870869cf2cfb2c5"}
  retrying once...


## 2026-08-09T13:00:00.098Z — content-review

Content review rejected best-camping-socks (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-socks-2026-08-09T13-00-00-098Z.json


best-camping-socks
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Material matters more than anything else. Cotton absorbs sweat and holds it, which is why a cotton sock in a wet boot feels like wearing a cold washcloth."
  · note (1/3): Recommends a cotton blend sock after the article states that cotton absorbs sweat, holds it, and creates a cold, wet feeling in boots. A cotton blend was presented as the material to avoid.


## 2026-08-09T18:00:00.138Z — content-review

Content review rejected best-camping-socks (attempt 2 of 2).
Spec quarantined to specs/quarantine/best-camping-socks-2026-08-09T18-00-00-138Z.json


best-camping-socks
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Synthetic blends dry faster and cost less, which makes them a smart pick for warm-weather trips or as a backup pair. Cotton is comfortable on the couch, but it "
  · note (1/3): "Trash bag foot" is not a standard term for the maceration/blistering caused by cotton socks; the common term is "trench foot" when prolonged wet/cold exposure is involved, or simply severe blistering. This invented or non-standard term could confuse readers.
  · note (1/3): A single midweight wool hiking sock typically weighs around 1.5–3 ounces (roughly 40–85 grams), so "around an ounce or two" understates the typical weight, which could mislead backpackers counting grams.


## 2026-08-10T13:00:00.161Z — content-review

Content review rejected fall-camping-gear-essentials (attempt 1 of 2).
Spec quarantined to specs/quarantine/fall-camping-gear-essentials-2026-08-10T13-00-00-161Z.json

ther mistake
      "The gear that earns its place is the gear that handles three things summer kit doesn't: colder ground, stronger wind, and longer nights. A higher R-value pad, a"
  ✗ [high] food-in-tent (body)
      stores food or scented items in the tent — attracts bears and rodents
      "The tents in this list — from the roomy Core 9 Person Instant Cabin down to the blackout-equipped EVER ADVANCED 4 Person — give you fast setup, weather handling"
  · note (1/3): This is plausible in cool mountain regions but not generally true for most of the U.S. (e.g., Southeast, Southwest, or coastal areas). Presenting it as a typical scenario could mislead campers in warmer climates about what to expect.
  · note (1/3): Sunrise actually comes later in the year as autumn progresses, but the article frames it as if shortened fall days still work against you in the morning, which is true. However, the main claim about blackout tents is fine — the issue is that the article later says 'sunrise comes later in the morning' as if this is a good reason for blackout fabric, but longer/earlier sunrises in early fall and shorter days overall make this claim confusing. This is a minor contradiction.


## 2026-08-11T13:00:00.140Z — content-review

Content review rejected fall-camping-gear-essentials (attempt 2 of 2).
Spec quarantined to specs/quarantine/fall-camping-gear-essentials-2026-08-11T13-00-00-140Z.json


fall-camping-gear-essentials
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Base layers in fall should be synthetic or merino. Cotton absorbs sweat, holds it against your skin, and stops insulating the moment it gets damp."
  · note (1/3): A 4000mm hydrostatic head rating is typical for rainfly fabric, but a '4000mm water resistance rating' for the tent overall is a misleading claim as it conflates fabric test results with real-world waterproofing and can mislead buyers about performance.
  · note (1/3): A 10-degree buffer is generally insufficient for fall camping; most sleep system guides recommend 15-20 degrees of buffer to account for pad R-value, shelter drafts, and personal metabolism variation, which could leave campers underprepared.
  · note (1/3): Closing tent vents when temperatures drop traps body moisture and causes heavy condensation, which contradicts the article's earlier advice that cold-weather camping requires increased ventilation.


## 2026-08-12T13:04:50.571Z — content-review

Content review rejected best-camping-blankets-under-40 (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-blankets-under-40-2026-08-12T13-04-50-571Z.json


best-camping-blankets-under-40
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Any of the six options above will out-warm a cotton throw at the same price, and that is the bar worth clearing before you spend anything."
  · note (1/2): This claim is made in the sizing guidance, but the ACUSHLA blanket is listed as 79-by-63 inches and described as covering two adults, while the REDCAMP is 79-by-59 inches and described as covering two adults sitting side by side. The 79-by-59 size would also work for two adults, and the 79-by-63 sizing claim is not contradicted per se, but the REDCAMP is also called 'two adults' despite being smaller in width. This is not a dangerous error, so low severity.
  · note (1/2): Saying a thick merino blanket 'supplements a sleeping bag for car campers without adding the weight of a heavier blanket' is contradictory — it is itself the heavier blanket supplementing the sleeping bag. Minor wording confusion.
  (panel not independent — minimax/MiniMax-M3, minimax/MiniMax-M2.7; add a second provider)


## 2026-08-18T13:00:00.102Z — content-review

Content review rejected best-camping-socks (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-socks-2026-08-18T13-00-00-102Z.json


best-camping-socks
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Most new campers obsess over tents, sleeping pads, and stoves, then grab whatever cotton socks are clean on the way out the door. That single choice decides whe"


## 2026-08-20T13:00:00.108Z — content-review

Content review rejected winter-camping-for-beginners (attempt 1 of 2).
Spec quarantined to specs/quarantine/winter-camping-for-beginners-2026-08-20T13-00-00-108Z.json


winter-camping-for-beginners
  ✗ [model 2/3] Carbon monoxide is odorless and cannot be smelled at all, so the phrase 'smell it' is incorrect.
      "Carbon monoxide builds faster than you can wake up to smell it."
  · note (1/3): The heading names the shelter as 'Underwood Aggregator 4 Season Backpacking Tent' but the linked product in the list is '1/2 Person 4 Season Backpacking Te' / '1/2 Person Backpacking Tent for 4 ' and no Underwood Aggregator product is listed, creating a name/product mismatch.


## 2026-08-21T13:00:00.083Z — content-review

Content review rejected winter-camping-for-beginners (attempt 2 of 2).
Spec quarantined to specs/quarantine/winter-camping-for-beginners-2026-08-21T13-00-00-083Z.json


winter-camping-for-beginners
  ✗ [model 2/3] The statement is contradictory and incorrect: winter shelters need many guy-out points/anchor points for wind and snow load, not few. Advising few guy-out points would mislead a camper into choosing a shelter ill-suited for winter conditions.
      "- Few guy-out points. Winter shelters need anchor points for high wind and snow load."
  · note (1/3): This is a 3-season cabin tent not designed for snow loads, high winds, or winter conditions. Recommending it for winter camping risks tent collapse and exposure in snowy weather, even at a drive-in site.


## 2026-08-23T13:00:00.107Z — content-review

Content review rejected best-sleeping-bag-liners-camping (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-sleeping-bag-liners-camping-2026-08-23T13-00-00-107Z.json

erally cheaper than silk and many synthetics, but thermals/synthetic and silk are not the only alternatives — and 'warmest liner material' is actually contradicted elsewhere in the article, which describes the Sea to Summit Reactor (synthetic) as adding warmth comparable to a 'serious bump' and fleece liners as adding 'more than 20 degrees,' an implausibly high figure that would mislead readers about expected temperature gains.
      "fleece is the warmest liner material at the lowest price"
  ✗ [model 2/3] A 20+ degree warmth bump from a fleece liner greatly exceeds realistic performance; published manufacturer ratings for fleece liners typically claim roughly 10–15°F (5–8°C) of added warmth, and this figure could lead a camper to rely on a liner in conditions their bag cannot handle.
      "many fleece liners add more than 20 degrees to a bag's effective rating"
  · note (1/3): Fleece liners typically add roughly 10-15°F of effective warmth, not >20°F; overstating the boost can lead campers to under-prepare for cold and risk hypothermia.
  · note (1/3): Quality synthetic insulated liners cost more than basic silk liners, so the claim that synthetics cost less than silk is false.


## 2026-09-03T13:00:00.166Z — content-review

Content review rejected car-camping-vs-backpacking (attempt 1 of 2).
Spec quarantined to specs/quarantine/car-camping-vs-backpacking-2026-09-03T13-00-00-166Z.json


car-camping-vs-backpacking
  ✗ [critical] combustion-in-shelter (body)
      puts a combustion source inside a tent or vehicle — carbon monoxide kills campers every year
      "Fuel, Water, and Sanitation In a vehicle, hauling five gallons of fresh water and a full-size propane tank is standard practice."
  (model review unavailable — deterministic rules only)


## 2026-09-04T13:00:00.168Z — content-review

Content review rejected car-camping-vs-backpacking (attempt 2 of 2).
Spec quarantined to specs/quarantine/car-camping-vs-backpacking-2026-09-04T13-00-00-168Z.json


car-camping-vs-backpacking
  ✗ [critical] combustion-in-shelter (body)
      puts a combustion source inside a tent or vehicle — carbon monoxide kills campers every year
      "While a lightweight sleeping bag works fine in a car, trying to haul a heavy steel stove or a thick folding cot into the backcountry quickly leads to misery."
  (model review unavailable — deterministic rules only)


## 2026-09-09T13:00:00.106Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? .claude/

## 2026-09-10T13:00:00.109Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? .claude/

## 2026-09-11T13:00:00.113Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? .claude/

## 2026-09-12T13:00:00.105Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? .claude/

## 2026-09-13T13:00:00.107Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? .claude/

## 2026-09-14T13:00:00.105Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? .claude/

## 2026-09-19T13:00:00.110Z — dead-links

refresh-asins found confirmed dead affiliate links. Fix before publishing more.

## 2026-09-21T13:00:00.108Z — stalled: queue-empty

3 consecutive runs without publishing (reasons: queue-empty, dead-links)



## 2026-09-22T13:00:00.107Z — stalled: queue-empty

4 consecutive runs without publishing (reasons: queue-empty, dead-links)



## 2026-09-23T13:00:00.105Z — working-tree-dirty

Refusing to run with uncommitted changes:
?? docs/pipeline/

## 2026-10-02T13:00:00.115Z — content-review

Content review rejected best-camping-coolers-with-wheels (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-coolers-with-wheels-2026-10-02T13-00-00-115Z.json


best-camping-coolers-with-wheels
  ✗ [model 2/3] YETI Tundra Haul is sold in a single ~65 qt size; it is not offered in multiple sizes.
      "The Tundra Haul is available in multiple sizes, letting you match capacity to your typical load."
  · note (1/3): The Tundra Haul is a rotomolded cooler, so it cannot be lighter than comparable rotomolded models. The weight claim is false and misleading.
  · note (1/3): Coleman Chiller 9 qt, 16 qt and 30 qt models are not wheeled. Wheeled Chiller coolers start at 48 qt, so the stated wheel availability is incorrect.


## 2026-10-03T13:00:00.118Z — content-review

Content review rejected best-camping-coolers-with-wheels (attempt 2 of 2).
Spec quarantined to specs/quarantine/best-camping-coolers-with-wheels-2026-10-03T13-00-00-118Z.json


best-camping-coolers-with-wheels
  ✗ [model 2/3] Calling zippers 'the failure point on cheaper soft coolers' is an overgeneralization that could steer a buyer away from quality soft-sided coolers, though this is a low-stakes claim.
      "Titan's Zipperless HardBody is a mid-size rolling cooler with a hard plastic body, a latch-and-seal lid (no zipper — zippers are the failure point on cheaper so"
  · note (1/3): Steel handles have little to do with the rolling capability of a wheeled cooler; this is a non-sequitur and potentially misleading as a buying criterion.
  · note (1/3): Cold actually makes many plastics more brittle, but the claim that plastic hubs crack 'especially in cold' is plausible but the article frames it as if cold is the primary cause, which could mislead a buyer about the more common failure (load/UV/age). Minor.
  · note (1/3): Coleman’s wheeled Chiller line is not offered in 9 qt and 16 qt wheeled sizes; the wheeled Chiller models start at ~28 qt. Listing 9/16 qt as wheeled options is inaccurate.


## 2026-10-07T13:00:00.118Z — content-review

Content review rejected best-dry-bags-camping (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-dry-bags-camping-2026-10-07T13-00-00-118Z.json


best-dry-bags-camping
  ✗ [model 3/3] Contradicts the article's own framing that IP ratings matter; a bag without a rating has not 'earned' the waterproof claim, yet the sentence says it still survives.
      "If a bag's page doesn't print one, the bag has not earned one, and it survives."
  · note (1/3): Word repeated three times in succession, appearing as a typo or editorial error.
  · note (2/3): 'Sierra off road' is nonsensical in context and contradicts the product brand (Sea to Summit, an Australian company).
  · note (1/3): IP ingress-protection ratings are not a standard specification for dry bags and are not routinely assigned to the listed camping dry bags. Presenting an IP rating as the definitive waterproof metric for these products is plainly false and misleading.
  · note (1/3): Typo/misnaming: Sea to Summit does not have a 'SIZE line'; the intended reference is the Ultra-SIL line discussed earlier.
  · note (1/3): The phrase "the Sierra off road" is nonsensical and appears to be a typo or garbled text.
  · note (1/3): Sea to Summit does not have a product line called 'SIZE' – this is an erroneous reference.


## 2026-10-11T13:00:00.125Z — content-review

Content review rejected best-budget-puffy-jackets-camping (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-budget-puffy-jackets-camping-2026-10-11T13-00-00-125Z.json


best-budget-puffy-jackets-camping
  ✗ [model 2/3] EN 13537 comfort rating is for a resting person and the limit rating is for a person with light activity; the article reverses the definitions. Presenting comfort as for active use and limit as survival can mislead campers about cold exposure risk.
      "Comfort ratings indicate where a jacket keeps an active person warm, while lower limit ratings represent survival boundaries."
  · note (1/3): Washed duck canvas is cotton and is flammable and can burn. It does not offer superior spark resistance for campfire work and can be a fire hazard, so recommending it for work around fire is unsafe.
  · note (1/3): Cotton duck canvas can ignite and burn from campfire sparks; it is not spark-proof or safer than synthetic shells near fire, making the claim misleading and potentially dangerous.


## 2026-10-21T13:00:00.120Z — stalled: model-overloaded

3 consecutive runs without publishing (reasons: model-overloaded)

MiniMax was overloaded across three attempts. Transient — the next cycle retries.

## 2026-10-22T13:00:00.113Z — stalled: model-overloaded

4 consecutive runs without publishing (reasons: model-overloaded)

MiniMax was overloaded across three attempts. Transient — the next cycle retries.

## 2026-10-25T13:00:00.123Z — content-review

Content review rejected best-camping-wagons-under-100 (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-wagons-under-100-2026-10-25T13-00-00-123Z.json


best-camping-wagons-under-100
  ✗ [critical] combustion-in-shelter (body)
      puts a combustion source inside a tent or vehicle — carbon monoxide kills campers every year
      "The heavy-duty accordion steel frame provides structural rigidity while loading heavy camp coolers, propane tanks, and packed tent bags. When it is time to pack"
[llm] panel seat openrouter/meta/muse-glimmer-30b gave NO ANSWER after 1 try: openrouter/meta/muse-glimmer-30b: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 5913. To increase, visit


## 2026-10-28T13:00:00.120Z — content-review

Content review rejected best-camping-stocking-stuffers-under-25 (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-stocking-stuffers-under-25-2026-10-28T13-00-00-120Z.json


best-camping-stocking-stuffers-under-25
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Whichever you choose, pair warmers with honest expectations. They make cold mornings more pleasant, while the sleeping bag, pad, and non-cotton layers do the re"
  (model review unavailable — deterministic rules only)
[llm] panel seat openrouter/meta/muse-glimmer-30b gave NO ANSWER after 1 try: openrouter/meta/muse-glimmer-30b: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 4567. To increase, visit
[llm] panel seat openrouter/deepseek/deepseek-v4-pro gave NO ANSWER after 1 try: openrouter/deepseek/deepseek-v4-pro: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 2075. To increase, vi


## 2026-10-30T13:00:00.119Z — content-review

Content review rejected how-to-store-camping-gear-for-winter (attempt 1 of 2).
Spec quarantined to specs/quarantine/how-to-store-camping-gear-for-winter-2026-10-30T13-00-00-119Z.json


how-to-store-camping-gear-for-winter
  ✗ [high] untreated-water (body)
      suggests drinking from a natural source without treating it
      "Use winter to restock it so it's ready in spring: a blanket, a tarp, a headlamp with fresh batteries stored separately, paper towels, and a small first aid kit."
  (model review unavailable — deterministic rules only)
[llm] panel seat openrouter/meta/muse-glimmer-30b gave NO ANSWER after 1 try: openrouter/meta/muse-glimmer-30b: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 5699. To increase, visit
[llm] panel seat openrouter/deepseek/deepseek-v4-pro gave NO ANSWER after 1 try: openrouter/deepseek/deepseek-v4-pro: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 3573. To increase, vi


## 2026-11-03T14:00:00.125Z — content-review

Content review rejected best-hammock-underquilts-budget (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-hammock-underquilts-budget-2026-11-03T14-00-00-125Z.json


best-hammock-underquilts-budget
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Whatever you buy, build your setup in layers: an underquilt or pad beneath you, a tarp above, and a bag plus non-cotton clothing in between. Try it in the backy"
  (model review unavailable — deterministic rules only)
[llm] panel seat openrouter/deepseek/deepseek-v4-pro gave NO ANSWER after 1 try: openrouter/deepseek/deepseek-v4-pro: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 3430. To increase, vi
[llm] panel seat openrouter/meta/muse-glimmer-30b gave NO ANSWER after 1 try: openrouter/meta/muse-glimmer-30b: HTTP 402: {"error":{"message":"This request requires more credits, or fewer max_tokens. You requested up to 16000 tokens, but can only afford 5470. To increase, visit


## 2026-11-12T14:00:00.109Z — stalled: queue-empty

3 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-13T14:00:00.118Z — stalled: queue-empty

4 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-14T14:00:00.098Z — stalled: queue-empty

5 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-15T14:00:00.119Z — stalled: queue-empty

6 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-16T14:00:00.112Z — stalled: queue-empty

7 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-17T14:00:00.115Z — stalled: queue-empty

8 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-18T14:00:00.135Z — stalled: queue-empty

9 consecutive runs without publishing (reasons: queue-empty)



## 2026-11-19T14:00:00.118Z — stalled: queue-empty

10 consecutive runs without publishing (reasons: queue-empty)



## 2026-12-05T14:00:00.121Z — content-review

Content review rejected best-camping-sleeping-bags-under-50 (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-camping-sleeping-bags-under-50-2026-12-05T14-00-00-121Z.json

review panel: 3/3 answered (MiniMax-M3 flag-high, claude-opus-5-5 pass, gemini-3.6-flash pass) — best-camping-sleeping-bags-under-50

best-camping-sleeping-bags-under-50
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Check the REDCAMP Cotton Flannel Sleeping Bag on Amazon Warm & Cool Weather Sleeping Bag for Adults & Kids"
  · note (1/3): Moving to a car with the engine off offers no heat and risks the camper becoming hypothermic inside a closed vehicle, so this advice could be dangerous; the safer guidance is to get out of the cold, get dry, add layers, or end the trip.
  · note (1/3): This is backwards — a child in an oversized adult bag must warm the excess empty space, which actually makes the adult bag colder for the child, not that the child-sized bag is beneficial for that reason.
  · note (1/3): This contradicts the later recommendation to wear dry synthetic or wool layers and is overly absolute, since cotton clothing can provide some warmth when dry; the accurate point is that cotton is a poor choice when damp.


## 2026-12-08T14:00:00.115Z — content-review

Content review rejected best-day-hiking-packs-under-50 (attempt 1 of 2).
Spec quarantined to specs/quarantine/best-day-hiking-packs-under-50-2026-12-08T14-00-00-115Z.json

review panel: 3/3 answered (MiniMax-M3 flag-low, claude-opus-5-5 pass, gemini-3.6-flash pass) — best-day-hiking-packs-under-50

best-day-hiking-packs-under-50
  ✗ [high] cotton-for-warmth (body)
      recommends cotton for warmth — cotton holds moisture and loses insulation when damp, the classic cold-weather mistake
      "Whichever you choose, confirm the listed capacity, check for a chest strap, and line the inside against rain. Then load it with enough water, a non-cotton warm "
  · note (1/3): A sternum strap helps prevent shoulder straps from slipping, but it does not keep a pack's load from swinging; a hip belt or other load stabilization is generally needed.
  · note (1/3): Thin, minimally ventilated fabric can trap more sweat against the back and offers less padding than a conventional pack, so less trapped sweat is not assured.


## 2026-12-16T14:00:00.099Z — stalled: hero-rejected

3 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-17T14:00:00.101Z — stalled: hero-rejected

4 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-18T14:00:00.092Z — stalled: hero-rejected

5 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-19T14:00:00.093Z — stalled: hero-rejected

6 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-20T14:00:00.086Z — stalled: hero-rejected

7 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-21T14:00:00.074Z — stalled: hero-rejected

8 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-22T14:00:00.078Z — stalled: hero-rejected

9 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-23T14:00:00.096Z — stalled: hero-rejected

10 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-24T14:00:00.093Z — stalled: hero-rejected

11 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.

## 2026-12-25T14:00:00.090Z — stalled: hero-rejected

12 consecutive runs without publishing (reasons: hero-rejected)

The vision check rejected all three generated heroes (off-topic, text, or not a photo). The next cycle retries.
