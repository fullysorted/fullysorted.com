/**
 * Researched model draft - Toyota Supra A70 (Mk3), US market, 1986-1992 model years.
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedSupraA70 = {
 "slug": "toyota/supra-a70",
 "make": "Toyota",
 "model": "Supra",
 "generation": "A70 (Mk3)",
 "generationCode": "A70",
 "trim": null,
 "yearStart": 1986,
 "yearEnd": 1992,
 "bodyStyles": [
  "2-door hatchback coupe with fixed steel roof",
  "2-door hatchback coupe with lift-off one-piece Sport Roof (targa type), optional from the 1987 model year"
 ],
 "engines": [
  "3.0-liter 7M-GE DOHC inline six, naturally aspirated, 200 hp at 6,000 rpm; torque given as 196 lb-ft by Consumer Guide and 185 lb-ft at 4,800 rpm by Hagerty (1986.5-1992)",
  "3.0-liter 7M-GTE DOHC inline six, turbocharged and intercooled, 230 hp at 5,600 rpm and 246 lb-ft at 4,000 rpm (1987-1988 Turbo)",
  "3.0-liter 7M-GTE, revised rating of 232 hp and 254 lb-ft per Consumer Guide (1989-1992 Turbo)"
 ],
 "productionTotal": null,
 "productionNotes": "Toyota's own US chronology gives no A70 production or sales figures. The two numbers found in this research do not quite agree. Consumer Guide, in a 2021 retrospective excerpted from Collectible Automobile, states that Toyota sold nearly 109,000 third-generation Supras in the United States. Hagerty's A70 buyer's guide gives a figure for each calendar year: 34,832 in 1986, 29,907 in 1987, 19,596 in 1988, 14,544 in 1989, 6,419 in 1990, 3,623 in 1991 and 1,193 in 1992. Added together those make 110,114, about 1,100 more than Consumer Guide's total. Hagerty's wording also shifts between sales (1986, 1987, 1990 to 1992) and production (1988 and 1989), and the article does not say which market its figures cover. Consumer Guide records that the previous A60 Celica Supra continued into early 1986, and Hagerty's 1986 figure does not say whether those cars are included, which could account for some or all of the gap. For those reasons productionTotal is null. Nobody consulted breaks the US total into Turbo and non-turbo cars, manual and automatic, or Sport Roof and fixed-roof cars, so no variant count is given anywhere on this page. The one variant figure with a source is for a car that was not sold here: The Drive reports that the Turbo A was one of 500 cars built for FIA Group A homologation and sold only in Japan. US price new: Consumer Guide gives an estimated 1986 starting price around $18,000, a 1987 Turbo starting price of $22,260 and a 1989 Turbo base price of $25,450; Hagerty gives $23,500 for a 1987 Turbo with the automatic. No dealer price sheet was found, and no price is documented here for the 1990 to 1992 cars. The period press category rests on Consumer Guide's own test and its report of a Car and Driver figure, a June 1987 Auto Pacific technical piece, and an AutoTech July 1988 test read through an owner-forum repost; the original Car and Driver and Motor Trend archive pages were not fetched.",
 "notableTrims": [
  {
   "name": "Supra, 7M-GE non-turbo (1986.5-1992)",
   "note": "The launch car and the only engine for the first half-year: a 3.0-liter DOHC six at 200 hp. classic.com tracks the base model for 1986 to 1991 model years and benchmarks it below the Turbo."
  },
  {
   "name": "Supra Turbo, 1987-1988 (230 hp)",
   "note": "Turbocharged and intercooled 7M-GTE at 230 hp and 246 lb-ft. The 1987 Turbo came with the Sport Package as standard, which was optional on the base car."
  },
  {
   "name": "Sport Roof cars",
   "note": "A lift-off one-piece steel targa panel held by four bolts and stowable in the cargo area, optional from 1987. From 1991 Hagerty records it as a Turbo-only option."
  },
  {
   "name": "Supra Turbo, 1989-1992 (232 hp)",
   "note": "The facelifted car with new turn indicators, updated mirrors and fog lamps, and per Consumer Guide a rating of 232 hp and 254 lb-ft. Car and Driver's 1989 Turbo reached 60 mph in 6.2 seconds."
  },
  {
   "name": "Late cars, 1991-1992",
   "note": "Hagerty's figures put 1991 at 3,623 cars and 1992 at 1,193, the two smallest years of the run."
  },
  {
   "name": "Supra 3.0GT Turbo A (Japan only)",
   "note": "Not a US car. One of 500 built for FIA Group A homologation, rated at 265 hp per The Drive, and sold only in Japan."
  }
 ],
 "specs": {
  "layout": "Front-engine, rear-wheel drive",
  "chassis": "A70 platform, separate from the Celica; four-wheel disc brakes and independent suspension per Toyota's chronology",
  "engine": "3.0-liter DOHC inline six: 7M-GE naturally aspirated, or 7M-GTE turbocharged and intercooled (Turbo, from 1987)",
  "power": "7M-GE 200 hp at 6,000 rpm; 7M-GTE 230 hp at 5,600 rpm for 1987, 232 hp from 1989 per Consumer Guide",
  "torque": "7M-GE 196 lb-ft (Consumer Guide) or 185 lb-ft at 4,800 rpm (Hagerty), unresolved; 7M-GTE 246 lb-ft at 4,000 rpm for 1987, 254 lb-ft from 1989 per Consumer Guide",
  "transmission": "Five-speed manual or four-speed automatic, both listed by the EPA for the 1986 3.0-liter car",
  "weight": "Nearly 3,500 lb curb weight for the 1986 car per Consumer Guide, almost 500 lb more than the A60; single source",
  "acceleration": "0-60 mph in eight seconds for the 1986 car (Consumer Guide); 6.2 seconds for a 1989 Turbo (Car and Driver, as reported by Consumer Guide); 7.44 seconds for a stock 1988 Turbo five-speed (AutoTech, July 1988)",
  "quarter_mile": "15.80 seconds at 89.40 mph, stock 1988 Turbo five-speed, AutoTech July 1988",
  "fuel": "Premium gasoline for both 1986 3.0-liter configurations per the EPA",
  "roof": "Optional lift-off one-piece steel Sport Roof from 1987, four bolts, stows in the cargo area; Turbo-only from 1991 per Hagerty",
  "us_price_new": "About $18,000 estimated for 1986 (Consumer Guide); 1987 Turbo $22,260 starting (Consumer Guide), $23,500 with automatic (Hagerty); 1989 Turbo $25,450 (Consumer Guide)",
  "us_model_years": "1986.5 through 1992; replaced for 1993",
  "us_sales": "Nearly 109,000 per Consumer Guide; Hagerty's yearly figures add to 110,114; unresolved"
 },
 "summary": "The A70 is the first Supra that was not a Celica. Toyota's own chronology calls the 1986 1/2 car the moment the Supra was finally given its own identity, built around a 3.0-liter DOHC inline six, the 7M-GE, at 200 hp. For 1987 Toyota added the turbocharged and intercooled 7M-GTE at 230 hp and 246 lb-ft, along with an optional Sport Roof, a lift-off one-piece steel panel held by four bolts. The 1989 update brought new turn indicators, updated mirrors and fog lamps, and Consumer Guide records the Turbo at 232 hp from that year. Sales fell from 34,832 in 1986 to 1,193 in 1992 by Hagerty's count; Consumer Guide puts the US total at nearly 109,000, and the two do not reconcile exactly. The engine's reputation rests on blown head gaskets, and the cause depends on the source: Hagerty blames head studs under-torqued at the factory, while owner forums argue between the torque specification and the gasket itself. As of December 2026 classic.com's Turbo market page shows a benchmark of $24,576.",
 "history": "## A Supra of its own\n\nBefore this car the Supra was a version of the Celica, and the A60 Celica Supra was still on sale in early 1986. Consumer Guide's account is that in 1986 the two cars went separate ways. Toyota's own US chronology describes the 1986 1/2 car as the point at which the Supra was finally given its own identity, no longer part of the Celica range, and equipped with a 3.0-liter DOHC engine. classic.com's summary puts it more bluntly: the A70 was no longer related at all to the contemporary Celica. The engine was the 7M-GE inline six, rated at 200 hp. Torque is where the published figures part company: Consumer Guide gives 196 lb-ft, Hagerty gives 185 lb-ft at 4,800 rpm, and neither explains the other. The new car was heavier than the one it replaced. Consumer Guide put curb weight at nearly 3,500 lb, almost 500 lb more than the old model, and its own test recorded 0-60 mph in eight seconds, which it called unimpressive. The 1986 car's starting price was estimated at around $18,000.\n\n## The Turbo and the Sport Roof, 1987\n\nIn 1987 Toyota added a turbocharged model to the line, the 7M-GTE, turbocharged and intercooled, at 230 hp at 5,600 rpm and 246 lb-ft at 4,000 rpm. A June 1987 technical piece in Auto Pacific described the torque curve as relatively flat from just under 2,000 rpm to that 4,000 rpm peak. The 1987 Turbo came with the Sport Package as standard, an option on the base car, and Consumer Guide gives its starting price as $22,260; Hagerty records a 1987 Turbo with the automatic at $23,500. The same year Toyota made the targa-type Sport Roof optional. It is a one-piece steel panel held by four bolts that stows in the cargo area, and Consumer Guide compares it in concept to the removable roof section of the contemporary Corvette.\n\n## What the period tests found\n\nThe Turbo's published acceleration figures spread widely. AutoTech, in July 1988, ran a stock 1988 Turbo five-speed priced as tested at $25,157 to 60 mph in 7.44 seconds and through the quarter mile in 15.80 seconds at 89.40 mph. Consumer Guide reports that Car and Driver's 1989 Turbo reached 60 mph in 6.2 seconds, two tenths quicker than the magazine's 1987 Turbo tester. AutoTech ran its stock car against modified Supra Turbos with aftermarket turbo upgrades in the same test.\n\n## The 1989 update and the long fade\n\nFor 1989 the Supra was tweaked and its exterior touched up: new turn indicators, updated side mirrors and fog lamps. Consumer Guide records the Turbo's rating rising by a couple of horsepower to 232, with torque at 254 lb-ft, and a 1989 Turbo base price of $25,450. Sales had already turned. Hagerty's yearly figures run 34,832 for 1986, which it calls the second best sales year in the Supra's history, then 29,907, 19,596 and 14,544, before 6,419 in 1990. For 1991 the Sport Roof became a Turbo-only option. Hagerty counts 3,623 cars for 1991 and 1,193 for 1992, the last year of A70 production.\n\n## The Turbo A and the end of the line\n\nOne A70 variant was never sold here. The Turbo A was one of 500 cars built to satisfy FIA Group A homologation rules, rated at 265 hp and sold only in Japan, according to The Drive. The next change came for 1993, when Toyota's chronology says the Supra entered the realm of supercars; that A80 car has its own page.",
 "marketNotes": "As of December 2026 classic.com's market page for the A70 Supra Turbo, covering model years 1987 to 1992, shows a market benchmark of $24,576, an average of $23,927 across a sales count of 73, and a top sale of $88,888. classic.com's own pages do not agree with one another: its A70 overview page and its 1987 Turbo page both show a Turbo benchmark of $22,922, and the overview gives the non-turbo base model $14,061 against $16,267 on the base model's own page. All four are classic.com's figures as retrieved in December 2026; which set is current is not resolved here. Recorded 2026 sales of manual 1987 Turbos on classic.com run wide. One sold at Mecum's Indianapolis auction in May 2026 for $66,000; classic.com gives no condition for it and does not say whether that figure includes buyer's premium. Bring a Trailer results listed on classic.com for manual 1987 Turbos include $21,250 in September 2026, $15,500 in June 2026 and $11,100 in April 2026; classic.com does not state whether those figures include buyer's premium. The results listed on classic.com's Base Model page include a 1989 car sold for $19,250 in May 2025. An older reference point: Barrett-Jackson's Scottsdale sale in January 2020 sold a 1989 Supra with a manual gearbox, classified as modified, for $14,300 as recorded by classic.com, which does not say whether that includes buyer's premium. Hagerty's buyer's guide also quotes values, but the article carries no date, so its figures are not used here.",
 "whatToLookFor": "The first split is Turbo or not. The Turbo runs the 7M-GTE with an intercooler, and the 1987 Turbo came with the Sport Package as standard, which Consumer Guide records as optional on the base car. Facelift cars from 1989 on carry new turn indicators, updated side mirrors and fog lamps, which date a body at a glance. The Sport Roof is a one-piece steel panel held by four bolts and stowed in the cargo area. From 1991 the Sport Roof was a Turbo-only option, so a 1991 or 1992 non-turbo with a targa panel does not match Hagerty's account of the factory option list. The head gasket is the other dividing line. Hagerty attributes the failures to head studs under-torqued at the factory, and owner forums dispute whether the torque specification or the gasket itself is to blame. On Turbo cars, Hagerty notes that they run hot and that old wiring bears the brunt, and that a Code 52 knock sensor fault is almost never the sensor itself. By July 1988 AutoTech was testing modified Supra Turbos with aftermarket turbo upgrades against a stock car, and classic.com classifies a 1989 Supra sold at Barrett-Jackson in January 2020 as modified. The Turbo A was sold only in Japan.",
 "commonProblems": "The blown head gasket is the A70's reputation, and the explanation depends on the source. Hagerty's buyer's guide calls it the dreaded BHG and attributes it to incorrect assembly at the factory, specifically head studs under-torqued by 20 to 30 lb-ft. On the Supramania owner forum, a thread quoting Toyota service manuals gives the 7M head bolt torque specification as 52 to 58 lb-ft, notes that many owners believe that number was a mistake in the original literature, and records other posters blaming a change away from asbestos-based gaskets. A second thread splits the same way: one poster argues the stock 58 lb-ft is not enough to reach elastic tension in the stock bolt, another that the fault is the gasket and the engine design, not the torque, and a third reports that a later car failed just as an earlier one would. No source consulted cites a Toyota service bulletin that settles it, and the forum material is owner testimony, not engineering data. Beyond the head gasket, Hagerty lists heat as the Turbo's other enemy, with old wiring bearing the brunt, a Code 52 knock sensor fault that owners say is almost never the sensor, and further items in the high-pressure power steering hose, the speedometer cable and the heater control valve. No US repair costs from a fetched US specialist are quoted here; none was found for this research.",
 "valueTrajectory": "A 1987 Turbo with the automatic listed at $23,500, which Hagerty puts at about $66,373 in 2024 dollars, and Consumer Guide gives the 1987 Turbo's starting price as $22,260. As of December 2026 classic.com's Turbo market page puts the benchmark at $24,576, close to the nominal 1987 price and well under the inflation-adjusted one. The spread around that figure is wide. A manual 1987 Turbo sold at Mecum Indianapolis in May 2026 for $66,000, roughly the inflation-adjusted sticker, while Bring a Trailer results for the same year on classic.com ran from $11,100 in April 2026 to $21,250 in September 2026. The top recorded sale on classic.com's Turbo page is $88,888. The non-turbo cars sit lower, with classic.com's base model page showing a benchmark of $16,267. What separates the top from the middle in the recorded sales is not documented by the sources, which give little condition detail. The 1991 and 1992 cars, the two smallest years by Hagerty's count, have no separate market figure in the sources consulted.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "toyota-chronology",
   "title": "Series Chronology",
   "url": "https://pressroom.toyota.com/supra-chronology/",
   "publisher": "Toyota Motor North America (Toyota Pressroom)",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Toyota's US Supra chronology: 1986 1/2 Supra given its own identity, no longer part of the Celica range, 3.0-liter DOHC engine; Turbo added in 1987; optional targa-type Sport Roof for 1987; next major change in 1993. No outputs, prices or production figures for the A70."
  },
  {
   "ref": "epa-1986",
   "title": "1986 Toyota Supra",
   "url": "https://www.fueleconomy.gov/feg/bymodel/1986_Toyota_Supra.shtml",
   "publisher": "US Department of Energy and EPA (fueleconomy.gov)",
   "sourceType": "government",
   "reliability": "high",
   "notes": "US federal record of the 1986 Supra: two 6-cylinder 3.0-liter configurations, 4-speed automatic and 5-speed manual, both on premium gasoline. Confirms the 3.0-liter car as a US 1986 model."
  },
  {
   "ref": "cg-cheap-wheels",
   "title": "Cheap Wheels: 1986-1992 Toyota Supra",
   "url": "https://blog.consumerguide.com/cheap-wheels-1986-1992-toyota-supra/",
   "publisher": "Consumer Guide Automotive (Tom Appel, May 2021, excerpted from Collectible Automobile)",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US retrospective: A60 Celica Supra continued into early 1986; 7M-GE 200 hp and 196 lb-ft; 1987 Turbo 230 hp and 246 lb-ft, $22,260 starting, Sport Package standard; 1989 Turbo 232 hp and 254 lb-ft, $25,450; curb weight nearly 3,500 lb; Consumer Guide 0-60 eight seconds and estimated 1986 price around $18,000; Car and Driver 1989 Turbo 6.2 seconds; nearly 109,000 sold in the US."
  },
  {
   "ref": "hagerty-buyers-guide",
   "title": "Your handy 1986-93 Toyota Supra (A70) buyer's guide",
   "url": "https://www.hagerty.com/media/?p=154833",
   "publisher": "Hagerty Media",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Undated, unbylined buyer's guide: 7M-GE 200 hp at 6,000 rpm and 185 lb-ft at 4,800 rpm; 7M-GTE 230 hp at 5,600 and 246 lb-ft at 4,000; yearly sales or production 1986-1992 (34,832 to 1,193); 1989 cosmetic changes; Sport Roof steel, four bolts, Turbo-only from 1991; blown head gasket attributed to under-torqued head studs; Code 52 and wiring heat. Its value figures are undated and not used."
  },
  {
   "ref": "hagerty-fps-1987",
   "title": "Final Parking Space: 1987 Toyota Supra Turbo",
   "url": "https://hagerty.com/media/?p=411089",
   "publisher": "Hagerty Media (Murilee Martin)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "1987 Supra Turbo with automatic: MSRP $23,500, about $66,373 in 2024 dollars; rated at 230 hp and 246 lb-ft for 1987."
  },
  {
   "ref": "autopacific-1987",
   "title": "1987 Technical Highlights",
   "url": "https://gregraven.org/articles/198706-tech-highlights",
   "publisher": "Greg Raven, originally Auto Pacific magazine, June 1987",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Period US technical piece on the 1987 Supra Turbo: intercooled intake path; torque curve relatively flat from just under 2,000 rpm to the 4,000 rpm peak. No output figures."
  },
  {
   "ref": "supramania-period-tests",
   "title": "Collection of great mkiii performance articles",
   "url": "https://www.supramania.com/threads/collection-of-great-mkiii-performance-articles.1095",
   "publisher": "Supramania owner forum (repost of period magazine articles)",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Forum repost of AutoTech July 1988 test of a stock 1988 Supra Turbo five-speed: 0-60 mph 7.44 seconds, quarter mile 15.80 seconds at 89.40 mph, price as tested $25,157. Used only for that period test, identified as a repost."
  },
  {
   "ref": "thedrive-turbo-a",
   "title": "1988 Toyota Supra Turbo A Review: Driving the Ultimate MkIII Supra We Never Got",
   "url": "https://www.thedrive.com/new-cars/41657/1988-toyota-supra-turbo-a-review-driving-the-ultimate-mkiii-supra-we-never-got.md",
   "publisher": "The Drive (Victoria Scott, August 2021)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Turbo A: one of 500 built for FIA Group A homologation, rated at 265 hp, sold only in Japan; stock Turbo rated at 230 hp."
  },
  {
   "ref": "supramania-headbolt",
   "title": "Head bolt torques? legends/ facts/ history?",
   "url": "https://www.supramania.com/threads/head-bolt-torques-legends-facts-history.199912/",
   "publisher": "Supramania owner forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner thread quoting the service manual 7M head bolt torque of 52 to 58 ft-lb; posters dispute whether the figure is a literature error; one attributes failures to the move away from asbestos-based gaskets. Ownership testimony only."
  },
  {
   "ref": "supramania-bhg-9192",
   "title": "are 91's and 92's more resistent to blown headgaskets? BHG",
   "url": "https://supramania.com/threads/are-91s-and-92s-more-resistent-to-blown-headgaskets-bhg.62723",
   "publisher": "Supramania owner forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner thread split on head gasket cause: stock 58 lb-ft not enough for elastic tension in the stock bolt versus the gasket and engine design; later cars reported as failing too."
  },
  {
   "ref": "classic-turbo",
   "title": "Toyota Supra - Turbo - 3rd Gen (A70) Market",
   "url": "https://classic.com/m/toyota/supra/3rd-gen/turbo",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: CMB $24,576, average $23,927, sales count 73, top sale $88,888; model years 1987 to 1992; Turbo introduced for model year 1987."
  },
  {
   "ref": "classic-base",
   "title": "Toyota Supra - Base Model - 3rd Gen (A70) Market",
   "url": "https://classic.com/m/toyota/supra/3rd-gen/base-model",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: base model CMB $16,267; model years 1986 to 1991; listed results include a 1989 car sold for $19,250 on May 28, 2025."
  },
  {
   "ref": "classic-a70",
   "title": "Toyota Supra - 3rd Gen (A70) Market",
   "url": "https://www.classic.com/m/toyota/supra/3rd-gen",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Overview page: A70 no longer related at all to the contemporary Celica; replaced in the 1993 model year; sub-market benchmarks Turbo $22,922 and base model $14,061, which differ from the sub-market pages' own figures."
  },
  {
   "ref": "classic-turbo-1987",
   "title": "1987 Toyota Supra Turbo Market",
   "url": "https://www.classic.com/m/toyota/supra/3rd-gen/turbo/year-1987/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "1987 Turbo CMB $22,922; 2026 recorded sales, all manual: Mecum Indianapolis May 16, 2026 $66,000; Bring a Trailer Sep 10, 2026 $21,250, Jun 23, 2026 $15,500, Apr 28, 2026 $11,100."
  },
  {
   "ref": "classic-bj-2020-lot",
   "title": "Lot 409.1: 1989 TOYOTA SUPRA, Barrett-Jackson Scottsdale (2020)",
   "url": "https://www.classic.com/a/barrett-jackson-scottsdale-2020-ln1eLnB/lots/1989-toyota-supra-nmAQzOn/",
   "publisher": "classic.com (Barrett-Jackson result)",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Barrett-Jackson Scottsdale, January 2020, lot 409.1: 1989 Supra, manual, classified Modified, sold $14,300; buyer's premium not stated; turbo or non-turbo not stated."
  },
  {
   "ref": "bj-2020-lot-716",
   "title": "1987 Toyota Supra Turbo Targa, Lot 716.1",
   "url": "https://barrett-jackson.com/Archive/Event/Item/1987-TOYOTA-SUPRA-TURBO-TARGA-236294",
   "publisher": "Barrett-Jackson",
   "sourceType": "auction-house",
   "reliability": "high",
   "notes": "Scottsdale 2020 lot 716.1: all-original 1987 Supra Turbo Targa with 117 original miles, five-speed manual, factory removable targa top; status Sold, price not shown on the page."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "Toyota dates the A70 to the 1986 1/2 model, when the Supra was given its own identity separate from the Celica range with a 3.0-liter DOHC engine; the previous A60 Celica Supra continued into early 1986.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["toyota-chronology", "cg-cheap-wheels", "classic-a70"],
   "evidence": [
    { "ref": "toyota-chronology", "quote": "The next major change was 1986 1/2 when the Supra was finally given its own identity." },
    { "ref": "toyota-chronology", "quote": "No longer part of the Celica range, the 1986 1/2 Supra was equipped with a 3.0 liter DOHC engine" },
    { "ref": "cg-cheap-wheels", "quote": "The 1982-vintage \"A60\" Celica Supra continued into early '86, when it was replaced by the new \"A70\" third-generation model." },
    { "ref": "classic-a70", "quote": "The 3rd generation Toyota Supra (A70) was no longer related at all to the contemporary Celica" }
   ]
  },
  {
   "section": "history",
   "claimText": "Toyota added the turbocharged Supra for the 1987 model year, and the 1987 Turbo came with the Sport Package as standard, which was optional on the base car.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["toyota-chronology", "cg-cheap-wheels", "classic-turbo"],
   "evidence": [
    { "ref": "toyota-chronology", "quote": "In 1987, Toyota added a turbocharged model to the line" },
    { "ref": "cg-cheap-wheels", "quote": "The ’87 Supra Turbo came standard with the Sport Package that was optional on the base car." },
    { "ref": "classic-turbo", "quote": "The 3rd generation (A70 chassis) Toyota Supra Turbo, introduced for model year 1987," }
   ]
  },
  {
   "section": "history",
   "claimText": "An optional targa-type Sport Roof was offered from 1987: a lift-off one-piece steel panel held by four bolts that stows in the cargo compartment, compared by Consumer Guide to the Corvette's removable roof section.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["toyota-chronology", "hagerty-buyers-guide", "cg-cheap-wheels", "bj-2020-lot-716"],
   "evidence": [
    { "ref": "toyota-chronology", "quote": "The 1987 Supras were available with an optional targa-type Sport Roof for open-air driving." },
    { "ref": "hagerty-buyers-guide", "quote": "steel Targa-style top affixed by four bolts, stowable in the cargo compartment" },
    { "ref": "cg-cheap-wheels", "quote": "it was similar in concept to the contemporary Chevrolet Corvette’s removable roof section." },
    { "ref": "bj-2020-lot-716", "quote": "Equipped with Pearl White Paint, factory removable targa top and leather Interior." }
   ]
  },
  {
   "section": "history",
   "claimText": "For 1991 the Sport Roof became a Turbo-only option; this is single-sourced to Hagerty's buyer's guide.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-buyers-guide"],
   "evidence": [
    { "ref": "hagerty-buyers-guide", "quote": "the Sport Roof became optional on the Supra Turbo only." }
   ]
  },
  {
   "section": "history",
   "claimText": "For 1989 the Supra was tweaked and its exterior styling touched up, with new turn indicators, updated side mirrors and fog lamps.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["cg-cheap-wheels", "hagerty-buyers-guide"],
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "For 1989, the Supra was tweaked and exterior styling was touched up." },
    { "ref": "hagerty-buyers-guide", "quote": "new turn indicators, updated side mirrors, and fog lamps." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 7M-GE non-turbo engine is rated at 200 hp; Consumer Guide gives its torque as 196 lb-ft, while Hagerty gives 200 hp at 6,000 rpm and 185 lb-ft at 4,800 rpm.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["cg-cheap-wheels", "hagerty-buyers-guide"],
   "conflictNote": "Consumer Guide states 200 hp and 196 lb-ft for the 7M-GE. Hagerty states 200 hp at 6,000 rpm and 185 lb-ft at 4,800 rpm. The horsepower agrees; the torque figures differ by 11 lb-ft and neither source explains the other. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "It was rated at 200 horsepower and 196 pound-feet of torque." },
    { "ref": "hagerty-buyers-guide", "quote": "delivering 200 hp at 6000 rpm and 185 lb-ft of torque at 4800 rpm." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1987 Turbo's turbocharged and intercooled 7M-GTE was rated at 230 hp at 5,600 rpm and 246 lb-ft at 4,000 rpm, with a torque curve that Auto Pacific described as relatively flat from just under 2,000 rpm to the 4,000 rpm peak.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["cg-cheap-wheels", "hagerty-buyers-guide", "hagerty-fps-1987", "autopacific-1987", "thedrive-turbo-a"],
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "Its turbocharged and intercooled 7M-GTE variant of the six was rated at 230 horsepower and 246 pound-feet of torque." },
    { "ref": "hagerty-buyers-guide", "quote": "dialed the 7M-GTE's performance to 230 hp at 5600 rpm and 246 lb ft of torque at 4000 rpm." },
    { "ref": "hagerty-fps-1987", "quote": "it was rated at 230 horsepower and 246 pound-feet for 1987." },
    { "ref": "autopacific-1987", "quote": "the torque \"curve\" is relatively flat from just under 2,000 rpm to the 4,000 rpm torque peak." },
    { "ref": "thedrive-turbo-a", "quote": "The stock Turbo Supra was rated at 230 horsepower." }
   ]
  },
  {
   "section": "specs",
   "claimText": "From 1989 Consumer Guide records the Turbo at 232 hp and 254 lb-ft; no second source consulted gives the revised rating, so it is carried at medium confidence.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["cg-cheap-wheels"],
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "Horsepower was literally up a couple to 232, and torque was now set at 254 pound-feet." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide recorded 0-60 mph in eight seconds for the 1986 car and an estimated starting price around $18,000, and put its curb weight at nearly 3,500 lb, almost 500 lb more than the old model.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["cg-cheap-wheels"],
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "Also noted were an unimpressive 0-60-mph time of eight seconds and an estimated starting price around $18,000." },
    { "ref": "cg-cheap-wheels", "quote": "Curb weight was nearly 3500 pounds, which Consumer Guide® noted was almost 500 pounds more than the old model." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Published Turbo acceleration figures vary: Car and Driver's 1989 Turbo reached 60 mph in 6.2 seconds as reported by Consumer Guide, while AutoTech's July 1988 test of a stock 1988 Turbo five-speed, priced as tested at $25,157, recorded 7.44 seconds and a 15.80-second quarter mile at 89.40 mph.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["cg-cheap-wheels", "supramania-period-tests"],
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "Car and Driver reported the ’89 Supra Turbo could reach 60 mph from rest in 6.2 seconds" },
    { "ref": "supramania-period-tests", "quote": "two-way best 0-60-mph time of 7.44 seconds" },
    { "ref": "supramania-period-tests", "quote": "a quarter-mile time of 15.80 sec/89.40 mph" },
    { "ref": "supramania-period-tests", "quote": "Price (as tested) $25,157" }
   ]
  },
  {
   "section": "specs",
   "claimText": "US prices new: Consumer Guide gives the 1987 Turbo's starting price as $22,260 and a 1989 Turbo base price of $25,450, and Hagerty gives $23,500 for a 1987 Turbo with the automatic, about $66,373 in 2024 dollars.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["cg-cheap-wheels", "hagerty-fps-1987"],
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "The Turbo’s starting price was $22,260." },
    { "ref": "cg-cheap-wheels", "quote": "Base price had reached $25,450." },
    { "ref": "hagerty-fps-1987", "quote": "The MSRP for this car with automatic transmission was $23,500, or about $66,373 in 2024 dollars." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The EPA lists two 1986 Supra configurations, both a 6-cylinder 3.0-liter engine on premium gasoline, one with a 4-speed automatic and one with a 5-speed manual.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["epa-1986"],
   "evidence": [
    { "ref": "epa-1986", "quote": "1986 Toyota Supra 6 cyl, 3.0 L, Automatic 4-spd" },
    { "ref": "epa-1986", "quote": "1986 Toyota Supra 6 cyl, 3.0 L, Manual 5-spd" }
   ]
  },
  {
   "section": "production",
   "claimText": "Consumer Guide states that Toyota sold nearly 109,000 third-generation Supras in the United States, while Hagerty's yearly figures (34,832, 29,907, 19,596, 14,544, 6,419, 3,623 and 1,193 for 1986 through 1992) add to 110,114.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["cg-cheap-wheels", "hagerty-buyers-guide"],
   "computed": ["110,114"],
   "conflictNote": "Consumer Guide states nearly 109,000 A70 Supras sold in the US. Hagerty's per-year figures sum to 110,114, and Hagerty describes some years as sales and others as production without naming the market. Consumer Guide notes the A60 Celica Supra was still on sale in early 1986, and Hagerty does not say whether its 1986 figure includes those cars. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "cg-cheap-wheels", "quote": "In total, Toyota sold nearly 109,000 gen-three Supras in the United States." },
    { "ref": "hagerty-buyers-guide", "quote": "Toyota sold 34,832 Supras in 1986, the second best year of sales in the car’s entire history." },
    { "ref": "hagerty-buyers-guide", "quote": "Sales in 1987 remained strong, at 29,907 units." },
    { "ref": "hagerty-buyers-guide", "quote": "Toyota produced 19,596 Supras for 1988." },
    { "ref": "hagerty-buyers-guide", "quote": "In 1989, Toyota produced 14,544 Supras." },
    { "ref": "hagerty-buyers-guide", "quote": "For 1990, Toyota sold 6,419 Supras, a free fall of almost 56 percent." },
    { "ref": "hagerty-buyers-guide", "quote": "Sales dipped by almost half again, to 3623 cars in 1991." },
    { "ref": "hagerty-buyers-guide", "quote": "This last year of A70 production, sales dropped by more than two thirds to 1193." }
   ]
  },
  {
   "section": "production",
   "claimText": "The Turbo A was one of 500 cars built for FIA Group A homologation, rated at 265 hp and sold only in Japan; it was not a US model.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["thedrive-turbo-a"],
   "evidence": [
    { "ref": "thedrive-turbo-a", "quote": "it is one of 500 cars built to satisfy the FIA’s Group A homologation requirements." },
    { "ref": "thedrive-turbo-a", "quote": "the changes of the Turbo A put it at a rated 265 hp" },
    { "ref": "thedrive-turbo-a", "quote": "sold only in Japan." }
   ]
  },
  {
   "section": "history",
   "claimText": "The A70 was replaced for the 1993 model year, when Toyota's chronology says the Supra entered the realm of supercars.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["toyota-chronology", "classic-a70"],
   "evidence": [
    { "ref": "toyota-chronology", "quote": "the next major change occurred in 1993, when the Supra entered the realm of 'supercars.'" },
    { "ref": "classic-a70", "quote": "This generation was replaced in the 1993 model year" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Hagerty attributes the A70's blown head gaskets to incorrect assembly at the factory, specifically head studs under-torqued by 20 to 30 lb-ft.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-buyers-guide"],
   "evidence": [
    { "ref": "hagerty-buyers-guide", "quote": "The bigger deal is the dreaded “BHG” or blown head gasket." },
    { "ref": "hagerty-buyers-guide", "quote": "incorrect assembly at the factory, specifically under-torquing the head studs by a factor of 20 to 30 lb-ft." }
   ]
  },
  {
   "section": "problems",
   "claimText": "The cause of 7M head gasket failures is disputed among owners: a forum thread quotes the service manual head bolt torque as 52 to 58 lb-ft and records owners calling that figure a mistake, while others blame the gasket material or the engine design rather than the torque.",
   "confidence": "low",
   "status": "disputed",
   "sourceRefs": ["supramania-headbolt", "supramania-bhg-9192", "hagerty-buyers-guide"],
   "conflictNote": "Hagerty attributes the failures to head studs under-torqued at the factory. On the Supramania forum, some owners argue the service manual's 52 to 58 ft-lb specification is too low to tension the stock bolt, others that the fault is the gasket and engine design, and one that the change away from asbestos-based gaskets caused it. These are owner opinions; no Toyota bulletin was found. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "supramania-headbolt", "quote": "Toyota service manuals say that the 7M engines head bolt torque specification is 52 to 58 ft. lbs." },
    { "ref": "supramania-headbolt", "quote": "I know many insist that number is wrong, that a mistake was made in the original literature." },
    { "ref": "supramania-headbolt", "quote": "It was a change from Asbestos based HG's that caused all the issues." },
    { "ref": "supramania-bhg-9192", "quote": "The stock 58ft-lb torque is not enough to reach elastic tension with the stock bolt." },
    { "ref": "supramania-bhg-9192", "quote": "The fault is not the torque, its the HG itself and the design of the engine." },
    { "ref": "hagerty-buyers-guide", "quote": "incorrect assembly at the factory, specifically under-torquing the head studs by a factor of 20 to 30 lb-ft." }
   ]
  },
  {
   "section": "problems",
   "claimText": "Hagerty reports that Turbo cars run hot with old wiring bearing the brunt, and that a Code 52 knock sensor fault is, by owner consensus, almost never the sensor itself.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-buyers-guide"],
   "evidence": [
    { "ref": "hagerty-buyers-guide", "quote": "turbo cars especially run hot, and 30-year-old wiring tends to bear the brunt." },
    { "ref": "hagerty-buyers-guide", "quote": "Engine knock sensors will throw Code 52, and the consensus among Supra owners is that it’s almost never the sensor." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's A70 Turbo market page (model years 1987 to 1992) shows a benchmark of $24,576, an average of $23,927, a sales count of 73 and a top sale of $88,888, while its A70 overview and 1987 Turbo pages show a Turbo benchmark of $22,922.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["classic-turbo", "classic-a70", "classic-turbo-1987"],
   "conflictNote": "classic.com's Turbo market page shows a CMB of $24,576. classic.com's A70 overview page lists the Turbo sub-market at $22,922, and its 1987 Turbo page shows $22,922. Both are classic.com's own figures as retrieved; which is current is not resolved here.",
   "evidence": [
    { "ref": "classic-turbo", "quote": "CMB $24,576" },
    { "ref": "classic-turbo", "quote": "Avg $23,927" },
    { "ref": "classic-turbo", "quote": "Sales Count 73" },
    { "ref": "classic-turbo", "quote": "Top Sale $88,888" },
    { "ref": "classic-a70", "quote": "CMB $22,922" },
    { "ref": "classic-turbo-1987", "quote": "$22,922" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's base model page (model years 1986 to 1991) shows a benchmark of $16,267 against $14,061 on its A70 overview page, and lists a 1989 car sold for $19,250 in May 2025.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["classic-base", "classic-a70"],
   "conflictNote": "classic.com's base model page shows a CMB of $16,267; its A70 overview page lists the base model sub-market at $14,061. Both are classic.com's figures as retrieved; not resolved here.",
   "evidence": [
    { "ref": "classic-base", "quote": "CMB $16,267" },
    { "ref": "classic-base", "quote": "Sold $19,250" },
    { "ref": "classic-a70", "quote": "CMB $14,061" }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com records 2026 sales of manual 1987 Supra Turbos at $66,000 at Mecum Indianapolis in May 2026, and on Bring a Trailer at $21,250 in September 2026, $15,500 in June 2026 and $11,100 in April 2026; classic.com does not state condition or whether buyer's premium is included.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-turbo-1987"],
   "evidence": [
    { "ref": "classic-turbo-1987", "quote": "$66,000" },
    { "ref": "classic-turbo-1987", "quote": "Mecum (auction)" },
    { "ref": "classic-turbo-1987", "quote": "$21,250" },
    { "ref": "classic-turbo-1987", "quote": "$15,500" },
    { "ref": "classic-turbo-1987", "quote": "$11,100" }
   ]
  },
  {
   "section": "market",
   "claimText": "At Barrett-Jackson's Scottsdale sale in January 2020, lot 409.1, a 1989 Supra with a manual gearbox classified as modified, sold for $14,300 as recorded by classic.com, which does not say whether buyer's premium is included.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-bj-2020-lot"],
   "evidence": [
    { "ref": "classic-bj-2020-lot", "quote": "Lot 409.1: 1989 TOYOTA SUPRA" },
    { "ref": "classic-bj-2020-lot", "quote": "$14,300" }
   ]
  }
 ]
};
