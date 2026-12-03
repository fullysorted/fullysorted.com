/**
 * Researched model draft - Nissan Skyline GT-R R33 (1995-1998).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedSkylineR33 = {
 "slug": "nissan/skyline-r33",
 "make": "Nissan",
 "model": "Skyline GT-R",
 "generation": "R33",
 "generationCode": "BCNR33",
 "trim": null,
 "yearStart": 1995,
 "yearEnd": 1998,
 "bodyStyles": [
  "2-door coupe (fixed roof), right-hand drive only"
 ],
 "engines": [
  "2,568 cc RB26DETT DOHC 24-valve inline six, twin turbocharged, 276 hp (280 PS) at 6,800 rpm; torque 271 lb-ft at 4,400 rpm per evo, Supercar Nostalgia and the Japanese catalog figure, 260 lb-ft per The Drive and Garage Dreams (disputed)",
  "NISMO 400R: 2.8-liter RB-X GT2 inline six, twin turbocharged, 395 hp (400 PS) and 346 lb-ft per evo and Garage Dreams; Hagerty gives 400 horsepower"
 ],
 "productionTotal": null,
 "productionNotes": "No single production total is given because the sources consulted do not agree. classic.com states that 16,668 R33 GT-Rs were made, and Hagerty gives the same 16,668 and attributes it to the GT-R Registry; these may be one figure repeated rather than two confirmations. Garage Dreams gives 16,674. Supercar Nostalgia says only that over 16,000 were built by the end of production in November 1998, and itemizes 9,340 base cars and 6,751 V-Spec cars, which add to 16,091; that sum is computed here, not printed by the source, and it leaves out the N1, 400R and four-door cars, so it is a floor rather than a rival total. Nissan's own figure was not found in a fetchable source. Variant counts carry their own disagreements. The LM Limited total of 188 is stated by Speedhunters, Hagerty and Supercar Nostalgia, and Speedhunters splits it 86 standard and 102 V-Spec, but a second passage in Supercar Nostalgia gives 41 and 86. For the UK-market cars, evo says 100 V-Spec cars were modified by Middlehurst Nissan in 1997 and Supercar Nostalgia counts 97. For the NISMO 400R, NISMO claims 44 and the GT-R Registry has verified 40, per Hagerty. Hagerty alone gives 87 V-Spec N1 cars. The car was never sold new in the US, so there is no US list price and no US-market count: every car here is a Japanese-market import. The home-market price used on this page is the tax-included yen price printed by the Japanese catalog site 221616.com, not a converted figure. No US period road test exists for a car that was not sold here; the US press coverage cited is retrospective driving from The Drive (2024) and Jalopnik (2017), with evo as a British supplement for the factory figures. No book pages were available for this car.",
 "notableTrims": [
  {
   "name": "GT-R (standard)",
   "note": "The base car, 9,340 built by Supercar Nostalgia's count. Same 276 hp RB26DETT as the V-Spec, softer suspension and the standard ATTESA E-TS system."
  },
  {
   "name": "GT-R V-Spec",
   "note": "Stiffer springs and dampers and ATTESA E-TS Pro with an active limited-slip differential. 6,751 built by Supercar Nostalgia's count. Listed at 5.35 million yen tax-included in Japan for the 1996-1997 catalog period; the car was not sold new in the US."
  },
  {
   "name": "GT-R V-Spec N1",
   "note": "The variant Supercar Nostalgia describes as designed for domestic racing, listed at 5.99 million yen tax-included in Japan. Hagerty puts production at 87, a single-source figure."
  },
  {
   "name": "LM Limited",
   "note": "Built from May 1996 to mark Nissan's return to Le Mans. 188 cars, all in Championship Blue, with a carbon spoiler blade and N1 cooling ducts. The split between standard and V-Spec bases is disputed."
  },
  {
   "name": "NISMO 400R",
   "note": "NISMO's road car with the 2.8-liter RB-X GT2 engine, rated at 395 hp (400 PS). NISMO claims 44 built and the GT-R Registry has verified 40. As of December 2026, classic.com records one selling for $918,000 in March 2026."
  },
  {
   "name": "UK-market V-Spec",
   "note": "Roughly a hundred V-Spec cars converted for British sale through Middlehurst Nissan in 1997; evo says 100, Supercar Nostalgia says 97. Right-hand drive, like every other R33 GT-R."
  }
 ],
 "specs": {
  "layout": "Front-engine, all-wheel drive, 2-door coupe, right-hand drive only",
  "chassis": "Factory model code BCNR33 (E-BCNR33 in the Japanese catalog)",
  "engine": "2,568 cc RB26DETT inline six, DOHC 24 valves, twin turbochargers with ceramic turbine wheels, bore and stroke 86 x 73.3 mm",
  "power": "276 hp (280 PS) at 6,800 rpm; NISMO 400R 395 hp (400 PS)",
  "torque": "271 lb-ft at 4,400 rpm per evo, Supercar Nostalgia and the Japanese catalog; 260 lb-ft per The Drive and Garage Dreams (disputed); NISMO 400R 346 lb-ft",
  "transmission": "Five-speed manual, per the Japanese catalog",
  "drivetrain": "ATTESA E-TS all-wheel drive, revised from the R32 to factor in yaw rate; V-Spec adds ATTESA E-TS Pro with an active limited-slip differential",
  "steering": "Super HICAS four-wheel steering, overhauled from the R32 system",
  "weight": "3,373 lb (1,530 kg) base car; 3,395 lb (1,540 kg) V-Spec per the Japanese catalog and The Drive",
  "acceleration": "No 0-60 mph time from a source that met this page's bar was found; none is stated",
  "wheelbase": "107.1 in (2,720 mm), up from 103.0 in (2,615 mm) on the R32",
  "dimensions": "Length 184.1 in (4,675 mm), width 70.1 in (1,780 mm), height 53.5 in (1,360 mm)",
  "nurburgring": "Eight minutes and one second per Supercar Nostalgia; under eight minutes per Hagerty (disputed)",
  "price_new_japan": "5.35 million yen V-Spec and 5.99 million yen V-Spec N1, tax included, January 1996 to February 1997 catalog; the car was not sold new in the US",
  "us_import_eligibility": "Never sold new in the US; importable without FMVSS conformity once 25 years old, counted from the date of manufacture",
  "production": "16,668 per classic.com and Hagerty, 16,674 per Garage Dreams, over 16,000 per Supercar Nostalgia (disputed)"
 },
 "summary": "The R33 Skyline GT-R is the middle of the three RB26-powered Skyline GT-Rs, built from January 1995 to November 1998 and never sold new in the United States. Nissan's GT-R team studied a North American export version and gave it up: the car had been designed around right-hand drive, and moving the steering shaft to the left would have put it beside the rear turbocharger. Every R33 GT-R in the US is therefore a right-hand-drive Japanese-market import, admitted under NHTSA's 25-year rule, which runs from the date of manufacture, so the last cars built passed that line in November 2023. The engine is the 2,568 cc twin-turbo RB26DETT rated at 276 hp, driving all four wheels through ATTESA E-TS with Super HICAS rear steer. It is longer and heavier than the R32 that preceded it, and its reputation has long been the middle child's. Production totals differ by source: 16,668 per classic.com and Hagerty, 16,674 per Garage Dreams. As of December 2026 classic.com records US sales of standard and V-Spec cars between $52,500 and $112,200, and one NISMO 400R at $918,000.",
 "history": "## Why the R33 exists, and why it never came here\n\nThe R33 GT-R had to follow the R32 on a larger Skyline platform, with the same engine and the same 276 hp rating. Production began in January 1995. Nissan's GT-R team did study a North American export model during the R33 years, and Motor1 reports that the R33 was briefly considered for importation. The answer was no. The Skyline had been designed around right-hand drive, and with the steering shaft moved to the left it would have run beside the rear turbocharger, which the team leader described as a thermal problem. A single-turbo car was discussed and dropped because it would not have been a GT-R. So the R33 was not sold new in the US, and reached it only as a used import.\n\n## Bigger car, same engine\n\nThe wheelbase grew from 103.0 in (2,615 mm) to 107.1 in (2,720 mm). evo puts the weight gain over the R32 at around 220 lb (100 kg), and The Drive, in its own wording, calls the R33 250 pounds heavier than the R32. The engine stayed the 2,568 cc RB26DETT, rated at 276 hp at 6,800 rpm, the same as before. Supercar Nostalgia records an improved intake camshaft and a wider oil pump drive collar, the second a response to R32 failures in high-power use. Nissan revised ATTESA E-TS to factor in yaw rate and overhauled the Super HICAS rear steer. Jalopnik's 2017 drive opens on the verdict \"Too big. Too heavy. Not the R32. Not the R34.\" and then argues against it, and The Drive in 2024 still called the generation a black sheep.\n\n## The Nurburgring and the V-Spec\n\nThe sources do not agree on the R33's lap time at the Nurburgring Nordschleife. Supercar Nostalgia gives eight minutes and one second, with Motoharu Kurosawa driving; Hagerty calls it the first stock production car to lap the circuit in less than eight minutes. The Drive says the R33 was over 20 seconds quicker than the R32 there. The V-Spec version brought stiffer springs and dampers and ATTESA E-TS Pro with an active limited-slip differential. In the 1996-1997 Japanese catalog it listed at 5.35 million yen with tax, with a five-speed manual.\n\n## LM Limited, 400R and the N1 cars\n\nThe LM Limited marked Nissan's return to Le Mans. Speedhunters counts 188 from May 1996, every one in Championship Blue with a carbon spoiler blade and N1 cooling ducts. NISMO's 400R went further: a 2.8-liter RB-X GT2 engine rated at 395 hp per evo, 400 horsepower per Hagerty. NISMO claims 44 were built; the GT-R Registry has verified 40. The V-Spec N1, for Japanese production racing, listed at 5.99 million yen with tax, and Hagerty counts 87.\n\n## Coming to America at 25\n\nNHTSA lets a vehicle at least 25 years old be imported without regard to federal safety standards, and the 25 years run from the date of manufacture, not the model year. Before that, a car not built to conform has to come in through a Registered Importer, after NHTSA has found it eligible. Hagerty dates R33 eligibility to January 2020, matching the January 1995 production start; the last cars, built in November 1998, passed 25 years in November 2023. Every R33 GT-R is now eligible on age alone.",
 "marketNotes": "As of December 2026, classic.com's R33 GT-R pages record US sales but print no market benchmark or average; the summary panel did not load when fetched. The recorded sales give the spread. On classic.com's 1996 page, sales in 2025 run from $52,500 (July 3, 2025, through a dealer) and $55,000 (October 1, 2025, through a dealer) through $62,000, $69,500 and $70,388 to $103,888 for a NISMO S1-specification car in Naples, Florida on December 24, 2025. The $70,388 car is an LM Limited sold May 23, 2025 in Newport Beach, California, marked original, with 43,496 miles (70,000 km) and a manual gearbox; classic.com's comparison range for it runs $55,931 to $77,209 and it counts 111 GT-R sales in the last five years. Sales in 2026 include a 1995 V-Spec at $74,250 (January 11, 2026, through a dealer), a 1998 V-Spec at $112,200 (January 24, 2026), a 1996 V-Spec at $73,000 (April 15, 2026) and a 1998 GT-R at $56,033 (April 26, 2026). The outlier is a NISMO 400R at $918,000 on March 7, 2026, which classic.com marks original. classic.com does not name the auction house for most of these sales and does not say whether the figures include buyer's premium. Two earlier estimates carry their own dates and are not December 2026 figures: an undated Hagerty editorial put the average driver-quality car at $45,000 to $60,000, and The Drive, in October 2024, estimated $52,000 to $101,000 by trim and condition.",
 "whatToLookFor": "Every R33 GT-R in the US arrived as a used Japanese-market car, so the paperwork is part of the car. NHTSA counts the 25 years from the date of manufacture, and with production running January 1995 to November 1998 every car is now past that line; the import entry, the title history and the Japanese export documents are what tie a particular chassis to its build date. The V-Spec carries ATTESA E-TS Pro with an active limited-slip differential and stiffer springs and dampers. The LM Limited is Championship Blue with a carbon spoiler blade and N1 cooling ducts, and its total of 188 is agreed by three sources while the split between standard and V-Spec bases is not. The N1 and the 400R are small-production cars whose counts come from a single editorial source or from registry verification rather than a factory publication: Hagerty gives 87 N1 cars, and the GT-R Registry has verified 40 of the 44 400R cars NISMO claims. On the car itself, Garage Dreams points to rust around the wheel arches and inside the wheel wells, factory ceramic exhaust turbine wheels it calls incredibly brittle, and a five-speed gearbox whose synchros are not as strong as those in the R34's six-speed Getrag. The R33 engine carries the wider oil pump drive collar that Nissan fitted after the R32's failed in high-power applications.",
 "commonProblems": "The stock exhaust turbine wheels in both turbochargers are ceramic, and Garage Dreams calls them incredibly brittle. Nissan widened the oil pump drive collar on the R33's RB26DETT because the R32's had failed in high-power applications, per both Supercar Nostalgia and Garage Dreams. Head gasket failure, by Garage Dreams' account, is not usually an issue on standard R33 GT-Rs. The gearbox is a five-speed manual whose synchros Garage Dreams describes as not as strong as those of the six-speed Getrag that followed in the R34. Rust appears around the wheel arches and inside the wheel wells. The all-wheel-drive system is ATTESA E-TS, revised from the R32 to factor in yaw rate, with ATTESA E-TS Pro and an active limited-slip differential on the V-Spec, and the rear steer is Super HICAS; no source consulted here describes a fault pattern for either system. This page did not consult NHTSA recall or complaint data, and no US specialist source with repair costs in dollars was found, so no repair cost is given. Most of the fault information here comes from a single buyer's guide, Garage Dreams, with Supercar Nostalgia as the second source for the oil pump collar.",
 "valueTrajectory": "Hagerty dates the R33's US import eligibility to January 2020, and the last cars built, in November 1998, passed 25 years in November 2023. As of December 2026, classic.com's recorded sales of standard and V-Spec cars run from $52,500 in July 2025 to $112,200 for a 1998 V-Spec in January 2026, with most between $55,000 and $74,250; a NISMO S1-specification car sold for $103,888 in December 2025. The LM Limited sold for $70,388 in May 2025 against a classic.com comparison range of $55,931 to $77,209. classic.com records one 400R at $918,000 in March 2026, for a car with a registry-verified count of 40. Earlier published estimates come from other dates and are not December 2026 figures. An undated Hagerty editorial put the average driver-quality car at $45,000 to $60,000. The Drive, in October 2024, estimated $52,000 to $101,000 depending on trim and condition. classic.com prints no benchmark or average for the R33 GT-R, so no single current value is given here.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "nhtsa-import-faq",
   "title": "Importation and Certification FAQs",
   "url": "https://www.nhtsa.gov/importing-vehicle/importation-and-certification-faqs",
   "publisher": "National Highway Traffic Safety Administration",
   "sourceType": "government",
   "reliability": "high",
   "notes": "States that a motor vehicle at least 25 years old can be lawfully imported, that the 25 year period runs from the date of the vehicle's manufacture, and that nonconforming vehicles otherwise come in through a Registered Importer."
  },
  {
   "ref": "nhtsa-import-guidelines",
   "title": "Imported from Other Countries (Non-Canadian) Vehicle Importation Guidelines",
   "url": "https://www.nhtsa.gov/sites/nhtsa.dot.gov/files/documents/imported_from_other_countries_non-canadian.pdf",
   "publisher": "National Highway Traffic Safety Administration",
   "sourceType": "government",
   "reliability": "high",
   "notes": "A vehicle without a certification label cannot be imported as conforming; the importer contracts with a Registered Importer, and NHTSA must first have determined the vehicle eligible. Does not itself state the 25-year rule."
  },
  {
   "ref": "drive-us-secrets",
   "title": "Nissan Almost Sold the R33 GT-R in the US and Other Skyline Secrets",
   "url": "https://www.thedrive.com/news/nissan-almost-sold-the-r33-gt-r-in-the-us-and-other-skyline-secrets",
   "publisher": "The Drive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "James Gilboy, August 22, 2024: the GT-R team studied the feasibility of a North American export model; the car was designed around right-hand drive and a left-hand steering shaft would sit close to the rear turbo, a thermal problem."
  },
  {
   "ref": "motor1-nearly",
   "title": "Nissan Almost Imported the Skyline GT-R to the US in the '90s",
   "url": "https://www.motor1.com/news/731344/nissan-skyline-nearly-sold-in-america/",
   "publisher": "Motor1",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Brian Silvestro, August 26, 2024, citing a Best Car Web interview: the R33 was briefly considered for importation but could not easily be converted to left-hand drive; a single-turbo alternative was dropped as not a GT-R."
  },
  {
   "ref": "hagerty-r33",
   "title": "Get an R33 Skyline GT-R while they're still hot enough to handle",
   "url": "https://hagerty.com/media/?p=129408",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Undated editorial: R33 legal for import from January 2020; 16,668 built according to the GT-R registry; 87 V-Spec N1; 188 LM Limited; 400R NISMO claim of 44, perhaps closer to 40; 276 hp advertised; first stock production car under 8 minutes at the Nurburgring; driver-quality cars $45,000 to $60,000."
  },
  {
   "ref": "hagerty-400r",
   "title": "The Nissan GT-R NISMO 400R is a justifiable JDM legend",
   "url": "https://www.hagerty.com/media/?p=177022",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "NISMO claims 44 400R cars produced, 40 positively verified by GTR-Registry; 2.8-liter RB-X GT2 engine producing 400 horsepower. No author or date printed in the fetch."
  },
  {
   "ref": "drive-review",
   "title": "1995 Nissan Skyline GT-R R33 Review",
   "url": "https://www.thedrive.com/car-reviews/1995-nissan-skyline-gt-r-r33-review",
   "publisher": "The Drive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Jeric Jaleco, October 10, 2024, US drive of an imported car: 276 hp and 260 lb-ft stock, 3,395 pounds, 250 pounds heavier than the R32, over 20 seconds quicker than the R32 at the Nurburgring, the generation a black sheep, estimated price today $52,000 to $101,000."
  },
  {
   "ref": "jalopnik-drive",
   "title": "The R33 Nissan Skyline GT-R Definitely Doesn't Drive Like A Failure",
   "url": "https://jalopnik.com/the-r33-nissan-skyline-gt-r-definitely-doesnt-drive-lik-1796687322",
   "publisher": "Jalopnik",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "July 6, 2017 drive written for US readers: the R33's reputation summed up as too big, too heavy, not the R32, not the R34; nearly 3,400 pounds; R33s legal to import starting the next year."
  },
  {
   "ref": "evo-r33",
   "title": "Nissan Skyline GT-R (R33): review, history, prices and specs",
   "url": "https://www.evo.co.uk/reviews/21215/nissan-skyline-gt-r-r33-review-history-prices-and-specs",
   "publisher": "evo",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "British supplement, May 5, 2018: 276bhp and 271lb ft; weight gain of around 100kg over the R32; V-Spec with stiffer springs and dampers and ATTESA Pro with active LSD; 100 V-Spec cars modified by Middlehurst Nissan in 1997; 400R 395bhp and 346lb ft. Not used for price."
  },
  {
   "ref": "supercarnostalgia-r33",
   "title": "Guide: Nissan R33 Skyline GT-R - a Historical & Technical Appraisal",
   "url": "https://supercarnostalgia.com/blog/nissan-r33-skyline-gtr",
   "publisher": "Supercar Nostalgia",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Production January 1995 to November 1998, over 16,000 built, all right-hand drive; 9,340 base and 6,751 V-Spec, 97 UK variants; LM Limited 188 (86 base, 102 V-Spec, but 41 and 86 elsewhere); 2,568 cc, 86 x 73.3 mm; 276bhp at 6800rpm; torque up from 260 to 271 lb-ft; 1530kg base; wheelbase 2615mm to 2720mm; Nurburgring eight minutes one second; wider oil pump collar."
  },
  {
   "ref": "garagedreams-guide",
   "title": "Buying a Nissan GT-R R33: Complete Guide",
   "url": "https://garagedreams.net/buyers-guide/buying-a-nissan-gt-r-r33-complete-guide",
   "publisher": "Garage Dreams",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Buyer's guide: 16,674 R33 GT-Rs produced; 260 lb-ft; 1,530 kg (3,373 lbs); ceramic turbine wheels brittle; rust at wheel arches and wheel wells; synchros weaker than the R34 Getrag six-speed; wider oil pump drive collar; head gasket usually not an issue on standard cars; auction check sheet; 400R 346 lb-ft. Its pound prices are not used."
  },
  {
   "ref": "speedhunters-lm",
   "title": "Forgotten But Not Gone: The R33 GT-R LM Limited",
   "url": "https://www.speedhunters.com/?p=470305",
   "publisher": "Speedhunters",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Mark Riccioni: 188 LM Limited cars from May 1996, 86 on the standard GT-R and 102 on the V-Spec; built to commemorate Nissan's return to Le Mans; Championship Blue paint, carbon spoiler blade, N1 cooling ducts."
  },
  {
   "ref": "catalog-vspec",
   "title": "Nissan Skyline GT-R V-Spec (E-BCNR33) catalog",
   "url": "https://221616.com/catalog/nissan/skyline/199308_199901/1501468/",
   "publisher": "221616.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Japanese catalog record: model code E-BCNR33, tax-included price new 535万円 (5.35 million yen), 1540kg, 280ps at 6800rpm, 37.5 kg-m (367.7 Nm) at 4400rpm, 4675 x 1780 x 1360 mm, wheelbase 2720mm, five-speed manual, sale period January 1996 to February 1997."
  },
  {
   "ref": "catalog-n1",
   "title": "Nissan Skyline GT-R V-Spec N1 (E-BCNR33) catalog",
   "url": "https://221616.com/catalog/nissan/skyline/199308_199901/10047101/",
   "publisher": "221616.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Japanese catalog record for the V-Spec N1: tax-included price new 599万円 (5.99 million yen), 280ps at 6800rpm, 37.5 kg-m at 4400rpm, five-speed manual, January 1996 to February 1997 sale period. No weight given."
  },
  {
   "ref": "classic-r33-gtr",
   "title": "Nissan Skyline GT-R - R33 Market",
   "url": "https://www.classic.com/m/nissan/skyline/r33/gt-r/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Fetched December 2026: states a total of 16,668 examples made and production until 1998, labels the car as introduced for the 1996 model year; market benchmark and averages did not load."
  },
  {
   "ref": "classic-r33-1996",
   "title": "Nissan Skyline GT-R - R33, 1996 Market",
   "url": "https://www.classic.com/m/nissan/skyline/r33/gt-r/year-1996",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Fetched December 2026: recorded sales of $103,888 (December 24, 2025, Naples, Florida), $60,500, $55,000 and $52,500 (through a dealer), $70,388 (May 23, 2025), $62,000, $69,500 and $55,833. Venue mostly not stated; buyer's premium not stated."
  },
  {
   "ref": "classic-r33-page2",
   "title": "Nissan Skyline GT-R - R33 Market, page 2",
   "url": "https://www.classic.com/m/nissan/skyline/r33/gt-r?page=2",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Fetched December 2026: 1996 NISMO 400R sold $918,000 March 7, 2026, original, 16k km; 1998 V-Spec $112,200 January 24, 2026; 1995 V-Spec $74,250 January 11, 2026 through a dealer; 1996 V-Spec $73,000 April 15, 2026; 1998 GT-R $56,033 April 26, 2026. Auction house and buyer's premium not stated."
  },
  {
   "ref": "classic-lm-lot",
   "title": "1996 Nissan Skyline R33 GT-R V-Spec LM Limited",
   "url": "https://www.classic.com/veh/1996-nissan-skyline-r33-gt-r-v-spec-lm-limited-bcn-nw5DOYp",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "LM Limited sold for $70,388 on May 23, 2025, Newport Beach, California, 70,000 km (43,496 mi), manual, blue over gray, original; comparison range $55,931 to $77,209; 111 GT-R sold in the last 5 years."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "The R33 GT-R was never sold new in the US. Nissan's GT-R team studied a North American export model and dropped it because the car was designed around right-hand drive and a left-hand steering shaft would have sat close to the rear turbocharger.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["drive-us-secrets", "motor1-nearly"],
   "evidence": [
    { "ref": "drive-us-secrets", "quote": "the steering shaft would be closer to the turbo at the rear, which would cause a thermal problem." },
    { "ref": "motor1-nearly", "quote": "The R33-generation Skyline was briefly considered for importation, but couldn't be converted to left-hand drive easily." }
   ]
  },
  {
   "section": "history",
   "claimText": "NHTSA allows a motor vehicle at least 25 years old to be imported, the 25 years running from the date of manufacture; a younger nonconforming vehicle has to come in through a Registered Importer after NHTSA has found it eligible.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["nhtsa-import-faq", "nhtsa-import-guidelines"],
   "evidence": [
    { "ref": "nhtsa-import-faq", "quote": "You should note that the 25 year period runs from the date of the vehicle's manufacture." },
    { "ref": "nhtsa-import-guidelines", "quote": "Before an RI can modify a vehicle, NHTSA must have determined that the vehicle is eligible for importation" }
   ]
  },
  {
   "section": "production",
   "claimText": "R33 GT-R production ran from January 1995 to November 1998, all cars right-hand drive; Hagerty dates import eligibility to January 2020, so the last cars built passed 25 years in November 2023. classic.com labels the car as introduced for the 1996 model year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-r33", "hagerty-r33", "classic-r33-gtr"],
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "R33 GT-R production ended in November 1998 by which time over 16,000 had been built, all of which were right-hand drive." },
    { "ref": "supercarnostalgia-r33", "quote": "Production started 15 months later in January 1995." },
    { "ref": "hagerty-r33", "quote": "In January 2020, the next GT-R generation, the R33, became legal for import" },
    { "ref": "classic-r33-gtr", "quote": "Introduced for the 1996 model year (late 1995 in Europe)" }
   ]
  },
  {
   "section": "production",
   "claimText": "The V-Spec listed in the Japanese catalog at 5.35 million yen and the V-Spec N1 at 5.99 million yen, tax included, for the January 1996 to February 1997 period; the car was not sold new in the US, so no US price exists.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["catalog-vspec", "catalog-n1"],
   "evidence": [
    { "ref": "catalog-vspec", "quote": "535万円" },
    { "ref": "catalog-n1", "quote": "599万円" }
   ]
  },
  {
   "section": "production",
   "claimText": "Total R33 GT-R production is disputed: classic.com and Hagerty give 16,668, Garage Dreams gives 16,674, and Supercar Nostalgia says over 16,000 while itemizing 9,340 base cars and 6,751 V-Spec cars, which add to 16,091.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["classic-r33-gtr", "hagerty-r33", "garagedreams-guide", "supercarnostalgia-r33"],
   "conflictNote": "classic.com states 16,668 and Hagerty states 16,668 citing the GT-R registry. Garage Dreams states 16,674. Supercar Nostalgia states over 16,000 and itemizes 9,340 base and 6,751 V-Spec cars, a computed 16,091 that omits other variants. Not resolved by any source consulted here.",
   "computed": ["16,091"],
   "evidence": [
    { "ref": "classic-r33-gtr", "quote": "At the end of production, a total of 16,668 examples had been made." },
    { "ref": "hagerty-r33", "quote": "Nissan produced 16,668 R33 GT-Rs, according to the GT-R registry" },
    { "ref": "garagedreams-guide", "quote": "In total 16,674 fourth generation R33 GT-Rs were produced." },
    { "ref": "supercarnostalgia-r33", "quote": "This figure comprises 9340 base spec. GT-Rs (including 41 to LM Limited trim)." },
    { "ref": "supercarnostalgia-r33", "quote": "There were also 6751 V-spec GT-Rs (including 86 to LM Limited trim and 97 UK variants)." },
    { "ref": "supercarnostalgia-r33", "quote": "R33 GT-R production ended in November 1998 by which time over 16,000 had been built, all of which were right-hand drive." }
   ]
  },
  {
   "section": "production",
   "claimText": "188 LM Limited cars were built from May 1996 to commemorate Nissan's return to Le Mans, all in Championship Blue; Speedhunters splits them 86 standard and 102 V-Spec, while another passage of Supercar Nostalgia gives 41 and 86.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["speedhunters-lm", "hagerty-r33", "supercarnostalgia-r33"],
   "conflictNote": "Speedhunters, Hagerty and Supercar Nostalgia agree on 188 in total. Speedhunters states 86 standard and 102 V-Spec, and Supercar Nostalgia's LM section agrees, but its production section counts 41 base and 86 V-Spec LM Limited cars. The split is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "speedhunters-lm", "quote": "Only 188 examples of the LM Limited were produced from May 1996." },
    { "ref": "speedhunters-lm", "quote": "Eighty six of these wore the standard GT-R badge and the remaining 102 were built on V-Spec models." },
    { "ref": "hagerty-r33", "quote": "(just 188 total built)" },
    { "ref": "supercarnostalgia-r33", "quote": "This figure comprises 9340 base spec. GT-Rs (including 41 to LM Limited trim)." }
   ]
  },
  {
   "section": "production",
   "claimText": "NISMO claims 44 400R cars were built and the GT-R Registry has positively verified 40; the car used a 2.8-liter RB-X GT2 engine.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-400r", "hagerty-r33"],
   "evidence": [
    { "ref": "hagerty-400r", "quote": "NISMO claims 44 produced, however 40 have been positively verified to exist by GTR-Registry." },
    { "ref": "hagerty-400r", "quote": "NISMO’s 2.8-liter RB-X GT2 engine proudly produced 400 horsepower." },
    { "ref": "hagerty-r33", "quote": "NISMO claims production at 44 units, although that figure may be closer to 40." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 400R is rated at 395 hp (400 PS) and 346 lb-ft by evo and Garage Dreams; Hagerty gives 400 horsepower.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["evo-r33", "garagedreams-guide", "hagerty-400r"],
   "evidence": [
    { "ref": "evo-r33", "quote": "The result was 395bhp and 346lb ft of torque" },
    { "ref": "garagedreams-guide", "quote": "395 bhp (400 PS/295 kW) at 6,800 rpm" },
    { "ref": "hagerty-400r", "quote": "NISMO’s 2.8-liter RB-X GT2 engine proudly produced 400 horsepower." }
   ]
  },
  {
   "section": "production",
   "claimText": "Hagerty counts 87 V-Spec N1 cars; this is a single-source figure and no second source consulted gives an N1 count.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-r33"],
   "evidence": [
    { "ref": "hagerty-r33", "quote": "with only 87 produced" }
   ]
  },
  {
   "section": "production",
   "claimText": "evo says 100 V-Spec cars were modified for the UK by Middlehurst Nissan in 1997, while Supercar Nostalgia counts 97 UK variants within V-Spec production.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["evo-r33", "supercarnostalgia-r33"],
   "conflictNote": "evo states 100 UK V-Spec cars; Supercar Nostalgia states 97 UK variants. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "evo-r33", "quote": "In 1997, 100 V-spec cars were modified by Middlehurst Nissan in the UK" },
    { "ref": "supercarnostalgia-r33", "quote": "There were also 6751 V-spec GT-Rs (including 86 to LM Limited trim and 97 UK variants)." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The RB26DETT displaces 2,568 cc from an 86 x 73.3 mm bore and stroke and is rated at 276 hp (280 PS) at 6,800 rpm, unchanged from the R32.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-r33", "catalog-vspec", "evo-r33"],
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "it displaced 2568cc thanks to a bore and stroke of 86mm and 73.3mm respectively." },
    { "ref": "catalog-vspec", "quote": "280ps（206kW）/6800rpm" },
    { "ref": "evo-r33", "quote": "power was pegged at 276bhp (identical to the R32)" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Peak torque is given as 271 lb-ft at 4,400 rpm by evo, Supercar Nostalgia and the Japanese catalog figure of 37.5 kg-m, and as 260 lb-ft by The Drive and Garage Dreams.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["evo-r33", "supercarnostalgia-r33", "catalog-vspec", "drive-review", "garagedreams-guide"],
   "conflictNote": "evo and Supercar Nostalgia give 271 lb-ft, and the Japanese catalog gives 37.5 kg-m (367.7 Nm), which is 271 lb-ft. The Drive and Garage Dreams give 260 lb-ft, the figure Supercar Nostalgia attributes to the R32. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "evo-r33", "quote": "to a peak of 271lb ft" },
    { "ref": "supercarnostalgia-r33", "quote": "An improved intake camshaft was also fitted that upped the torque rating from 260lb-ft to 271lb-ft at 4400rpm." },
    { "ref": "catalog-vspec", "quote": "37.5kg・m（367.7N・m）/4400rpm" },
    { "ref": "drive-review", "quote": "pushing 276 horsepower and 260 lb-ft" },
    { "ref": "garagedreams-guide", "quote": "353 Nm (260 lb-ft) @ 4,400rpm" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The base car weighs 3,373 lb (1,530 kg) and the V-Spec 3,395 lb (1,540 kg); The Drive also gives 3,395 pounds.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-r33", "garagedreams-guide", "catalog-vspec", "drive-review"],
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "The base model weighed in at 1530kg and the V-spec was 10kg heavier." },
    { "ref": "garagedreams-guide", "quote": "1,530 kg (3,373 lbs)" },
    { "ref": "catalog-vspec", "quote": "1540kg" },
    { "ref": "drive-review", "quote": "3,395 pounds" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The wheelbase grew from 103.0 in (2,615 mm) on the R32 to 107.1 in (2,720 mm), and the V-Spec measures 184.1 in (4,675 mm) long, 70.1 in (1,780 mm) wide and 53.5 in (1,360 mm) high.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-r33", "catalog-vspec"],
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "extended from 2615mm to 2720mm" },
    { "ref": "catalog-vspec", "quote": "4675mm×1780mm×1360mm" }
   ]
  },
  {
   "section": "history",
   "claimText": "evo puts the R33's weight gain over the R32 at around 220 lb (100 kg), and The Drive describes it as 250 pounds heavier than the R32.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["evo-r33", "drive-review"],
   "evidence": [
    { "ref": "evo-r33", "quote": "all accounting for a weight gain of around 100kg (over the R32)." },
    { "ref": "drive-review", "quote": "At an estimated 3,400 pounds, it’s 250 pounds heavier than the svelte R32" }
   ]
  },
  {
   "section": "history",
   "claimText": "The R33's Nurburgring time is disputed: Supercar Nostalgia gives eight minutes and one second with Motoharu Kurosawa driving, Hagerty calls it the first stock production car under eight minutes, and The Drive says it was over 20 seconds quicker than the R32.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["supercarnostalgia-r33", "hagerty-r33", "drive-review"],
   "conflictNote": "Supercar Nostalgia states eight minutes and one second. Hagerty states it was the first stock production car to lap the Nurburgring in less than 8 minutes. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "Driven by Motoharu Kurosawa, the new R33 GT-R set a record time of eight minutes and one second." },
    { "ref": "hagerty-r33", "quote": "first stock production car to lap the Nürburgring in less than 8 minutes" },
    { "ref": "drive-review", "quote": "over 20 seconds quicker than the R32" }
   ]
  },
  {
   "section": "specs",
   "claimText": "ATTESA E-TS was revised to factor in yaw rate and Super HICAS was overhauled; the V-Spec added stiffer springs and dampers and an ATTESA Pro system with an active limited-slip differential.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-r33", "evo-r33"],
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "Nissan revised the ATTESSA E-TS full-time four-wheel drive system to factor in yaw rates and improve stability on rougher roads." },
    { "ref": "evo-r33", "quote": "a 'Pro' version of the ATTESA 4WD that included an active limited-slip differential." },
    { "ref": "supercarnostalgia-r33", "quote": "The Super HICAS four-wheel steering was also overhauled." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The GT-R used a five-speed manual gearbox, whose synchros Garage Dreams describes as not as strong as those of the R34's six-speed Getrag.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["catalog-vspec", "garagedreams-guide"],
   "evidence": [
    { "ref": "catalog-vspec", "quote": "５MT" },
    { "ref": "garagedreams-guide", "quote": "the synchros aren’t quite as strong as the ones on the six-speed Getrag gearbox from the R34 GT-R." }
   ]
  },
  {
   "section": "history",
   "claimText": "The R33 has carried a middle-child reputation in the US press: Jalopnik summed it up in 2017 as too big, too heavy, not the R32 and not the R34, and The Drive in 2024 called the generation a black sheep.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["jalopnik-drive", "drive-review"],
   "evidence": [
    { "ref": "jalopnik-drive", "quote": "Too big. Too heavy. Not the R32. Not the R34." },
    { "ref": "drive-review", "quote": "the R33 generation remains a black sheep." }
   ]
  },
  {
   "section": "problems",
   "claimText": "The factory exhaust turbine wheels are ceramic and brittle, rust appears around the wheel arches and inside the wheel wells, and head gasket failure is not usually an issue on standard cars; these come from a single buyer's guide.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["garagedreams-guide"],
   "evidence": [
    { "ref": "garagedreams-guide", "quote": "The stock exhaust turbine wheels are ceramic and are known to be incredibly brittle." },
    { "ref": "garagedreams-guide", "quote": "Around the wheel arches and inside the wheel wells" },
    { "ref": "garagedreams-guide", "quote": "Head gasket failure isn’t usually too much of an issue on standard R33 GT-Rs" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Nissan fitted the R33's RB26DETT with a wider oil pump drive collar because the R32's had failed in high-power applications.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["supercarnostalgia-r33", "garagedreams-guide"],
   "evidence": [
    { "ref": "supercarnostalgia-r33", "quote": "The weak oil pump drive collar in the R32 engine was widened as this had been found to fail in high power applications." },
    { "ref": "garagedreams-guide", "quote": "Nissan installed a new wider oil pump drive collar as the old one tended to fail in higher power applications." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026, classic.com records 1996 R33 GT-R sales in 2025 including $52,500 and $55,000 through a dealer, $62,000, $69,500 and $103,888 for a car in Naples, Florida on December 24, 2025; it does not state buyer's premium.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-r33-1996"],
   "evidence": [
    { "ref": "classic-r33-1996", "quote": "Naples, Florida, USA" },
    { "ref": "classic-r33-1996", "quote": "Sold $103,888 Dec 24, 2025" },
    { "ref": "classic-r33-1996", "quote": "Sold $52,500 RevHard Motors verified Jul 3, 2025" },
    { "ref": "classic-r33-1996", "quote": "Sold $55,000 RevHard Motors verified Oct 1, 2025" },
    { "ref": "classic-r33-1996", "quote": "Sold $62,000 RevHard Motors verified May 6, 2025" },
    { "ref": "classic-r33-1996", "quote": "Sold $69,500 Mar 26, 2025" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026, classic.com records 2026 sales of a NISMO 400R at $918,000 on March 7, a 1998 V-Spec at $112,200 on January 24, a 1995 V-Spec at $74,250 on January 11 through a dealer, a 1996 V-Spec at $73,000 and a 1998 GT-R at $56,033; auction house and buyer's premium are not stated.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-r33-page2"],
   "evidence": [
    { "ref": "classic-r33-page2", "quote": "Sold $918,000 Mar 7, 2026" },
    { "ref": "classic-r33-page2", "quote": "Sold $112,200 Jan 24, 2026" },
    { "ref": "classic-r33-page2", "quote": "Sold $74,250 TampaGarage verified Jan 11, 2026" },
    { "ref": "classic-r33-page2", "quote": "$73,000" },
    { "ref": "classic-r33-page2", "quote": "Sold $56,033 Apr 26, 2026" }
   ]
  },
  {
   "section": "market",
   "claimText": "An LM Limited sold for $70,388 on May 23, 2025 in Newport Beach, California, with 43,496 miles (70,000 km); classic.com gives a comparison range of $55,931 to $77,209 and counts 111 GT-R sales in five years.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-lm-lot", "classic-r33-1996"],
   "evidence": [
    { "ref": "classic-lm-lot", "quote": "indicating a price range from $55,931 - $77,209." },
    { "ref": "classic-lm-lot", "quote": "There were 111 GT-R sold in the last 5 years." },
    { "ref": "classic-lm-lot", "quote": "70,000 km (43,496 mi)" },
    { "ref": "classic-r33-1996", "quote": "Sold $70,388 May 23, 2025" }
   ]
  },
  {
   "section": "market",
   "claimText": "An undated Hagerty editorial put the average driver-quality R33 GT-R at $45,000 to $60,000, and The Drive's October 2024 review estimated $52,000 to $101,000 depending on trim and condition; neither is a December 2026 figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-r33", "drive-review"],
   "evidence": [
    { "ref": "hagerty-r33", "quote": "The average driver-quality car will run you between $45,000 and $60,000." },
    { "ref": "drive-review", "quote": "$52,000 to $101,000 (based on trim and condition)" }
   ]
  }
 ]
};
