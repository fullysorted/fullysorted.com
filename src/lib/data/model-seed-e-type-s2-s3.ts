/**
 * Researched model draft - Jaguar E-Type (XK-E) Series 2 and Series 3, US model years 1969-1974.
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedETypeS2S3 = {
 "slug": "jaguar/e-type-s2-s3",
 "make": "Jaguar",
 "model": "E-Type",
 "generation": "Series 2 and Series 3",
 "generationCode": null,
 "trim": null,
 "yearStart": 1969,
 "yearEnd": 1974,
 "bodyStyles": [
  "2-seat roadster (open two-seater), Series 2",
  "2-seat fixed-roof coupe (fixed head coupe), Series 2",
  "2+2 fixed-roof coupe, Series 2",
  "2-seat roadster on the 2+2 wheelbase, Series 3 V12",
  "2+2 fixed-roof coupe, Series 3 V12 (ended 1973)"
 ],
 "engines": [
  "Series 2: 4,235 cc XK inline six, DOHC, quoted at 265 hp; federal cars for the US and Canada on twin Stromberg carburetors in place of the earlier three carburetors. No separate US output rating is documented in the sources consulted here.",
  "Series 3: 5,343 cc V12, single overhead camshaft per bank, four Stromberg carburetors, Lucas Opus transistorized ignition; 272 hp per the Jaguar Enthusiasts Club and RM Sotheby's, at 5,850 rpm in the JEC table, or 314 hp at 6,200 rpm per Supercars.net; torque 304 lb-ft at 5,600 rpm in the JEC table or 349 lb-ft at 3,800 rpm per Supercars.net, not settled by the sources consulted."
 ],
 "productionTotal": null,
 "productionNotes": "No source consulted here counts the cars delivered to the United States, and the published body-style counts disagree by one or two cars, so no total is given. For the Series 2, the Jaguar Enthusiasts Club model page gives 18,809 cars built from 1968 to 1971: 8,628 roadsters, 4,855 two-seat coupes and 5,326 2+2 coupes. Supercars.net gives 8,627 Series 2 roadsters, of which 775 were right-hand-drive, while a Jaguar Heritage vehicle record describes its car as the 406th of 776 right-hand-drive roadsters built between August 1968 and August 1970. Both differences are one car and neither is resolved by any source consulted. For the Series 3, the Jaguar Enthusiasts Club model page gives 15,287 cars: 7,990 roadsters and 7,297 2+2 coupes. The chassis table of the Jaguar Enthusiasts' Club (jec.org.uk) agrees, listing 1,871 right-hand-drive and 6,119 left-hand-drive roadsters and 2,115 right-hand-drive and 5,182 left-hand-drive 2+2 coupes. Sports Car Market also gives 7,297 for the coupe, while Supercars.net gives 7,299. The left-hand-drive figures in that table cover every left-hand-drive market, so they are not a US count. The production sources agree on the end dates: the 2+2 ended in 1973 and the roadster ran to 1974. No verified US list price for the Series 2 was found. For the Series 3, Sports Car Market lists an original list price of $7,500 for a 1973 coupe and Supercars.net lists $7,599 on its 1971 2+2 page; neither page states the market or the basis of its figure. No period US road test (Road & Track, Car and Driver, Motor Trend) was read for this page, so that category of the research is not covered; the period driving impressions here come from the British magazine Motor Sport, cited only for driving character.",
 "notableTrims": [
  {
   "name": "Series 2 roadster, 1969-1971 US model years",
   "note": "The open two-seater on the short wheelbase with the 4,235 cc six, open headlamps and, on federal cars, twin Stromberg carburetors. The largest Series 2 body by count at 8,627 or 8,628 cars depending on the source."
  },
  {
   "name": "Series 2 two-seat coupe (fixed head coupe)",
   "note": "The short-wheelbase fixed-roof car, 4,855 built per the Jaguar Enthusiasts Club. The last E-Type coupe on the original two-seat wheelbase, since the Series 3 was offered only as a 2+2 and a roadster."
  },
  {
   "name": "Series 2 2+2",
   "note": "The longer fixed-roof car with occasional rear seats, 5,326 built per the Jaguar Enthusiasts Club. Same six-cylinder engine and federal changes as the two-seaters."
  },
  {
   "name": "Series 3 V12 roadster, 1971-1974",
   "note": "The 5,343 cc V12 in the open body, moved onto the 2+2's longer wheelbase, 7,990 built per the Jaguar Enthusiasts Club. Built through 1974, the last regular-production E-Type body; 1974 cars carry the federally mandated Enersorb rubber bumper overriders. classic.com's benchmark is $75,401 as of December 2026."
  },
  {
   "name": "Series 3 V12 2+2 coupe, 1971-1973",
   "note": "The only fixed-roof Series 3, with production ending in 1973 and so never fitted with the 1974 overriders. Counts run from 7,297 to 7,299 depending on the source, and classic.com's coupe benchmark is $45,675 as of December 2026."
  }
 ],
 "specs": {
  "layout": "Front-engine, rear-wheel drive",
  "chassis": "Series 3 roadster and 2+2 on one shared, longer wheelbase; Series 2 two-seaters on the shorter wheelbase and the 2+2 on the longer one",
  "engine": "Series 2: 4,235 cc DOHC XK inline six. Series 3: 5,343 cc V12, single overhead camshaft per bank",
  "power": "Series 2: 265 hp as quoted by the club and auction sources, no separate US rating documented. Series 3: 272 hp per the Jaguar Enthusiasts Club and RM Sotheby's, at 5,850 rpm in the JEC table; 314 hp at 6,200 rpm per Supercars.net; no US SAE net rating from a source at adequate reliability",
  "torque": "Series 3: 304 lb-ft at 5,600 rpm in the JEC table, 349 lb-ft at 3,800 rpm per Supercars.net; unresolved. Series 2: not documented in lb-ft in the sources consulted",
  "transmission": "Not fully documented in the sources consulted; Sports Car Market describes a V12 clutch replacement as an engine-out job",
  "carburetors": "Series 2 federal cars: twin Stromberg in place of three carburetors. Series 3: four Stromberg",
  "ignition": "Series 3: Lucas Opus transistorized ignition, amplifier originally in the engine valley; a later factory kit moved it to the top of the radiator",
  "weight": "Series 2 roadster 2,900 lb curb weight (single source, Supercars.net); no Series 3 curb weight from a source consulted. A British magazine's January 1972 test describes the V12 car as 22 percent heavier than the 1961 car",
  "acceleration": "Series 3: standing quarter mile in 14.5 seconds and 80-100 mph in 7 seconds in top gear, from a British magazine's January 1972 test (Motor Sport). No 0-60 mph time from a source at adequate reliability",
  "top_speed": "Series 3: 143 mph as geared, from a British magazine's January 1972 test (Motor Sport), which notes that federal tire-pressure rules in the US and Canada limited the car to 130 mph",
  "wheelbase": "Series 3: 105 in (2,667 mm) for roadster and 2+2 alike, per the Jaguar Enthusiasts Club and the JEC table; Supercars.net prints 104.7 in",
  "brakes": "Series 2: larger Girling discs with three-piston front and two-piston rear calipers",
  "us_list_price": "Series 2: no verified US list price found. Series 3: $7,500 original list price for a 1973 coupe (Sports Car Market) and $7,599 on Supercars.net's 1971 2+2 page; neither states the market or basis",
  "production": "Series 2: 18,809 (Jaguar Enthusiasts Club). Series 3: 15,287, of which 7,990 roadsters and 7,297 2+2 coupes (Jaguar Enthusiasts Club and JEC table); 7,299 coupes per Supercars.net. No US count published",
  "us_market_name": "XK-E (XKE), the name used by Jaguar's US marketing arm through the Series 3"
 },
 "summary": "The Series 2 and Series 3 E-Type are the cars Jaguar built as United States safety and emissions rules reshaped the design, and they were sold here as the XK-E. The glass headlamp fairings had already gone when all E-Types were first modified for those rules; the bigger changes came with the 1969 models, when the Series 2 moved its lamps below larger full-width bumpers, opened up the radiator intake and, on federal cars, swapped three carburetors for twin Strombergs on the 4,235 cc six. In 1971 the Series 3 brought the 5,343 cc V12, listed at 272 hp by club and auction sources and at 314 hp by Supercars.net, and put the roadster on the longer wheelbase of the 2+2, so every Series 3 car shares one wheelbase. The 2+2 ended in 1973 and the roadster ran through 1974. Published production counts disagree by one or two cars depending on the source, and none of them separates United States deliveries. As of December 2026 classic.com's benchmark is $59,749 for the Series 2, $75,401 for a Series 3 roadster and $45,675 for a Series 3 coupe. The earlier Series 1 has its own page.",
 "history": "## Why the car changed\n\nBy the late 1960s the United States was Jaguar's most important export market, in RM Sotheby's words, and the E-Type had to meet the first federal safety and emissions rules to stay on sale here. Jaguar Heritage records that all E-Types were modified to comply with those first US regulations, and that from then on the car lost its glass headlamp fairings. The Jaguar Enthusiasts Club puts the Series 2 changes down largely to National Highway Traffic Safety Administration mandates. Jaguar Heritage's own phrase is that bigger changes were in store for the 1969 models, again because of US legislation. The Series 2 is that car: an E-Type redrawn around another country's rulebook, and the first US model year of the cars on this page.\n\n## The Series 2, 1969-1971\n\nWith the fairings already gone, the Series 2 changes ran from front to back. Much larger side lamps and indicators moved below the front bumper, the rear bumper was raised with larger tail lamp clusters fitted beneath it, and larger full-width bumpers met the US low-speed impact requirements. The radiator intake grew substantially, with twin electric fans and a higher-capacity water pump that RM Sotheby's credits with helping the car cope with warmer climates. Brakes became larger Girling discs with three-piston front calipers, and reclining seats with adjustable headrests became standard. Under the hood the 4,235 cc six was still quoted at 265 hp, but federal cars for the US and Canada ran twin Stromberg carburetors in place of the earlier three, and no source consulted here gives a separate US rating. Supercars.net puts a Series 2 roadster at 2,900 lb. The three bodies continued: roadster, two-seat coupe and 2+2.\n\n## The V12 and one wheelbase\n\nThe Series 3 arrived in 1971 with the 5,343 cc V12, single overhead camshaft per bank, four Stromberg carburetors and Lucas Opus transistorized ignition. The Jaguar Enthusiasts' Club and RM Sotheby's rate it at 272 hp, the club table at 5,850 rpm, while Supercars.net prints 314 hp at 6,200 rpm. Torque is not settled either: 304 lb-ft at 5,600 rpm in the JEC table against 349 lb-ft at 3,800 rpm on Supercars.net. RM Sotheby's ties the bigger change to US buyers who wanted more interior room: the roadster adopted the longer wheelbase of the 2+2, so the two-seat coupe disappeared and every Series 3 shares one wheelbase, 105 in (2,667 mm) for roadster and 2+2 alike. In a British magazine's January 1972 test, Bill Boddy of Motor Sport found the engine mechanically almost inaudible and the cornering largely neutral, timed the standing quarter mile at 14.5 seconds and 80-100 mph in top gear at 7 seconds, and noted the car was 22 percent heavier than the 1961 E-Type. The same test recorded that in America and Canada the tire pressures required by federal regulations held the car to 130 mph, against 143 mph as geared.\n\n## The last cars, 1973-1974\n\nThe 2+2 went out of production in 1973 and the roadster carried on to 1974. Sports Car Market notes that the coupe was spared the federally mandated Enersorb rubber bumper overriders of the 1974 cars. RM Sotheby's describes 1974 as the final year of the final regular-production E-Type roadster.\n\n## What was sold here\n\nThe US marketing arm kept calling the car the XKE through the third series, and US dealers and writers still use XK-E. No verified US list price for the Series 2 was found in this research. For the Series 3, Sports Car Market lists an original list price of $7,500 for a 1973 coupe, and Supercars.net prints $7,599 on its 1971 2+2 page; neither page states the market or the basis of its figure.",
 "marketNotes": "Figures here are classic.com's as read in December 2026. As of December 2026 classic.com puts its market benchmark for the Series 2 at $59,749 across all three bodies; the Series 2 page showed no snapshot date. Among its recorded results are a 1969 Series 2 roadster sold for $70,500 on May 17, 2026 and a 1970 roadster sold as a project for $11,777 on May 13, 2026. For the Series 3, classic.com's benchmark as of December 2026 is $75,401 for the V12 roadster and $45,675 for the 2+2 coupe. classic.com groups the Series 3 market as model years 1971 to 1975. At auction, RM Sotheby's sold a 1974 Series 3 V12 roadster at its Monterey sale in 2021 for $168,000; the car showed less than 7,400 miles at cataloging, believed original, and the lot page does not say whether the figure includes buyer's premium. At RM Sotheby's Monterey 2011 sale a restored 1969 Series 2 coupe with about 53,000 miles from new sold for $55,000, again with no statement on premium. Those two lot pages sit a decade apart and are single cars, not a series. No US auction result for a Series 2 2+2 was fetched for this research, and no Hagerty valuation or Bring a Trailer data is used here.",
 "whatToLookFor": "The series and body are identified by plain details. A Series 2 has open headlamps, the enlarged oval intake, lamps below full-width bumpers and, as delivered to the US, twin Stromberg carburetors on the 4,235 cc six. Its brakes are the larger Girling discs with three-piston front calipers, and reclining seats with adjustable headrests were standard. A Series 3 has the 5,343 cc V12 with four Stromberg carburetors, and every Series 3 sits on the long wheelbase, so a two-seat Series 3 coupe does not exist. The 2+2 ended in 1973, so a car presented as a 1974 coupe sits outside the production dates the sources give, while a 1974 roadster wears the federally mandated Enersorb rubber overriders. On the V12, the ignition amplifier sits either in the engine valley next to the main wiring harness, where the factory first put it, or on top of the radiator, where the later factory kit moved it. Sports Car Market describes a V12 clutch replacement as an engine-out job. On a Series 2, the cooling changes (twin electric fans, the enlarged grille, the higher-capacity water pump) were the factory's answer to warmer climates and are part of the original federal specification.",
 "commonProblems": "Sports Car Market identifies the specific V12 fault: the factory routed a main wiring harness and the ignition amplifier down the center of the engine valley, and later offered a kit that moved the amplifier to the top of the radiator. The ignition itself is the Lucas Opus transistorized system. The same profile describes a clutch job on the V12 as an engine-out job and calls the four-carburetor setup difficult. On the Series 2, the factory's cooling changes were an enlarged grille and radiator intake, twin electric fans and a higher-capacity water pump that RM Sotheby's credits with helping the car adapt to warmer climates. Federal cars also ran twin Stromberg carburetors in place of three, and none of the sources consulted gives a separate US output figure for them. The 1969 Series 2 coupe sold by RM Sotheby's in 2011 carried a catalog addendum that its air conditioning, radio and speakers needed servicing before use. No US specialist shop cost figures for V12 or six-cylinder repairs were found in this research, and no period US road test was read, so no repair prices or period reliability verdicts are given here.",
 "valueTrajectory": "The fetched data gives points rather than a curve. In 2011 RM Sotheby's sold a restored 1969 Series 2 coupe at Monterey for $55,000; as of December 2026 classic.com's benchmark for the Series 2 as a whole is $59,749, with a 1969 roadster recorded at $70,500 in May 2026 and a project car at $11,777 the same month. On the Series 3, RM Sotheby's sold a low-mileage 1974 roadster, believed original, for $168,000 at Monterey in 2021, while classic.com's roadster benchmark as of December 2026 is $75,401. The widest spread is between bodies: classic.com's Series 3 coupe benchmark of $45,675 sits below the roadster's $75,401, and the Series 2 benchmark of $59,749 sits between the two Series 3 bodies. No source fetched here publishes a dated series of values for these cars, so no rate of change is stated, and the classic.com benchmarks are single readings taken in December 2026 rather than points on a published index.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "jaguar-heritage-s2-ots",
   "title": "1969 Jaguar E-type Series 2 ots",
   "url": "https://www.jaguarheritage.com/vehicles/1969 Jaguar E-type Series 2 ots.pdf",
   "publisher": "Jaguar Heritage",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Jaguar Heritage vehicle record for a 1969 Series 2 roadster: all E-types modified to comply with the first US safety and emissions regulations and lost headlamp fairings; bigger changes for the 1969 models due to US legislation; side lamps and indicators moved below the bumper; rear bumper raised with larger tail lamps; car is the 406th of 776 right-hand-drive open two-seaters built August 1968 to August 1970. Its pound price is not used."
  },
  {
   "ref": "jec-club-s2",
   "title": "Jaguar E-Type Series 2",
   "url": "https://jaguarenthusiasts.club/en/jaguar-e-type-series-2/",
   "publisher": "Jaguar Enthusiasts Club (jaguarenthusiasts.club)",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Series 2 production 1968-1971: total 18,809, roadster 8,628, fixed head coupe 4,855, 2+2 5,326. Changes largely due to US NHTSA mandates; no glass headlamp covers; enlarged grille and twin electric fans; 4.2 L XK six at 265 hp. No US count."
  },
  {
   "ref": "jec-club-s3",
   "title": "Jaguar E-Type Series 3",
   "url": "https://jaguarenthusiasts.club/en/jaguar-e-type-series-3/",
   "publisher": "Jaguar Enthusiasts Club (jaguarenthusiasts.club)",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Series 3 production 15,287: roadster 7,990, 2+2 7,297. Wheelbase 2,667 mm / 105 in for both roadster and 2+2. 5.3 L V12 at 272 hp. No US count."
  },
  {
   "ref": "supercars-s2-roadster",
   "title": "1969 Jaguar E-Type Series II Roadster",
   "url": "https://www.supercars.net/blog/?p=66680",
   "publisher": "Supercars.net",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Unsigned compendium page: 8,627 Series 2 roadsters with 775 in right-hand drive (one car off both the JEC club total and the Jaguar Heritage count); federal cars for the US and Canada on twin Stromberg carburetors; 265 hp at 5,400 rpm; curb weight 2,900 lb. Its secondhand auction list is not used."
  },
  {
   "ref": "rm-1969-s2-fhc",
   "title": "1969 Jaguar E-Type Series 2 4.2-Liter Fixed Head Coupe",
   "url": "https://rmsothebys.com/auctions/mo11/lots/r163-1969-jaguar-etype-series-2-42liter-fixed-head-coupe",
   "publisher": "RM Sotheby's",
   "sourceType": "auction-house",
   "reliability": "high",
   "notes": "Monterey 2011 lot, chassis 1R25482, sold $55,000 (premium not stated), restored, about 53,000 miles. US federal rules drove Series 2 changes, US the most important export market; pair of carburetors in place of three; 265 hp 4,235 cc six; full-width bumpers for US low-speed impact rules; larger intake; higher-capacity water pump; larger Girling discs; reclining seats; A/C needing service."
  },
  {
   "ref": "hyman-1969-xke",
   "title": "1969 Jaguar XKE Fixed Head Coupe",
   "url": "https://hymanltd.com/vehicles/5267-1969-jaguar-xke-fixed-head-coupe/",
   "publisher": "Hyman Ltd",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "St. Louis classic car dealer description: the XKE name as known in the US; Series 2 with more prominent marker lights, a larger oval air intake and more robust bumpers. No price or production figures."
  },
  {
   "ref": "everand-xke-s3",
   "title": "1971-1974 Jaguar E-Type V-12 Series III",
   "url": "https://www.everand.com/article/576379004/1971-1974-Jaguar-E-Type-V-12-Series-Iii",
   "publisher": "Everand (magazine article reprint; publisher not shown in the excerpt)",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "Excerpt only. Establishes one point: the third series was still called XKE by Jaguar's US marketing arm. Used only alongside two other sources for the naming claim."
  },
  {
   "ref": "carsgoneby-rt-1973",
   "title": "1973 Jaguar XK-E Roadster",
   "url": "https://carsgoneby.blogspot.com/2024/11/1973-jaguar-xk-e-roadster.html",
   "publisher": "Cars Gone By (blog)",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "2024 blog post; used only for the statement that the car was known as the XK-E in the US. Its price, output and performance figures rest on this single low-reliability page and are not used."
  },
  {
   "ref": "jec-s3",
   "title": "Series 3",
   "url": "https://jec.org.uk/models/e-type/series-3",
   "publisher": "Jaguar Enthusiasts' Club",
   "sourceType": "registry",
   "reliability": "medium",
   "notes": "Series 3 chassis table, number made: roadster 1,871 right-hand drive and 6,119 left-hand drive; 2+2 2,115 right-hand drive and 5,182 left-hand drive. 5,343 cc, 272 hp at 5,850 rpm, 304 lb-ft at 5,600 rpm, four Stromberg carburetors, wheelbase 105 in. Series 3 out in 1971; 2+2 ended 1973, roadster 1974."
  },
  {
   "ref": "supercars-s3-22",
   "title": "1971 Jaguar E-Type Series III 2+2",
   "url": "https://www.supercars.net/blog/1971-jaguar-e-type-series-iii-22/",
   "publisher": "Supercars.net",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Unsigned compendium page: Series III coupe production 7,299 (two more than the JEC table and Sports Car Market); 5.3 liter SOHC V12 with four Stromberg carburetors; spec table power 314 hp at 6,200 rpm; wheelbase 104.7 in; price $7,599 with no market, year or basis stated."
  },
  {
   "ref": "scm-1973-coupe",
   "title": "1973 Jaguar E-Type Series III V12 Coupe",
   "url": "https://www.sportscarmarket.com/?p=1817",
   "publisher": "Sports Car Market",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Profile by Mark Jones, February 2005: Series III coupe number produced 7,297; original list price $7,500 (market not stated); 2+2 ceased in 1973 and was spared the federally mandated Enersorb overriders of 1974; ignition amplifier and main harness in the engine valley, later factory kit moved the amplifier to the radiator top; engine out for clutch; difficult carburetor setup."
  },
  {
   "ref": "rm-1974-s3-roadster",
   "title": "1974 Jaguar E-Type Series 3 V-12 Roadster",
   "url": "https://rmsothebys.com/auctions/mo21/lots/r0095-1974-jaguar-etype-series-3-v12-roadster",
   "publisher": "RM Sotheby's",
   "sourceType": "auction-house",
   "reliability": "high",
   "notes": "Monterey 2021, lot 210, chassis UE 1S 25885 BW, sold $168,000 (premium not stated), under 7,400 miles believed original, 272 hp 5.3-liter V12; roadster adopted the longer 2+2 wheelbase in response to US demand for interior room; final year of the regular-production roadster."
  },
  {
   "ref": "motorsport-1972-v12",
   "title": "On the road with the V12 E-type Jaguar",
   "url": "https://www.motorsportmagazine.com/archive/article/january-1972/36/on-the-road-with-the-v12-e-type-jaguar/",
   "publisher": "Motor Sport",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "British period test by Bill Boddy, January 1972, used for driving character only, not for output, price or model-year facts: 143 mph as geared; federal tire-pressure rules limit US and Canadian cars to 130 mph; quarter mile 14.5 seconds; 80-100 mph in 7 seconds; 22 percent heavier than the 1961 car; Lucas Opus ignition; engine nearly inaudible, neutral cornering."
  },
  {
   "ref": "classic-s3",
   "title": "Jaguar E-Type Series 3 Market",
   "url": "https://www.classic.com/m/jaguar/e-type/series-3/?page=24",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As read in December 2026: CMB $75,401 for the Series 3 roadster and $45,675 for the Series 3 coupe; market grouped as model years 1971 to 1975; Series 3 exclusively V12."
  },
  {
   "ref": "classic-s2",
   "title": "Jaguar E-Type Series 2 Market",
   "url": "https://www.classic.com/m/jaguar/e-type/series-2/?page=2",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As read in December 2026, no snapshot date shown: Series 2 CMB $59,749 across bodies; market covers 1968 to 1971; 1969 roadster sold $70,500 on May 17, 2026; 1970 roadster project sold $11,777 on May 13, 2026. No submarket benchmarks."
  }
 ],
 "claims": [
  {
   "section": "summary",
   "claimText": "The E-Type was sold in the United States as the XKE or XK-E, and Jaguar's US marketing arm kept the name for the Series 3.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hyman-1969-xke", "everand-xke-s3", "carsgoneby-rt-1973"],
   "evidence": [
    { "ref": "hyman-1969-xke", "quote": "the XKE (as it was known in the U.S.) roadster and coupe were joined by a 2+2." },
    { "ref": "everand-xke-s3", "quote": "still called 'XKE' by the company's U.S. marketing arm." },
    { "ref": "carsgoneby-rt-1973", "quote": "known as the XK-E over here." }
   ]
  },
  {
   "section": "history",
   "claimText": "US federal regulations drove the Series 2 changes: all E-Types were modified to meet the first US safety and emissions rules and lost their headlamp fairings, with bigger changes for the 1969 models, and the United States was Jaguar's most important export market.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["jaguar-heritage-s2-ots", "rm-1969-s2-fhc", "jec-club-s2"],
   "evidence": [
    { "ref": "jaguar-heritage-s2-ots", "quote": "all E-types were modified to comply with the first US safety and emissions regulations" },
    { "ref": "jaguar-heritage-s2-ots", "quote": "Bigger changes were in store for the 1969 models, again due to the influence of US legislation." },
    { "ref": "rm-1969-s2-fhc", "quote": "Federal regulations in the USA, Jaguar's most important export market, drove some of the Series II changes" },
    { "ref": "jec-club-s2", "quote": "largely due to U.S. National Highway Traffic and Safety Administration mandates." }
   ]
  },
  {
   "section": "history",
   "claimText": "On the Series 2 the side lamps and indicators moved below the bumper, the rear bumper was raised with larger tail lamps beneath it, full-width bumpers met US low-speed impact rules, and the radiator intake grew with twin electric fans and a higher-capacity water pump for warmer climates.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["jaguar-heritage-s2-ots", "rm-1969-s2-fhc", "jec-club-s2", "hyman-1969-xke"],
   "evidence": [
    { "ref": "jaguar-heritage-s2-ots", "quote": "The rear bumper was raised, and new larger tail lamp clusters were fitted below it." },
    { "ref": "rm-1969-s2-fhc", "quote": "larger, full-width bumpers provided compliance with U.S. low-speed impact requirements" },
    { "ref": "rm-1969-s2-fhc", "quote": "a higher-capacity water pump helped the E-Type adapt better to warmer climates" },
    { "ref": "jec-club-s2", "quote": "an enlarged grille and twin electric fans to aid cooling." },
    { "ref": "hyman-1969-xke", "quote": "a larger oval air intake" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Series 2 cars for the US and Canada ran twin Stromberg carburetors in place of the earlier three carburetors, on a 4,235 cc six quoted at 265 hp; no separate US output rating appears in the sources consulted.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercars-s2-roadster", "rm-1969-s2-fhc", "jec-club-s2"],
   "evidence": [
    { "ref": "supercars-s2-roadster", "quote": "Federal cars destined for the US and Canadian markets received twin Stromberg carburetors." },
    { "ref": "rm-1969-s2-fhc", "quote": "the shift to a pair of carburetors in place of the earlier triple-carb arrangement" },
    { "ref": "rm-1969-s2-fhc", "quote": "265 hp, 4,235 cc 4.2-liter DOHC inline six-cylinder engine" },
    { "ref": "jec-club-s2", "quote": "4.2 L XK I6 – 265 bhp, 198 kW, 384 N⋅m" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Series 2 brakes became larger Girling discs with three-piston front and two-piston rear calipers, reclining seats with adjustable headrests became standard, and Supercars.net gives a Series 2 roadster curb weight of 2,900 lb, a single-source figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["rm-1969-s2-fhc", "supercars-s2-roadster"],
   "evidence": [
    { "ref": "rm-1969-s2-fhc", "quote": "larger Girling disc brakes utilizing three-piston calipers at the front and two-piston units at the rear" },
    { "ref": "supercars-s2-roadster", "quote": "1317 kg / 2900 lbs" }
   ]
  },
  {
   "section": "production",
   "claimText": "The Jaguar Enthusiasts Club gives 18,809 Series 2 cars built from 1968 to 1971: 8,628 roadsters, 4,855 two-seat coupes and 5,326 2+2 coupes; no source consulted separates US deliveries.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["jec-club-s2"],
   "evidence": [
    { "ref": "jec-club-s2", "quote": "Produced: 18809" },
    { "ref": "jec-club-s2", "quote": "Series 2 4.2 (OTS) Production: 8,628" },
    { "ref": "jec-club-s2", "quote": "Series 2 4.2 (FHC) Production: 4,855" },
    { "ref": "jec-club-s2", "quote": "Series 2 4.2 (2+2) Production: 5,326" }
   ]
  },
  {
   "section": "production",
   "claimText": "Series 2 roadster counts differ by one car: 8,628 per the Jaguar Enthusiasts Club against 8,627 per Supercars.net, and right-hand-drive roadsters number 776 per Jaguar Heritage against 775 per Supercars.net.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["jec-club-s2", "supercars-s2-roadster", "jaguar-heritage-s2-ots"],
   "conflictNote": "The Jaguar Enthusiasts Club page states 8,628 Series 2 roadsters; Supercars.net states 8,627 with 775 in right-hand drive; a Jaguar Heritage vehicle record refers to 776 right-hand-drive roadsters built between August 1968 and August 1970. No source consulted here explains either one-car difference, and the conflict is unresolved.",
   "evidence": [
    { "ref": "jec-club-s2", "quote": "Series 2 4.2 (OTS) Production: 8,628" },
    { "ref": "supercars-s2-roadster", "quote": "Total production of Series II roadsters was 8,627 cars with just 775 made in right hand drive." },
    { "ref": "jaguar-heritage-s2-ots", "quote": "the 406th of 776 open two-seaters with right-hand drive built between August 1968 and August 1970." }
   ]
  },
  {
   "section": "production",
   "claimText": "The Jaguar Enthusiasts Club gives 15,287 Series 3 cars, 7,990 roadsters and 7,297 2+2 coupes, and the JEC chassis table agrees, listing 1,871 right-hand-drive and 6,119 left-hand-drive roadsters and 2,115 right-hand-drive and 5,182 left-hand-drive 2+2 coupes; the left-hand-drive figures cover all such markets, not only the US.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["jec-club-s3", "jec-s3", "scm-1973-coupe"],
   "evidence": [
    { "ref": "jec-club-s3", "quote": "Produced: 15287" },
    { "ref": "jec-club-s3", "quote": "Series 3 (OTS) / Production: 7,990" },
    { "ref": "jec-club-s3", "quote": "Series 3 (2+2) / Production: 7,297" },
    { "ref": "jec-s3", "quote": "1871" },
    { "ref": "jec-s3", "quote": "6119" },
    { "ref": "jec-s3", "quote": "2115" },
    { "ref": "jec-s3", "quote": "5182" },
    { "ref": "scm-1973-coupe", "quote": "Number Produced: 7,297" }
   ]
  },
  {
   "section": "production",
   "claimText": "Series 3 2+2 coupe production is given as 7,297 by the Jaguar Enthusiasts Club, Sports Car Market and the JEC chassis table, and as 7,299 by Supercars.net.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["jec-club-s3", "scm-1973-coupe", "jec-s3", "supercars-s3-22"],
   "conflictNote": "The Jaguar Enthusiasts Club page and Sports Car Market state 7,297 Series 3 coupes, which matches the sum of the JEC table's 2,115 right-hand-drive and 5,182 left-hand-drive 2+2 cars. Supercars.net states 7,299. No source consulted here explains the two-car difference; it is unresolved.",
   "evidence": [
    { "ref": "jec-club-s3", "quote": "Series 3 (2+2) / Production: 7,297" },
    { "ref": "scm-1973-coupe", "quote": "Number Produced: 7,297" },
    { "ref": "jec-s3", "quote": "2115" },
    { "ref": "jec-s3", "quote": "5182" },
    { "ref": "supercars-s3-22", "quote": "Production of the Series III coupe reached 7,299 cars." }
   ]
  },
  {
   "section": "production",
   "claimText": "The Series 3 arrived in 1971; the 2+2 went out of production in 1973 and the roadster continued to 1974, the final year of the regular-production E-Type roadster.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["jec-s3", "rm-1974-s3-roadster", "scm-1973-coupe"],
   "evidence": [
    { "ref": "jec-s3", "quote": "The former went out of production in 1973 while the roadster soldiered on until 1974" },
    { "ref": "rm-1974-s3-roadster", "quote": "The final year of the final regular-production E-Type Roadster" },
    { "ref": "scm-1973-coupe", "quote": "the SIII coupe was spared the indignity of the federally mandated \"Enersorb\" rubber bumper overriders for 1974" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Series 3 V12 displaces 5,343 cc and uses four Stromberg carburetors; the Jaguar Enthusiasts Club and RM Sotheby's rate it at 272 hp, with the JEC table giving 5,850 rpm, while Supercars.net prints 314 hp at 6,200 rpm.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["jec-s3", "jec-club-s3", "rm-1974-s3-roadster", "supercars-s3-22"],
   "evidence": [
    { "ref": "jec-s3", "quote": "5343" },
    { "ref": "jec-s3", "quote": "4x Stromberg carbs" },
    { "ref": "jec-s3", "quote": "5850" },
    { "ref": "jec-club-s3", "quote": "5.3 L Jaguar V12 – 272 bhp, 203 kW" },
    { "ref": "rm-1974-s3-roadster", "quote": "Rated at 272 horsepower" },
    { "ref": "supercars-s3-22", "quote": "power | 234.1 kw / 314 bhp @ 6200 rpm" },
    { "ref": "supercars-s3-22", "quote": "It was an all-new sohc V12 utilizing four Stromberg carburetors." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Series 3 V12 torque is given as 304 lb-ft at 5,600 rpm in the JEC table and as 349 lb-ft at 3,800 rpm by Supercars.net.",
   "confidence": "low",
   "status": "disputed",
   "sourceRefs": ["jec-s3", "supercars-s3-22"],
   "conflictNote": "The jec.org.uk table gives 304 lb-ft at 5,600 rpm; the Supercars.net specification table gives 349 lb-ft at 3,800 rpm. Neither states its rating basis, and no other source consulted here gives a torque figure, so the figure is unresolved.",
   "evidence": [
    { "ref": "jec-s3", "quote": "304" },
    { "ref": "jec-s3", "quote": "5600" },
    { "ref": "supercars-s3-22", "quote": "torque | 473.2 nm / 349 ft lbs @ 3800 rpm" }
   ]
  },
  {
   "section": "specs",
   "claimText": "On the Series 3 the roadster adopted the longer wheelbase of the 2+2, which RM Sotheby's links to US buyers wanting more interior room; the wheelbase is 105 in (2,667 mm) for both bodies, and Supercars.net prints it as 104.7 in.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["rm-1974-s3-roadster", "jec-club-s3", "jec-s3", "supercars-s3-22"],
   "evidence": [
    { "ref": "rm-1974-s3-roadster", "quote": "the roadster adopted the longer wheelbase of the 2+2" },
    { "ref": "rm-1974-s3-roadster", "quote": "Demand from United States customers, who loved the six-cylinder sports car but wanted more interior room" },
    { "ref": "jec-club-s3", "quote": "2,667 mm / 105 in (OTS, 2+2)" },
    { "ref": "jec-s3", "quote": "105" },
    { "ref": "supercars-s3-22", "quote": "2659 mm / 104.7 in" }
   ]
  },
  {
   "section": "history",
   "claimText": "A British magazine's January 1972 test, Motor Sport's, recorded 143 mph as geared, noted that federal tire-pressure rules held US and Canadian cars to 130 mph, timed the standing quarter mile at 14.5 seconds and 80-100 mph in top gear at 7 seconds, and found the car 22 percent heavier than the 1961 E-Type; it is a single British source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["motorsport-1972-v12"],
   "evidence": [
    { "ref": "motorsport-1972-v12", "quote": "the car as geared is good for 143 m.p.h. in top." },
    { "ref": "motorsport-1972-v12", "quote": "in America and Canada the tyre pressures required by Federal Regulations restrict top speed to 130 m.p.h." },
    { "ref": "motorsport-1972-v12", "quote": "14 1/2 sec. to devour a standing-start quarter-mile" },
    { "ref": "motorsport-1972-v12", "quote": "now 22% heavier than the 1961 version" },
    { "ref": "motorsport-1972-v12", "quote": "From 80 to 100 m.p.h. takes seven secs., for instance, without changing down." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Sports Car Market lists an original list price of $7,500 for a 1973 Series 3 coupe, and Supercars.net prints $7,599 on its 1971 Series 3 2+2 page; neither page states the market or the basis of its figure, and no US list price for the Series 2 was found.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["scm-1973-coupe", "supercars-s3-22"],
   "evidence": [
    { "ref": "scm-1973-coupe", "quote": "Original List Price: $7,500" },
    { "ref": "supercars-s3-22", "quote": "$ 7,599" }
   ]
  },
  {
   "section": "problems",
   "claimText": "On the V12 the factory routed a main wiring harness and the ignition amplifier down the center of the engine valley, and later offered a kit moving the amplifier to the top of the radiator.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["scm-1973-coupe", "motorsport-1972-v12"],
   "evidence": [
    { "ref": "scm-1973-coupe", "quote": "route a main wiring harness and the ignition amplifier down the center of the engine galley" },
    { "ref": "scm-1973-coupe", "quote": "the factory later offered a kit that moved the amp unit to the top of the radiator" },
    { "ref": "motorsport-1972-v12", "quote": "Lucas Opus transistorised ignition" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's market benchmark is $75,401 for the Series 3 roadster and $45,675 for the Series 3 coupe, and every Series 3 is a V12.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-s3"],
   "evidence": [
    { "ref": "classic-s3", "quote": "CMB (CLASSIC.COM Market Benchmark) $75,401" },
    { "ref": "classic-s3", "quote": "CMB (CLASSIC.COM Market Benchmark) $45,675" },
    { "ref": "classic-s3", "quote": "exclusively equipped with the Jaguar 5.3L V12 engine" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's Series 2 benchmark is $59,749, on a page that shows no snapshot date, with a 1969 roadster sold for $70,500 on May 17, 2026 and a 1970 roadster project for $11,777 on May 13, 2026.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-s2"],
   "evidence": [
    { "ref": "classic-s2", "quote": "$59,749" },
    { "ref": "classic-s2", "quote": "1969 Jaguar E-Type Roadster" },
    { "ref": "classic-s2", "quote": "$70,500" },
    { "ref": "classic-s2", "quote": "May 17, 2026" },
    { "ref": "classic-s2", "quote": "1970 Jaguar E-Type Roadster" },
    { "ref": "classic-s2", "quote": "$11,777" },
    { "ref": "classic-s2", "quote": "May 13, 2026" }
   ]
  },
  {
   "section": "market",
   "claimText": "RM Sotheby's sold a 1974 Series 3 V12 roadster with under 7,400 miles, believed original, for $168,000 at Monterey in 2021; the lot page does not say whether this includes buyer's premium.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["rm-1974-s3-roadster"],
   "evidence": [
    { "ref": "rm-1974-s3-roadster", "quote": "$168,000 USD | Sold" },
    { "ref": "rm-1974-s3-roadster", "quote": "Showing less than 7,400 miles at time of cataloguing, believed to be original." }
   ]
  },
  {
   "section": "market",
   "claimText": "RM Sotheby's sold a restored 1969 Series 2 coupe with about 53,000 miles from new for $55,000 at its Monterey 2011 sale; the lot page does not say whether this includes buyer's premium.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["rm-1969-s2-fhc"],
   "evidence": [
    { "ref": "rm-1969-s2-fhc", "quote": "$55,000 USD | Sold" },
    { "ref": "rm-1969-s2-fhc", "quote": "Only two previous owners and approximately 53,000 miles from new" }
   ]
  }
 ]
};
