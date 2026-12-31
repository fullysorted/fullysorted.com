/**
 * Researched model draft - Chevrolet Camaro, fourth generation (1993-2002 US model years).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedCamaro4thGen = {
 "slug": "chevrolet/camaro-4th-gen",
 "make": "Chevrolet",
 "model": "Camaro",
 "generation": "Fourth generation",
 "generationCode": null,
 "trim": null,
 "yearStart": 1993,
 "yearEnd": 2002,
 "bodyStyles": [
  "2-door coupe, fixed hardtop or T-top",
  "2-door convertible (absent from the 1993 production breakdown, which lists coupes only)"
 ],
 "engines": [
  "3.4-liter V6: 160 hp (base cars from 1993)",
  "3.8-liter V6: 200 hp (later base cars)",
  "5.7-liter LT1 V8: 275 hp from 1993, 285 hp for 1996 and 1997",
  "LT1 V8 in SLP's Camaro SS: 305 hp for 1996, or 315 hp with the optional exhaust, per Chevy Hardcore",
  "LT4 V8: 330 hp, in 100 Camaro SS cars for 1997",
  "5.7-liter LS1 V8, aluminum block: 305 hp at 5,200 rpm and 335 lb-ft (1998 Z28); 325 hp in the 2002 SS"
 ],
 "productionTotal": null,
 "productionNotes": "No generation total is given. The only full run of yearly production figures retrieved is Classic Industries' list, which adds to 612,089 and which Classic Industries says is not exact. Hagerty's 633,196 is a sales figure for the Camaro, not a production count, so the two are not measures of the same thing.\n\nBy year, Classic Industries prints 40,224 (1993), 125,244 (1994), 122,725 (1995), 61,362 (1996), 54,972 (1997), 49,218 (1998), 42,098 (1999), 45,461 (2000), 29,009 (2001) and 41,776 (2002). For 1993 a fourth-generation specialist site gives 39,103, or 40,224 with Canada included, which matches the Classic Industries figure. For 1998 CamaroZ28.com, crediting Scott Settlemire and General Motors, gives 48,490 built for the United States, so two sources sit near 49,000. Muscle Car Facts prints 77,198 for that year and is the outlier; its own model lines add to 77,097. For 1999 a breakdown first published on CamaroZ28.com gives the same 42,098. For 2002 CamaroZ28.com prints 42,098 in its headline, the same number as 1999, while its transmission rows add to 41,777, one car away from Classic Industries.\n\nNo second source was retrieved for 1994, 1995, 1996, 1997, 2000 or 2001. SS counts for 1996 and 1997 also vary by report. The 1LE is documented here for two years only: none in 1998 and 74 in 1999.",
 "notableTrims": [
  {
   "name": "Z28 (LT1, 1993-1997)",
   "note": "The 5.7-liter car with 275 hp, or 285 hp for 1996 and 1997. A specialist breakdown counts 17,850 Z28 coupes for 1993. Its ignition distributor is the Optispark, vented from 1995 according to Chevy Hardcore."
  },
  {
   "name": "Indianapolis pace car replica (1993)",
   "note": "A first-year Z28 edition. A specialist site counts 633 replicas in addition to the actual pace cars."
  },
  {
   "name": "Camaro SS by SLP (1996-1997)",
   "note": "A Z28 finished by SLP, order code R7T. Counts run from 2,269 to 2,410 for 1996 and from 2,948 to 3,038 for 1997, depending on the report."
  },
  {
   "name": "Camaro SS with LT4 (1997)",
   "note": "Rated at 330 hp and limited to 100 cars. SLP's Lachine facility balanced, blueprinted and dynoed 135 LT4 engines for this car and the Firehawk."
  },
  {
   "name": "1LE",
   "note": "A chassis package that includes higher-rate front springs and, for 1993 to 1995, an engine oil cooler. A 1999 breakdown lists 66 six-speed cars and 8 automatics across the Z28 and SS, and the 1998 breakdown says none were produced that year."
  },
  {
   "name": "Z28 and SS (LS1, 1998-2002)",
   "note": "The aluminum-block V8 and the restyled nose arrived together. The Z28 was rated at 305 hp, the SS at 320 hp, or 327 hp in 1998 with SLP's exhaust, and the 2002 SS at 325 hp."
  },
  {
   "name": "SS 35th Anniversary, RPO Z4C (2002)",
   "note": "A $2,500 package on top of the SS option. LSX Magazine counts 3,369: 1,971 T-top coupes and 1,398 convertibles."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive",
  "chassis": "F-body platform shared with the Pontiac Firebird; coupe, T-top coupe or convertible",
  "engine": "3.4-liter or 3.8-liter V6; 5.7-liter LT1 V8 (1993-1997); 5.7-liter LS1 V8 (1998-2002)",
  "power": "160 hp and 200 hp (V6); 275 hp (LT1, 1993) and 285 hp (LT1, 1996-1997); 330 hp (LT4); 305 hp (LS1 Z28); 325 hp (2002 SS)",
  "torque": "335 lb-ft (1998 Z28); 340 lb-ft per MotorWeek or 350 lb-ft per LSX Magazine (2002 SS)",
  "transmission": "Five-speed manual, Borg-Warner six-speed manual or automatic, depending on model",
  "weight": "3,400 lb for the 1993 Z28 per the Deseret News, a single-source figure",
  "acceleration": "0-60 mph: 5.3 seconds (1993 Z28, Hagerty); 5.4 seconds (1998, Road & Track via Muscle Car Facts); 5.2 seconds (2002 SS manual, MotorWeek)",
  "quarter_mile": "14 seconds flat (1993 Z28); 13.9 seconds at 102.5 mph (1998); 13.5 seconds at 108 mph (2002 SS)",
  "top_speed": "Around 150 mph for the 1993 Z28 per the Deseret News",
  "brakes": "Four-wheel discs standard on the lower models for 1998 per Edmunds",
  "assembly": "Sainte-Therese, Quebec",
  "us_price_1993": "Z28 $16,779 per the Deseret News or $17,269 per Hagerty; base Camaro $13,399",
  "us_price_1998": "Base $16,625, Z28 $20,470, Z28 convertible $27,450 per Muscle Car Facts",
  "us_price_2002": "$32,780 for MotorWeek's fully equipped 35th Anniversary SS",
  "last_car": "August 27, 2002, a red Z28 convertible, per LSX Magazine"
 },
 "summary": "The fourth-generation Camaro ran for the 1993 through 2002 US model years, all of it built at Sainte-Therese, Quebec, alongside the Pontiac Firebird. It divides into two cars. The 1993 through 1997 Z28 used the 5.7-liter LT1, 275 hp at first and 285 hp for 1996 and 1997, with the front-mounted Optispark distributor. The 1998 car had a new nose and the aluminum LS1 at 305 hp. SLP finished the Camaro SS from 1996, including 100 cars with the LT4 engine for 1997, and the run closed with 3,369 examples of the 2002 SS 35th Anniversary. The last car, a red Z28 convertible, was built on August 27, 2002. Hagerty gives sales of 633,196. Classic Industries' yearly production list, which it calls inexact, adds to 612,089, and sources disagree on 1998 and 2002, so no total is stated here. As of December 2026 classic.com's benchmark for a base-form Z28 is $14,093.",
 "history": "## A plant built for two shifts\n\nScott Settlemire of GM told Hagerty that Sainte-Therese, in the suburbs of Montreal, had been configured to build two shifts of Camaro and Firebird. Classic Industries lists 125,244 Camaros for 1994 and 122,725 for 1995. Then the count halved, to 61,362 for 1996, and Settlemire recalled that by that year the plant was down to one shift. Hagerty puts annual output at around 60,000 in the late 1990s.\n\n## The LT1 years, 1993-1997\n\nThe 1993 Z28 carried a 5.7-liter LT1 that the Deseret News described as a slightly detuned version of the Corvette engine. It made 275 hp, 30 hp more than the outgoing car. The paper gave a base price of $16,779 and a test car at $19,759, with a Borg-Warner six-speed. Hagerty gives the debut price as $17,269 and credits the car with 5.3 seconds to 60 mph. Few first-year cars had that gearbox: a specialist breakdown puts the six-speed in 10.5 percent of 1993 Camaros. The same breakdown lists 21,253 V6 coupes, 17,850 Z28 coupes and 633 pace car replicas. The base V6 was a 160 hp 3.4-liter, later replaced by a 200 hp 3.8-liter. The LT1 was rated at 285 hp for 1996 and 1997.\n\n## SLP and the Camaro SS\n\nThe Camaro SS of 1996 and 1997 was a Z28 finished by SLP. The package was priced at $3,999 for the 1997 coupe. Chevy Hardcore rates the 1996 car at 305 hp, or 315 hp with the optional exhaust. Counts vary by report, at 2,269 or 2,410 for 1996 and from 2,948 to 3,038 for 1997. For 1997 a run of 100 cars received the 330 hp LT4, the engine of the 1996 Corvette Grand Sport. SLP's Lachine facility balanced, blueprinted and dynoed 135 LT4 engines to cover those cars and the Firehawk.\n\n## The 1998 restyle and the LS1\n\nEdmunds summarized 1998 as a 305 hp version of the Corvette V8 under a new front end, and noted standard four-wheel disc brakes on the lower models. Flush-mounted lights replaced the inset headlights. The aluminum LS1 took nearly 100 lb off the previous V8, according to Muscle Car Facts, which lists the Z28 at $20,470 and its convertible at $27,450. It also reports Road & Track's November 1997 test: 5.4 seconds to 60 mph and the quarter mile in 13.9 seconds at 102.5 mph. In 1999 most buyers took the V6, which went into 24,705 of 42,098 Camaros. The 1998 breakdown says no 1LE cars were produced that model year, and the 1999 one lists 66 with the six-speed and 8 with the automatic.\n\n## 2002 and the 35th Anniversary\n\nThe final year brought the 35th Anniversary SS, a $2,500 package on top of the $3,625 SS option. It was primarily an appearance package, bright red with dual silver stripes fading into checkered flags. LSX Magazine counts 3,369, of which 1,398 were convertibles. MotorWeek ran a manual car to 60 mph in 5.2 seconds and through the quarter mile in 13.5 seconds at 108 mph, and noted a price of $32,780.\n\nSettlemire told Hagerty that a new head-impact standard took effect on September 1, 2002. LSX Magazine dates the last car, a red Z28 convertible, to August 27, 2002, five days earlier.",
 "marketNotes": "As of December 2026 classic.com shows a market benchmark of $14,093 for the fourth-generation Z28 in base form. Its average, sales count and sale records for the generation as a whole did not load when fetched, so none is quoted here.\n\nOne auction result was retrieved. A 2002 SS 35th Anniversary convertible with an automatic and 4,000 miles, classed as original or highly original, sold for $24,200 at Mecum Indy in May 2025. classic.com does not say whether that figure includes buyer's premium.\n\nThe remaining figures are asking prices, not sales. As of December 2026 classic.com lists a 1996 Z28 at $9,500, a 2002 SS 35th Anniversary at $27,994 and a 35th Anniversary convertible at $40,495, well above the Mecum result for the same model. A 1997 SS 30th Anniversary is listed at $37,900. Two 1993 pace cars are listed at $19,500 and $45,000. The page showed 24 of 708 related listings when fetched. No completed sale was found for a 1LE car, an LT4-powered SS or an early SLP car, and no value is given for them.",
 "whatToLookFor": "The model year fixes the engine. A V8 Camaro from 1993 through 1997 has the LT1, and one from 1998 through 2002 has the LS1 and the later nose with flush-mounted lights. Within the LT1 years, Chevy Hardcore dates the vented Optispark distributor to 1995, and Advance Auto Parts describes that version as having a fresh air source and a vacuum tube.\n\nThe 1997 SLP package carried the order code R7T, and the 1997 cars with the LT4 engine numbered 100 and were rated at 330 hp.\n\nThe 1LE package is mechanical. The WS6.com FAQ lists front springs of 360 lb/in from mid-1994 and an engine oil cooler for 1993 to 1995 among its parts. The 1999 count includes 8 cars with the automatic, and the 1998 breakdown says no 1LE cars were produced that model year.\n\nThe 35th Anniversary car is RPO Z4C, bright red with silver stripes, built as 1,971 T-top coupes and 1,398 convertibles. On LT1 cars the distributor sits under the water pump. On V6 cars Hagerty records leaking intake manifolds and cylinder heads, and on manual cars a slow-releasing clutch that is hard on the synchromesh and the 10-bolt differential.",
 "commonProblems": "The Optispark distributor is an LT1 part. Advance Auto Parts explains that the optical sensor sits on the front of the engine, under the water pump, and that a failed pump took the distributor out with it. It adds that even a split $20 radiator hose could cost hundreds of dollars in parts, and gives poor engine performance as the typical symptom. Hagerty, which places the ignition module under the pump, says any leak can be terminally expensive. Chevy Hardcore dates the vented version to 1995, introduced to help remove moisture. Advance describes that design as using a fresh air source and a vacuum tube. None of these sources gives a failure rate.\n\nHagerty lists other patterns. V6 engines can suffer from leaking intake manifolds and cylinder heads. The clutch is slow to release, which is hard on the synchromesh and the 10-bolt differential. For the LS1 it describes 200,000 miles without a major failure as quite attainable. No NHTSA recall listing was retrieved for this page, and no US shop price for an Optispark replacement was documented.",
 "valueTrajectory": "No dated value series was retrieved for the fourth-generation Camaro, so its direction over time is not documented here. What the sources give is a set of prices when new and a few current figures.\n\nThe 1993 Z28 cost $16,779 or $17,269, depending on the source, and the 1998 Z28 $20,470. As of December 2026 classic.com's benchmark for a base-form Z28 is $14,093. MotorWeek's 35th Anniversary SS cost $32,780 in 2002, and a 4,000-mile convertible of the same edition sold for $24,200 in May 2025.\n\nHagerty has published an undated article asking why these Camaros and Firebirds are not worth more. It says inherent design faults have significantly influenced prices, and it gives Camaro sales of 633,196. Asking prices as of December 2026 are higher for commemorative cars, at $37,900 for a 1997 SS 30th Anniversary and $45,000 for one 1993 pace car. Those are sellers' figures, and no matching sales were found.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "classicind-production",
   "title": "1967-2002 Camaro Generations & Production Numbers",
   "url": "https://news.classicindustries.com/1967-2002-camaro-generations-production-numbers",
   "publisher": "Classic Industries",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US restoration parts supplier's production list: 40,224 (1993), 125,244 (1994), 122,725 (1995), 61,362 (1996), 54,972 (1997), 49,218 (1998), 42,098 (1999), 45,461 (2000), 29,009 (2001), 41,776 (2002). States that its numbers are not exact. No trim breakdown."
  },
  {
   "ref": "hagerty-died-first",
   "title": "Fourth-Gen Camaro (1993-2002): The one that died first",
   "url": "https://hagerty.com/media/?p=354963",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial with recollections from Scott Settlemire of GM: Sainte-Therese configured for two shifts, down to one by 1996, and the September 1, 2002 head-impact standard. Also 275 hp for the 1993 LT1, 305 hp for the LS1 Z28, annual volume at the start and in the late 1990s, and just over 40,000 cars in the final year."
  },
  {
   "ref": "camaroz28-2002",
   "title": "2002 Camaro Production Numbers",
   "url": "https://www.camaroz28.com/2002-camaro-production-numbers/",
   "publisher": "CamaroZ28.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "2002 breakdown credited to Scott Settlemire and General Motors: headline total 42,098, Z28 or B4C 13,614, SS 11,191, convertibles 8,083, automatics 29,034, six-speeds 10,188, five-speeds 2,555, anniversary leather interiors 3,367. The transmission rows add to 41,777, not to the headline."
  },
  {
   "ref": "camaroz28-1998",
   "title": "1998 Camaro Production Numbers",
   "url": "https://www.camaroz28.com/1998-camaro-production-numbers/",
   "publisher": "CamaroZ28.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1998 breakdown credited to Scott Settlemire and General Motors: 48,490 built for the United States, 17,663 with the LS1 and 30,827 with the V6, and no 1LE cars that model year. The engine rows add to the total."
  },
  {
   "ref": "oocities-1999",
   "title": "1999 Chevrolet Camaro Production Numbers",
   "url": "https://www.oocities.org/cacio/z281999production.html",
   "publisher": "Archived GeoCities page, crediting CamaroZ28.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1999 breakdown first published on CamaroZ28.com: 42,098 total, 17,393 with the LS1, 24,705 with the V6, SS 4,829, 1LE 66 six-speed and 8 automatic, and transmission counts that add to the total."
  },
  {
   "ref": "brangeta-1993",
   "title": "1993 production",
   "url": "https://sites.google.com/site/brangeta/production-related-info/1993-production",
   "publisher": "brangeta (Google Sites)",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1993 breakdown: 39,103, or 40,224 for the US and Canada; 21,253 V6 coupes, 17,850 Z28 coupes, 633 pace car replicas, 8.5 percent five-speed and 10.5 percent six-speed. The page warns that it contains errors. Part of its data is credited to the GM Media Archive."
  },
  {
   "ref": "brangeta-ss",
   "title": "1996 and 1997 Camaro SS",
   "url": "https://sites.google.com/site/brangeta/production-version-camaros/1996-and-1997-camaro-ss",
   "publisher": "brangeta (Google Sites)",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "SLP-built SS cars: 2,269 for 1996 with other reports of 2,410, 2,948 to 2,950 for 1997 with other reports of 3,038, the $3,999 package price, 305 hp with the optional exhaust in 1996, and 135 LT4 engines prepared at SLP's Lachine facility for the Camaro SS and Firehawk."
  },
  {
   "ref": "musclecarfacts-1998",
   "title": "Chevrolet Camaro (1998)",
   "url": "https://www.musclecarfacts.com/?p=71",
   "publisher": "Muscle Car Facts",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1998 model year page: 77,198 cars, of them 54,020 base, 20,052 Z28 and 3,025 SS; base prices $16,625, $20,470 for the Z28 and $27,450 for its convertible; Road & Track's November 1997 test at 5.4 and 13.9 seconds; the new front end and the lighter LS1."
  },
  {
   "ref": "chevyhardcore-engines",
   "title": "Camaro Engines Through The Years - Fourth Generation",
   "url": "https://www.chevyhardcore.com/?p=8616",
   "publisher": "Chevy Hardcore",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Engine by engine history: 160 hp 3.4-liter V6, LT1 raised from 275 to 285 hp for 1996 and still rated at 285 afterward, SLP SS at 305 hp or 315 with the optional exhaust, 100 cars with the LT4 for 1997, aluminum LS1 at 305 hp for 1998, SS at 327 hp with SLP's exhaust, and the vented Optispark of 1995."
  },
  {
   "ref": "ws6-faq",
   "title": "4th Generation (1993 - Present)",
   "url": "https://www.ws6.com/faq/4_1.htm",
   "publisher": "WS6.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "F-body FAQ compiled during production: 330 hp LT4, contents of the 1LE package including front spring rate and engine oil cooler, distributor revision of 1995, LS1 output at 5,200 rpm and the 100-car limit on the 1997 SS with the LT4."
  },
  {
   "ref": "hagerty-worth",
   "title": "Why aren't 1993-2002 Camaros and Firebirds worth more?",
   "url": "https://www.hagerty.com/media/?p=3819",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Undated editorial: 971,687 cars sold, of them 633,196 Camaros and 338,491 Firebirds (a sales figure, not a production count), Z28 debut price $17,269, 160 hp and 200 hp V6 engines, 1993 Z28 at 5.3 seconds and 14 seconds flat, and fault patterns including Opti-Spark location, V6 gasket leaks and the 10-bolt differential."
  },
  {
   "ref": "deseret-1993",
   "title": "Chevy got it right with the '93 Z28",
   "url": "https://www.deseret.com/1993/9/17/19066234/chevy-got-it-right-with-the-93-z28/",
   "publisher": "Deseret News",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US newspaper road test of September 17, 1993, by Max B. Knudson: Z28 base price $16,779, test car $19,759, base Camaro $13,399, 275 hp, Borg-Warner six-speed, 3,400 lb, top speed around 150 mph."
  },
  {
   "ref": "edmunds-1998",
   "title": "1998 Chevy Camaro Review",
   "url": "https://www.edmunds.com/chevrolet/camaro/1998/review/",
   "publisher": "Edmunds",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US 1998 model-year changes: 305 hp version of the Corvette V8 under a new front end, standard four-wheel disc brakes extended to the lower models, 335 lb-ft for the Z28, SS at 320 hp with interim availability during the year."
  },
  {
   "ref": "motorweek-2002",
   "title": "2002 Chevrolet Camaro & Pontiac Firebird",
   "url": "https://www.motorweek.org/reviews/road_tests/2002_chevrolet_camaro_pontiac_firebird_program_2148",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test of the 35th Anniversary SS with manual gearbox: 0-60 mph in 5.2 seconds, quarter mile in 13.5 seconds at 108 mph, 325 hp and 340 lb-ft, $32,780 as equipped."
  },
  {
   "ref": "lsx-35th",
   "title": "END GAME: The 2002 35th Anniversary Camaro SS",
   "url": "https://www.lsxmag.com/?p=2865",
   "publisher": "LSX Magazine",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Z4C 35th Anniversary package: 3,369 built, 1,971 T-top coupes and 1,398 convertibles, $2,500 over the $3,625 SS option, paint and stripes, 325 hp and 350 lb-ft, assembly at Ste-Therese, last car on August 27, 2002."
  },
  {
   "ref": "advance-optispark",
   "title": "The big problem with Chevy's 5.7 LT1 V8",
   "url": "https://content.advanceautoparts.com/advice/car-technology/the-big-problem-with-chevys-57-lt1-v8",
   "publisher": "Advance Auto Parts",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US parts retailer article on the Optispark: sensor on the front of the engine under the water pump, trapped moisture, damage from a failed pump or hose, symptoms, and the later vented design."
  },
  {
   "ref": "classic-4thgen",
   "title": "Chevrolet Camaro 4th Gen market page",
   "url": "https://classic.com/m/chevrolet/camaro/4th-gen",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Fetched December 2026. Benchmark of $14,093 shown for the Z28 Base submarket; generation average, sales count and sale records did not load. Current asking prices for 24 of 708 related listings, including pace cars, 30th and 35th Anniversary cars and an ordinary Z28."
  },
  {
   "ref": "classic-mecum-indy",
   "title": "2002 Chevrolet Camaro SS 35th Anniversary Convertible, Mecum Indy 2025, Lot W303",
   "url": "https://www.classic.com/a/mecum-indy-2025-8p6k2V4/lots/2002-chevrolet-camaro-ss-35th-anniversary-converti-WR8x1A4/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Auction record: automatic convertible showing 4k miles, classed as original or highly original, sold for $24,200 on May 14, 2025. The page does not say whether the figure includes buyer's premium."
  }
 ],
 "claims": [
  {
   "section": "production",
   "claimText": "Hagerty gives a sales figure of 633,196 for the 1993 to 2002 Camaro. It is not a production count; the ten yearly production figures printed by Classic Industries add to 612,089.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-worth",
    "classicind-production"
   ],
   "computed": [
    "612,089"
   ],
   "evidence": [
    {
     "ref": "hagerty-worth",
     "quote": "nearly one million of them were sold, 971,687, to be exact, 633,196 Camaros and 338,491 Firebirds"
    },
    {
     "ref": "classicind-production",
     "quote": "1993: 40,224"
    },
    {
     "ref": "classicind-production",
     "quote": "1994: 125,244"
    },
    {
     "ref": "classicind-production",
     "quote": "1995: 122,725"
    },
    {
     "ref": "classicind-production",
     "quote": "1996: 61,362"
    },
    {
     "ref": "classicind-production",
     "quote": "1997: 54,972"
    },
    {
     "ref": "classicind-production",
     "quote": "1998: 49,218"
    },
    {
     "ref": "classicind-production",
     "quote": "1999: 42,098"
    },
    {
     "ref": "classicind-production",
     "quote": "2000: 45,461"
    },
    {
     "ref": "classicind-production",
     "quote": "2001: 29,009"
    },
    {
     "ref": "classicind-production",
     "quote": "2002: 41,776"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Classic Industries lists 40,224 Camaros for 1993, 125,244 for 1994, 122,725 for 1995, 61,362 for 1996, 54,972 for 1997, 49,218 for 1998, 42,098 for 1999, 45,461 for 2000, 29,009 for 2001 and 41,776 for 2002, and says the numbers are not exact.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classicind-production"
   ],
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "1993: 40,224"
    },
    {
     "ref": "classicind-production",
     "quote": "1994: 125,244"
    },
    {
     "ref": "classicind-production",
     "quote": "1995: 122,725"
    },
    {
     "ref": "classicind-production",
     "quote": "1996: 61,362"
    },
    {
     "ref": "classicind-production",
     "quote": "1997: 54,972"
    },
    {
     "ref": "classicind-production",
     "quote": "1998: 49,218"
    },
    {
     "ref": "classicind-production",
     "quote": "1999: 42,098"
    },
    {
     "ref": "classicind-production",
     "quote": "2000: 45,461"
    },
    {
     "ref": "classicind-production",
     "quote": "2001: 29,009"
    },
    {
     "ref": "classicind-production",
     "quote": "2002: 41,776"
    },
    {
     "ref": "classicind-production",
     "quote": "These production numbers are not exact."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "For 1998 CamaroZ28.com, crediting Scott Settlemire and General Motors, lists 48,490 Camaros built for the United States and Classic Industries lists 49,218, while Muscle Car Facts prints 77,198, divided into 54,020 base cars, 20,052 Z28s and 3,025 SS models, which add to 77,097.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "camaroz28-1998",
    "classicind-production",
    "musclecarfacts-1998"
   ],
   "conflictNote": "CamaroZ28.com states 48,490 for the United States and Classic Industries states 49,218. Muscle Car Facts states 77,198, an outlier whose own three model lines add to 77,097. None explains the difference, and it is not resolved by any source consulted here.",
   "computed": [
    "77,097"
   ],
   "evidence": [
    {
     "ref": "camaroz28-1998",
     "quote": "A total of 48,490 Camaros were built for for the United States"
    },
    {
     "ref": "camaroz28-1998",
     "quote": "Special thanks to Scott Settlemire and General Motors for supplying this information."
    },
    {
     "ref": "classicind-production",
     "quote": "1998: 49,218"
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "there were still 77,198 Camaros produced during the 1998 model year."
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "54,020 base model Camaros were produced."
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "there were 20,052 Z28s produced in 1998."
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "with 3,025 units made."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "For 2002 Classic Industries lists 41,776 Camaros. CamaroZ28.com, crediting Scott Settlemire and General Motors, prints a total of 42,098, but its transmission rows of 29,034 automatics, 10,188 six-speeds and 2,555 five-speeds add to 41,777, and 42,098 is also the total published for 1999.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "classicind-production",
    "camaroz28-2002",
    "oocities-1999"
   ],
   "conflictNote": "Classic Industries states 41,776 for 2002. CamaroZ28.com states 42,098 in its headline while its own transmission rows add to 41,777. The page does not explain the mismatch, and it is not resolved by any source consulted here.",
   "computed": [
    "41,777"
   ],
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "2002: 41,776"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "A total of 42,098 2002 Camaros were built for the United States"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "Automatics – 29,034 – 69.5%"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "6-speeds – 10,188 – 24.4%"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "5-speeds – 2,555 – 6.1%"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "Special thanks to Scott Settlemire and General Motors for supplying this information."
    },
    {
     "ref": "oocities-1999",
     "quote": "A total of 42,098 Camaros were built for the US."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Two sources give 42,098 Camaros for 1999; the breakdown lists 17,393 cars with the LS1, 24,705 with the V6 and 4,829 SS models.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classicind-production",
    "oocities-1999"
   ],
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "1999: 42,098"
    },
    {
     "ref": "oocities-1999",
     "quote": "A total of 42,098 Camaros were built for the US."
    },
    {
     "ref": "oocities-1999",
     "quote": "Camaros were built with LS1 Engine (Z28 and SS) - 17,393 which is 41.3% of build."
    },
    {
     "ref": "oocities-1999",
     "quote": "Camaros with 3800 V-6 engine - 24,705 which is 58.7% of build"
    },
    {
     "ref": "oocities-1999",
     "quote": "4,829 units:"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The 1993 count is 39,103, or 40,224 with Canada included, per a fourth-generation specialist site; it was made up of 21,253 V6 coupes and 17,850 Z28 coupes, and 10.5 percent of the cars had the six-speed manual. Classic Industries prints the 40,224 figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "brangeta-1993",
    "classicind-production"
   ],
   "evidence": [
    {
     "ref": "brangeta-1993",
     "quote": "39,103 (40,224 for US + Canada)"
    },
    {
     "ref": "brangeta-1993",
     "quote": "21,253 were V6 Coupes"
    },
    {
     "ref": "brangeta-1993",
     "quote": "17,850 were Z28 Coupes"
    },
    {
     "ref": "brangeta-1993",
     "quote": "10.5% had a 6-speed manual transmission"
    },
    {
     "ref": "classicind-production",
     "quote": "1993: 40,224"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The same specialist site counts 633 Indianapolis pace car replicas for 1993, in addition to the actual pace cars; this is a single-source count.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "brangeta-1993"
   ],
   "evidence": [
    {
     "ref": "brangeta-1993",
     "quote": "Pace Cars - 633"
    },
    {
     "ref": "brangeta-1993",
     "quote": "replicas were made in addition to the"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The 2002 breakdown credited to General Motors lists 13,614 Z28 or B4C cars, 11,191 SS models and 8,083 convertibles.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "camaroz28-2002"
   ],
   "evidence": [
    {
     "ref": "camaroz28-2002",
     "quote": "Z28 or B4C Special Service – 13,614"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "SS – 11,191"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "Convertibles – 8,083"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "SLP's 1996 Camaro SS count is given as 2,269 with other reports of 2,410, and the 1997 count as 2,948 to 2,950 with other reports of 3,038.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "brangeta-ss"
   ],
   "conflictNote": "The specialist site states 2,269 for 1996 and 2,948 to 2,950 for 1997, and itself records other reports of 2,410 and 3,038. It does not name those reports. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "brangeta-ss",
     "quote": "Total '96 SS production: 2,269 (Other reports have stated 2,410 of which 2,263 were for the US and 147 for Canada"
    },
    {
     "ref": "brangeta-ss",
     "quote": "Total '97 SS production: 2,948 to 2,950 (Other reports have stated 3,038 of which 2,081 were regular SSes"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "A 1999 breakdown lists 74 Camaros with the 1LE package across the Z28 and SS: 66 with the six-speed and 8 with the automatic. The 1998 breakdown says no 1LE Camaros were produced that model year.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "oocities-1999",
    "camaroz28-1998"
   ],
   "computed": [
    "74"
   ],
   "evidence": [
    {
     "ref": "oocities-1999",
     "quote": "Camaro 1LE 6-speed (includes Z28 and SS): 66 units:"
    },
    {
     "ref": "oocities-1999",
     "quote": "Camaro 1LE Automatic (includes Z28 and SS): 8 units:"
    },
    {
     "ref": "camaroz28-1998",
     "quote": "There were no 1LE Camaros produced in the1998 model year."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "LSX Magazine puts 35th Anniversary production at 3,369, divided into 1,971 T-top coupes and 1,398 convertibles; the CamaroZ28.com breakdown lists 3,367 anniversary leather interiors.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "lsx-35th",
    "camaroz28-2002"
   ],
   "evidence": [
    {
     "ref": "lsx-35th",
     "quote": "Total Z4C 35th Anniversary Camaro production stands at 3,369 units"
    },
    {
     "ref": "lsx-35th",
     "quote": "split between 1,971 T-top coupes and 1,398 convertibles"
    },
    {
     "ref": "camaroz28-2002",
     "quote": "Anniv. Spec. Leather – 3,367."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The 1997 Camaro SS with the LT4 engine was limited to 100 cars; SLP's Lachine facility prepared 135 LT4 engines for the Camaro SS and Firehawk together.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "ws6-faq",
    "chevyhardcore-engines",
    "brangeta-ss"
   ],
   "evidence": [
    {
     "ref": "ws6-faq",
     "quote": "Production was limited to 100 cars."
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "100 were built with the LT4 engine, which was the Corvette Grand Sport engine in 1996."
    },
    {
     "ref": "brangeta-ss",
     "quote": "The SLP engine facility in Lachine balanced, blueprinted and dynoed 135 LT4 engines for Camaro SS and Firehawks."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The fourth-generation Camaro was built at Sainte-Therese, Quebec, a plant set up for two shifts of Camaro and Firebird that was down to one shift by 1996, according to GM's Scott Settlemire.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "lsx-35th",
    "hagerty-died-first"
   ],
   "evidence": [
    {
     "ref": "lsx-35th",
     "quote": "the Camaro was built at the Ste Therese Quebec F-body assembly plant"
    },
    {
     "ref": "hagerty-died-first",
     "quote": "to build two shifts of Camaro and Firebird,"
    },
    {
     "ref": "hagerty-died-first",
     "quote": "By '96, we went down to one shift"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Settlemire told Hagerty that a new head-impact standard took effect on September 1, 2002; the last car, a red convertible Z28, was built on August 27, 2002, per LSX Magazine.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-died-first",
    "lsx-35th"
   ],
   "evidence": [
    {
     "ref": "hagerty-died-first",
     "quote": "There was a new head-impact standard that came on to the books on September 1, 2002"
    },
    {
     "ref": "lsx-35th",
     "quote": "on August 27, 2002, the last fourth-gen F-body Camaro, a red convertible Z28, rolled off the assembly line"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Hagerty describes annual production as well over six figures at the outset, around 60,000 a year in the late 1990s and just over 40,000 in the final year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-died-first"
   ],
   "evidence": [
    {
     "ref": "hagerty-died-first",
     "quote": "Annual production at the outset was well over six figures but dropped to around 60,000 a year in the late 1990s."
    },
    {
     "ref": "hagerty-died-first",
     "quote": "Just over 40,000 Camaros made it out of the factory that final year"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1993 Z28 base price was $16,779 in a September 1993 Deseret News test, whose car came to $19,759 and which put the base Camaro at $13,399; Hagerty gives the Z28 debut price as $17,269.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "deseret-1993",
    "hagerty-worth"
   ],
   "conflictNote": "The Deseret News stated $16,779 in September 1993. Hagerty states $17,269. Neither says whether destination charges are included, and the difference is not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "deseret-1993",
     "quote": "Base price for the Z28 is $16,779."
    },
    {
     "ref": "deseret-1993",
     "quote": "pushed the bottom line to $19,759,"
    },
    {
     "ref": "deseret-1993",
     "quote": "$13,399"
    },
    {
     "ref": "hagerty-worth",
     "quote": "$17,269"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The LT1, a slightly detuned version of the Corvette's 5.7-liter engine, made 275 hp in the 1993 Z28, 30 hp more than the outgoing car, and was rated at 285 hp for 1996 and 1997.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-died-first",
    "deseret-1993",
    "chevyhardcore-engines"
   ],
   "evidence": [
    {
     "ref": "hagerty-died-first",
     "quote": "In the Camaro, it made 275 horsepower, a 30-hp bump compared with the outgoing car"
    },
    {
     "ref": "deseret-1993",
     "quote": "275 horsepower"
    },
    {
     "ref": "deseret-1993",
     "quote": "slightly detuned version of the Corvette's 5.7-liter, LT1 V-8."
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "boosted the LT1's rating to 285 hp from the previous 275 hp."
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "continued to be rated at 285"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The base V6 was a 160 hp 3.4-liter at first and later a 200 hp 3.8-liter, per Hagerty; Chevy Hardcore also rates the 3.4-liter at 160 hp.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-worth",
    "chevyhardcore-engines"
   ],
   "evidence": [
    {
     "ref": "hagerty-worth",
     "quote": "160-hp, 3.4-liter V-6"
    },
    {
     "ref": "hagerty-worth",
     "quote": "200-hp, 3.8-liter V-6"
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "this mill was rated at 160 hp."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The LT4 fitted to the 1997 Camaro SS was rated at 330 hp, per the WS6.com FAQ, which calls it balanced and blueprinted.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ws6-faq"
   ],
   "evidence": [
    {
     "ref": "ws6-faq",
     "quote": "was replaced by a balanced and blueprinted LT4 engine with 330 HP"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1993 Z28 reached 60 mph in 5.3 seconds and covered the quarter mile in 14 seconds flat, per Hagerty; the Deseret News described a 3,400 lb car with a Borg-Warner six-speed and a top speed around 150 mph.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-worth",
    "deseret-1993"
   ],
   "evidence": [
    {
     "ref": "hagerty-worth",
     "quote": "0-60 mph time of 5.3 seconds"
    },
    {
     "ref": "hagerty-worth",
     "quote": "quarter mile time of 14 seconds flat"
    },
    {
     "ref": "deseret-1993",
     "quote": "3,400-pound"
    },
    {
     "ref": "deseret-1993",
     "quote": "Borg-Warner six-speed manual transmission."
    },
    {
     "ref": "deseret-1993",
     "quote": "around 150 mph."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 1998 the Z28 took the aluminum-block LS1 at 305 hp at 5,200 rpm and 335 lb-ft, under a new front end, and the lower models had standard four-wheel disc brakes for that year, per Edmunds.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "edmunds-1998",
    "ws6-faq",
    "chevyhardcore-engines"
   ],
   "evidence": [
    {
     "ref": "edmunds-1998",
     "quote": "dumps a 305-horsepower version of the Corvette's V8 engine under a new front end,"
    },
    {
     "ref": "edmunds-1998",
     "quote": "335 foot-pounds of torque"
    },
    {
     "ref": "edmunds-1998",
     "quote": "Bottom rung models have standard four-wheel disc brakes for 1998."
    },
    {
     "ref": "ws6-faq",
     "quote": "305 HP @ 5,200 RPM,"
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "the 1998 aluminum block LS1."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1998 restyle replaced the inset headlights with flush-mounted lights, and the LS1 took nearly 100 lb off the previous V8, per Muscle Car Facts.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "musclecarfacts-1998"
   ],
   "evidence": [
    {
     "ref": "musclecarfacts-1998",
     "quote": "they were replaced by flush mounted lights."
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "The new engine shaved nearly 100 pounds of weight off the previous V8,"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "In 1998 the base Camaro started at $16,625, the Z28 at $20,470 and the Z28 convertible at $27,450, and Road & Track's November 1997 test recorded 5.4 seconds to 60 mph and the quarter mile in 13.9 seconds at 102.5 mph, all as reported by Muscle Car Facts.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "musclecarfacts-1998"
   ],
   "evidence": [
    {
     "ref": "musclecarfacts-1998",
     "quote": "at $16,625, a base Camaro was only $410 more than it had been the previous year."
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "The base price was $20,470, and the convertible model started at $27,450."
    },
    {
     "ref": "musclecarfacts-1998",
     "quote": "| 5.4 sec     | 13.9 sec @ 102.5 mph | 346ci/305hp | Road & Track 11/97 |"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Chevy Hardcore rates the 1996 SLP Camaro SS at 305 hp, or 315 hp with the optional exhaust.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "chevyhardcore-engines"
   ],
   "evidence": [
    {
     "ref": "chevyhardcore-engines",
     "quote": "rated at 305 horsepower (315 with optional exhaust)."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The SLP package for the 1997 T-top and hardtop coupe was priced at $3,999, and its order code was R7T.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "brangeta-ss",
    "chevyhardcore-engines"
   ],
   "evidence": [
    {
     "ref": "brangeta-ss",
     "quote": "T-Top and Hardtop Coupes: $3,999.00"
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "R7T"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Hagerty lists the 1999 LS1 SS at 320 hp, and Chevy Hardcore gives 327 hp for the 1998 car with SLP's exhaust system.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-worth",
    "chevyhardcore-engines"
   ],
   "evidence": [
    {
     "ref": "hagerty-worth",
     "quote": "320-hp LS1 V-8"
    },
    {
     "ref": "chevyhardcore-engines",
     "quote": "bumped up another level by SLP's exhaust system, and was rated at 327"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2002 SS made 325 hp; MotorWeek gives its torque as 340 lb-ft and LSX Magazine as 350 lb-ft.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "motorweek-2002",
    "lsx-35th"
   ],
   "conflictNote": "MotorWeek states 340 lb-ft for the 2002 Camaro SS and gives 350 lb-ft to the Trans Am it tested alongside. LSX Magazine states 350 lb-ft for the Camaro. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "motorweek-2002",
     "quote": "pumps out 325 horsepower and 340 pound-feet of torque"
    },
    {
     "ref": "lsx-35th",
     "quote": "making a manufacturer-stated 325 horsepower and 350 lb-ft of torque"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek's manual 35th Anniversary SS ran 0-60 mph in 5.2 seconds and the quarter mile in 13.5 seconds at 108 mph, and cost $32,780 as equipped.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2002"
   ],
   "evidence": [
    {
     "ref": "motorweek-2002",
     "quote": "the manually-equipped Camaro ran a best 0 to 60 time of 5.2 seconds"
    },
    {
     "ref": "motorweek-2002",
     "quote": "finished the 1/4 mile in 13.5 seconds at 108 miles-per-hour"
    },
    {
     "ref": "motorweek-2002",
     "quote": "Our fully-equipped 35th Anniversary Chevy Camaro SS costs a fairly steep $32,780."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 35th Anniversary package, RPO Z4C, cost $2,500 on top of the $3,625 SS option and was primarily an appearance package: bright red paint with dual silver stripes fading into checkered flags.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "lsx-35th"
   ],
   "evidence": [
    {
     "ref": "lsx-35th",
     "quote": "For an additional $2,500, on top of the $3,625 option-loaded WU8-SS option, Z4C was primarily an appearance package."
    },
    {
     "ref": "lsx-35th",
     "quote": "Bright red exterior paint (Code 81) with dual silver stripes fading into checkered racing flags"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The WS6.com FAQ lists fourth-generation 1LE parts including front springs of 360 lb/in from mid-1994 and an engine oil cooler for 1993 to 1995.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ws6-faq"
   ],
   "evidence": [
    {
     "ref": "ws6-faq",
     "quote": "Higher rate front springs (360 lbs/in for mid-1994 and after)"
    },
    {
     "ref": "ws6-faq",
     "quote": "Engine oil cooler (1993 - 1995)."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "The LT1's Optispark distributor sits on the front of the engine under the water pump; Advance Auto Parts says a failed pump took the distributor with it, and Hagerty says any leak can be terminally expensive.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "advance-optispark",
    "hagerty-worth"
   ],
   "evidence": [
    {
     "ref": "advance-optispark",
     "quote": "the LT1 featured a new type of optical sensor placed on the front of the engine."
    },
    {
     "ref": "advance-optispark",
     "quote": "Being under the water pump, if that part failed, it took the distributor out with it."
    },
    {
     "ref": "hagerty-worth",
     "quote": "The Opti-spark II ignition module is located under the water pump, and any leak can be terminally expensive."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Chevy Hardcore dates the vented Optispark to 1995, introduced to help remove moisture; Advance Auto Parts describes the vented design as using a fresh air source and a vacuum tube, and gives poor engine performance as the typical symptom of failure.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "chevyhardcore-engines",
    "advance-optispark",
    "ws6-faq"
   ],
   "evidence": [
    {
     "ref": "chevyhardcore-engines",
     "quote": "the 1995 vented Optispark distributors were introduced to help remove moisture."
    },
    {
     "ref": "advance-optispark",
     "quote": "a newer vented design uses a fresh air source and vacuum tube."
    },
    {
     "ref": "advance-optispark",
     "quote": "Symptoms of a failing Optispark are typically poor engine performance."
    },
    {
     "ref": "ws6-faq",
     "quote": "basically made to improve the distributor."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Advance Auto Parts says that even a split $20 radiator hose could cost hundreds of dollars in parts on an LT1 car.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "advance-optispark"
   ],
   "evidence": [
    {
     "ref": "advance-optispark",
     "quote": "Even a $20 radiator hose could split and cost hundreds of dollars in parts."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Hagerty records leaking intake manifolds and cylinder heads on V6 cars, a slow-releasing clutch that is hard on the synchromesh and the 10-bolt differential, and an LS1 for which 200,000 miles without a major failure is quite attainable.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-worth"
   ],
   "evidence": [
    {
     "ref": "hagerty-worth",
     "quote": "V-6 engines can suffer from leaking intake manifolds and cylinder heads with catastrophic results"
    },
    {
     "ref": "hagerty-worth",
     "quote": "The clutch is slow to release, which is hard on synchromesh cogs and the 10-bolt differential"
    },
    {
     "ref": "hagerty-worth",
     "quote": "200,000 miles without any major failures is quite attainable"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com shows a market benchmark of $14,093 for the fourth-generation Z28 in base form.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-4thgen"
   ],
   "evidence": [
    {
     "ref": "classic-4thgen",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $14,093."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "A 2002 Camaro SS 35th Anniversary convertible with an automatic and 4,000 miles, classed as original or highly original, sold for $24,200 at Mecum Indy in May 2025, per classic.com, which does not say whether the figure includes buyer's premium.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-mecum-indy"
   ],
   "evidence": [
    {
     "ref": "classic-mecum-indy",
     "quote": "$24,200"
    },
    {
     "ref": "classic-mecum-indy",
     "quote": "4k mi"
    },
    {
     "ref": "classic-mecum-indy",
     "quote": "Original & Highly Original"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Asking prices among the 24 of 708 related listings classic.com showed as of December 2026 include $9,500 for a 1996 Z28, $19,500 and $45,000 for two 1993 pace cars, $37,900 for a 1997 SS 30th Anniversary, $27,994 for a 2002 SS 35th Anniversary and $40,495 for a 35th Anniversary convertible.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-4thgen"
   ],
   "evidence": [
    {
     "ref": "classic-4thgen",
     "quote": "Showing 24 of 708 related listings."
    },
    {
     "ref": "classic-4thgen",
     "quote": "$9,500"
    },
    {
     "ref": "classic-4thgen",
     "quote": "$19,500"
    },
    {
     "ref": "classic-4thgen",
     "quote": "$45,000"
    },
    {
     "ref": "classic-4thgen",
     "quote": "$37,900"
    },
    {
     "ref": "classic-4thgen",
     "quote": "$27,994"
    },
    {
     "ref": "classic-4thgen",
     "quote": "$40,495"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Hagerty says inherent design faults have significantly influenced the prices of 1993 to 2002 Camaros and Firebirds; the article is undated.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-worth"
   ],
   "evidence": [
    {
     "ref": "hagerty-worth",
     "quote": "Inherent design faults have significantly influenced prices"
    }
   ]
  }
 ]
};
