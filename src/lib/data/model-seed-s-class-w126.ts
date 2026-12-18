/**
 * Researched model draft - Mercedes-Benz S-Class W126, US market (1981-1991).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedSClassW126 = {
 "slug": "mercedes-benz/s-class-w126",
 "make": "Mercedes-Benz",
 "model": "S-Class",
 "generation": "W126, US market",
 "generationCode": "W126",
 "trim": null,
 "yearStart": 1981,
 "yearEnd": 1991,
 "bodyStyles": [
  "4-door sedan, short wheelbase (SE, SD): 300SD 1981-1985, 380SE 1984-1985, 300SE 1988-1991, 350SD (1990 in the MBCA chronology, 1991 in its table)",
  "4-door sedan, long wheelbase (SEL, SDL): 380SEL 1981-1983, 500SEL 1984-1985, 420SEL and 560SEL 1986-1991, 300SDL 1986-1987, 300SEL 1988-1991, 350SDL 1990-1991",
  "2-door coupe (C126, SEC): 380SEC 1982-1983, 500SEC 1984-1985, 560SEC 1986-1991"
 ],
 "engines": [
  "Diesel, engine 617.951, 300SD: 120 hp and 170 lb-ft for 1981-1983 and 123 hp and 184 lb-ft for 1984-1985 per the MBCA table; Hagerty gives 119 hp and 170 lb-ft",
  "3.8-liter V8 (M116), 380SEL, 380SE and 380SEC: 155 hp and 196 lb-ft",
  "V8, engine 117.963, 500SEL and 500SEC: 184 hp; torque 247 lb-ft per the MBCA table, 257 lb-ft per Hagerty",
  "V8, 420SEL: 201 hp and 228 lb-ft per Hagerty",
  "5.6-liter V8, engine 117.968, 560SEL and 560SEC: 238 hp and 287 lb-ft in US form",
  "Diesel, 300SDL: 148 hp and 195 lb-ft per Hagerty",
  "3.0-liter gasoline engine, 300SE and 300SEL: 177 hp and 188 lb-ft per Hagerty",
  "3.5-liter diesel, engine 603.970, 350SD and 350SDL: 134 hp and 229 lb-ft per the MBCA table, 136 hp and 228 lb-ft per Hagerty"
 ],
 "productionTotal": null,
 "productionNotes": "No source consulted gives a count of W126s sold in the United States, by year, model or body, so no total is stated for this page. The only whole-series figure found is from Motorious, which says a total of 818,036 cars were built. Motorious does not say whether that total includes the coupes, and no source at or above the reliability bar retrieved here gives a coupe total, so the series total is left open. The Mercedes-Benz Club of America's guide to the US cars lists a figure it labels global production beside each US model designation: 76,726 for the 300SD, 72,693 for the 500SEL, 75,071 for the 560SEL, 28,929 for the 560SEC, 13,830 for the 300SDL and 2,925 for the 350SDL. Those are worldwide counts for each model name, they include cars built to other markets' specifications, and they are not entered here as US figures. The one US-specific count found is an estimate on the eightiescars site that 20,000 380SELs came into the United States for the 1981 model year; it is single-source and carried as an estimate. Coverage gaps: no NHTSA recall page or EPA fuel economy page was retrieved (an archived fueleconomy.gov page returned no content), so category 1 rests on the club guide, Hagerty and Classic Cars Today Online. Category 3, the period US press, is thin: eightiescars cites Road & Track's test of the 380SEL without giving an issue date, Curbside Classic reproduces R&T pages as images that it says were taken from the January 1981 issue, and no Car and Driver or Motor Trend test was retrieved. No auction-house lot page was fetched; sale results come from classic.com's listings. No reference-book pages were available.",
 "notableTrims": [
  {
   "name": "300SD (1981-1985)",
   "note": "The diesel that opened the US run alongside the 380SEL, priced at $34,000 at its introduction per Classic Cars Today Online. Its output is quoted differently by the club guide and by Hagerty."
  },
  {
   "name": "380SEL, 380SE and 380SEC (1981-1985)",
   "note": "The club guide's chronology puts the 380SEL on sale in the US for 1981 alongside the 300SD; a 3.8-liter V8 rated at 155 hp. The timing chain is the known weakness, and the sources disagree on whether 1984 cars still had the single-row chain."
  },
  {
   "name": "500SEL and 500SEC (1984-1985)",
   "note": "The V8 cars Mercedes brought to the US for 1984, in part to answer gray-market imports. Only the long-wheelbase 500 sedan was sold here, per Hagerty."
  },
  {
   "name": "560SEL (1986-1991)",
   "note": "Introduced for 1986 with the 420SEL per the club guide's chronology, 238 hp and 287 lb-ft. classic.com's benchmark for it is $18,415 as of December 2026."
  },
  {
   "name": "560SEC (1986-1991)",
   "note": "The last US coupe, 238 hp, listed at $64,900 for 1986 including distribution and transportation per eightiescars. As of December 2026 classic.com's 560SEL page lists the 560SEC market at $39,723."
  },
  {
   "name": "420SEL (1986-1991)",
   "note": "The V8 that replaced the 380 and came to the US only as a long-wheelbase sedan, 201 hp per Hagerty."
  },
  {
   "name": "300SDL (1986-1987) and 350SDL (1990-1991)",
   "note": "The long-wheelbase diesels. The club guide records early cylinder head issues on the 300SDL; the 3.5-liter 350 is the engine three sources warn about for overheating damage and connecting rods."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive; sedan in two wheelbases and a 2-door coupe",
  "chassis": "126 series; chassis codes in the MBCA table include 126.120 (300SD), 126.037 (500SEL), 126.039 (560SEL), 126.045 (560SEC) and 126.135 (350SDL)",
  "engine": "V8s of 3.8 liters (380) and 5.6 liters (560) plus the 500 and 420 V8s; a 3.0-liter gasoline engine (300SE, 300SEL); diesels in the 300SD, 300SDL and the 3.5-liter 350SD and 350SDL",
  "power": "155 hp (380); 184 hp (500); 201 hp (420); 238 hp (560); 177 hp (300SE and 300SEL); 148 hp (300SDL, Hagerty); 300SD and 350SD outputs disputed, see claims",
  "torque": "196 lb-ft (380); 228 lb-ft (420); 287 lb-ft (560); 500 torque disputed between 247 and 257 lb-ft",
  "transmission": "Not documented in the sources consulted for this page",
  "weight": "3,800 lb for the 1981 380SEL per Road & Track as cited by eightiescars; 3,900 lb for the 1986 560SEC per eightiescars",
  "acceleration": "380SEL 0-60 mph in 10.1 seconds per Road & Track as cited by eightiescars, issue not given there; 560SEC 7.5 seconds per eightiescars, test not named",
  "fuel_economy": "17 mpg for the 380SEL per Road & Track; 14 city and 16 highway for the 560SEC per eightiescars; no EPA page retrieved",
  "us_model_years": "1981-1991; coupe from 1982; 1986 update brought the 420SEL, 560SEL, 560SEC and 300SDL",
  "us_price_new": "300SD $34,000 at its autumn 1980 introduction (Classic Cars Today Online); 380SEL initially $44,000 (Classic Cars Today Online) and listed at $44,298 (eightiescars); 1986 560SEC $64,900 including distribution and transportation (eightiescars)",
  "worldwide_by_model": "MBCA's global production figures: 300SD 76,726; 500SEL 72,693; 560SEL 75,071; 560SEC 28,929; 300SDL 13,830; 350SDL 2,925",
   "us_1986_equipment": "Airbags and KE-Jetronic standard from 1986 per the MBCA chronology; driver airbag and four-wheel anti-lock disc brakes listed as standard on the 1986 560SEC per eightiescars",
  "timing_chain_380": "Single-row chain on early 3.8-liter engines; whether 1984 cars had it is disputed",
  "diesel_350": "3.5-liter diesel prone to overheating damage and connecting rod failure per MBCA, Hagerty and Classic Cars Today Online"
 },
 "summary": "The W126 was the S-Class sold in the US from the 1981 model year through 1991. It arrived as two cars, the 300SD diesel at $34,000 and the long-wheelbase 380SEL, whose 3.8-liter V8 made 155 hp. The 380SEC coupe followed for 1982, and for 1984 Mercedes added the 380SE and replaced the 380SEL with the 500SEL and the 380SEC with the 500SEC, a lineup Classic Cars Today Online ties to the gray-market trade in European cars. The 1986 update brought the 420SEL, the 560SEL and the 560SEC, the 560 rated at 238 hp and 287 lb-ft in US form, and the 300SDL diesel; the 300SE and 300SEL took over for 1988, and the 3.5-liter 350SD and 350SDL diesels arrived for 1990 by the club guide's chronology, which its own table contradicts by dating the 350SD to 1991. Two engines carry the warnings in the sources: the early 3.8-liter V8's single-row timing chain, and the 3.5-liter diesel's connecting rods. As of December 2026 classic.com's benchmark for the 560SEL is $18,415, and its 560SEL page lists the 560SEC market at $39,723.",
 "history": "## What the W126 was built to do\n\nThe W126 was drawn against the oil crises of the 1970s. Motorious, writing for the car's 40th anniversary, records a target of at least 10 percent lower fuel consumption than the outgoing W116, body panels and engine parts in new alloys to take weight out, and long hours in the wind tunnel to cut drag. For the coupes, an owner-forum repost of an unattributed history credits the lines to Bruno Sacco, then head of design, and lists electrically operated belt feeders as standard on the SEC models.\n\n## The first US cars, 1981-1985\n\nThe US got two of the launch cars for 1981: the 300SD diesel and the long-wheelbase 380SEL. Classic Cars Today Online says the 300SD was priced at $34,000 when it was introduced in autumn 1980 and that the 380SEL was initially priced at $44,000; eightiescars says the 380SEL listed for $44,298. The 3.8-liter V8 was rated at 155 hp and 196 lb-ft, which the club guide calls anemic. Road & Track's test, as eightiescars cites it, ran 0-60 mph in 10.1 seconds in a 3,800 lb car and recorded 17 mpg, and closed by calling the new S-Class a class unto itself; Curbside Classic reproduces R&T pages it says were taken from the January 1981 issue. The 380SEC coupe came for 1982. For 1984 the 380SE short-wheelbase sedan arrived, the 500SEL replaced the 380SEL and the 500SEC replaced the 380SEC. The US 500 was rated at 184 hp. There was no six-cylinder W126 in the US during this introductory run, per Hagerty.\n\n## The gray-market years\n\nThe 500SEC began as a European car, and the 500SEL proved popular in America through gray-market imports before Mercedes sold it here. Motorious cites the Los Angeles Times for roughly 22,000 gray-market Mercedes sold in the US in the early 1980s, and Classic Cars Today Online says the 1984 expansion was meant to reduce that trade. Hagerty says a lot of W126s were imported through the gray market, and the club guide observes that gray-market cars, once frowned upon, have come into their own.\n\n## The 1986 update\n\nFor 1986 the 420SEL and 560SEL replaced the earlier gasoline sedans, the 560SEC was introduced in the US and the 300SDL replaced the 300SD. The club guide's chronology records airbags and KE-Jetronic injection as standard that year. The 560 V8 made 238 hp and 287 lb-ft in US form; the 420SEL, 201 hp, came here only as a long-wheelbase car. eightiescars lists the 1986 560SEC at $64,900 including distribution and transportation, with a driver airbag and four-wheel anti-lock disc brakes standard and a passenger airbag optional. Hagerty credits the post-1986 cars with a more reliable automatic climate control and cruise control.\n\n## The 300SE and the last diesels, 1988-1991\n\nThe 300SE and 300SEL replaced the 300SDL for 1988 with a 3.0-liter gasoline engine rated at 177 hp and 188 lb-ft. The diesel returned for 1990 as the 350SD and long-wheelbase 350SDL, by the club guide's chronology (its table dates the 350SD to 1991), a 3.5-liter engine whose output the club guide and Hagerty state differently. The club guide calls the 350SD and 350SDL engines particularly prone to damage from overheating and to rod failure, Classic Cars Today Online says the rods tended to bend from about 75,000 miles, and Hagerty reports the nickname rod-bender. The 300SDL that preceded them had its own early trouble, which the club guide records as cylinder head issues. The 560SEL and 560SEC ran to the end of the US model years in 1991.",
 "marketNotes": "As of December 2026 classic.com's market benchmark for the 560SEL is $18,415, for a market it titles 1986 to 1991. Its W126 overview lists classic.com's markets for other model names below that: $16,303 for the 300SD, $13,944 for the 300SDL, $13,091 for the 350SDL, $9,068 for the 380SEL, $11,998 for the 420SEL and $13,933 for the 500SEL. Among the coupes the 380SEC stands at $18,600 and the 500SEC at $23,952, and the 560SEL page lists the 560SEC market at $39,723. classic.com's labels mix market variants and do not mark which cars are US specification. Individual 560SEL results on classic.com's results page, in a copy dated October 2026, include a 1988 car with 25,000 miles sold for $64,000 on Bring a Trailer on May 8, 2026 and a 1986 car with 13,000 miles for $45,000 there on July 30, 2026. Barrett-Jackson sold a 1988 car for $17,600 on June 26, 2026, and Mecum sold a 1991 car with 140,000 miles for $11,550 on May 8, 2026. The listing does not say whether these figures include buyer's premium, and it gives no condition grade. No auction lot page was fetched, so the house's own description of each car is not reflected here.",
 "whatToLookFor": "On a 380 the timing chain is the item the club guide, Hagerty, Classic Cars Today Online, eightiescars and MBWorld owners all raise. The 3.8-liter V8 left the factory with a single-row chain in its early years, and the sources do not agree on the cutoff: Classic Cars Today Online and an owner on MBWorld place the single-row chain on 1981 to 1983 engines and the double-row chain on 1984 and 1985, while Hagerty includes 1984 cars among those with the weak single chain. On the diesels, the 3.5-liter engine in the 350SD and 350SDL draws the warnings. The club guide says these engines are prone to damage from overheating and to rod failure, Classic Cars Today Online says the rods tended to bend from about 75,000 miles, and Hagerty reports the nickname rod-bender. The 300SDL is a different case: the club guide records early cylinder head issues. Hagerty names rust at the rocker panels and wheel wells, aged seals in the fuel distributor and pumps that can leak fuel under the hood, and fuel pump relays as a common failure point, and Hagerty calls the accumulators common maintenance items. MBWorld owners add climate control failures, cruise control amplifiers, rear windows that leak and rust behind the rear wheel openings. The club guide records airbags as standard from 1986, and eightiescars lists four-wheel anti-lock disc brakes as standard on the 1986 560SEC. Hagerty says a lot of W126s were imported through the gray market.",
 "commonProblems": "Most W126 fault reporting comes from owners and specialist writers rather than from Mercedes-Benz, and it is labeled by source here. Timing chain, 3.8-liter V8: the club guide calls timing chain problems the engine's Achilles' heel, and eightiescars calls them notorious. The years affected are disputed; see the claims. Owners on MBWorld also report premature camshaft wear when oil changes are skipped. 3.5-liter diesel: three sources describe weak connecting rods, Hagerty adds that the larger displacement seems to have reduced the effectiveness of the head gasket design, and the club guide adds overheating damage. 300SDL: early cylinder head issues per the club guide. Fuel system: Hagerty reports aged seals in fuel distributors and pumps leading to fuel leaks under the hood, and fuel pump relays failing on all W126s. Suspension: Hagerty calls the accumulators common maintenance items. Body: rust at the rocker panels and wheel wells per Hagerty. Climate control: a common complaint in owner threads; one Curbside Classic owner traced weak heat on a 1986 560SEL to the duovalve, and an intermittent anti-lock warning light on the same car to worn wheel bearings. No repair costs from a reliable US source were found, so none are given here.",
 "valueTrajectory": "No source consulted publishes a dated value series for the W126, so this is a snapshot. Hagerty's buyer's guide says values hit their rock bottom around 2009, stayed there through 2018 and began to rise after that, without giving figures for those years. As of December 2026 classic.com's 560SEL page lists the 560SEC market at $39,723, and its benchmark for the 560SEL is $18,415. Among classic.com's markets for other sedan model names, the 300SD stands at $16,303, the 300SDL at $13,944, the 500SEL at $13,933, the 350SDL at $13,091, the 420SEL at $11,998 and the 380SEL at $9,068; the 380SEC coupe is at $18,600 and the 500SEC at $23,952. Recent 560SEL results on classic.com's results page, in a copy dated October 2026, include $11,550 for a 1991 car with 140,000 miles at Mecum and $64,000 for a 1988 car with 25,000 miles on Bring a Trailer, both sold in May 2026. The prices new found in this research are $34,000 for the 300SD at its autumn 1980 introduction, $44,000 or $44,298 for the 380SEL depending on the source, and $64,900 for the 1986 560SEC including distribution and transportation.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "mbca-us-w126",
   "title": "The Best of the Best: The U.S. Market W126 S-Class 1981-1991",
   "url": "https://starmagazine.mbca.org/node/7328924",
   "publisher": "The Star, Mercedes-Benz Club of America",
   "sourceType": "specialist",
   "reliability": "high",
   "notes": "Pierre Hedary and Gary Anderson. US chronology (1981 300SD and 380SEL; 1984 380SE, 500SEL, 500SEC; 1986 300SDL, 420SEL, 560SEL, 560SEC, airbags and KE-Jetronic; 1988 300SE and 300SEL; 1990 350SD and 350SDL, though its table lists the 350SD as 1991); spec table with chassis and engine codes, hp, torque and global production per model; 380 timing chain; 350 overheating and rod failure; 300SDL cylinder head issues; gray-market note."
  },
  {
   "ref": "hagerty-w126-guide",
   "title": "Your definitive 1979-92 Mercedes-Benz W126 S-Class buyer's guide",
   "url": "https://hagerty.com/media/?p=6950",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial buyer's guide (not the valuation tool): US outputs per model (380 155 hp and 196 lb-ft, 500 184 hp and 257 lb-ft, 420 201/228, 560 238/287, 300SE 177/188, 300SDL 148/195, 300SD 119/170, 350 136/228); single-rail chains on 380s up through 1984; 350 rod-bender and head gasket; rust, fuel distributor seals, fuel pump relays, accumulators; values bottomed around 2009. Its undated dollar values are not used."
  },
  {
   "ref": "cctoday-w126",
   "title": "1981-1991 Mercedes S-Class Models: A Buyer's Overview",
   "url": "https://classiccarstodayonline.com/2019/03/11/1981-1991-mercedes-s-class-models-a-buyers-overview",
   "publisher": "Classic Cars Today Online",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US prices new: 300SD $34,000, 380SEL $44,000. 300SD 120 hp. US coupes 1982-83 380SEC, 1984-85 500SEC, 1986-91 560SEC. 1981-83 3.8-liter chains prone to stretching. 350SD rods bending from about 75,000 miles. 1984 expansion to reduce gray-market imports. 300SE and 300SEL introduced for 1988."
  },
  {
   "ref": "eightiescars-380sel",
   "title": "1981 Mercedes-Benz 380 SEL sedan",
   "url": "https://eightiescars.com/2025/03/10/1981-mercedes-benz-380-sel-sedan/",
   "publisher": "eightiescars",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "1981 US lineup of 300SD and 380SEL; 380SEL list price $44,298; Road & Track figures, no issue date given (0-60 in 10.1 seconds, 3,800 lb, 17 mpg) and closing verdict; estimate of 20,000 380SELs imported for 1981; M116 timing chain issues."
  },
  {
   "ref": "eightiescars-560sec",
   "title": "1986 Mercedes-Benz 560SEC coupe",
   "url": "https://eightiescars.com/2015/07/03/1986-mercedes-benz-560sec/",
   "publisher": "eightiescars",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "1986 560SEC base price $64,900 including distribution and transportation; 238 hp M117; 0-60 in 7.5 seconds in a 3,900 lb car and 14 city/16 highway mpg (test not named); driver airbag and four-wheel anti-lock disc brakes standard, passenger airbag optional."
  },
  {
   "ref": "curbside-rt-1981",
   "title": "Vintage Road Test: Mercedes-Benz 380SEL (W126)",
   "url": "https://www.curbsideclassic.com/blog/vintage-reviews/vintage-road-test-mercedes-benz-380sel-w126/",
   "publisher": "Curbside Classic",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "Reproduces R&T pages on the 380SEL as images, which the post says were taken from the 1981 January issue; the test text is not machine-readable. Establishes the issue date the post gives only; the price in the post is unsourced and not used."
  },
  {
   "ref": "curbside-coal-560sel",
   "title": "COAL: 1986 Mercedes Benz 560SEL - The Banker's Hot Rod",
   "url": "https://www.curbsideclassic.com/cars-of-a-lifetime/coal-1986-mercedes-benz-560sel-bankers-hot-rod",
   "publisher": "Curbside Classic",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Owner account of a 1986 560SEL: 238 hp in US specification; weak heat cured by a new duovalve; intermittent anti-lock light traced to wheel bearings. Its unattributed performance figures are not used."
  },
  {
   "ref": "motorious-w126",
   "title": "Celebrating 40 Years Of The W126 Mercedes-Benz S-Class",
   "url": "https://www.motorious.com/articles/highlights/40-years-of-the-w126-mercedes-benz-s-class",
   "publisher": "Motorious",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Tyler Heatley, January 28, 2019: total of 818,036 cars built (sedan and coupe split not stated); design goals of at least 10 percent lower fuel consumption than the W116, alloy panels, wind-tunnel work; 500 SEL popular in America through gray-market imports; Los Angeles Times figure of about 22,000 gray-market Mercedes in the early 1980s."
  },
  {
   "ref": "gcf-c126-history",
   "title": "Modern classics: the Coupes of the Mercedes-Benz 126 series (1981 to 1991)",
   "url": "https://www.germancarforum.com/threads/modern-classics-the-coupes-of-the-mercedes-benz-126-series-1981-to-1991.34078/post-473658",
   "publisher": "German Car Forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Forum repost of a Stuttgart-dated history of the coupes that does not name its source. Used only for two non-numeric facts, attributed in the prose: Bruno Sacco as head of design and electrically operated belt feeders standard on the SEC models. Its production counts are not used."
  },
  {
   "ref": "mbworld-380se",
   "title": "Tips buying 1984 380SE",
   "url": "https://mbworld.org/forums/s-class-w126/47896-tips-buying-1984-380se.html?nojs=1",
   "publisher": "MBWorld forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "2003 owner thread: single-row chains 1981-83 and double-row 1984-85; camshaft wear with neglected oil changes; climate control and cruise amplifier failures, fuel pump relays, rear window leaks and rust behind the rear wheel opening. Used for fault patterns only."
  },
  {
   "ref": "classic-560sel",
   "title": "Mercedes-Benz 560SEL - W126 Market",
   "url": "https://classic.com/m/mercedes-benz/s/w126/sedan/560-sel",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Read December 17, 2026: 560SEL benchmark $18,415; market titled 1986 to 1991; introduced for the 1986 model year with the M117.968 V8; related 560 SEC market listed at $39,723. Average, sales count and range did not load."
  },
  {
   "ref": "classic-w126",
   "title": "Mercedes-Benz S-Class - W126 Market",
   "url": "https://www.classic.com/m/mercedes-benz/s/w126/?page=4",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Read December 2026: submarket benchmarks 300 SD $16,303, 300 SDL $13,944, 350 SDL $13,091, 380 SEL $9,068, 420 SEL $11,998, 500 SEL $13,933, 380 SEC $18,600, 500 SEC $23,952. No overall benchmark loaded."
  },
  {
   "ref": "classic-560sel-results",
   "title": "Mercedes-Benz 560SEL - W126 Market, results page 2",
   "url": "https://www.classic.com/m/mercedes-benz/s/w126/sedan/560-sel?page=2",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Copy dated October 21, 2026, listing 2026 sales: 1988 car, 25k mi, $64,000 on Bring a Trailer May 8; 1986, 13k mi, $45,000 BaT July 30; 1988 $17,600 Barrett-Jackson June 26; 1991, 140k mi, $11,550 Mecum May 8. Buyer's premium not stated."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "The US W126 lineup ran: 300SD and 380SEL from 1981; 380SE, 500SEL and 500SEC for 1984; 300SDL, 420SEL, 560SEL and 560SEC for 1986; 300SE and 300SEL for 1988; and 350SD and 350SDL for 1990, though the club guide's table lists the 350SD as 1991, so its table and chronology differ on that car. US coupes were the 1982-83 380SEC, 1984-85 500SEC and 1986-91 560SEC. The club guide's table gives the 380SEL as 1981-1983, the 380SE and 500SEL as 1984-1985, the 420SEL as 1986-1991, the 300SDL as 1986-1987 and the 300SE and 300SEL as 1988-1991.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["mbca-us-w126", "cctoday-w126"],
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "1981 300SD and 380SEL put on sale in the U.S." },
    { "ref": "mbca-us-w126", "quote": "1984 In the United States, 380SE and 500SEL replace 380SEL; 500SEC replaces 380SEC" },
    { "ref": "mbca-us-w126", "quote": "1986 300SDL replaces 300SD; 560SEL and 420SEL replace previous gasoline models;" },
    { "ref": "mbca-us-w126", "quote": "1988 300SE and 300SEL replace the 300SDL in the U.S." },
    { "ref": "mbca-us-w126", "quote": "1990 350SD and 350SDL introduced in the U.S." },
    { "ref": "mbca-us-w126", "quote": "350SD 1991 126.134 603.970 134 229" },
    { "ref": "mbca-us-w126", "quote": "380SEL 1981-1983 126.033 1981: 116.961" },
    { "ref": "mbca-us-w126", "quote": "380SE 1984-1985 126.032 116.963 155 196" },
    { "ref": "mbca-us-w126", "quote": "380SEC 1982-1983 126.043 116.963 155 196" },
    { "ref": "mbca-us-w126", "quote": "500SEL 1984-1985 126.037 117.963 184 247" },
    { "ref": "mbca-us-w126", "quote": "500SEC 1984-1985 126.044 117.963 184 247" },
    { "ref": "mbca-us-w126", "quote": "420SEL 1986-1991 126.035 116.965 201 228" },
    { "ref": "mbca-us-w126", "quote": "300SDL 1986-1987 126.125 603.961 1986 Fed: 148 201" },
    { "ref": "mbca-us-w126", "quote": "300SE 1988-1991 126.024 103.981 177 188" },
    { "ref": "mbca-us-w126", "quote": "300SEL 1988-1991 126.025 103.981 177 188" },
    { "ref": "cctoday-w126", "quote": "W126 coupes sold in the U.S. were 1982-83 380SECs, 1984-85 500SECs, and 1986-91 560SECs." }
   ]
  },
  {
   "section": "history",
   "claimText": "The US cars of the first period had no gasoline six, only the long-wheelbase 500 sedan was sold here, and after the update the 420SEL came only as a long-wheelbase car.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-w126-guide", "mbca-us-w126"],
   "evidence": [
    { "ref": "hagerty-w126-guide", "quote": "For its introductory run in the U.S., the W126 had no six-cylinder variant" },
    { "ref": "hagerty-w126-guide", "quote": "Unlike the 380, only the long-wheelbase 500 made it to U.S. shores." },
    { "ref": "hagerty-w126-guide", "quote": "After the mid-cycle update, the 420 SEL replaced the 380, arriving stateside exclusively in long-wheelbase form." },
    { "ref": "mbca-us-w126", "quote": "1982 380SEC and 500SEC introduced (the 500SEC in Europe only)" }
   ]
  },
  {
   "section": "history",
   "claimText": "Gray-market imports shaped the early US range: the 500SEL was popular in America through gray-market imports, Motorious cites the Los Angeles Times for about 22,000 gray-market Mercedes sold in the US in the early 1980s, and the 1984 US expansion was meant to reduce that importation.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["motorious-w126", "cctoday-w126", "hagerty-w126-guide", "mbca-us-w126"],
   "evidence": [
    { "ref": "motorious-w126", "quote": "However, it was the 500 SEL that proved to be exceptionally popular in America, thanks to US grey market imports." },
    { "ref": "motorious-w126", "quote": "According to the Los Angeles Times, approximately 22,000 grey market Mercedes were sold stateside during the early 1980s." },
    { "ref": "cctoday-w126", "quote": "in an attempt to reduce 'gray market' importation of Euro versions" },
    { "ref": "hagerty-w126-guide", "quote": "a lot of W126s were imported for the grey market" },
    { "ref": "mbca-us-w126", "quote": "While gray-market cars were once frowned upon, these models have now come into their own." }
   ]
  },
  {
   "section": "history",
   "claimText": "Classic Cars Today Online says the 300SD was priced at $34,000 when it was introduced in autumn 1980; no second source for the 300SD price was retrieved.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["cctoday-w126"],
   "evidence": [
    { "ref": "cctoday-w126", "quote": "300SDs, priced at $34,000, flew off the showroom floor the moment they were introduced in autumn of 1980." }
   ]
  },
  {
   "section": "history",
   "claimText": "Classic Cars Today Online says the 380SEL was initially priced at $44,000, and eightiescars says the 380 SEL listed for $44,298.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["cctoday-w126", "eightiescars-380sel"],
   "evidence": [
    { "ref": "cctoday-w126", "quote": "Initially priced at $44,000 and making a tame 155 horsepower" },
    { "ref": "eightiescars-380sel", "quote": "The 380 SEL listed for an eye-watering $44,298" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The US 3.8-liter V8 in the 380 models was rated at 155 hp and 196 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["mbca-us-w126", "hagerty-w126-guide", "cctoday-w126"],
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "The V-8 produced an anemic 155 horsepower." },
    { "ref": "hagerty-w126-guide", "quote": "this engine down to 155 horsepower and 196 pound feet" },
    { "ref": "cctoday-w126", "quote": "Initially priced at $44,000 and making a tame 155 horsepower" }
   ]
  },
  {
   "section": "specs",
   "claimText": "eightiescars cites Road & Track, without an issue date, for a 0-60 mph time of 10.1 seconds in a 380SEL with a 3,800 lb curb weight, 17 mpg, and a closing line calling the S-Class a class unto itself; Curbside Classic reproduces R&T pages as images that it says were taken from the 1981 January issue. The figures rest on eightiescars' account and are carried at medium confidence.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["eightiescars-380sel", "curbside-rt-1981"],
   "evidence": [
    { "ref": "eightiescars-380sel", "quote": "Road & Track clocked a 0-60 time of 10.1 seconds in a car with a 3,800-pound curb weight." },
    { "ref": "eightiescars-380sel", "quote": "mileage was 17 mpg by the day's standards" },
    { "ref": "eightiescars-380sel", "quote": "quite simply, Mercedes' new S-class is a class unto itself." },
    { "ref": "curbside-rt-1981", "quote": "Taken from 1981 January issue" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 5.6-liter V8 in the US 560SEL and 560SEC was rated at 238 hp and 287 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["mbca-us-w126", "hagerty-w126-guide", "curbside-coal-560sel", "eightiescars-560sec"],
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "560SEL 1986-1991 126.039 117.968 238 287" },
    { "ref": "mbca-us-w126", "quote": "560SEC 1986-1991 126.045 117.968 238 287" },
    { "ref": "hagerty-w126-guide", "quote": "Capable of a healthy 238 hp and 287 lb-ft of torque" },
    { "ref": "curbside-coal-560sel", "quote": "The 560 SL, SEL and SEC featured a 5.6 liter SOHC, 16 valve engine good for 238 hp in USA spec." },
    { "ref": "eightiescars-560sec", "quote": "gained an upgraded 238 bhp M117 5.5 liter/338 ci Bosch K-Jetronic fuel-injected V8" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Hagerty rates the US 420SEL at 201 hp and 228 lb-ft, the 300SE and 300SEL at 177 hp and 188 lb-ft, and the 300SDL at 148 hp and 195 lb-ft; these rest on Hagerty alone among the verbatim sources retrieved.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-w126-guide"],
   "evidence": [
    { "ref": "hagerty-w126-guide", "quote": "up to 201 hp and 228 lb-ft of torque" },
    { "ref": "hagerty-w126-guide", "quote": "The U.S. received only the 3.0-liter 177 hp version with 188 lb-ft" },
    { "ref": "hagerty-w126-guide", "quote": "148 horsepower and 195 lb-ft of torque" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 300SD's output is stated differently: the club guide gives 120 hp and 170 lb-ft for 1981-83 and 123 hp and 184 lb-ft for 1984-85, Classic Cars Today Online gives 120 hp, and Hagerty gives 119 hp and 170 lb-ft.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["mbca-us-w126", "cctoday-w126", "hagerty-w126-guide"],
   "conflictNote": "The MBCA table lists 120 hp and 170 lb-ft for 1981-83 and 123 hp and 184 lb-ft for 1984-85 (118 hp for 1985 California cars). Classic Cars Today Online states 120 hp. Hagerty states 119 hp and 170 lb-ft without a year split. Which rating applies to which US year is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "300SD 1981-1985 126.120 617.951 1981-83: 120 170" },
    { "ref": "mbca-us-w126", "quote": "1984-85: 123 184" },
    { "ref": "mbca-us-w126", "quote": "1985: CA:118 177" },
    { "ref": "cctoday-w126", "quote": "offered 120 horsepower and superb economy" },
    { "ref": "hagerty-w126-guide", "quote": "updated power figures of 119 hp and 170 lb-ft" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The US 500SEL's V8 is rated at 184 hp by both the club guide and Hagerty, but its torque is given as 247 lb-ft by the club guide and 257 lb-ft by Hagerty.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["mbca-us-w126", "hagerty-w126-guide"],
   "conflictNote": "The MBCA spec table lists the 500SEL at 184 hp and 247 lb-ft. Hagerty's buyer's guide states 184 hp and 257 lb-ft. Which torque figure is correct is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "500SEL 1984-1985 126.037 117.963 184 247" },
    { "ref": "hagerty-w126-guide", "quote": "only mustered up 184 hp and 257 lb-ft of torque" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 3.5-liter diesel in the 350SD and 350SDL is rated at 134 hp and 229 lb-ft by the club guide and at 136 hp and 228 lb-ft by Hagerty.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["mbca-us-w126", "hagerty-w126-guide"],
   "conflictNote": "The MBCA table lists the 350SDL at 134 hp and 229 lb-ft. Hagerty states 136 hp and 228 lb-ft for the 350 diesels. The difference is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "350SDL 1990-1991 126.135 603.970 134 229" },
    { "ref": "hagerty-w126-guide", "quote": "136 hp and 228 lb-ft" }
   ]
  },
  {
   "section": "history",
   "claimText": "eightiescars lists the 1986 560SEC at a base price of $64,900 including distribution and transportation, with a driver airbag and four-wheel anti-lock disc brakes standard, and gives 0-60 mph in 7.5 seconds in the 3,900 lb car without naming the test; the club guide records airbags and KE-Jetronic injection as standard from 1986.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["eightiescars-560sec", "mbca-us-w126"],
   "evidence": [
    { "ref": "eightiescars-560sec", "quote": "The 1986 560SEC's base price, including distribution and transportation, was an eye-watering $64,900" },
    { "ref": "eightiescars-560sec", "quote": "0-60 came in a sprightly 7.5 seconds in the 3,900-pound car" },
    { "ref": "eightiescars-560sec", "quote": "four-wheel anti-lock disc brakes" },
    { "ref": "mbca-us-w126", "quote": "560SEC introduced in the U.S.; airbags and KE-Jetronic fuel injections now standard" }
   ]
  },
  {
   "section": "history",
   "claimText": "Motorious records the W126's design goals as at least 10 percent lower fuel consumption than the W116, weight reduced with alloy body panels and engine components, and wind-tunnel work to reduce drag.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["motorious-w126"],
   "evidence": [
    { "ref": "motorious-w126", "quote": "that was aimed to reduce fuel consumption by at least 10% over the outgoing W116" },
    { "ref": "motorious-w126", "quote": "The new car's weight was dramatically reduced by the extensive use of new alloy body panels and engine components." },
    { "ref": "motorious-w126", "quote": "Prototype W126 cars also spent a lot of time in wind tunnels to reshape the surfaces and reduce aerodynamic drag." }
   ]
  },
  {
   "section": "history",
   "claimText": "An owner-forum repost of an unattributed history of the coupes credits their lines to Bruno Sacco, then head of design, and lists electrically operated belt feeders as standard on the SEC models.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["gcf-c126-history"],
   "evidence": [
    { "ref": "gcf-c126-history", "quote": "Bruno Sacco, then Head of Design, gave the vehicles the perfect lines of the day" },
    { "ref": "gcf-c126-history", "quote": "the electrically operated belt feeders which formed part of the standard specifications of the SEC models" }
   ]
  },
  {
   "section": "production",
   "claimText": "The club guide lists global production beside each US model designation: 76,726 for the 300SD, 72,693 for the 500SEL, 75,071 for the 560SEL, 28,929 for the 560SEC, 13,830 for the 300SDL and 2,925 for the 350SDL. These are worldwide counts by model name, not US counts.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["mbca-us-w126"],
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "Global Production 76,726" },
    { "ref": "mbca-us-w126", "quote": "Global Production: 72,693" },
    { "ref": "mbca-us-w126", "quote": "Global Production: 75,071" },
    { "ref": "mbca-us-w126", "quote": "Global Production: 28,929" },
    { "ref": "mbca-us-w126", "quote": "Global Production: 13,830" },
    { "ref": "mbca-us-w126", "quote": "Global Production: 2,925" }
   ]
  },
  {
   "section": "production",
   "claimText": "Motorious gives 818,036 W126 cars built in total and does not say whether that total includes the coupes; no source at or above the reliability bar retrieved here gives a coupe total, so no series total is stated.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["motorious-w126"],
   "evidence": [
    { "ref": "motorious-w126", "quote": "A total of 818,036 cars were built, making it the most popular generation of the S-Class to date." }
   ]
  },
  {
   "section": "production",
   "claimText": "eightiescars estimates that 20,000 380SELs were imported into the United States for the 1981 model year; it is the only US-specific count found and is single-source.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["eightiescars-380sel"],
   "evidence": [
    { "ref": "eightiescars-380sel", "quote": "an estimated 20,000 380 SELs were imported into the United States for the 1981 model year." }
   ]
  },
  {
   "section": "problems",
   "claimText": "The early 3.8-liter V8's single-row timing chain is the known weakness, but the years are disputed: Classic Cars Today Online and an MBWorld owner place it on 1981-83 engines with double-row chains for 1984-85, while Hagerty includes 1984 cars among those with the weak single-rail chain.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["cctoday-w126", "mbworld-380se", "hagerty-w126-guide", "mbca-us-w126", "eightiescars-380sel"],
   "conflictNote": "Classic Cars Today Online states that 1981-83 3.8-liter engines had the weaker chains, and an MBWorld owner states single-row chains were used from 1981 to 1983 and doubles for 1984-85. Hagerty says early 380 models up through 1984 had weak single-rail chains. The club guide and eightiescars confirm the problem without dating it. Whether 1984 US cars left the factory with the single-row chain is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "cctoday-w126", "quote": "Note that 1981-83 3.8-liter engines were built with timing chains more prone to stretching, and even breaking." },
    { "ref": "mbworld-380se", "quote": "Single row chains were used from 81-83, doubles 84-85." },
    { "ref": "hagerty-w126-guide", "quote": "Buyers will need to be wary of early 380 models up through 1984, though" },
    { "ref": "mbca-us-w126", "quote": "As smooth as the engine was, timing chain problems were its Achilles' heel" },
    { "ref": "eightiescars-380sel", "quote": "the M116 engine's notorious timing chain issues" }
   ]
  },
  {
   "section": "problems",
   "claimText": "The 3.5-liter diesel in the 350SD and 350SDL is reported prone to overheating damage and rod failure by the club guide, to rods bending from about 75,000 miles by Classic Cars Today Online, and as the rod-bender with a weaker head gasket by Hagerty; the club guide separately records early cylinder head issues on the 300SDL.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["mbca-us-w126", "cctoday-w126", "hagerty-w126-guide"],
   "evidence": [
    { "ref": "mbca-us-w126", "quote": "350SD/SDL engines are particularly prone to damage from overheating, and to rod failure" },
    { "ref": "cctoday-w126", "quote": "tended to start bending at about 75k miles and up, causing eventual engine failure" },
    { "ref": "hagerty-w126-guide", "quote": "these 350 cars are nicknamed the “rod-bender” in W126 world." },
    { "ref": "hagerty-w126-guide", "quote": "Displacement increased to 3.5 liters, but that seems to have reduced the effectiveness of the engine’s head gasket design." },
    { "ref": "mbca-us-w126", "quote": "suffered at the start with cylinder head issues" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Hagerty names rust at the rocker panels and wheel wells, aged fuel distributor and pump seals that can leak fuel under the hood, fuel pump relays, and calls the accumulators common maintenance items; MBWorld owners add climate control and cruise amplifier failures, leaking rear windows, rust behind the rear wheel opening and camshaft wear when oil changes are skipped.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-w126-guide", "mbworld-380se"],
   "evidence": [
    { "ref": "hagerty-w126-guide", "quote": "Rust is also a point for concern, mainly at the rocker panels and at the wheel wells." },
    { "ref": "hagerty-w126-guide", "quote": "Fuel distributors and pumps can see aged seals, which could lead to fuel leaks under the hood" },
    { "ref": "hagerty-w126-guide", "quote": "Fuel pump relays are a common failure point on all W126s," },
    { "ref": "hagerty-w126-guide", "quote": "The accumulators are common maintenance items" },
    { "ref": "mbworld-380se", "quote": "climate controls all fail and so do cruise amps, and add in fuel pump relays." },
    { "ref": "mbworld-380se", "quote": "Rear windows leak, rear quarters rust behind the passenger wheel opening," },
    { "ref": "mbworld-380se", "quote": "premature camshaft wear if the oil is not changed regularly." }
   ]
  },
  {
   "section": "problems",
   "claimText": "On one owner's 1986 560SEL described by Curbside Classic, weak heat was cured with a new duovalve and an intermittent anti-lock warning light was traced to wheel bearings; Hagerty credits the 1986 and later cars with a more reliable automatic climate control.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": ["curbside-coal-560sel", "hagerty-w126-guide"],
   "evidence": [
    { "ref": "curbside-coal-560sel", "quote": "The new duovalve, in a stroke of luck, sure enough made the heat nice and toasty." },
    { "ref": "curbside-coal-560sel", "quote": "It was the bearings all along." },
    { "ref": "hagerty-w126-guide", "quote": "a more reliable automatic HVAC and cruise control system" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmark for the 560SEL is $18,415, for a market it titles 1986 to 1991, and it describes the car as introduced for the 1986 model year with the M117.968 V8.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-560sel"],
   "evidence": [
    { "ref": "classic-560sel", "quote": "CMB (CLASSIC.COM Market Benchmark) $18,415" },
    { "ref": "classic-560sel", "quote": "Mercedes-Benz 560SEL - W126 (1986 to 1991)" },
    { "ref": "classic-560sel", "quote": "Introduced for the 1986 model year, the 560 SEL was powered by Mercedes' M117.968 V8 engine." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's W126 overview lists benchmarks of $16,303 for the 300SD, $13,944 for the 300SDL, $13,091 for the 350SDL, $9,068 for the 380SEL, $11,998 for the 420SEL, $13,933 for the 500SEL, $18,600 for the 380SEC and $23,952 for the 500SEC.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-w126"],
   "evidence": [
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $16,303" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $13,944" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $13,091" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $9,068" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $11,998" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $13,933" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $18,600" },
    { "ref": "classic-w126", "quote": "CMB (CLASSIC.COM Market Benchmark) $23,952" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's 560SEL page lists the related 560SEC market at a benchmark of $39,723.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-560sel"],
   "evidence": [
    { "ref": "classic-560sel", "quote": "$39,723" }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com's 560SEL results page, in a copy dated October 2026, includes a 1988 car with 25,000 miles at $64,000 and a 1986 car with 13,000 miles at $45,000 on Bring a Trailer, a 1988 car at $17,600 at Barrett-Jackson and a 1991 car with 140,000 miles at $11,550 at Mecum; buyer's premium is not stated.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-560sel-results"],
   "evidence": [
    { "ref": "classic-560sel-results", "quote": "$64,000" },
    { "ref": "classic-560sel-results", "quote": "25k mi" },
    { "ref": "classic-560sel-results", "quote": "$45,000" },
    { "ref": "classic-560sel-results", "quote": "13k mi" },
    { "ref": "classic-560sel-results", "quote": "$17,600" },
    { "ref": "classic-560sel-results", "quote": "$11,550" },
    { "ref": "classic-560sel-results", "quote": "140k mi" }
   ]
  },
  {
   "section": "market",
   "claimText": "Hagerty's buyer's guide says W126 values hit bottom around 2009, stayed there through 2018, and began to rise from 2018.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-w126-guide"],
   "evidence": [
    { "ref": "hagerty-w126-guide", "quote": "hit their rock bottom around 2009 and remained unchanged through 2018, which is when the uptick began" }
   ]
  }
 ]
};
