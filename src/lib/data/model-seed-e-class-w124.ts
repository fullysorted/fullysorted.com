/**
 * Researched model draft - Mercedes-Benz E-Class W124, US market (1986-1995).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedEClassW124 = {
 "slug": "mercedes-benz/e-class-w124",
 "make": "Mercedes-Benz",
 "model": "E-Class",
 "generation": "W124, US market",
 "generationCode": "W124",
 "trim": null,
 "yearStart": 1986,
 "yearEnd": 1995,
 "bodyStyles": [
  "4-door sedan (W124): 300E, 260E, 300D, 400E, 500E, and from 1994 E320, E420 and E500",
  "2-door coupe (C124): 300CE, offered from the 1988 model year, E320 coupe from 1994",
  "2-door cabriolet (A124): 300CE Cabriolet from the 1993 model year, E320 cabriolet from 1994",
  "5-door wagon (S124): sold in the US, E320 wagon from 1994; earlier US wagon years not documented in the sources consulted"
 ],
 "engines": [
  "3.0-liter inline six, 177 hp, the original 300E as described by Curbside Classic",
  "3.0-liter twin-cam inline six, 217 hp, 300CE coupe from 1990 per Consumer Guide",
  "2.8-liter twin-cam six, 300E 2.8 from 1993; output not documented in the sources consulted",
  "3.2-liter six, 300CE Cabriolet from 1993 and E320 from 1994; output not documented in the sources consulted",
  "2.5-liter turbodiesel six, 300D 2.5 Turbo in the 1993 lineup; output not documented in the sources consulted",
  "V8, 268 hp in the 400E installation per Consumer Guide",
  "5.0-liter V8, 322 hp at 5,700 rpm and 354 lb-ft at 3,900 rpm, 500E and E500"
 ],
 "productionTotal": null,
 "productionNotes": "No source consulted gives a count of W124s sold in the United States, by year, body or engine, so no total is stated for this page. The only whole-series figure found is the manufacturer's: Mercedes-Benz USA's Classic Center counts 2,213,167 sedans and 2,737,860 vehicles of the 124 model series in eleven years. That figure is worldwide, runs past the US model years into the wagons and convertibles built to 1997, and includes engines never sold here, so it is not a US total and is not entered as one. The 500E is the one variant with a US count. A US parts specialist's 500E page tabulates imports by model year, 633 for 1992, 498 for 1993 and 374 for 1994, and states the total as 1,505 cars imported; Hagerty's retrospective says around 1,500 made it to the United States. Those agree. The worldwide 500E and E500 total does not resolve cleanly: Hagerty, Mercedes-Benz and Supercar Nostalgia all state 10,479, Mercedes-Benz noting that its count includes the E 60 AMG, but Supercar Nostalgia's own breakdown of 9,624 500E and 1,855 E500 cars adds to 11,479, and Curbside Classic gives some 10,000. Which year the V8 sedan left the US market is also disputed: the US specialist table ends with the 1994 model year and Consumer Guide records the E500 as dropped for 1995, while classic.com runs its E500 market from 1994 to 1995. Coverage gaps: no NHTSA recall or EPA fuel economy page was fetched in this research, so recall items come from Consumer Guide's recall list; no verified US list price was found for the 300E, 260E, 300D, 300CE, cabriolet, wagon, E320 or E420, so only the 500E's dollar prices appear on this page; and no reference-book pages were available. The 300TD wagon's US model years are not documented in the sources consulted.",
 "notableTrims": [
  {
   "name": "300E sedan (from 1986)",
   "note": "The car that introduced the W124 to the US, a 3.0-liter six rated at 177 hp, and the outright winner of Car and Driver's August 1986 comparison test."
  },
  {
   "name": "300CE coupe (from 1988)",
   "note": "The two-door. From 1990 it carried a 217 hp twin-cam 3.0-liter six."
  },
  {
   "name": "300CE Cabriolet and E320 cabriolet (from 1993)",
   "note": "The convertible arrived for the 1993 model year with a 3.2-liter six and became the E320 cabriolet. As of December 2026 classic.com gives two different benchmarks for it, $19,717 and $22,613."
  },
  {
   "name": "300D 2.5 Turbo and the diesels",
   "note": "The US diesels are the least documented W124s in the sources consulted here; the 300D 2.5 Turbo appears in the 1993 lineup, and the 300TD wagon's US years are not established by these sources."
  },
  {
   "name": "E320 and E420 (1994-1995)",
   "note": "The June 1993 renaming produced the E-Class: an E320 in all four body styles and an E420 V8 sedan. These are the last US W124s."
  },
  {
   "name": "500E (1992-1994 US model years)",
   "note": "The 5.0-liter V8 sedan engineered with Porsche and partly assembled in Zuffenhausen. A US specialist's table counts 1,505 imported at list prices from $79,200 to $80,800."
  },
  {
   "name": "E500",
   "note": "The renamed V8 sedan. Supercar Nostalgia counts 1,855 built worldwide; classic.com's benchmark for it sits well above the 500E's as of December 2026, and whether it was sold in the US for 1995 is disputed."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive; sedan, coupe, cabriolet and wagon",
  "chassis": "124 series; body codes W124 sedan, C124 coupe, A124 cabriolet and S124 wagon",
  "engine": "Inline sixes of 2.8, 3.0 and 3.2 liters plus the 260E six in the core US cars, a 2.5-liter turbodiesel, and V8s in the 400E, E420, 500E and E500",
  "power": "177 hp (original 300E, Curbside Classic); 217 hp (300CE from 1990, Consumer Guide); 268 hp (400E, Consumer Guide); 322 hp at 5,700 rpm (500E and E500)",
  "torque": "354 lb-ft at 3,900 rpm for the 500E and E500; torque for the six-cylinder cars not documented in the sources consulted",
  "transmission": "Not documented in the sources consulted; a US specialist page records 2.82 gearing on the 500E",
  "weight": "Not documented in the sources consulted for this page",
  "acceleration": "500E 0-60 mph in less than 6 seconds per a US parts specialist; no US road-test figures for the six-cylinder cars were retrieved",
  "aerodynamics": "Drag coefficient 0.29 to 0.30 depending on engine and equipment, against a design target of 0.32 (Mercedes-Benz USA Classic Center)",
  "rear_suspension": "Multi-link independent rear suspension",
  "us_model_years": "1986-1995; sedan from 1986, coupe from 1988, cabriolet from 1993",
  "naming": "Renamed E-Class in June 1993; 1994 and 1995 US cars badged E320, E420 and E500",
  "us_list_price_500e": "$79,200 (1992), $80,000 (1993), $80,800 (1994), from a US specialist's table",
  "us_imports_500e": "1,505 across the 1992-1994 model years per a US specialist's table (633, 498 and 374); Hagerty says around 1,500",
  "worldwide_500e_e500": "Disputed: 10,479 (Hagerty, Supercar Nostalgia) against a breakdown that adds to 11,479 (Supercar Nostalgia)",
  "brakes_500e": "Aluminum Brembo calipers at launch, replaced by cast-iron ATE calipers for the 1992 model year per Supercar Nostalgia"
 },
 "summary": "The W124 was the mid-size Mercedes-Benz sold in the US from the 1986 model year through 1995, as a sedan, a coupe from 1988, a wagon and, from 1993, a cabriolet. It arrived as the 300E, a 3.0-liter six rated at 177 hp, and won Car and Driver's August 1986 comparison test outright. Later US cars included the 260E, the 300D 2.5 Turbo diesel, the 217 hp 300CE coupe and the 3.2-liter 300CE Cabriolet, and in June 1993 the range took the E-Class name, so the last cars are E320s and E420s. Above them sits the 500E, a 5.0-liter V8 sedan rated at 322 hp that Porsche engineered and partly built in Zuffenhausen; a US specialist's table counts 1,505 imported for 1992 through 1994 at $79,200 to $80,800. Worldwide 500E totals differ by source. The ownership questions that recur are an engine wiring harness whose insulation flakes off and a head gasket that leaks at the rear of the head, both reported mostly by owner forums. As of December 2026 classic.com's 500E benchmark is $42,475.",
 "history": "## The problem the 124 was built to solve\n\nThe brief for the 124 series, as Mercedes-Benz USA's Classic Center tells it, was aerodynamic as much as anything. The specification target was a 0.32 drag coefficient, and the finished car reached 0.29 to 0.30 depending on engine and equipment, a figure the Classic Center presents alongside the multi-link independent rear suspension as the car's engineering case. The sedan was presented in Seville, Spain, on November 26, 1984. Curbside Classic's Paul Niedermeyer describes Bruno Sacco's body as a textbook case of design following function. The US did not see the car until the 1986 model year.\n\n## The US cars, 1986-1993\n\nThe US sedan market for the W124 begins with the 1986 model year. The first car here was the 300E, a 3.0-liter six rated at 177 hp, and Car and Driver's August 1986 comparison test, reposted with commentary by Curbside Classic, named it the outright winner and the winner on dynamics. The coupe followed for the 1988 model year. By 1990 the US range was a 300CE coupe and 260E and 300E sedans, and the 300CE gained a 217 hp twin-cam 3.0-liter six that year. For 1993 the lineup ran to the 300D 2.5 Turbo diesel, a 300E 2.8 sedan with a new twin-cam engine, and the 300CE Cabriolet with a new 3.2-liter six, the first W124 convertible offered here. The 400E V8 sedan made 268 hp in that installation.\n\n## The E-Class, 1994-1995\n\nIn June 1993 the 124 series received the name E-Class as part of a new nomenclature. Consumer Guide's account of the 1994 US range is an E320 in all four body styles plus an E420 V8 sedan, a simplified and condensed lineup. The final US cars of the generation are therefore the E320 sedan, coupe, cabriolet and wagon and the E420, with the E500 at the top of the range until it was dropped. Consumer Guide records the 1992-95 E-Class 124 cars under a recall for a front passenger footrest that could abrade through a wiring harness.\n\n## The 500E and Porsche\n\nMercedes contracted Porsche to engineer a 5.0-liter V8 into the W124, and Porsche did most of the integration work. Hagerty describes body components shipped from Sindelfingen to Porsche's Reutter building in Zuffenhausen, a process that took 18 days per car and traveled between the two plants twice; Supercar Nostalgia counts each car transferred between them four times. The engine made 322 hp at 5,700 rpm and 354 lb-ft at 3,900 rpm. Mercedes began offering the 500E in North America for the 1992 model year, and a US specialist's table lists 633 cars for 1992 at $79,200, 498 for 1993 at $80,000 and 374 for 1994 at $80,800, 1,505 in all.\n\n## How many were built\n\nThe Classic Center counts 2,737,860 vehicles of the 124 series in eleven years, 2,213,167 of them sedans, a worldwide figure that runs beyond the US model years. No source consulted counts US cars. For the V8 sedans the sources disagree: 10,479 according to Hagerty and Supercar Nostalgia, though the latter's 500E and E500 breakdown adds to 11,479, and some 10,000 according to Curbside Classic.",
 "marketNotes": "As of December 2026 classic.com's market benchmark for the 500E sedan is $42,475, with an average of $42,026 across 95 recorded sales. Its lowest recorded sale is $13,000, and its top sale is $100,000 for a 1993 500E with a Renntech 6.0-liter conversion, sold January 14, 2025; that car is modified, and classic.com does not say whether the figure includes a buyer's premium. classic.com tracks the renamed E500 as a separate market, and its benchmark there is $71,847 as of December 2026, well above the 500E's. For the cabriolets the figures disagree within classic.com itself: the E320 cabriolet market page gives a benchmark of $19,717 with an average of $20,038, a lowest sale of $3,410 and a top sale of $99,999, while the cabriolet overview page lists the E320 submarket at $22,613. Both were read in December 2026; the difference is not explained on either page. For the coupes, classic.com's benchmarks as of December 2026 are $14,807 for its 300CE submarket, $28,196 for its 300CE-24 submarket and $17,916 for the E320 coupe; classic.com's labels mix market variants and do not mark which were US cars. classic.com publishes no overall benchmark for the W124 sedan, and none for the 300E, 260E, diesel or wagon was returned in this research, so no value is stated for those cars. No individual auction lot page was fetched.",
 "whatToLookFor": "The US 500E was sold for the 1992, 1993 and 1994 model years per a US specialist's import table, and the E500 name belongs to the later cars. The top recorded classic.com sale for the 500E is a 1993 car converted to a Renntech 6.0-liter engine. On 500E cars, Supercar Nostalgia records that cast-iron ATE calipers replaced the original aluminum Brembo calipers for the 1992 model year to cure a vibration as the pads wore. On the six-cylinder cars, the engine wiring harness is the item owners discuss most. Consumer Guide lists hard starting, misfires and poor drivability from insulation flaking off the underhood harness among its trouble spots for the 1990-95 cars, and an owner-forum compilation places bad engine harnesses on the 1993-1995 M104 engines, with flaking insulation causing shorts and check engine lights. The same forum compilation reports the typical M104 head gasket leak at the right rear corner of the head, on the passenger side, where oil or coolant residue is the visible sign. Consumer Guide also lists a stretched timing chain on 1992-94 cars, with noise, rough running, hard starting, power loss and oil loss as symptoms, and two recalls: brake-strut support bolts on the 1990 300 and a front passenger footrest that can abrade through a wiring harness on 1992-95 E-Class cars. Curbside Classic's W124 retrospective reports a sudden thirst for oil caused by leaking valve guides, without saying how widely it applied. The two Consumer Guide recalls above are the only recalls in the sources consulted for this page.",
 "commonProblems": "The W124's best-known faults are labeled here by source, because most of the detail comes from owners rather than from Mercedes-Benz. Engine wiring harness: Consumer Guide, a US used-car guide, lists hard starting, misfires and poor drivability from insulation flaking off the underhood wiring harness for the 1990-95 cars. An owner-forum thread compiling common issues on the M104 six says the 1993-1995 engines have bad harnesses whose insulation flakes off, causing shorts and check engine light faults, and another owner thread describes engine sputtering as the first symptom. No reliable source consulted gives a repair cost; the only figures found were a single forum poster's relayed estimate and are not used. Head gasket: the M104 forum compilation places the typical leak at the right rear corner of the head on the passenger side. This rests on owner forums only. Timing chain: Consumer Guide lists a stretched chain on 1992-94 cars as a cause of noise, rough running, hard starting, power loss and oil loss. Valve guides: Curbside Classic's W124 retrospective reports a sudden thirst for oil caused by leaking valve guides, without saying which engines or years were affected. Relays: the forum compilation names overvoltage protection relay part number 000-540-52-45, behind the battery, as known bad, with 000-540-67-45 as the replacement. Recalls listed by Consumer Guide: brake-strut support bolts below specification on the 1990 300, and a front passenger footrest that can abrade through a wiring harness and short it on 1992-95 E-Class cars.",
 "valueTrajectory": "No source consulted publishes a dated value series for the W124, so this is a snapshot rather than a trajectory. The 500E listed at $79,200 for 1992, $80,000 for 1993 and $80,800 for 1994, per a US specialist's table, and as of December 2026 classic.com's benchmark for it is $42,475 with an average of $42,026, a low of $13,000 and a top of $100,000 for a modified 1993 car sold in January 2025. The later E500 carries a higher classic.com benchmark, $71,847, which places the renamed car above the earlier one in this market. Among the six-cylinder cars, the cabriolet and the twin-cam coupe sit highest: classic.com's E320 cabriolet benchmark is $19,717 on its market page and $22,613 on its overview page, and its 300CE-24 coupe submarket stands at $28,196, against $14,807 for its 300CE submarket and $17,916 for the E320 coupe. No US list price for the six-cylinder cars was found, so no comparison with their price new is possible here.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "mbusa-124-35-years",
   "title": "35 Years of the Mercedes-Benz 124 Model Series",
   "url": "https://mbusa.com/en/classic-center/news",
   "publisher": "Mercedes-Benz USA Classic Center",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer history: 2,213,167 sedans and 2,737,860 vehicles of the 124 series in eleven years (worldwide); sedan presented November 26, 1984 in Seville; drag target 0.32 and achieved 0.29 to 0.30; multi-link rear suspension; E-Class name in June 1993."
  },
  {
   "ref": "consumerguide-1990-95",
   "title": "1990-95 Mercedes-Benz 300E/E-Class",
   "url": "https://consumerguide.com/used/1990-95-mercedes-benz-300e-class",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US used-car guide: 1990 lineup (300CE, 260E, 300E), 217 hp 300CE, 400E at 268 hp, 1993 lineup (300D 2.5 Turbo, 300E 2.8, 300CE Cabriolet 3.2), 1994 E-Class renaming with E320 in four bodies and E420, E500 dropped; trouble spots (harness insulation, timing chain) and recalls (brake-strut bolts, footrest abrading harness)."
  },
  {
   "ref": "peachparts-500e",
   "title": "Mercedes-Benz 500E",
   "url": "https://www.peachparts.com/500e.htm",
   "publisher": "PeachParts",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US parts specialist's 500E page: US imports by model year with list price (1992 633 at $79,200; 1993 498 at $80,000; 1994 374 at $80,800), 1,505 total imported, 322 hp at 5,700 rpm and 354 lb-ft at 3,900 rpm, 2.82 gearing and 0-60 under 6 seconds, 1992-1994 model years."
  },
  {
   "ref": "hagerty-500e-30-years",
   "title": "30 years on, the Mercedes-Benz 500 E proves the power of partnership",
   "url": "https://www.hagerty.com/media/?p=150566",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial (not valuation tool): 10,479 built 1990-1995, around 1,500 to the United States, 322 hp and 354 lb-ft, body components shipped to Porsche's Reutter building in Zuffenhausen, 18 days per car. Its #2-condition value is undated on the page and is not used."
  },
  {
   "ref": "mb-500e-milestone",
   "title": "Mercedes-Benz 500 E",
   "url": "https://www.mercedes-benz.com/en/innovation/milestones/mercedes-benz-500-e/",
   "publisher": "Mercedes-Benz",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer milestone page: 10,479 units built until 1995, a figure that also includes the E 60 AMG in the production statistics; created in close cooperation with Porsche, which did final assembly of components from Sindelfingen and Untertuerkheim."
  },
  {
   "ref": "supercarnostalgia-500e",
   "title": "Guide: Mercedes-Benz W124 500 E / E 500",
   "url": "https://www.supercarnostalgia.com/blog/mercedes-benz-w124-500e-e500",
   "publisher": "Supercar Nostalgia",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Production 10,479, all left-hand drive, with a breakdown of 9,624 500E and 1,855 E500 that sums to 11,479; North American sales from the 1992 model year; 322 hp at 5,700 rpm and 354 lb-ft at 3,900 rpm; Porsche did practically all integration work; four transfers between plants; ATE calipers replaced Brembo for 1992."
  },
  {
   "ref": "yahoo-500e-benz-porsche",
   "title": "The Mercedes 500E Is the Greatest Benz Porsche Ever Built",
   "url": "https://autos.yahoo.com/mercedes-500e-greatest-benz-porsche-131900592.html",
   "publisher": "Yahoo Autos",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Syndicated feature with no byline or date on the page as fetched: 322 hp and 354 lb-ft peaks; Porsche contracted to engineer and build the car. Used as a supporting third source for output and Porsche's role only."
  },
  {
   "ref": "curbside-w124",
   "title": "Curbside Classic: Mercedes W124 - The Best Car Of The Past Thirty Years",
   "url": "https://curbsideclassic.com/blog/cc-roadtrip-hwy-1-revisited-part-1-cambria-to-half-moon-bay-via-big-sur/www.curbsideclassic.com/curbside-classics-european/curbside-classic-mercedes-w124-the-best-car-of-the-past-thirty-years",
   "publisher": "Curbside Classic",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Paul Niedermeyer, US perspective: 300E rated 177 hp from its 3-liter six, Bruno Sacco's design following function, some 10,000 500Es built over a five-year run, oil thirst from leaking valve guides."
  },
  {
   "ref": "curbside-cd-1986",
   "title": "Vintage C/D Review: The Power Brokers (Aug '86 Tri-National Luxury Car Championships)",
   "url": "https://www.curbsideclassic.com/vintage-reviews/vintage-cd-review-the-power-brokers-aug-86-tri-national-luxury-car-championships/",
   "publisher": "Curbside Classic",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "William Stopford's repost of Car and Driver's August 1986 comparison test: the 300E was the outright winner and won on dynamics. No price, power or performance table retrieved from this repost."
  },
  {
   "ref": "deseret-1991-190e",
   "title": "Mercedes 'Baby Benz' Comes of Age",
   "url": "https://www.deseret.com/1991/5/24/18922132/mercedes-baby-benz-comes-of-age/",
   "publisher": "Deseret News (UPI)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "May 24, 1991 UPI road test of the 190E 2.3 by Jan A. Zverina; compares the 190E cabin with the larger 300E sedan and puts the 190E trunk at 11.7 cubic feet, about 3 cubic feet less than the 300E. Period US evidence that the 300E was the reference mid-size car."
  },
  {
   "ref": "classic-w124",
   "title": "Mercedes-Benz E - W124 Market",
   "url": "https://classic.com/m/mercedes-benz/e/w124",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Market overview: the platform used for the W124 sedan, C124 coupe, A124 cabriolet and S124 wagon. No overall benchmark, average or sale range returned (fields still loading)."
  },
  {
   "ref": "classic-w124-sedan",
   "title": "Mercedes-Benz E - W124 Sedan Market",
   "url": "https://www.classic.com/m/mercedes-benz/e/w124/sedan/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Market title gives the W124 sedan as 1986 to 1995 in its US-market listings. No sedan benchmark or submarket benchmarks returned, which is why no 300E value is stated."
  },
  {
   "ref": "classic-w124-coupe",
   "title": "Mercedes-Benz E - C124 Coupe Market",
   "url": "https://www.classic.com/m/mercedes-benz/e/w124/coupe",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: coupe introduced for the 1988 model year; submarket benchmarks 300CE $14,807, 300CE-24 $28,196, E320 $17,916. No overall benchmark or sale range."
  },
  {
   "ref": "classic-w124-cabriolet",
   "title": "Mercedes-Benz E - A124 Cabriolet Market",
   "url": "https://www.classic.com/m/mercedes-benz/e/w124/cabriolet",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: convertibles introduced for the 1993 model year; overview lists the E320 submarket benchmark at $22,613, which differs from the E320 cabriolet page's own $19,717."
  },
  {
   "ref": "classic-e320-cabriolet",
   "title": "Mercedes-Benz E320 - A124 Market",
   "url": "https://www.classic.com/m/mercedes-benz/e/w124/cabriolet/e-320",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: E320 cabriolet benchmark $19,717, average $20,038, lowest sale $3,410, top sale $99,999 (car and date not given); introduced for the 1993 model year."
  },
  {
   "ref": "classic-500e",
   "title": "Mercedes-Benz 500E - W124 Market",
   "url": "https://classic.com/m/mercedes-benz/e/w124/sedan/500-e",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: 500E market 1992 to 1993, benchmark $42,475, average $42,026, 95 sales, lowest $13,000, top $100,000 for a 1993 500E Renntech 6.0L sold January 14, 2025."
  },
  {
   "ref": "classic-e500",
   "title": "Mercedes-Benz E500 - W124 Market",
   "url": "https://www.classic.com/m/mercedes-benz/e/w124/sedan/e-500",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: E500 market titled 1994 to 1995, benchmark $71,847; the page text also says the E500 was introduced for the 1992 model year and that production ended in 1995. No average or sale range returned."
  },
  {
   "ref": "peachparts-m104-issues",
   "title": "104.992 1994 common issues compiled",
   "url": "https://www.peachparts.com/shopforum/tech-help/238953-104-992-1994-common-issues-compiled.html",
   "publisher": "PeachParts Mercedes-Benz Forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner compilation for the M104 six: bad engine harnesses on 1993-1995 engines with flaking insulation, shorts and check engine lights; typical head gasket leak at the right rear (passenger side) corner of the head; overvoltage protection relay part numbers."
  },
  {
   "ref": "peachparts-harness-hg-thread",
   "title": "W124 wiring harness and head gasket fixes",
   "url": "https://www.peachparts.com/shopforum/tech-help/120765-w124-wiring-harness-head-gasket-fixes.html?nojs=1",
   "publisher": "PeachParts Mercedes-Benz Forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner thread pairing harness and head gasket work; an owner reports engine sputtering as the first harness symptom. A relayed mechanic's estimate appears but is single-source and low reliability, so no cost is used."
  }
 ],
 "claims": [
  {
   "section": "production",
   "claimText": "Worldwide production of the 500E and E500 is disputed: Hagerty, Mercedes-Benz and Supercar Nostalgia state 10,479, Mercedes-Benz counting the E 60 AMG within it, Supercar Nostalgia's own breakdown of 9,624 500E and 1,855 E500 cars adds to 11,479, and Curbside Classic gives some 10,000.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["hagerty-500e-30-years", "mb-500e-milestone", "supercarnostalgia-500e", "curbside-w124"],
   "conflictNote": "Hagerty states 10,479 built from 1990 to 1995. Mercedes-Benz states 10,479 built until 1995 and says that figure also includes the E 60 AMG, with which it is counted in the production statistics. Supercar Nostalgia states 10,479 in total but itemizes 9,624 500E and 1,855 E500 cars, which sum to 11,479. Curbside Classic says some 10,000. Whether the total or the breakdown is wrong is not resolved by any source consulted here.",
   "computed": ["11,479"],
   "evidence": [
    { "ref": "hagerty-500e-30-years", "quote": "Just 10,479 examples were built from 1990–1995." },
    { "ref": "mb-500e-milestone", "quote": "Just 10,479 units were built in the years until 1995" },
    { "ref": "mb-500e-milestone", "quote": "a figure that also includes the E 60 AMG, with which it is counted in the production statistics." },
    { "ref": "supercarnostalgia-500e", "quote": "In total, 10,479 of the five-litre V8-powered W124s were built, all of which were left-hand drive." },
    { "ref": "supercarnostalgia-500e", "quote": "This figure comprised 9624 of the first generation 500 E and 1855 of the subsequent E 500 derivatives." },
    { "ref": "curbside-w124", "quote": "with only some 10,000 built over its five year run" }
   ]
  },
  {
   "section": "production",
   "claimText": "A US parts specialist states that 1,505 500E cars were imported to the US, and Hagerty says around 1,500 made it to the United States; the two agree.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["peachparts-500e", "hagerty-500e-30-years"],
   "evidence": [
    { "ref": "peachparts-500e", "quote": "yielded only 1505 total cars imported to the U.S." },
    { "ref": "hagerty-500e-30-years", "quote": "Of those, around 1500 made it to the United States." }
   ]
  },
  {
   "section": "production",
   "claimText": "The same US specialist tabulates 500E imports and list prices by model year: 633 cars at $79,200 for 1992, 498 at $80,000 for 1993 and 374 at $80,800 for 1994; this is a single-source table and is carried at medium confidence.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["peachparts-500e"],
   "evidence": [
    { "ref": "peachparts-500e", "quote": "1992 | 633 | $79,200" },
    { "ref": "peachparts-500e", "quote": "1993 | 498 | $80,000" },
    { "ref": "peachparts-500e", "quote": "1994 | 374 | $80,800" }
   ]
  },
  {
   "section": "production",
   "claimText": "The US model years of the V8 sedan are disputed: the US specialist table runs 1992 to 1994 and Consumer Guide records the E500 as dropped for 1995, while classic.com titles its E500 market 1994 to 1995; Supercar Nostalgia dates North American sales of the 500E from the 1992 model year.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["peachparts-500e", "consumerguide-1990-95", "classic-e500", "supercarnostalgia-500e"],
   "conflictNote": "PeachParts states production ran from the 1992 to 1994 model years, and Consumer Guide's 1995 entry says the E500 was dropped. classic.com titles its E500 market 1994 to 1995 and says production ended in 1995. Whether any E500 was sold in the US as a 1995 model is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "peachparts-500e", "quote": "Production ran from 1992 to 1994 model years." },
    { "ref": "consumerguide-1990-95", "quote": "The limited-production, high-performance E500 sedan, with a 5.0-liter V8, was dropped." },
    { "ref": "classic-e500", "quote": "Mercedes-Benz E500 - W124 (1994 to 1995)" },
    { "ref": "supercarnostalgia-500e", "quote": "began to offer the 500 E in North America" }
   ]
  },
  {
   "section": "history",
   "claimText": "Porsche engineered the 500E and assembled part of it: body components went from Sindelfingen to Porsche's Reutter building in Zuffenhausen, Hagerty says the process took 18 days per car with two trips between plants, and Supercar Nostalgia counts four transfers.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-500e-30-years", "supercarnostalgia-500e", "yahoo-500e-benz-porsche"],
   "evidence": [
    { "ref": "hagerty-500e-30-years", "quote": "Body components were shipped from Sindelfingen to Porsche's Reutter building in Zuffenhausen, outside Stuttgart." },
    { "ref": "hagerty-500e-30-years", "quote": "The whole circus took 18 days per car, traveling from Zuffenhausen to Sindelfingen twice during the process." },
    { "ref": "supercarnostalgia-500e", "quote": "A laborious production process saw each 500 E transferred between Sindelfingen and Zuffenhausen four times." },
    { "ref": "yahoo-500e-benz-porsche", "quote": "But Porsche was contracted to engineer and build it." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 500E's 5.0-liter V8 is rated at 322 hp at 5,700 rpm and 354 lb-ft at 3,900 rpm.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["peachparts-500e", "supercarnostalgia-500e", "hagerty-500e-30-years", "yahoo-500e-benz-porsche"],
   "evidence": [
    { "ref": "peachparts-500e", "quote": "322 horsepower at 5700rpm and 354 lb-ft of torque at 3900rpm." },
    { "ref": "supercarnostalgia-500e", "quote": "The torque rating was 354lb-ft at 3900rpm compared to 332lb-ft at 4000rpm." },
    { "ref": "hagerty-500e-30-years", "quote": "Power figures were in supercar territory: 354 lb-ft and 322 horsepower" },
    { "ref": "yahoo-500e-benz-porsche", "quote": "Peaks of 322 hp and 354 lb-ft" }
   ]
  },
  {
   "section": "specs",
   "claimText": "A US specialist records 2.82 gearing on the 500E and a 0-60 mph time of less than 6 seconds; no US road-test figure was retrieved, so this is a single-source figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["peachparts-500e"],
   "evidence": [
    { "ref": "peachparts-500e", "quote": "combined with 2.82 gearing caused 60 to come in less than 6 seconds" }
   ]
  },
  {
   "section": "specs",
   "claimText": "For the 1992 model year the 500E's original aluminum Brembo calipers were replaced by cast-iron ATE calipers, which Supercar Nostalgia says solved a vibration as the pads wore; single source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-500e"],
   "evidence": [
    { "ref": "supercarnostalgia-500e", "quote": "cast-iron ATE calipers were fitted instead of the original aluminium Brembo items" }
   ]
  },
  {
   "section": "history",
   "claimText": "The W124 sedan was presented on November 26, 1984 in Seville, against a specification target of a 0.32 drag coefficient, and reached 0.29 to 0.30 depending on engine and equipment, with a multi-link rear suspension.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["mbusa-124-35-years"],
   "evidence": [
    { "ref": "mbusa-124-35-years", "quote": "The W124 sedan was presented for the first time on November 26, 1984 in Seville, Spain." },
    { "ref": "mbusa-124-35-years", "quote": "impressive Cd figures of 0.29 to 0.30 depending on the engine and equipment." },
    { "ref": "mbusa-124-35-years", "quote": "a drag coefficient of Cd = 0.32" },
    { "ref": "mbusa-124-35-years", "quote": "Excellent driving safety was guaranteed by the innovative multi-link rear suspension." }
   ]
  },
  {
   "section": "production",
   "claimText": "Mercedes-Benz counts 2,213,167 sedans and 2,737,860 vehicles of the 124 series built in eleven years worldwide; this is a single manufacturer figure, it is not a US total, and no US count was found.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["mbusa-124-35-years"],
   "evidence": [
    { "ref": "mbusa-124-35-years", "quote": "In eleven years, 2,213,167 sedans were built, resulting in a total of 2,737,860 vehicles of the 124 model series." }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1990 US lineup was a 300CE coupe and 260E and 300E sedans, and that year the 300CE received a 217 hp 3.0-liter twin-cam inline six; the 400E V8 made 268 hp.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-1990-95"],
   "evidence": [
    { "ref": "consumerguide-1990-95", "quote": "Mercedes-Benz's midsize lineup in 1990 consisted of a 300CE coupe, 260E and 300E 4-door sedans" },
    { "ref": "consumerguide-1990-95", "quote": "A new 217-horsepower, 3.0-liter inline six with dual camshafts went into this year's 300CE coupe." },
    { "ref": "consumerguide-1990-95", "quote": "making 268 horsepower in this installation" }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1993 lineup included the 300D 2.5 Turbo, a 300E 2.8 with a new twin-cam engine and the 300CE Cabriolet with a new 3.2-liter six; classic.com dates the W124 convertible to the 1993 model year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["consumerguide-1990-95", "classic-w124-cabriolet", "classic-e320-cabriolet"],
   "evidence": [
    { "ref": "consumerguide-1990-95", "quote": "The lineup now consisted of the 300D 2.5 Turbo; a 300E 2.8 sedan with a new 2.8-liter twin-cam engine" },
    { "ref": "consumerguide-1990-95", "quote": "300CE Cabriolet with a new 3.2-liter 6-cylinder engine" },
    { "ref": "classic-w124-cabriolet", "quote": "Mercedes-Benz introduced their W124 based convertibles for the 1993 model year." },
    { "ref": "classic-e320-cabriolet", "quote": "The Mercedes-Benz E320 was a variant of the A124 Cabriolet that was introduced for the 1993 model year." }
   ]
  },
  {
   "section": "history",
   "claimText": "The 124 series took the E-Class name in June 1993, and the 1994 US range was an E320 in all four body styles plus an E420 V8 sedan.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["mbusa-124-35-years", "consumerguide-1990-95"],
   "evidence": [
    { "ref": "mbusa-124-35-years", "quote": "In June 1993, the 124 model series received the name E-Class as part of the new nomenclature." },
    { "ref": "consumerguide-1990-95", "quote": "Mercedes renamed its midsized models E-Class this year, simplifying and condensing the lineup." },
    { "ref": "consumerguide-1990-95", "quote": "Models now included an E320 in all four body styles, plus E420" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Curbside Classic gives the original 300E 177 hp from its 3-liter six and credits Bruno Sacco with a design that followed function; no second source for the US rating was retrieved, so it is carried at medium confidence.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["curbside-w124"],
   "evidence": [
    { "ref": "curbside-w124", "quote": "177 hp from its 3 liter six" },
    { "ref": "curbside-w124", "quote": "Bruno Sacco's design was a text-book case of design following function." }
   ]
  },
  {
   "section": "history",
   "claimText": "The W124 was built as a sedan, a coupe, a cabriolet and a wagon; classic.com dates the US sedan market from 1986 to 1995 and the coupe from the 1988 model year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-w124", "classic-w124-sedan", "classic-w124-coupe"],
   "evidence": [
    { "ref": "classic-w124", "quote": "The platform was used for the W124 Sedan, C124 Coupe, A124 Cabriolet, and S124 Wagon." },
    { "ref": "classic-w124-sedan", "quote": "Mercedes-Benz E - W124 Sedan (1986 to 1995)" },
    { "ref": "classic-w124-coupe", "quote": "Mercedes-Benz introduced their W124 based coupes for the 1988 model year." }
   ]
  },
  {
   "section": "history",
   "claimText": "Car and Driver's August 1986 comparison test, as reposted by Curbside Classic, named the 300E the outright winner and the winner on dynamics.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["curbside-cd-1986"],
   "evidence": [
    { "ref": "curbside-cd-1986", "quote": "While the 300E was the outright winner of the comparison" },
    { "ref": "curbside-cd-1986", "quote": "the 300E was unsurprisingly the victor in that category" }
   ]
  },
  {
   "section": "history",
   "claimText": "A 1991 UPI road test of the 190E 2.3 measured itself against the 300E, describing a cabin very similar to the larger 300E sedan and a trunk of 11.7 cubic feet, about 3 cubic feet less than the 300E.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["deseret-1991-190e"],
   "evidence": [
    { "ref": "deseret-1991-190e", "quote": "Its cabin, for instance, is very similar in looks and room to the larger 300E sedan" },
    { "ref": "deseret-1991-190e", "quote": "Trunk space is about 3 cubic feet less than the 300E, at 11.7." }
   ]
  },
  {
   "section": "problems",
   "claimText": "The engine wiring harness insulation flakes off: Consumer Guide lists hard starting, misfires and poor drivability from it on 1990-95 cars, an owner-forum compilation places bad harnesses on 1993-1995 M104 engines, and another owner thread reports sputtering as the first symptom.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-1990-95", "peachparts-m104-issues", "peachparts-harness-hg-thread"],
   "evidence": [
    { "ref": "consumerguide-1990-95", "quote": "Hard starting, misfires, and poor drivability could be due to insulation flaking off of underhood wiring harness." },
    { "ref": "peachparts-m104-issues", "quote": "1993 - 1995 M104 motors also have bad engine wiring harnesses." },
    { "ref": "peachparts-m104-issues", "quote": "The insulation flakes off, causing shorts and all sorts of check engine light problems." },
    { "ref": "peachparts-harness-hg-thread", "quote": "Just this morning, the first symptom came (engine sputters)" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Owner forums place the typical M104 head gasket leak at the right rear corner of the head on the passenger side, and name overvoltage protection relay 000-540-52-45 as known bad with 000-540-67-45 as its replacement; both rest on owner forums only, and the cost estimates in those threads are not used.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["peachparts-m104-issues", "peachparts-harness-hg-thread"],
   "evidence": [
    { "ref": "peachparts-m104-issues", "quote": "The typical head gasket leak is at the right rear corner (passenger side) of the head." },
    { "ref": "peachparts-m104-issues", "quote": "MB number 000-540-52-45 are known bad" },
    { "ref": "peachparts-harness-hg-thread", "quote": "($1100 for the harness, $2100 for the head gasket)" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide lists a stretched timing chain on 1992-94 cars and two recalls: brake-strut support bolts below specification on the 1990 300, and a front passenger footrest that can abrade through a wiring harness on 1992-95 E-Class cars.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-1990-95"],
   "evidence": [
    { "ref": "consumerguide-1990-95", "quote": "Stretched timing chain may cause noisy engine, rough running, hard starting, power loss, and oil loss." },
    { "ref": "consumerguide-1990-95", "quote": "Bolts used for brake-strut support do not meet specification and may break" },
    { "ref": "consumerguide-1990-95", "quote": "Front passenger metal footrest can, over time, abrade through wiring harness, causing short circuit" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Curbside Classic's W124 retrospective reports a sudden thirst for oil caused by leaking valve guides; the quote does not say which engines or years were affected, and it is a single source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["curbside-w124"],
   "evidence": [
    { "ref": "curbside-w124", "quote": "a sudden thirst for oil that was caused by leaking valve guides." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmark for the 500E is $42,475 with an average of $42,026 across 95 sales, a lowest sale of $13,000 and a top sale of $100,000 for a modified 1993 500E Renntech 6.0L sold January 14, 2025.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-500e"],
   "evidence": [
    { "ref": "classic-500e", "quote": "CMB $42,475" },
    { "ref": "classic-500e", "quote": "Avg $42,026" },
    { "ref": "classic-500e", "quote": "Sales Count 95" },
    { "ref": "classic-500e", "quote": "Lowest Sale $13,000" },
    { "ref": "classic-500e", "quote": "Top Sale $100,000" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmark for the E500, which it tracks as a separate market, is $71,847.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-e500"],
   "evidence": [
    { "ref": "classic-e500", "quote": "$71,847" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com gives two different benchmarks for the E320 cabriolet: $19,717 on its market page, with an average of $20,038, a lowest sale of $3,410 and a top sale of $99,999, and $22,613 on the cabriolet overview page.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["classic-e320-cabriolet", "classic-w124-cabriolet"],
   "conflictNote": "classic.com's E320 cabriolet market page states a benchmark of $19,717. classic.com's A124 cabriolet overview page lists the E320 submarket at $22,613. Both were read in December 2026, and which figure is current is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "classic-e320-cabriolet", "quote": "CMB $19,717" },
    { "ref": "classic-e320-cabriolet", "quote": "Avg $20,038" },
    { "ref": "classic-e320-cabriolet", "quote": "Lowest Sale $3,410" },
    { "ref": "classic-e320-cabriolet", "quote": "Top Sale $99,999" },
    { "ref": "classic-w124-cabriolet", "quote": "CMB (CLASSIC.COM Market Benchmark) $22,613" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's coupe benchmarks are $14,807 for its 300CE submarket, $28,196 for its 300CE-24 submarket and $17,916 for the E320 coupe.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-w124-coupe"],
   "evidence": [
    { "ref": "classic-w124-coupe", "quote": "CMB (CLASSIC.COM Market Benchmark) $14,807" },
    { "ref": "classic-w124-coupe", "quote": "CMB (CLASSIC.COM Market Benchmark) $28,196" },
    { "ref": "classic-w124-coupe", "quote": "CMB (CLASSIC.COM Market Benchmark) $17,916" }
   ]
  }
 ]
};
