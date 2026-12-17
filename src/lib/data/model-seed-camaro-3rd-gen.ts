/**
 * Researched model draft - Chevrolet Camaro, third generation (1982-1992 US model years).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedCamaro3rdGen = {
 "slug": "chevrolet/camaro-3rd-gen",
 "make": "Chevrolet",
 "model": "Camaro",
 "generation": "Third generation",
 "generationCode": null,
 "trim": null,
 "yearStart": 1982,
 "yearEnd": 1992,
 "bodyStyles": [
  "2-door hatchback coupe, offered as Sport Coupe, Berlinetta, Z28, IROC-Z and RS in various years, with or without T-tops",
  "2-door convertible from the 1987 model year, converted from T-top cars by American Sunroof Company (ASC)"
 ],
 "engines": [
  "305 cubic-inch V8, four-barrel carburetor: 145 hp (1982 Z28 standard engine)",
  "305 cubic-inch LU5 V8, Cross-Fire Injection: 165 hp and 240 lb-ft (1982 Z28 option; Wikipedia gives the torque)",
  "305 cubic-inch L69 V8 H.O., four-barrel carburetor: 190 hp, 240 lb-ft per Wikipedia (1983-1986)",
  "305 cubic-inch LB9 V8, Tuned Port Injection: 215 hp and 275 lb-ft for 1985, automatic only that year; 220 hp and 290 lb-ft quoted for 1988",
  "350 cubic-inch (5.7-liter) L98 V8, Tuned Port Injection, automatic only: 220 hp or 225 hp for 1987 depending on the source, 245 hp by 1990, with Hagerty also giving the L98 245 hp for the late cars",
  "Base engines (four-cylinder and V6): Hagerty gives outputs starting as low as 90 hp; per-engine figures were not established from the sources consulted"
 ],
 "productionTotal": null,
 "productionNotes": "No production total is given for the generation because the yearly figures do not agree. Three sources were compared year by year: a Classic Industries production list, the third-generation table on camarotech.com, and Wikipedia's production table. They agree on 1987 (137,760), 1988 (96,275), 1989 (110,739), 1991 (100,838) and 1992 (70,007). They disagree on the other six years. For 1982 Classic Industries prints 189,735, camarotech.com 189,747 and Wikipedia 182,068; for 1983 the three give 154,381, 154,831 and 153,831, a pattern that looks like transposed digits but is not explained by any of them. For 1984 through 1986 Classic Industries and camarotech.com agree with each other and differ from Wikipedia by a few hundred cars. The widest gap is 1990: Classic Industries prints a round 35,000, camarotech.com 34,896 and Wikipedia 83,089. Adding the rows gives 1,528,563 cars on the Classic Industries list, 1,528,921 on camarotech.com and 1,567,657 on Wikipedia, which matches Wikipedia's own printed total; all three sums are this page's arithmetic, not a published generation total. Classic Industries says its own numbers are not exact and that even Chevrolet does not know exactly how many Camaros were delivered. Wikipedia's table carries no inline citation, and none of the three says whether it counts model-year builds or sales. Variant counts are thinner. The IROC-Z total of 166,986 comes from a single Motor1 retrospective. The 1LE counts come from Hagerty and camarotech.com, which differ on 1988. The 1987 convertible count is either 744 or 1,007 depending on the source. No Chevrolet or GM document, NHTSA record or EPA listing could be retrieved for this page, so the US model-year facts rest on US journalism and specialist sources rather than a federal or factory record.",
 "notableTrims": [
  {
   "name": "Z28 with Cross-Fire Injection (1982) and Indy 500 pace car replica",
   "note": "The first-year performance car: a 165 hp twin-injector 305 as the option over a 145 hp four-barrel. Hagerty counts 6,360 pace car replicas among the 1982 Z28s."
  },
  {
   "name": "Z28 with five-speed manual (1983)",
   "note": "The L69 190 hp H.O. 305 arrived with a five-speed, and Hagerty counts only 3,223 Z28s sold with it that year."
  },
  {
   "name": "IROC-Z (1985-1990)",
   "note": "A $659 option on the Z28 named for the International Race of Champions. The 215 hp Tuned Port 305 was automatic only in 1985; from 1987 the 350 L98 was offered, also automatic only."
  },
  {
   "name": "IROC-Z convertible (from 1987)",
   "note": "The first convertible of the generation, converted by ASC from T-top cars. A Barrett-Jackson lot description counts 744 convertibles for 1987; Wikipedia gives 1,007."
  },
  {
   "name": "1LE (1988-1992)",
   "note": "An unadvertised racing option triggered by ordering a V8, the G92 axle and G80 Positraction and deleting air conditioning. Corvette calipers on Caprice rotors, an aluminum driveshaft and a baffled tank. Hagerty puts the total at 1,360."
  },
  {
   "name": "Heritage Package, RPO Z03 (1992)",
   "note": "The Camaro's 25th year. Wikipedia records that a planned 25th Anniversary Heritage Edition was dropped in favor of this option package; no production count was found."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive",
  "chassis": "Unit-body 2-door hatchback coupe; convertible from 1987 by ASC conversion of T-top cars",
  "engine": "305 cubic-inch V8 (carbureted, Cross-Fire Injection or Tuned Port Injection) or 350 cubic-inch L98 Tuned Port Injection V8 in V8 cars",
  "power": "145 hp (1982 four-barrel 305) to 245 hp (350 by 1990, per Hagerty)",
  "torque": "240 lb-ft for the LU5 and L69, 275 lb-ft for the 1985 LB9 and 330 lb-ft for the 1987 L98 per Wikipedia; Motor1 quotes 290 lb-ft for the 1988 LB9",
  "transmission": "Five-speed manual (from 1983 in the Z28) or automatic; the 305 was the only engine offered with the manual, and the 1985 LB9 and the 350 L98 were automatic only",
  "weight": "3,086.5-3,362.0 lb per Wikipedia's infobox, a single-source range; no road test consulted gives a curb weight",
  "acceleration": "1982 fuel-injected Z28: 0-60 mph in 9.4 seconds (Motor Trend, via Jalopnik); 1988 IROC-Z: a touch below 6 seconds in contemporary testing (Motor1)",
  "quarter_mile": "19.4 seconds for a 1982 V6 Berlinetta in MotorWeek's test",
  "wheelbase": "101.0 in (2,565 mm) per Wikipedia",
  "assembly": "Van Nuys, California, all years; Norwood, Ohio, 1982-1987 (Wikipedia)",
  "us_price_new": "1982: base over $10,000 (Hagerty); 1987 IROC test car: $13,588 base, $19,749 as optioned (Chicago Tribune); 1988 IROC-Z: $13,490 base (Motor1)",
  "iroc_option_price": "$659 on the Z28 (Hagerty)",
  "iroc_z_years": "1985 through 1990 model years",
  "one_le_production": "1988: 6 (Hagerty) or 4 (camarotech.com); 1989: 111; 1990: 62; 1991: 478; 1992: 705",
  "convertible_1987": "744 (Barrett-Jackson lot description) or 1,007 (Wikipedia production table)"
 },
 "summary": "The third-generation Camaro ran for the 1982 through 1992 US model years and is the Camaro that went from carburetors to Tuned Port Injection. The 1982 Z28 offered a 145 hp four-barrel 305 or a 165 hp Cross-Fire Injection 305 and paced that year's Indianapolis 500. The IROC-Z arrived for 1985 as a $659 option on the Z28 with a 215 hp Tuned Port 305, and the 350 cubic-inch L98 followed for 1987, automatic only, at 220 hp or 225 hp depending on the source. The same year brought a convertible, converted from T-top cars by ASC. The IROC name ended with the 1990 model year, the unadvertised 1LE racing option ran from 1988 to 1992, and a 1992 Heritage Package marked the Camaro's 25th year. Yearly production figures differ by source in six of the eleven years, so no generation total is given here. As of December 2026, recent auction results for original 1987 IROC-Z automatic coupes run from a $26,000 unsold high bid to a $31,900 sale.",
 "history": "## The car Chevrolet launched in 1982\n\nThe third-generation Camaro arrived for the 1982 model year. Hagerty describes the weakest engines of any Camaro, starting as low as 90 hp in base models, and build quality that ranged from suspect to depressing. The Z28 carried the performance case. Its standard engine was a 145 hp four-barrel 305, and the option was a 165 hp 305 fed by Cross-Fire Injection, which Wikipedia rates at 240 lb-ft. Motor Trend timed a fuel-injected 1982 Z28 at 9.4 seconds to 60 mph, and MotorWeek's test of a V6 Berlinetta took 19.4 seconds over the quarter mile. A Z28 paced the 1982 Indianapolis 500. Hagerty counts more than 70,000 Z28s sold that first year, 6,360 of them pace car replicas, while camarotech.com lists 64,882 Z28s for 1982 including the same 6,360 pace cars.\n\n## Getting the power back, 1983-1987\n\nFor 1983 the four-barrel 305 H.O., the L69, made 190 hp, and a five-speed manual arrived; Hagerty counts just 3,223 Z28s sold with it that year. 1984 was the volume peak of the generation, at 261,108 to 261,591 cars depending on the source, with Hagerty counting more than 100,000 Z28s. The IROC-Z, named for the International Race of Champions, came for 1985 as a $659 option on the Z28, and its Tuned Port Injection 305, the LB9, was rated at 215 hp and offered only with the automatic. classic.com's IROC-Z page lists the LB9 as standard and the L69 High Output as the alternative. The 350 cubic-inch L98 joined for 1987. Hagerty rates it at 220 hp, while Wikipedia and a 1987 Chicago Tribune road test give 225 hp. The Tribune's IROC test car had a base price of $13,588 and a sticker of $19,749 with typical options, and the paper reported that Chevrolet expected to sell 50,000 IROCs in 1987, 12,000 of them with the 5.7-liter engine. The 305 stayed the only engine offered with the manual.\n\n## The 1987 convertible\n\nThe convertible arrived for 1987. Wikipedia records that American Sunroof Company (ASC) performed the conversion on T-top equipped cars. How many were built that year is not settled: a Barrett-Jackson lot description for a 1987 IROC-Z convertible calls it one of 744 convertibles built in 1987, while Wikipedia's production table gives 1,007. Neither says what its figure covers. The Barrett-Jackson car, offered at Scottsdale in 2024, pairs the LB9 305 with an MM5 five-speed manual.\n\n## The 1LE: a race car ordered by code\n\nHagerty describes the 1LE as a racing package slipped into showrooms under a then-unused RPO code, developed by a team led by Camaro and Firebird powertrain manager Ray Canale and Chevrolet product engineering manager John Heinricy. It used the Caprice's larger brake rotors with Corvette two-piston calipers, the Corvette's aluminum driveshaft and a baffled fuel tank, and it deleted power windows, air conditioning and fog lights. Nobody ordered a 1LE by name: a buyer chose a V8, the G92 Performance Rear Axle and G80 Positraction, and removed air conditioning. Hagerty counts six in 1988, 111 in 1989, 62 in 1990, 478 in 1991 and 705 in 1992, and gives a grand total of 1,360. camarotech.com lists four for 1988 and the same figures for the other years, so its rows add to 1,360 and Hagerty's add to 1,362.\n\n## The last years, 1990-1992\n\n1990 was the last year for the IROC-Z, and Hagerty has the 350 making 245 hp by then. It is also the year the production sources disagree most: Classic Industries prints 35,000, camarotech.com 34,896 and Wikipedia 83,089. Hagerty counts fewer than 7000 Z28s for 1992, convertibles included. For the Camaro's 25th year, Wikipedia records that a planned 25th Anniversary Heritage Edition was replaced by a Heritage Package option, RPO Z03. All three production sources agree on 70,007 cars for 1992, the final year. The first and second generations have their own pages.",
 "marketNotes": "classic.com's market pages for the third-generation Camaro, the third-generation Z28 and the IROC-Z returned no market benchmark, average or sales count when fetched as of December 2026; the fields did not load, so no classic.com value is quoted here. The figures below are individual results. As of December 2026, classic.com records a 1987 IROC-Z with an automatic and 28,000 miles, classed as original or highly original, sold for $31,900 at Barrett-Jackson Scottsdale in January 2026. A 1987 IROC-Z automatic with 33,000 miles sold for $26,400 at Mecum Harrisburg in July 2025. A 1987 IROC-Z automatic with 93,000 miles was not sold at Mecum Las Vegas in November 2025 on a high bid of $26,000. The classic.com pages do not say whether these figures include buyer's premium. Barrett-Jackson's own page for a 1987 IROC-Z convertible with an LB9 and five-speed and 13,886 miles shows it sold at Scottsdale in 2024 but does not show a price. Hagerty's editorial adds two undated reference points, read as of December 2026: that a third generation car in perfect condition and the right specification can bring more than $40,000, and that a 1989 IROC-Z 1LE in excellent condition is worth about $37,000 according to Hagerty valuation data. Those statements carry no date on the page and are not a dated sale. No auction result for a 1LE, a 1992 Heritage Package car or a 1982 pace car replica was fetched for this page.",
 "whatToLookFor": "The differences between third-generation cars are largely a matter of identity. The IROC-Z was a Z28 option from 1985 through 1990, so an IROC-Z carries Z28 equipment underneath. The engine tells the year and the configuration: the Cross-Fire Injection 305 was a 1982 option, the L69 four-barrel H.O. arrived for 1983, the LB9 Tuned Port 305 arrived for 1985 and was automatic only that year, and the 350 L98 from 1987 was automatic only throughout. A five-speed car with the L98 is not a factory combination according to Motor1, which records the 305 as the only engine offered with the manual. Wikipedia records that the 1987 convertibles were converted by ASC from T-top cars. The 1LE has no badge. Hagerty describes it as the result of ordering a V8, the G92 Performance Rear Axle and G80 Positraction and deleting air conditioning, which brought Caprice front rotors with Corvette two-piston calipers, an aluminum driveshaft and a baffled fuel tank, and removed power windows and fog lights. In Hagerty's description a 1LE has all of those parts together, with air conditioning, power windows and fog lights absent. Counts are small: Hagerty gives 111 for 1989 and 62 for 1990. A 1982 pace car replica is one of 6,360 per Hagerty and camarotech.com, and a 1983 Z28 five-speed one of 3,223 per Hagerty. For the 1992 Heritage Package, Wikipedia names the option as RPO Z03, which separates it from a car dressed later. The original cars in recent auction results were low-mileage automatics with 28,000 and 33,000 miles.",
 "commonProblems": "The sources consulted for this page say little about specific faults, and no specialist repair article, NHTSA complaint summary or recall listing could be retrieved, so this section is shorter on mechanics than it is on what is known. What is documented is the build. Hagerty's buyer's guide says build quality ranged from suspect to depressing. The 1982 Z28's fiberglass hood lasted for only two model years, per Hagerty. Early performance figures are modest: Motor Trend timed a fuel-injected 1982 Z28 at 9.4 seconds to 60 mph, and Hagerty puts base engines as low as 90 hp. The 1LE deleted air conditioning, power windows and fog lights by design, per Hagerty. The automatic-only rule for the 350 L98 and for the 1985 LB9 means a manual conversion is a later change rather than a fault. Beyond that, fault patterns for Cross-Fire Injection, Tuned Port Injection, the T-top seals and the ASC convertible top are not documented in the sources consulted here, and no cost figures for parts or labor were found from a US source.",
 "valueTrajectory": "No dated value series for the third-generation Camaro could be retrieved: classic.com's benchmark fields for the generation, the Z28 and the IROC-Z did not load as of December 2026. What can be said rests on individual results. A 1987 IROC test car had a base price of $13,588 and a sticker of $19,749 as optioned, per the Chicago Tribune, and Motor1 lists a 1988 IROC-Z base price of $13,490. As of December 2026, a 1987 IROC-Z automatic with 28,000 miles sold for $31,900 in January 2026 and another with 33,000 miles for $26,400 in July 2025, while a 93,000 mile car failed to sell at a $26,000 high bid in November 2025. Hagerty's undated editorial puts a third generation car in perfect condition and the right specification above $40,000 and a 1989 1LE in excellent condition at about $37,000. In these few results the higher-mileage car is the one that did not sell; the scarce variants, the 1LE, the 1987 convertible and the 1982 pace car, have no dated sale in this research.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "classicind-production",
   "title": "1967-2002 Camaro Generations & Production Numbers",
   "url": "https://news.classicindustries.com/1967-2002-camaro-generations-production-numbers",
   "publisher": "Classic Industries",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US restoration parts supplier's production list. Third generation by year: 189,735 (1982), 154,381 (1983), 261,591 (1984), 180,018 (1985), 192,219 (1986), 137,760 (1987), 96,275 (1988), 110,739 (1989), 35,000 (1990), 100,838 (1991), 70,007 (1992). States its numbers are not exact. No trim breakdown."
  },
  {
   "ref": "camarotech-thirdgen",
   "title": "Third Generation Chevy Camaro 1982 - 1992: Street Performance and Race Mods",
   "url": "https://camarotech.com/ThirdGenDescription.html",
   "publisher": "camarotech.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Enthusiast specialist site with a production table: 189,747 (1982), 154,831 (1983), 34,896 (1990), other years matching Classic Industries; 64,882 Z28s in 1982 including 6,360 pace cars; 1LE counts 4 (1988), 111, 62, 478, 705. States the 215 hp TPI V8 of 1985 was automatic only and the 1LE option was introduced in 1989."
  },
  {
   "ref": "wikipedia-thirdgen",
   "title": "Chevrolet Camaro (third generation)",
   "url": "https://en.wikipedia.org/wiki/Chevrolet_Camaro_(third_generation)",
   "publisher": "Wikipedia",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "Uncited production table: 182,068 (1982), 153,831 (1983), 261,108 (1984), 179,814 (1985), 192,128 (1986), 83,089 (1990), 1,007 convertibles in 1987, total 1,567,657. Engine ratings with torque (LU5 165 hp/240 lb-ft, L69 190/240, LB9 215/275, L98 225/330). ASC convertible conversion, 1990 last IROC-Z year, Heritage Package RPO Z03, Van Nuys and Norwood plants, wheelbase, curb weight range."
  },
  {
   "ref": "hagerty-misunderstood",
   "title": "Third-Gen Camaro (1982-92): The one that's misunderstood",
   "url": "https://www.hagerty.com/media/?p=354724",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial: base engines as low as 90 hp, Z28 started with 165 hp, fuel-injected 215 hp 305, build quality suspect to depressing, nearly 10 seconds to 60 mph, the 1LE slipped into showrooms under an unused RPO code, a perfect car of the right specification can bring more than $40,000 (undated)."
  },
  {
   "ref": "hagerty-rad",
   "title": "When Camaro got rad: The IROC is the big dog, but the '80s Z/28 remains affordable",
   "url": "https://www.hagerty.com/media/?p=69460",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Z28 history: more than 70,000 sold in 1982 including 6360 pace car replicas, 145 hp four-barrel and 165 hp Cross-Fire 305s, 190 hp L69 for 1983 with 3223 five-speed cars, more than 100,000 Z28s in 1984, 1985 TPI 215 hp automatic only, IROC a $659 option, 220 hp L98 for 1987, 245 hp L98 for the late cars (no year named), fewer than 7000 Z28s in 1992, 1982 fiberglass hood for two model years, 1982 base price over $10,000."
  },
  {
   "ref": "hagerty-iroc-mojo",
   "title": "IROC-Z: When Camaro got its mojo back",
   "url": "https://www.hagerty.com/media/?p=3316",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Second Hagerty article: IROC package a $659 addition to the Z28, 190 hp L69, 1982 pace car at 165 hp, 1990 the last IROC-Z year with the 350 at 245 hp."
  },
  {
   "ref": "hagerty-1le",
   "title": "The Camaro IROC-Z 1LE is a red-blooded '80s showroom stock racer that mortals can afford",
   "url": "https://hagerty.com/media/?p=146334",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "1LE counts: six in 1988, 111 in 1989, 62 in 1990, 478 in 1991, 705 in 1992, grand total stated as 1360. Contents (Caprice rotors, Corvette calipers and aluminum driveshaft, baffled tank, deletions), ordering via V8, G92 and G80 with air conditioning deleted, team led by Ray Canale and John Heinricy. 1989 1LE in excellent condition about $37K per Hagerty valuation data (undated)."
  },
  {
   "ref": "motor1-iroc-retro",
   "title": "Driving the Camaro IROC-Z, A Car Too Cool for GM: Retro Review",
   "url": "https://www.motor1.com/reviews/738228/1988-chevy-camaro-irocz-retro-review/",
   "publisher": "Motor1",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "October 2024 retrospective drive of a 1988 IROC-Z: base price (1988) $13,490, 5.0-liter at 220 hp and 290 lb-ft, the 305 the only engine offered with the manual, 0-60 a touch below 6 seconds in contemporary testing, 166,986 IROCs sold in five years of production."
  },
  {
   "ref": "tribune-1987-iroc",
   "title": "Chicago Tribune review: 1987 Chevrolet Camaro IROC-Z (archived on Cars.com)",
   "url": "https://www.cars.com/reviews/chicagotribune-coms-view-1420689128175",
   "publisher": "Chicago Tribune via Cars.com",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Period US road test of a 1987 IROC: base price $13,588, $19,749 with typical options, optional 5.7-liter at 225 hp, Chevrolet expected to sell 50,000 IROCs in 1987 with 12,000 carrying the 5.7-liter."
  },
  {
   "ref": "jalopnik-1982",
   "title": "1982 Chevy Camaro Berlinetta Was Slower Than A Muscle Car Has Any Right To Be",
   "url": "https://jalopnik.com/1851464433",
   "publisher": "Jalopnik",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Reports MotorWeek's period test of a V6 1982 Berlinetta at 19.4 seconds over the quarter mile, and a Motor Trend test of a fuel-injected 1982 Z28 at 9.4 seconds to 60 mph. Secondhand account of both period tests."
  },
  {
   "ref": "bj-1987-iroc-conv",
   "title": "1987 Chevrolet Camaro IROC-Z Convertible, Lot 427",
   "url": "https://barrett-jackson.com/Events/Event/Details/1987-CHEVROLET-CAMARO-IROC-Z-CONVERTIBLE-271643",
   "publisher": "Barrett-Jackson",
   "sourceType": "auction-house",
   "reliability": "high",
   "notes": "Scottsdale 2024 lot 427: LB9 305 TPI with MM5 five-speed, 13,886 miles, status sold with no price shown, described as one of 744 convertibles built in 1987."
  },
  {
   "ref": "classic-bj-2026",
   "title": "1987 Chevrolet Camaro IROC-Z, Barrett-Jackson Scottsdale 2026",
   "url": "https://www.classic.com/a/barrett-jackson-scottsdale-2026-en8PJ1n/lots/1987-chevrolet-camaro-iroc-z-nXwDP14/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Sold $31,900, auction ended January 25, 2026, 28k miles, automatic, classed original or highly original. Buyer's premium not stated."
  },
  {
   "ref": "classic-mecum-harrisburg-2025",
   "title": "1987 Chevrolet Camaro IROC-Z, Mecum Harrisburg 2025",
   "url": "https://www.classic.com/a/mecum-harrisburg-2025-ZpgoMwp/lots/1987-chevrolet-camaro-iroc-z-pJ8dkGn",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Lot T199 sold $26,400 on July 24, 2025, 33k miles, automatic. Buyer's premium not stated."
  },
  {
   "ref": "classic-mecum-lv-2025",
   "title": "1987 Chevrolet Camaro IROC-Z, Mecum Las Vegas 2025",
   "url": "https://www.classic.com/a/mecum-las-vegas-2025-zp0AzJ4/lots/1987-chevrolet-camaro-iroc-z-4aL8GMp",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Lot F150 not sold, highest bid $26,000 on November 14, 2025, 93k miles, automatic."
  },
  {
   "ref": "classic-3rdgen",
   "title": "Chevrolet Camaro 3rd Gen Market",
   "url": "https://www.classic.com/m/chevrolet/camaro/3rd-gen/?page=1",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Generation market page: introduced for the 1982 model year, produced until 1992. Benchmark, average and sales count fields showed only Loading when fetched in December 2026."
  },
  {
   "ref": "classic-iroc",
   "title": "Chevrolet Camaro 3rd Gen IROC-Z Market",
   "url": "https://www.classic.com/m/chevrolet/camaro/3rd-gen/iroc-z/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "IROC-Z market page: model years 1985 to 1990, LB9 standard and L69 High Output optional. Value fields showed only Loading in December 2026."
  },
  {
   "ref": "classic-z28",
   "title": "Chevrolet Camaro 3rd Gen Z28 Market",
   "url": "https://www.classic.com/m/chevrolet/camaro/3rd-gen/z28/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Z28 market page: introduced for the 1982 model year, model years 1982 to 1992. Value fields showed only Loading in December 2026."
  }
 ],
 "claims": [
  {
   "section": "production",
   "claimText": "Sources disagree on 1982 and 1983 production: Classic Industries prints 189,735 for 1982 and 154,381 for 1983, camarotech.com prints 189,747 and 154,831, and Wikipedia's production table gives 182,068 and 153,831.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "classicind-production",
    "camarotech-thirdgen",
    "wikipedia-thirdgen"
   ],
   "conflictNote": "Classic Industries states 189,735 (1982) and 154,381 (1983). camarotech.com states 189,747 and 154,831. Wikipedia states 182,068 and 153,831. None cites a primary source and none says whether it counts builds or sales. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "1982: 189,735"
    },
    {
     "ref": "classicind-production",
     "quote": "1983: 154,381"
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "189,747"
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "154,831"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1982 | 142,324 | 39,744 | - | 182,068"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1983 | 125,906 | 27,925 | - | 153,831"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "For 1990 Classic Industries prints 35,000 cars, camarotech.com 34,896 and Wikipedia's table 83,089, the widest disagreement of any year in the generation.",
   "confidence": "low",
   "status": "disputed",
   "sourceRefs": [
    "classicind-production",
    "camarotech-thirdgen",
    "wikipedia-thirdgen"
   ],
   "conflictNote": "Classic Industries gives a round 35,000, camarotech.com 34,896 and Wikipedia 83,089 for the 1990 model year. Wikipedia's table carries no citation and the other two do not name a source. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "1990: 35,000"
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "34,896"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1990 | 77,810 | - | 5,279 | 83,089"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "For 1984 through 1986 Classic Industries gives 261,591, 180,018 and 192,219, while Wikipedia's table gives 261,108, 179,814 and 192,128.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "classicind-production",
    "wikipedia-thirdgen"
   ],
   "conflictNote": "Classic Industries (matched by camarotech.com) states 261,591, 180,018 and 192,219 for 1984-1986; Wikipedia states 261,108, 179,814 and 192,128. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "1984: 261,591"
    },
    {
     "ref": "classicind-production",
     "quote": "1985: 180,018"
    },
    {
     "ref": "classicind-production",
     "quote": "1986: 192,219"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1984 | 227,708 | 33,400 | - | 261,108"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1985 | 166,165 | 13,649 | - | 179,814"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1986 | 187,649 | 4,479 | - | 192,128"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Classic Industries and Wikipedia agree on production for 1987 (137,760), 1988 (96,275), 1989 (110,739), 1991 (100,838) and 1992 (70,007).",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classicind-production",
    "wikipedia-thirdgen"
   ],
   "evidence": [
    {
     "ref": "classicind-production",
     "quote": "1987: 137,760"
    },
    {
     "ref": "classicind-production",
     "quote": "1988: 96,275"
    },
    {
     "ref": "classicind-production",
     "quote": "1989: 110,739"
    },
    {
     "ref": "classicind-production",
     "quote": "1991: 100,838"
    },
    {
     "ref": "classicind-production",
     "quote": "1992: 70,007"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1987 | 136,753 | - | 1,007 | 137,760"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1988 | 90,655 | - | 5,620 | 96,275"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1989 | 103,554 | - | 7,185 | 110,739"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1991 | 92,306 | - | 8,532 | 100,838"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1992 | 66,191 | - | 3,816 | 70,007"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Adding the yearly rows gives 1,528,563 cars on the Classic Industries list and 1,567,657 on Wikipedia, which matches Wikipedia's printed total; Classic Industries says its own numbers are not exact, so no generation total is stated on this page.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "wikipedia-thirdgen",
    "classicind-production"
   ],
   "computed": [
    "1,528,563"
   ],
   "conflictNote": "The Classic Industries rows add to 1,528,563 (this page's arithmetic); camarotech.com's rows add to 1,528,921; Wikipedia's rows add to its printed total of 1,567,657. Most of the gap is 1990 and 1982. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "wikipedia-thirdgen",
     "quote": "Total | 1,417,021 | 119,197 | 31,439 | 1,567,657"
    },
    {
     "ref": "classicind-production",
     "quote": "These production numbers are not exact. They were compiled from reliable resources, but even Chevrolet, or GM,"
    },
    {
     "ref": "classicind-production",
     "quote": "1990: 35,000"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Hagerty counts more than 70,000 Z28s sold for 1982, including 6,360 Indy 500 pace car replicas, while camarotech.com lists 64,882 Z28s for 1982 including 6,360 pace cars.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "hagerty-rad",
    "camarotech-thirdgen"
   ],
   "conflictNote": "Hagerty states more than 70,000 Z28s for 1982; camarotech.com states 64,882. Both give 6,360 pace car replicas. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "Chevy sold more than 70,000 that first model year, including 6360 Indy 500 pace car replicas."
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "64,882"
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "6,360"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Hagerty counts 3,223 Z28s sold with the five-speed for 1983, more than 100,000 Z28s for 1984 and fewer than 7000 Z28s for 1992, convertibles included; these are single-publisher figures.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-rad"
   ],
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "just 3223 were sold with the mandatory five-speed."
    },
    {
     "ref": "hagerty-rad",
     "quote": "More than 100,000 Z/28s sold that year."
    },
    {
     "ref": "hagerty-rad",
     "quote": "Chevy sold fewer than 7000 Z/28s in 1992, including convertibles"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1982 Z28's standard engine was a 145 hp four-barrel 305 and the option a 165 hp 305 with Cross-Fire Injection, rated by Wikipedia at 240 lb-ft; Hagerty puts base engines of the generation as low as 90 hp.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-rad",
    "hagerty-iroc-mojo",
    "wikipedia-thirdgen",
    "hagerty-misunderstood"
   ],
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "A 145-hp 305-cubic-inch small-block with a four-barrel carburetor"
    },
    {
     "ref": "hagerty-rad",
     "quote": "Optional was the 165-hp 305, fed by Cross-Fire Injection"
    },
    {
     "ref": "hagerty-iroc-mojo",
     "quote": "Indeed the very attractive silver, blue and red Indianapolis Pace Car could muster only 165 hp."
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1982: LU5; 165 hp (123 kW) @ 4,200 RPM; 240 lb⋅ft (330 N⋅m) @ 2,400 RPM"
    },
    {
     "ref": "hagerty-misunderstood",
     "quote": "It had the weakest engines, starting as low as 90 horsepower in base models;"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The L69 four-barrel 305 H.O. introduced for 1983 made 190 hp, with Wikipedia giving 240 lb-ft and a 1983-1986 run.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-rad",
    "hagerty-iroc-mojo",
    "wikipedia-thirdgen"
   ],
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "The four-barrel carbureted 305 H.O. made 190 horsepower"
    },
    {
     "ref": "hagerty-iroc-mojo",
     "quote": "you had to settle for the 190 hp L69 version of the 305."
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1983–1986: L69; 190 hp (142 kW) @ 4,800 RPM; 240 lb⋅ft (330 N⋅m) @ 3,200 RPM"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1985 Tuned Port Injection 305 (LB9) was rated at 215 hp and offered only with the automatic; Wikipedia gives 275 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-rad",
    "camarotech-thirdgen",
    "hagerty-misunderstood",
    "wikipedia-thirdgen"
   ],
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "rated 215 horsepower and only offered with the automatic"
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "A high horsepower (215hp) TPI (Tuned Port Injection) V8 was introduced but only available with an automatic."
    },
    {
     "ref": "hagerty-misunderstood",
     "quote": "could be had with a fuel-injected, 215-hp, 305-cubic-inch V-8."
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1985: LB9; 215 hp (160 kW) @ 4,400 RPM; 275 lb⋅ft (373 N⋅m) @ 3,200 RPM"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 350 cubic-inch L98 introduced for 1987 is rated at 220 hp by Hagerty and at 225 hp by Wikipedia and a 1987 Chicago Tribune road test.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "hagerty-rad",
    "wikipedia-thirdgen",
    "tribune-1987-iroc"
   ],
   "conflictNote": "Hagerty states 220 hp for the 1987 L98. Wikipedia and the Chicago Tribune's 1987 road test state 225 hp. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "the 220-hp 350-cubic-inch L98 V-8"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "5.7 L (350 cu in) V8: 1987; L98; 225 hp (168 kW) @ 4,400 RPM; 330 lb⋅ft (450 N⋅m) @ 2,800 RPM"
    },
    {
     "ref": "tribune-1987-iroc",
     "quote": "the optional 5.7-liter 225 h.p. V-8 in the car we test drove"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "By 1990, the last IROC-Z year, the 350 was rated at 245 hp, and Hagerty separately gives the L98 245 hp for the late cars without naming the years.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-iroc-mojo",
    "hagerty-rad"
   ],
   "evidence": [
    {
     "ref": "hagerty-iroc-mojo",
     "quote": "By 1990, the last year for the IROC-Z, the 350-cid V-8 was making a healthy 245 hp."
    },
    {
     "ref": "hagerty-rad",
     "quote": "power in the L98 had risen to 245 horsepower"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The IROC-Z was introduced for 1985 as a $659 option on the Z28 and 1990 was its final year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-rad",
    "hagerty-iroc-mojo",
    "wikipedia-thirdgen"
   ],
   "evidence": [
    {
     "ref": "hagerty-rad",
     "quote": "a $659 option on the Z/28"
    },
    {
     "ref": "hagerty-iroc-mojo",
     "quote": "As a $659 addition to the tab for a Z28, the IROC package was an instant hit."
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "For 1985, Chevrolet introduced the IROC-Z version that was named after the"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1990 also marked the final year for the IROC-Z"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The Chicago Tribune's 1987 IROC test car had a base price of $13,588 and a sticker of $19,749 with typical options, and the paper reported that Chevrolet expected to sell 50,000 IROCs in 1987, 12,000 with the 5.7-liter engine.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "tribune-1987-iroc"
   ],
   "evidence": [
    {
     "ref": "tribune-1987-iroc",
     "quote": "had a base price of $13,588 and with typical options carried a sticker of $19,749"
    },
    {
     "ref": "tribune-1987-iroc",
     "quote": "Chevy expects to sell 50,000 IROCs in 1987, 12,000 with the 5.7-liter engine"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Motor1 lists the 1988 IROC-Z at a base price of $13,490 with a 5.0-liter V8 of 220 hp and 290 lb-ft, records the 305 as the only engine offered with the manual, and gives 0-60 mph a touch below 6 seconds in contemporary testing; Hagerty separately puts the 1982 base price at over $10,000.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "motor1-iroc-retro",
    "hagerty-rad"
   ],
   "evidence": [
    {
     "ref": "motor1-iroc-retro",
     "quote": "Base Price (1988) $13,490"
    },
    {
     "ref": "motor1-iroc-retro",
     "quote": "220 Horsepower / 290 Pound-Feet"
    },
    {
     "ref": "motor1-iroc-retro",
     "quote": "this car's 305 cubic-inch engine was the only one offered with the manual transmission"
    },
    {
     "ref": "motor1-iroc-retro",
     "quote": "0-60 in contemporary testing was a touch below 6 seconds"
    },
    {
     "ref": "hagerty-rad",
     "quote": "With a base price of over $10,000"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Motor1 states that 166,986 IROCs were sold in five years of production, though the IROC-Z ran for the 1985 through 1990 model years; no second source for the total was found.",
   "confidence": "medium",
   "status": "unverified",
   "sourceRefs": [
    "motor1-iroc-retro",
    "hagerty-iroc-mojo"
   ],
   "evidence": [
    {
     "ref": "motor1-iroc-retro",
     "quote": "166,986 IROCs were sold in just five years of production"
    },
    {
     "ref": "hagerty-iroc-mojo",
     "quote": "By 1990, the last year for the IROC-Z, the 350-cid V-8 was making a healthy 245 hp."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Motor Trend timed a fuel-injected 1982 Z28 at 9.4 seconds to 60 mph and MotorWeek's 1982 V6 Berlinetta took 19.4 seconds over the quarter mile; Hagerty describes the early car as needing close to 10 seconds to 60 mph.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "jalopnik-1982",
    "hagerty-misunderstood"
   ],
   "evidence": [
    {
     "ref": "jalopnik-1982",
     "quote": "that model only managed a 9.4-second 0-60 time."
    },
    {
     "ref": "jalopnik-1982",
     "quote": "The test car took 19.4 seconds to run a max-speed quarter-mile."
    },
    {
     "ref": "hagerty-misunderstood",
     "quote": "It needed close to 10 seconds to hit 60 mph."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Hagerty counts six 1LE cars in 1988, 111 in 1989, 62 in 1990, 478 in 1991 and 705 in 1992 and states a grand total of 1,360; camarotech.com lists four for 1988 and the same figures for later years, so its rows add to 1,360 while Hagerty's add to 1,362.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "hagerty-1le",
    "camarotech-thirdgen"
   ],
   "computed": [
    "1,362"
   ],
   "conflictNote": "Hagerty states six 1LEs for 1988 and camarotech.com states four; both agree on 111, 62, 478 and 705 for 1989-1992. Hagerty's stated total of 1,360 matches camarotech.com's rows, not its own, which add to 1,362 (this page's arithmetic). Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "hagerty-1le",
     "quote": "Just six were produced in year one"
    },
    {
     "ref": "hagerty-1le",
     "quote": "in 1989, that number was up to 111"
    },
    {
     "ref": "hagerty-1le",
     "quote": "still, 62 1LEs left the back door of the factory"
    },
    {
     "ref": "hagerty-1le",
     "quote": "478 Z28s wound up with the underground upgrades in 1991"
    },
    {
     "ref": "hagerty-1le",
     "quote": "705 were built in 1992 before the fourth-gen Camaro debuted."
    },
    {
     "ref": "hagerty-1le",
     "quote": "A grand total of 1360 third-gen 1LEs made their way into the hands of knowledgeable customers"
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "4 1LE"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1LE was developed by a team led by Ray Canale and John Heinricy, used the Caprice's larger brake rotors with Corvette two-piston calipers, the Corvette's aluminum driveshaft and a baffled fuel tank, deleted power windows, air conditioning and fog lights, and was obtained by ordering a V8 with the G92 Performance Rear Axle and G80 Positraction and removing air conditioning.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-1le",
    "hagerty-misunderstood",
    "camarotech-thirdgen"
   ],
   "evidence": [
    {
     "ref": "hagerty-1le",
     "quote": "a team led by Camaro/Firebird powertrain manager Ray Canale and Chevrolet product engineering manager John Heinricy"
    },
    {
     "ref": "hagerty-1le",
     "quote": "incorporated the Caprice’s larger brake rotors with two-piston calipers from the Corvette"
    },
    {
     "ref": "hagerty-1le",
     "quote": "Next, check the box marked G92 for the Performance Rear Axle kit, followed by G80 for Positraction."
    },
    {
     "ref": "hagerty-1le",
     "quote": "It also kicked power windows, air conditioning, and fog lights to the curb."
    },
    {
     "ref": "hagerty-misunderstood",
     "quote": "he helped slip a racing package into showrooms under the then-unused RPO (Regular Production Option) code 1LE."
    },
    {
     "ref": "camarotech-thirdgen",
     "quote": "The 1LE option is introduced"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "A Barrett-Jackson lot description calls a 1987 IROC-Z convertible one of 744 convertibles built in 1987, while Wikipedia's production table gives 1,007 convertibles for 1987; Wikipedia records that ASC performed the conversion on T-top equipped cars.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "bj-1987-iroc-conv",
    "wikipedia-thirdgen"
   ],
   "conflictNote": "Barrett-Jackson states 744 convertibles for 1987; Wikipedia's table states 1,007. Neither says whether its figure covers all convertibles or only Z28 and IROC-Z cars. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "bj-1987-iroc-conv",
     "quote": "It is one of 744 convertibles built in 1987."
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1987 | 136,753 | - | 1,007 | 137,760"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "the conversion was performed on T-top equipped Camaros by American Sunroof Company (ASC)"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Wikipedia records that a planned 25th Anniversary Heritage Edition for 1992 was dropped in favor of a Heritage Package option, RPO Z03; this rests on a single encyclopedia source and no production count was found.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": [
    "wikipedia-thirdgen"
   ],
   "evidence": [
    {
     "ref": "wikipedia-thirdgen",
     "quote": "but this was scrapped in favor of a \"Heritage Package\" option (RPO Z03)"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Wikipedia gives the wheelbase as 101.0 in (2,565 mm), a curb weight range of 3,086.5-3,362.0 lb, and assembly at Van Nuys, California, and Norwood, Ohio, the latter for 1982-1987 only; these are single-source encyclopedia figures.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-thirdgen"
   ],
   "evidence": [
    {
     "ref": "wikipedia-thirdgen",
     "quote": "2,565 mm (101.0 in)"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "1,400–1,525 kg (3,086.5–3,362.0 lb)"
    },
    {
     "ref": "wikipedia-thirdgen",
     "quote": "Van Nuys, California; Norwood, Ohio (1982–1987 only)"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026, classic.com records a 1987 IROC-Z automatic with 28,000 miles sold for $31,900 at Barrett-Jackson Scottsdale in January 2026, a 1987 IROC-Z automatic with 33,000 miles sold for $26,400 at Mecum Harrisburg in July 2025, and a 93,000 mile 1987 IROC-Z not sold at Mecum Las Vegas in November 2025 on a $26,000 high bid; the pages do not say whether premium is included.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-bj-2026",
    "classic-mecum-harrisburg-2025",
    "classic-mecum-lv-2025"
   ],
   "evidence": [
    {
     "ref": "classic-bj-2026",
     "quote": "$31,900"
    },
    {
     "ref": "classic-bj-2026",
     "quote": "This auction ended Jan 25, 2026."
    },
    {
     "ref": "classic-bj-2026",
     "quote": "28k mi"
    },
    {
     "ref": "classic-mecum-harrisburg-2025",
     "quote": "33k mi"
    },
    {
     "ref": "classic-mecum-lv-2025",
     "quote": "93k mi"
    },
    {
     "ref": "classic-mecum-harrisburg-2025",
     "quote": "$26,400"
    },
    {
     "ref": "classic-mecum-lv-2025",
     "quote": "$26,000"
    },
    {
     "ref": "classic-mecum-lv-2025",
     "quote": "This auction ended Nov 15, 2025."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Barrett-Jackson's page for a 1987 IROC-Z convertible offered at Scottsdale in 2024 records an LB9 305 with an MM5 five-speed and 13,886 miles and shows it sold without a price.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bj-1987-iroc-conv"
   ],
   "evidence": [
    {
     "ref": "bj-1987-iroc-conv",
     "quote": "Powered by an LB9 305ci TPI engine mated to an MM5 5-speed manual transmission."
    },
    {
     "ref": "bj-1987-iroc-conv",
     "quote": "The vehicle has 13,886 miles (title reads exempt)."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Hagerty's undated editorial says a third generation car in perfect condition and the right specification can bring more than $40,000, and that a 1989 IROC-Z 1LE in excellent condition is worth about $37,000 according to Hagerty valuation data.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-misunderstood",
    "hagerty-1le"
   ],
   "evidence": [
    {
     "ref": "hagerty-misunderstood",
     "quote": "can bring more than $40,000."
    },
    {
     "ref": "hagerty-1le",
     "quote": "A 1989 Camaro IROC-Z 1LE in #2 (Excellent) condition is worth about $37K these days, according to Hagerty valuation data."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "classic.com dates both the third generation and its Z28 from the 1982 model year and lists the LB9 as the IROC-Z's standard engine with the L69 High Output optional; its benchmark fields for these markets did not load when fetched as of December 2026.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-3rdgen",
    "classic-z28",
    "classic-iroc"
   ],
   "evidence": [
    {
     "ref": "classic-3rdgen",
     "quote": "The third generation of Chevrolet Camaro was introduced for the 1982 model year."
    },
    {
     "ref": "classic-z28",
     "quote": "The third generation Chevrolet Camaro Z28 was introduced for the 1982 model year."
    },
    {
     "ref": "classic-iroc",
     "quote": "The standard engine was the 5.0L LB9 unit, but an optional 'High Output' L69 was also available."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Hagerty describes third-generation build quality as ranging from suspect to depressing and records that the 1982 fiberglass hood lasted for only two model years.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-misunderstood",
    "hagerty-rad"
   ],
   "evidence": [
    {
     "ref": "hagerty-misunderstood",
     "quote": "build quality ranged from suspect to depressing"
    },
    {
     "ref": "hagerty-rad",
     "quote": "lasted for only two model years."
    }
   ]
  }
 ]
};
