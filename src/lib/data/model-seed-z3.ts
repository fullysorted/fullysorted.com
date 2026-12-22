/**
 * Researched model draft - BMW Z3 (E36/7 roadster and E36/8 coupe), US model years 1996-2002.
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedZ3 = {
 "slug": "bmw/z3",
 "make": "BMW",
 "model": "Z3",
 "generation": "E36/7",
 "generationCode": "E36/7",
 "trim": "1.9, 2.3, 2.5i, 2.8 and 3.0i roadster; 2.8 and 3.0i coupe (E36/8)",
 "yearStart": 1996,
 "yearEnd": 2002,
 "bodyStyles": [
  "2-door 2-seat roadster (fabric convertible top, E36/7)",
  "2-door 2-seat hatchback coupe (fixed roof, E36/8)"
 ],
 "engines": [
  "1,895 cc inline four, dual overhead cams, naturally aspirated, 138 hp and 133 lb-ft, US cars before the 1999 model year",
  "2,494 cc M52B25 inline six, naturally aspirated, 170 hp at 5,500 rpm and 181 lb-ft, sold in the US as the 2.3, 1999 and 2000 model years",
  "2.8-liter inline six, 24 valves, naturally aspirated, 189 hp at 5,300 rpm and 203 lb-ft at 3,950 rpm in 1997 form; 193 hp by the time the 3.0 replaced it",
  "2.5-liter M54B25 inline six, naturally aspirated, 184 hp at 6,000 rpm, sold in the US as the 2.5i, 2001 and 2002 model years",
  "3.0-liter inline six, naturally aspirated, 225 hp, sold as the 3.0i roadster and coupe, 2001 and 2002 model years"
 ],
 "productionTotal": null,
 "productionNotes": "No single production total is given on this page because the two worldwide counts do not match. BMWBLOG's anniversary retrospective gives 297,087 units built and does not say whether that includes the M cars. Bimmertips prints a table by model: 263,887 Z3 Roadsters, 11,460 Z3 Coupes, 15,322 M Roadsters and 6,291 M Coupes, which adds to 296,960, or 127 fewer than the BMWBLOG total. Without the two M cars the same table adds to 275,347. The Bimmertips table also carries a chassis row of 279,209 for the roadster, which is its Z3 Roadster and M Roadster rows added together, so that apparent difference is one of definition. Bimmertips does not say where its figures come from.\n\nNo US total for the Z3 is documented here. BMW Group Classic, the manufacturer's heritage archive, covers two North American versions: approximately 22,200 2.3 roadsters produced for the USA, a car it says was made only for the North American market, and 13,140 of the 2.5i that followed. No equivalent US count is documented here for the 1.9, 2.8 or 3.0i roadsters or for the coupe.\n\nThe US price new is documented here for the 1997 2.8 and for the 2002 range. No list price for the 1996 1.9 is documented here. The one period US road test cited on this page is the Orlando Sentinel's of a 1997 2.8.",
 "notableTrims": [
  {
   "name": "Z3 1.9 roadster",
   "note": "The first US car, with a dual-cam four of 138 hp and 133 lb-ft. The four left the US range for the 1999 model year, when a six took its place."
  },
  {
   "name": "Z3 2.8 roadster",
   "note": "The first six, which arrived during 1997 at 189 hp and a $35,900 base price. The Orlando Sentinel recorded 0-60 mph in 6.3 seconds."
  },
  {
   "name": "Z3 2.3 roadster",
   "note": "A North America-only model whose badge understates its engine: the six displaces 2,494 cc. BMW Group Classic counts approximately 22,200 built for the USA."
  },
  {
   "name": "Z3 2.5i roadster",
   "note": "The 2.3's successor for 2001 and 2002, at 184 hp from the M54B25 engine. BMW Group Classic counts 13,140 built. It listed at $31,300 in 2002."
  },
  {
   "name": "Z3 3.0i roadster",
   "note": "The 225 hp car that replaced the 2.8 for 2001. It listed at $37,900 in 2002, and classic.com's benchmark for it is the highest of the non-M roadsters."
  },
  {
   "name": "Z3 coupe, 2.8 and 3.0i",
   "note": "The fixed-roof hatchback, known internally as E36/8 and new to the US for 1999. Bimmertips counts 11,460 non-M coupes against 263,887 non-M roadsters. The 2002 3.0i coupe listed for $200 less than the roadster, and classic.com's benchmarks now put the coupes above it."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive, two seats",
  "chassis": "Based on the E36 3 Series platform; roadster E36/7, coupe E36/8; built at BMW's plant in Spartanburg, South Carolina",
  "engine": "1.9-liter inline four (1,895 cc); inline sixes sold as 2.3 (2,494 cc), 2.5i, 2.8 and 3.0i",
  "power": "138 hp (1.9); 170 hp at 5,500 rpm (2.3); 184 hp at 6,000 rpm (2.5i); 189 hp at 5,300 rpm (1997 2.8), later 193 hp; 225 hp (3.0i)",
  "torque": "133 lb-ft (1.9); 181 lb-ft (2.3); 203 lb-ft at 3,950 rpm (1997 2.8)",
  "transmission": "Five-speed manual; four-speed automatic optional (1997 2.8)",
  "weight": "2,844 lb base curb weight for a 1997 2.8 roadster (Cars.com, single source)",
  "acceleration": "0-60 mph in 6.3 seconds (Orlando Sentinel, 1997 2.8 manual); 7.0 seconds (Consumer Guide test, 2.5i manual); 5.9 seconds (BMW's claim, 3.0i manual coupe)",
  "top_speed": "127 mph for the US 2.3 and 2.5i roadsters (BMW Group Classic)",
  "brakes": "Discs front and rear with four-wheel ABS; rotors 11.3 in (287 mm) front and 11.0 in (279 mm) rear on the 1997 2.8",
  "wheelbase": "96.3 in (2,446 mm)",
  "length": "158.5 in (4,026 mm)",
  "fuel_economy": "18 mpg city, 25 mpg highway (1997 2.8, as listed by Cars.com)",
  "us_price_1997": "$35,900 base for the 2.8 roadster; $38,145 as tested by the Orlando Sentinel",
  "us_price_2002": "$31,300 2.5i roadster; $37,700 3.0i coupe; $37,900 3.0i roadster; destination $645",
  "production": "297,087 per BMWBLOG; 296,960 by adding the Bimmertips table, M cars included; no US total documented"
 },
 "summary": "The Z3 is BMW's two-seat roadster of the 1996 to 2002 US model years, based on the E36 3 Series and built in Spartanburg, South Carolina. BMW Group Classic calls it the first BMW Group vehicle produced entirely outside Germany. It began in the US with a 138 hp 1.9-liter four. A 189 hp 2.8-liter six arrived during 1997, and for 1999 a six badged 2.3, actually 2,494 cc and 170 hp, replaced the four. That year also brought the fixed-roof hatchback coupe. The roadster got revised tail styling for 2000, and the 2001 cars moved to 184 hp as the 2.5i and 225 hp as the 3.0i. Worldwide production is put at 297,087 by one source, while another's model table adds to 296,960. No US total is documented here, though BMW Group Classic counts approximately 22,200 US 2.3 roadsters and 13,140 of the 2.5i. As of December 2026 classic.com's benchmarks for the non-M roadsters sold in the US run from $9,822 for the 2.3 roadster to $13,907 for the 3.0i.",
 "history": "## Why the Z3 exists\n\nBMWBLOG's thirtieth-anniversary retrospective says BMW took a chance with the Z3, with the aim of reviving the spirit of classic open-top driving. The method was to start from a car already in production. The Z3 is based on the E36 3 Series platform, and Joji Nagashima's design borrowed several styling cues from the past. The larger departure was where it was made. BMW Group Classic says the Z3 was the first vehicle from the BMW Group to be produced entirely outside Germany, at the plant in Spartanburg, South Carolina. The car appeared in the 1995 James Bond picture GoldenEye. Production began in September 1995 for the 1996 US model year.\n\n## The four and the first six, 1996-1998\n\nThe first US cars carried a 1.9-liter dual-cam four rated at 138 hp and 133 lb-ft. A 2.8-liter six arrived during 1997 with 189 hp and 203 lb-ft. The Orlando Sentinel tested a 1997 2.8 with a five-speed manual and recorded 0-60 mph in 6.3 seconds. The car had a $35,900 base price and came to $38,145 as tested. The reviewer wrote that this time there were no loose parts and all the trim pieces fit tight, and called cornering strictly a point-and-shoot affair. Traction control became standard for 1997 and rollover bars for 1998. Consumer Guide says a high-performance M Roadster with a 3.2-liter engine arrived in limited numbers during the 1998 model year; Bimmertips counts 15,322 built in all.\n\n## The 2.3 that was a 2.5, and the coupe\n\nFor 1999 the four was gone from the US range. Its replacement wore a 2.3 badge, but BMW Group Classic records that a 2.5-liter six, the 2,494 cc M52B25, was installed rather than a 2.3. It made 170 hp and 181 lb-ft. The archive says this version was only produced for North America, from September 1998 to September 2000, with approximately 22,200 roadsters built for the USA. The same model year brought the hatchback coupe, known internally as the E36/8, with the 2.8-liter six in its non-M form; BMW Group Classic says that coupe was produced at Spartanburg until May 2000. Side airbags became standard across the range. The M Coupe, the high-output version of that body, has its own page on this site.\n\n## The facelift, 2000\n\nThe updated roadster is a 2000 model that went on sale in spring 1999. Consumer Guide describes revised tail styling and some new standard features for the convertible.\n\n## The 2.5i and 3.0i, 2001-2002\n\nBoth non-M engines changed for 2001. The 2.5i took the 184 hp M54B25 six in place of the 170 hp engine, and the 3.0i roadster and coupe took a 225 hp 3.0-liter in place of the 193 hp 2.8. Consumer Guide recorded 0-60 mph in 7.0 seconds in a manual 2.5i and quoted BMW's own figure of 5.9 seconds for the manual 3.0i coupe. In the 2002 price list the 2.5i roadster was $31,300, the 3.0i roadster $37,900 and the 3.0i coupe $37,700, so the coupe listed for $200 less than the open car. BMW Group Classic counts 13,140 of the 2.5i. BMWBLOG dates the end of production to June 28, 2002, while BMW Group Classic's series page runs to July 2002 and its 2.5i page to August. The Z4 replaced the Z3 for 2003.",
 "marketNotes": "As of December 2026 classic.com's market benchmarks separate the Z3 by engine and body. Among the roadsters the 1.9 stands at $10,180, the 2.3 at $9,822, the 2.5i at $10,780, the 2.8 at $10,426 and the 3.0i at $13,907. The M Roadster, at $22,552, sits well above all of them. The 2.8's own classic.com page shows $10,421. The non-M coupes carry higher benchmarks than the roadsters with the same engines: $16,914 for the 2.8 coupe and $21,135 for the 3.0i coupe.\n\nSales of 2.8 roadsters listed on classic.com show the spread around the benchmark. In November 2026 a 1997 car showing 8k miles sold for $17,500 and a 1998 car showing 15k miles for $12,000, both on Bring a Trailer. Another 1997 car, its mileage given as TMU, sold for $4,000 at GAA the same month. Two results for 1998 cars on Cars & Bids, $5,600 in November and $7,500 in December 2026, show the same 99k miles and the same location, and the page does not say whether they are one car. It also does not say whether any of these figures include buyer's premium.\n\nAsking prices are a different measure. As of December 2026 classic.com showed nine 3.0i roadsters for sale; the listings included three 2001 cars at $18,900, $20,495 and $21,991 and a 2002 car at $26,800.",
 "whatToLookFor": "US Z3s divide first by engine. The 1.9 is the four-cylinder car, sold before the 1999 model year. The 2.3 badge belongs to a 2,494 cc six of 170 hp, and the 2.5i badge to the later 184 hp engine, so the two names describe engines of nearly the same size. The 2.8 made 189 hp when it arrived during 1997 and 193 hp by the time the 225 hp 3.0i replaced it for 2001.\n\nBody and equipment date a car as well. Rollover bars became standard for 1998, side airbags for 1999 and an in-dash CD player for 2002. The revised tail on the roadster belongs to the 2000 model year, on sale from spring 1999. The hatchback coupe reached the US for 1999.\n\nConsumer Guide lists a leak between the convertible top and the door windows on 1996 cars, and windshield trim tape that buckles and peels in hot weather on 1996 and 1997 cars. Underneath, one owner on a Z3 forum describes a coupe whose spot welds had popped through beneath the trunk sound deadening, and an article linked in that thread names the differential ear mount; it is one report about one car. The differential recall and the battery cable recall both cover some 1999 cars. On six-cylinder cars, Motorious, a single low-reliability source, says the water pump's plastic impellers are not really up to the job, which is why the cooling system has to be kept scrupulously clean.",
 "commonProblems": "Consumer Guide lists three recalls. On 1997 cars a plastic bushing for the cruise-control and throttle cables could break and leave the throttle partly open. On some 1999 cars the nut holding the positive cable to the battery terminal clamp was not tightened properly, and on some 1999 cars ring-gear bolts in the differential were incorrectly torqued and could loosen. The Center for Auto Safety page for the 1999 Z3 ties the differential recall to NHTSA campaign 99V272000.\n\nConsumer Guide's smaller faults are mostly early-car items: a fuel tank that may rattle when full because its strap is loose (1996 and 1997), rattles from the rear shock mount (1996), and water entering between the top and the door windows (1996).\n\nIn a zroadster.org thread, a low-reliability source, the owner of a Z3 coupe heard cracking in the trunk, took out the sound deadening and found the spot welds popped through. An article linked in the thread places the issue at the differential ear mount and its attachment to the chassis. No failure rate, affected engine or US repair cost is documented here.\n\nOn cooling, Motorious says of the six-cylinder cars that the water pump's plastic impellers are not really up to the job. That is a single, low-reliability source, and no failure mileage or US repair price is documented here.",
 "valueTrajectory": "The Z3 sold new in the US at $35,900 for a 1997 2.8 roadster. In the 2002 price list the 2.5i roadster was $31,300, the 3.0i coupe $37,700 and the 3.0i roadster $37,900. As of December 2026 classic.com's benchmarks are $10,426 for the 2.8 roadster, $10,780 for the 2.5i and $13,907 for the 3.0i, all well below those stickers before any allowance for inflation.\n\nThe four-cylinder 1.9, at $10,180, sits within a few hundred dollars of the 2.8 and above the six-cylinder 2.3 at $9,822. The 3.0i is the one non-M roadster clear of that group. Individual cars range more widely than the benchmarks do: 2.8 roadsters sold for as little as $4,000 and as much as $17,500 in November 2026.\n\nThe non-M coupe stands apart from the roadster. As of December 2026 its classic.com benchmarks are $16,914 for the 2.8 and $21,135 for the 3.0i, and Bimmertips counts 11,460 non-M coupes built against 263,887 non-M roadsters. No earlier benchmark is documented here, so this page does not say whether Z3 values have been rising or falling.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "bmwclassic-series",
   "title": "BMW Z3 (E36) model series",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-2740-1.bmw-z3-e36-model-series.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer heritage page for the series: production 09/1995 to 07/2002, debut in September 1995, first BMW Group vehicle produced entirely outside Germany, coupe added in 1998. No units, output or US data."
  },
  {
   "ref": "bmwclassic-19",
   "title": "BMW Z3 Roadster 1.9 (E36)",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-23-2.bmw-z3-roadster-1-9-e36.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer heritage page for the 1.9, home-market specification: used here only for the 1895 cc displacement of the four. Its output is the European rating and its price is in marks, neither used."
  },
  {
   "ref": "bmwclassic-23us",
   "title": "BMW Z3 Roadster 2.3 (E36), US model",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-23-6.bmw-z3-roadster-2-3-e36-us-model.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer heritage page for the US 2.3: production 09/1998 to 09/2000, approximately 22,200 for the USA, North America only, 2494 cc M52B25, 170 hp at 5500 rpm, 127 mph."
  },
  {
   "ref": "bmwclassic-25us",
   "title": "BMW Z3 Roadster 2.5i (E36), US model",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-23-7.bmw-z3-roadster-2-5i-e36-us-model.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer heritage page for the North American 2.5i: production 10/2000 to 08/2002, 13,140 built at Spartanburg, M54B25, 184 hp at 6000 rpm, 127 mph, successor to the 2.3."
  },
  {
   "ref": "bmwclassic-coupe28",
   "title": "BMW Z3 Coupé 2.8 (E36)",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-23-9.bmw-z3-coupe-2-8-e36.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer heritage page for the non-M 2.8 coupe: built at the Spartanburg plant until May 2000 and then replaced by the 3.0i coupe. No unit count. Home-market price only, not used."
  },
  {
   "ref": "consumerguide-z3",
   "title": "1996-02 BMW Z3",
   "url": "https://consumerguide.com/used/1996-02-bmw-z3/",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US model-year narrative: 138 hp four, 189 hp 2.8 during 1997, coupe and 2.5-liter six for 1999, 2000 tail revision on sale spring 1999, 184 and 225 hp for 2001; 2002 prices; dimensions; 0-60 for the 2.5i and 3.0i; recalls and trouble spots."
  },
  {
   "ref": "cars-com-1997",
   "title": "1997 BMW Z3 2.8L specs & colors",
   "url": "https://www.cars.com/research/bmw-z3-1997/specs/103461/",
   "publisher": "Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US specification page for the 1997 2.8 roadster: MSRP $35,900, 189 hp at 5300 rpm, 203 lb-ft at 3950 rpm, 2,844 lb curb weight, 18 city and 25 highway mpg, rotor diameters, manual and automatic."
  },
  {
   "ref": "orlando-1997",
   "title": "Orlando Sentinel's view (1997 BMW Z3 2.8)",
   "url": "https://www.cars.com/reviews/orlando-sentinels-view-1420689063733",
   "publisher": "Orlando Sentinel (via Cars.com)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Period US road test of a 1997 2.8 with five-speed manual: base $35,900, as tested $38,145, 0-60 mph in 6.3 seconds, 51 hp more than the four, four-wheel disc brakes with ABS, comments on trim fit and cornering. Page shows no date or byline."
  },
  {
   "ref": "bmwblog-30",
   "title": "BMW Z3 30th anniversary retrospective",
   "url": "https://www.bmwblog.com/2025/07/26/bmw-z3-30th-anniversary-retrospective/",
   "publisher": "BMWBLOG",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "July 2025 retrospective: 297,087 built, production ended June 28, 2002, unveiled June 1995, designed by Joji Nagashima, E36 3 Series platform, GoldenEye appearance, coupe known as E36/8. No US sales."
  },
  {
   "ref": "bimmertips-e36",
   "title": "BMW E36 production data and numbers",
   "url": "https://bimmertips.com/bmw-e36-production-data-numbers/",
   "publisher": "Bimmertips",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Production table by model: 263,887 Z3 Roadsters, 11,460 Z3 Coupes, 15,322 M Roadsters, 6,291 M Coupes, plus a chassis row of 279,209 roadsters. No stated origin and no US split for the Z3."
  },
  {
   "ref": "classic-roadster",
   "title": "BMW Z3 Roadster - E36/7 Market",
   "url": "https://www.classic.com/m/bmw/z3/roadster",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: benchmarks by version, 1.9 $10,180, 2.3 $9,822, 2.5i $10,780, 2.8 $10,426, 3.0i $13,907, M $22,552; non-M coupes $16,914 (2.8) and $21,135 (3.0i); nine 3.0i roadsters for sale, with asking prices for three 2001 cars and one 2002 car. Averages and sales counts did not load."
  },
  {
   "ref": "classic-28",
   "title": "BMW Z3 Roadster 2.8 Market",
   "url": "https://www.classic.com/m/bmw/z3/roadster/28",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: benchmark $10,421 and five sold 2.8 roadsters from November and December 2026, $4,000 to $17,500, with mileage and location. No mention of buyer's premium. States the 2.8 was introduced for the 1998 model year while listing 1997 cars. Averages did not load."
  },
  {
   "ref": "autosafety-1999",
   "title": "1999 BMW Z3",
   "url": "https://www.autosafety.org/vehicle-safety-check/1999-bmw-z3",
   "publisher": "Center for Auto Safety",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Republishes NHTSA records for the 1999 Z3: battery cable nut recall, differential ring gear bolt recall with campaign 99V272000 cited in a complaint, and an aftermarket lamp recall. No vehicle counts."
  },
  {
   "ref": "motorious-guide",
   "title": "BMW Z3 Buying Guide",
   "url": "https://www.motorious.com/articles/highlights/bmw-z3-buying-guide/",
   "publisher": "Motorious",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "Buying guide used only for its remark, about six-cylinder cars, on plastic water pump impellers and cooling system cleanliness. Its values are in pounds sterling and are not used."
  },
  {
   "ref": "zroadster-welds",
   "title": "Popped spot welds",
   "url": "https://zroadster.org/threads/popped-spot-welds.50985",
   "publisher": "zroadster.org forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner thread about a Z3 coupe with cracking heard in the trunk and spot welds popped through, with a linked article naming the differential ear mount. Fault pattern only; no year, rate or cost."
  }
 ],
 "claims": [
  {
   "section": "production",
   "claimText": "BMWBLOG gives 297,087 Z3s built, while the Bimmertips table of 263,887 Z3 Roadsters, 11,460 Z3 Coupes, 15,322 M Roadsters and 6,291 M Coupes adds to 296,960, or 127 fewer; without the M cars it adds to 275,347.",
   "computed": ["296,960", "275,347"],
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["bmwblog-30", "bimmertips-e36"],
   "conflictNote": "BMWBLOG states a total of 297,087 units. The Bimmertips rows for the roadster, coupe, M Roadster and M Coupe add to 296,960. Neither states where its figures come from, and the difference is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "bmwblog-30", "quote": "Production of the Z3 ended on June 28, 2002, with a total of 297,087 units built" },
    { "ref": "bimmertips-e36", "quote": "| Z3 Roadster | 263,887 |" },
    { "ref": "bimmertips-e36", "quote": "| Z3 Coupe | 11,460 |" },
    { "ref": "bimmertips-e36", "quote": "| Z3 M Roadster | 15,322 |" },
    { "ref": "bimmertips-e36", "quote": "| Z3 M Coupe | 6,291 |" }
   ]
  },
  {
   "section": "production",
   "claimText": "The Bimmertips chassis table gives 279,209 roadsters, which equals its 263,887 Z3 Roadsters and 15,322 M Roadsters added together.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["bimmertips-e36"],
   "evidence": [
    { "ref": "bimmertips-e36", "quote": "| Z3 Roadster | 279,209 |" },
    { "ref": "bimmertips-e36", "quote": "| Z3 Roadster | 263,887 |" },
    { "ref": "bimmertips-e36", "quote": "| Z3 M Roadster | 15,322 |" }
   ]
  },
  {
   "section": "production",
   "claimText": "BMW Group Classic says the Z3 2.3 was produced only for North America, with approximately 22,200 roadsters built for the USA between September 1998 and September 2000 (09/1998 - 09/2000).",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["bmwclassic-23us"],
   "evidence": [
    { "ref": "bmwclassic-23us", "quote": "approximately 22,200 BMW Z3 2.3 roadsters were produced for the USA" },
    { "ref": "bmwclassic-23us", "quote": "The BMW Z3 2.3 was only produced for the market in North America." },
    { "ref": "bmwclassic-23us", "quote": "09/1998 - 09/2000" }
   ]
  },
  {
   "section": "production",
   "claimText": "BMW Group Classic counts 13,140 of the North American Z3 2.5i, the successor to the 2.3, with the M54B25 six at 184 hp at 6,000 rpm.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["bmwclassic-25us"],
   "evidence": [
    { "ref": "bmwclassic-25us", "quote": "Over the production run lasting approximately two years, 13,140 vehicles rolled out of the factory gates" },
    { "ref": "bmwclassic-25us", "quote": "The Z3 2.5i came on to the North American market as the successor to the BMW Z3 2.3 in 2000." },
    { "ref": "bmwclassic-25us", "quote": "The new BMW six-cylinder inline engine (M54B25) now generated 184 hp" },
    { "ref": "bmwclassic-25us", "quote": "134 kW/184 bhp 6000 rpm" }
   ]
  },
  {
   "section": "history",
   "claimText": "BMWBLOG dates the end of Z3 production to June 28, 2002, while BMW Group Classic's series page runs from September 1995 to July 2002 (09/1995 - 07/2002) and its 2.5i page runs to August 2002 (08/2002).",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["bmwblog-30", "bmwclassic-series", "bmwclassic-25us"],
   "conflictNote": "BMWBLOG states June 28, 2002. BMW Group Classic's series page states 07/2002 and its US 2.5i page states 08/2002. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "bmwblog-30", "quote": "Production of the Z3 ended on June 28, 2002, with a total of 297,087 units built" },
    { "ref": "bmwclassic-series", "quote": "09/1995 - 07/2002" },
    { "ref": "bmwclassic-25us", "quote": "10/2000 - 08/2002" }
   ]
  },
  {
   "section": "history",
   "claimText": "The Z3 was the first BMW Group vehicle produced entirely outside Germany; it was built at BMW's plant in Spartanburg, South Carolina, on the E36 3 Series platform.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["bmwclassic-series", "consumerguide-z3", "bmwclassic-coupe28", "bmwblog-30"],
   "evidence": [
    { "ref": "bmwclassic-series", "quote": "was the first vehicle from the BMW Group to be produced entirely outside Germany." },
    { "ref": "consumerguide-z3", "quote": "Based on the 3-Series chassis, the racy-looking 2-seater Z3 was produced at BMW’s plant in South Carolina." },
    { "ref": "bmwclassic-coupe28", "quote": "produced at the American Spartanburg Plant until May 2000." },
    { "ref": "bmwblog-30", "quote": "the E36 3 Series platform" }
   ]
  },
  {
   "section": "history",
   "claimText": "BMWBLOG says BMW took a chance with the Z3 to revive the spirit of classic open-top driving; Joji Nagashima designed it, production began in September 1995, and it appeared in the 1995 James Bond film GoldenEye.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["bmwblog-30"],
   "evidence": [
    { "ref": "bmwblog-30", "quote": "Thirty years ago, BMW took a chance." },
    { "ref": "bmwblog-30", "quote": "reviving the spirit of classic open-top driving." },
    { "ref": "bmwblog-30", "quote": "Designed by Joji Nagashima, the Z3 borrowed several styling cues from the past" },
    { "ref": "bmwblog-30", "quote": "The Z3 was officially unveiled in June 1995 and went into production that September" },
    { "ref": "bmwblog-30", "quote": "The Z3 received an early boost in visibility when it appeared in the 1995 James Bond film GoldenEye." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The US 1.9-liter four, displacing 1,895 cc, produced 138 hp and 133 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3", "bmwclassic-19"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "The dual-overhead-cam four produced 138 horsepower and 133 pound-feet of torque." },
    { "ref": "bmwclassic-19", "quote": "1895 cc" }
   ]
  },
  {
   "section": "history",
   "claimText": "Consumer Guide, Cars.com and the Orlando Sentinel all place the Z3 2.8 in 1997, while classic.com's page text says it was introduced for the 1998 model year.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["consumerguide-z3", "orlando-1997", "cars-com-1997", "classic-28"],
   "conflictNote": "Consumer Guide says the 2.8 arrived during 1997, the Orlando Sentinel tested a 1997 Z3 2.8 and Cars.com lists a 1997 2.8. classic.com's text says the 2.8 roadster was introduced for the 1998 model year, although the same page lists 1997 cars. This page follows the three period and US specification sources; classic.com does not explain its date, so the difference is unresolved.",
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "A Z3 2.8 with a dual-cam inline 6-cylinder engine arrived during 1997, rated at 189 horsepower and 203 pound-feet." },
    { "ref": "orlando-1997", "quote": "1997 BMW Z3 2.8" },
    { "ref": "cars-com-1997", "quote": "Z3 2dr Roadster 2.8L" },
    { "ref": "classic-28", "quote": "The Z3 2.8 Roadster was introduced by BMW for the1998 model year." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1997 Z3 2.8 was rated at 189 hp at 5,300 rpm and 203 lb-ft at 3,950 rpm, from a 24-valve dual-overhead-cam inline six.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3", "cars-com-1997", "orlando-1997"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "rated at 189 horsepower and 203 pound-feet." },
    { "ref": "cars-com-1997", "quote": "189 @ 5300" },
    { "ref": "cars-com-1997", "quote": "203 @ 3950" },
    { "ref": "orlando-1997", "quote": "Double overhead-cam, 2.8-liter, straight six-cylinder with 24-valves and variable valve timing." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1997 Z3 2.8 had a US base price of $35,900, and the Orlando Sentinel's manual test car came to $38,145 and reached 60 mph in 6.3 seconds; a four-speed automatic was optional.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["orlando-1997", "cars-com-1997"],
   "evidence": [
    { "ref": "orlando-1997", "quote": "Base price: $35,900." },
    { "ref": "orlando-1997", "quote": "Price as tested: $38,145." },
    { "ref": "orlando-1997", "quote": "The Z3 2.8 clocks 0-to-60 mph in just 6.3 seconds." },
    { "ref": "orlando-1997", "quote": "Transmission: Five-speed manual." },
    { "ref": "orlando-1997", "quote": "A four-speed automatic is optional." },
    { "ref": "cars-com-1997", "quote": "$35,900" }
   ]
  },
  {
   "section": "history",
   "claimText": "The Orlando Sentinel's reviewer found no loose parts and tight trim on the 1997 2.8, and called cornering strictly a point-and-shoot affair.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["orlando-1997"],
   "evidence": [
    { "ref": "orlando-1997", "quote": "This time around I saw no loose parts, and all the trim pieces fit tight." },
    { "ref": "orlando-1997", "quote": "Cornering is strictly a point-and-shoot affair." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1997 Z3 2.8 has four-wheel disc brakes with ABS. Cars.com lists it at a 2,844 lb base curb weight and 18 city and 25 highway mpg, with front rotors of 11.3 in (287 mm) and rear rotors of 11.0 in (279 mm); the weight is a single-source figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["cars-com-1997", "orlando-1997"],
   "evidence": [
    { "ref": "orlando-1997", "quote": "Brakes: Power-assisted four-wheel disc with ABS." },
    { "ref": "cars-com-1997", "quote": "2,844 lbs" },
    { "ref": "cars-com-1997", "quote": "18 City / 25 Hwy" },
    { "ref": "cars-com-1997", "quote": "11.3 x -TBD- in" },
    { "ref": "cars-com-1997", "quote": "11.0 x -TBD- in" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Z3 has a 96.3 in (2,446 mm) wheelbase and is 158.5 in (4,026 mm) long.",
   "computed": ["2,446", "4,026"],
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3", "cars-com-1997"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "96.3 158.5 66.6 50.7" },
    { "ref": "cars-com-1997", "quote": "159 in" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Despite its badge the US Z3 2.3 carried a 2,494 cc M52B25 six rated at 170 hp at 5,500 rpm and 181 lb-ft, and it replaced the four for the 1999 model year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["bmwclassic-23us", "consumerguide-z3"],
   "evidence": [
    { "ref": "bmwclassic-23us", "quote": "a 2.5 litre six-cylinder engine (M52B25) generating 170 hp was installed rather than a 2.3 litre engine" },
    { "ref": "bmwclassic-23us", "quote": "2494 cc" },
    { "ref": "bmwclassic-23us", "quote": "125 kW/170 bhp at 5500 rpm" },
    { "ref": "consumerguide-z3", "quote": "This engine made 170 horsepower and 181 pound-feet of torque." },
    { "ref": "consumerguide-z3", "quote": "the 4- cylinder engine was replaced by a 2.5-liter inline six for ’99." }
   ]
  },
  {
   "section": "specs",
   "claimText": "BMW Group Classic gives a 127 mph top speed for both the US 2.3 and the US 2.5i roadster.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["bmwclassic-23us", "bmwclassic-25us"],
   "evidence": [
    { "ref": "bmwclassic-23us", "quote": "205 km/h (127 mph)" },
    { "ref": "bmwclassic-25us", "quote": "205 km/h (127 mph)" }
   ]
  },
  {
   "section": "history",
   "claimText": "The hatchback coupe, known internally as the E36/8, was introduced in 1998 and joined the US range for the 1999 model year; the 2.8 coupe was produced at Spartanburg until May 2000.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["bmwblog-30", "consumerguide-z3", "bmwclassic-series", "bmwclassic-coupe28"],
   "evidence": [
    { "ref": "bmwclassic-coupe28", "quote": "produced at the American Spartanburg Plant until May 2000." },
    { "ref": "bmwblog-30", "quote": "In 1998, BMW introduced a fixed-roof version of the Z3, known internally as the E36/8 and publicly as the Z3 Coupe." },
    { "ref": "consumerguide-z3", "quote": "A hatchback coupe joined the 2-seat convertible and the 4- cylinder engine was replaced by a 2.5-liter inline six for ’99." },
    { "ref": "bmwclassic-series", "quote": "In 1998, the model series was joined by a coupé." }
   ]
  },
  {
   "section": "history",
   "claimText": "The roadster's revised tail styling belongs to the 2000 model year and went on sale in spring 1999; rollover bars had become standard for 1998 and side airbags for 1999, traction control became standard for 1997, and an in-dash CD player followed for 2002.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "Convertibles got revised tail styling and some new standard features, going on sale in spring 1999 as early 2000 models." },
    { "ref": "consumerguide-z3", "quote": "Rollover bars became standard this year, and more heavily bolstered sport seats joined the option list." },
    { "ref": "consumerguide-z3", "quote": "Side airbags were now standard across the board" },
    { "ref": "consumerguide-z3", "quote": "Traction control became standard." },
    { "ref": "consumerguide-z3", "quote": "An in-dash CD player was newly standard for 2002." }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 2001 the 2.5i took a 184 hp engine in place of the 170 hp 2.3, and the 3.0i roadster and coupe took a 225 hp 3.0-liter in place of the 193 hp 2.8; the Z4 replaced the Z3 for 2003.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3", "bmwclassic-25us"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "The Z3 2.5i convertible got a 184-hp 2.5 liter in place of a 170-hp 2.3." },
    { "ref": "consumerguide-z3", "quote": "The 3.0i convertible and hatchback got a 225-hp 3.0 in place of a 193-hp 2.8." },
    { "ref": "consumerguide-z3", "quote": "BMW’s Z4 would replace Z3 for 2003." },
    { "ref": "bmwclassic-25us", "quote": "now generated 184 hp from the same displacement" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide recorded 0-60 mph in 7.0 seconds in a manual 2.5i and quotes BMW's figure of 5.9 seconds for the manual 3.0i hatchback.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "A test manual-transmission 2.5i did 0-60 mph in a brisk 7.0 sec and had ample midrange passing punch." },
    { "ref": "consumerguide-z3", "quote": "The 3.0i/manual hatchback felt more muscular\u2013BMW lists 0-60 at 5.9 sec\u2013but didn't present significantly more" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide's 2002 US price table lists the 2.5i roadster at $31,300, the 3.0i coupe at $37,700 and the 3.0i roadster at $37,900, each with $645 destination, so the coupe was $200 less than the 3.0i roadster.",
   "computed": ["$200"],
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "2.5i 2-door convertible | $ 31,300 | $ 28,645 | $ 645" },
    { "ref": "consumerguide-z3", "quote": "3.0i 2-door hatchback | 37,700 | 34,465 | 645" },
    { "ref": "consumerguide-z3", "quote": "3.0i 2-door convertible | 37,900 | 34,650 | 645" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmarks for the Z3 roadster are $10,180 for the 1.9, $9,822 for the 2.3, $10,780 for the 2.5i, $10,426 for the 2.8, $13,907 for the 3.0i and $22,552 for the M Roadster; the 2.8's own page shows $10,421.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-roadster", "classic-28"],
   "evidence": [
    { "ref": "classic-roadster", "quote": "$10,180" },
    { "ref": "classic-roadster", "quote": "$9,822" },
    { "ref": "classic-roadster", "quote": "$10,780" },
    { "ref": "classic-roadster", "quote": "$10,426" },
    { "ref": "classic-roadster", "quote": "$13,907" },
    { "ref": "classic-roadster", "quote": "$22,552" },
    { "ref": "classic-28", "quote": "$10,421" }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com lists sales of 2.8 roadsters at $17,500 (1997 car, 8k miles, Bring a Trailer, November 2026), $12,000 (1998 car, 15k miles, Bring a Trailer, November 2026), $4,000 (1997 car, mileage shown as TMU, GAA, November 2026), $5,600 (1998 car, Cars & Bids, November 2026) and $7,500 (1998 car, Cars & Bids, December 2026); the two Cars & Bids results show the same 99k miles and the same location.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-28"],
   "evidence": [
    { "ref": "classic-28", "quote": "$17,500" },
    { "ref": "classic-28", "quote": "$12,000" },
    { "ref": "classic-28", "quote": "$4,000" },
    { "ref": "classic-28", "quote": "$5,600" },
    { "ref": "classic-28", "quote": "$7,500" },
    { "ref": "classic-28", "quote": "8k mi" },
    { "ref": "classic-28", "quote": "15k mi" },
    { "ref": "classic-28", "quote": "99k mi" },
    { "ref": "classic-28", "quote": "TMU" },
    { "ref": "classic-28", "quote": "Long Island City, New York, USA" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com showed 9 Z3 3.0i roadsters for sale, among them three 2001 cars asking $18,900, $20,495 and $21,991 and a 2002 car asking $26,800.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-roadster"],
   "evidence": [
    { "ref": "classic-roadster", "quote": "$18,900" },
    { "ref": "classic-roadster", "quote": "$20,495" },
    { "ref": "classic-roadster", "quote": "$21,991" },
    { "ref": "classic-roadster", "quote": "$26,800" },
    { "ref": "classic-roadster", "quote": "2002 BMW Z3 3.0i" },
    { "ref": "classic-roadster", "quote": "3.0i (2001 to 2002)" },
    { "ref": "classic-roadster", "quote": "9" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Recalls covered a throttle and cruise-control cable bushing on 1997 cars, and on some 1999 cars a battery cable nut and differential ring-gear bolts, the last tied to NHTSA campaign 99V272000.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3", "autosafety-1999"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "Plastic bushing for cruise-control and throttle cables could break, causing throttle valve to remain partially open;" },
    { "ref": "consumerguide-z3", "quote": "Nut that secures positive cable to battery terminal clamp on some cars was not tightened properly," },
    { "ref": "consumerguide-z3", "quote": "Ring-gear bolts in differential on some cars were incorrectly torqued and could loosen, leading to noise;" },
    { "ref": "autosafety-1999", "quote": "99V272000" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide's trouble spots for early cars include a top-to-door-window water leak (1996), peeling windshield trim tape (1996 and 1997), a fuel tank rattle (1996 and 1997) and rear shock mount rattles (1996).",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "Water may leak between the convertible top and door windows due to a poor fitting seal." },
    { "ref": "consumerguide-z3", "quote": "The black tape on the windshield trim buckles and peels in hot weather." },
    { "ref": "consumerguide-z3", "quote": "The fuel tank may rattle when it is full because the mounting strap is loose." },
    { "ref": "consumerguide-z3", "quote": "Incorrect installation or the wrong mount causes rattles from the rear shock mount." }
   ]
  },
  {
   "section": "problems",
   "claimText": "In an owner forum thread, a low-reliability source, a Z3 coupe owner reports cracking heard in the trunk and spot welds popped through, and a linked article places the issue at the differential ear mount; no failure rate or repair cost is documented here.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": ["zroadster-welds"],
   "evidence": [
    { "ref": "zroadster-welds", "quote": "I took the sound deadening out of my z3 coupe." },
    { "ref": "zroadster-welds", "quote": "I heard cracking in my trunk" },
    { "ref": "zroadster-welds", "quote": "saw that the spot welds were all popped through." },
    { "ref": "zroadster-welds", "quote": "The issue is specifically with the differential ear mount and it's attachment to the the chassis" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Motorious says the plastic impellers of the water pump on six-cylinder Z3s are not really up to the job, which is why the cooling system has to be kept scrupulously clean; this is a single, low-reliability source.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": ["motorious-guide"],
   "evidence": [
    { "ref": "motorious-guide", "quote": "If you’re considering a six-pot Z3, check if the engine gets too hot" },
    { "ref": "motorious-guide", "quote": "If so it’s probably because the water pump has been struggling to cope." },
    { "ref": "motorious-guide", "quote": "Its plastic impellors aren't really up to the job, which is why the cooling system must be kept scrupulously clean." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmarks for the non-M Z3 coupe are $16,914 for the 2.8 and $21,135 for the 3.0i, against $10,426 and $13,907 for the roadsters with the same engines.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-roadster"],
   "evidence": [
    { "ref": "classic-roadster", "quote": "$16,914" },
    { "ref": "classic-roadster", "quote": "$21,135" },
    { "ref": "classic-roadster", "quote": "$10,426" },
    { "ref": "classic-roadster", "quote": "$13,907" }
   ]
  },
  {
   "section": "history",
   "claimText": "A high-performance M Roadster with a 3.2-liter engine arrived in limited numbers during the 1998 model year, and Bimmertips counts 15,322 built in all.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-z3", "bimmertips-e36"],
   "evidence": [
    { "ref": "consumerguide-z3", "quote": "During the 1998 model year, a high-performance M roadster arrived in limited numbers, carrying a 3.2-liter" },
    { "ref": "bimmertips-e36", "quote": "| Z3 M Roadster | 15,322 |" }
   ]
  }
 ]
};
