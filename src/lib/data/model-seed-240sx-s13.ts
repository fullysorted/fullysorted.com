/**
 * Researched model draft - Nissan 240SX, S13 (US model years 1989-1994).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seed240sxS13 = {
 "slug": "nissan/240sx-s13",
 "make": "Nissan",
 "model": "240SX",
 "generation": "S13",
 "generationCode": "S13",
 "trim": null,
 "yearStart": 1989,
 "yearEnd": 1994,
 "bodyStyles": [
  "2-door notchback coupe (1989-1993)",
  "2-door fastback, also called a hatchback (1989-1993)",
  "2-door convertible converted by ASC, power top (1992-1994)"
 ],
 "engines": [
  "2,389 cc KA24E inline-four, naturally aspirated, single overhead cam, 12 valves, 140 hp and 152 lb-ft, US model years 1989-1990",
  "2.4-liter KA24DE inline-four, naturally aspirated, dual overhead cams, 16 valves, 155 hp and 160 lb-ft, US model years 1991-1994"
 ],
 "productionTotal": null,
 "productionNotes": "No Nissan production figure for the US-market S13 was found, so no total is given. The year-by-year table repeated by NICOclub and FR Sport traces to no Nissan document in the sources read. NICOclub, a Nissan owners' club site, prints it as the number exported, including convertibles: 68,118 for 1989, 60,582 for 1990, 34,534 for 1991, 27,033 for 1992, 21,471 for 1993 and 1,391 for 1994. The parts retailer FR Sport prints the same rows as US model-year counts and credits Wikipedia. That is one dataset, not two confirmations. Its rows add up to 213,129, which is a sum made here and not a production figure. The Truth About Cars says the S13 sold 60,000 to 70,000 in the US during its best years.\n\nConvertible counts conflict. The same table has 2,327 for 1992, 4,602 for 1993 and 1,391 for 1994, a sum of 8,320, which FR Sport says its original notes attribute to American Specialty Cars. The user-edited Fandom wiki gives 2,102, 3,892 and 1,167, a sum of 7,161, and names no source. Its copy of the yearly table also gives 1,167 for all 1994 cars, against 1,391 on NICOclub and FR Sport. CarBuzz gives roughly 8,000 and places them all in the 1993 and 1994 model years, though Consumer Guide and Cars.com both have a 1992 convertible. NICOclub adds that in 1994 \"the only 240sx sold were the leftover convertibles from 1993.\" None of this is settled by the sources read. No count was found by engine, gearbox, trim, coupe against fastback, or HICAS option.\n\nUS prices come from a Chicago Tribune review for 1989 and from Cars.com for 1992 and 1994; no Nissan price sheet was found. Not covered: Nissan's own US press material, EPA and NHTSA records read at source, and a period instrumented acceleration test. Fuel economy and recall details come from Consumer Guide and CarComplaints.",
 "notableTrims": [
  {
   "name": "1989-1990 XE coupe",
   "note": "The notchback, with the single-cam KA24E at 140 hp. The Chicago Tribune gave a 1989 base price of $12,999, $200 below the fastback."
  },
  {
   "name": "1989-1990 SE fastback",
   "note": "The sporting version at launch, $13,199 in 1989. Antilock brakes were a $1,400 option offered on this body only."
  },
  {
   "name": "1991-1993 coupe and fastback (KA24DE)",
   "note": "Redesigned front bumper and the twin-cam engine at 155 hp. In 1992 Cars.com lists base and SE versions of both bodies, from $14,515 to $18,265."
  },
  {
   "name": "LE fastback",
   "note": "Arrived for 1991 with leather upholstery and was gone from the 1993 range. In 1992 it listed at $19,320 with the five-speed and $20,145 with the automatic."
  },
  {
   "name": "HICAS fastbacks",
   "note": "Some 1991-on hatchbacks carried the optional Super HICAS four-wheel steering. NICOclub says most enthusiasts disable it. No count was found."
  },
  {
   "name": "1992-1994 convertible",
   "note": "Shipped from Japan as a coupe and converted by ASC. The only body offered for 1994, when NICOclub says the cars sold were leftovers from 1993. Listed at $21,995 in 1992 and $23,969 in 1994."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive",
  "chassis": "Two-door body on a 97.4 in wheelbase, shared by the coupe and fastback",
  "engine": "2,389 cc KA24E single-cam 12-valve inline-four (1989-1990); 2.4-liter KA24DE twin-cam 16-valve inline-four (1991-1994)",
  "power": "140 hp (KA24E); 155 hp (KA24DE)",
  "torque": "152 lb-ft (KA24E); 160 lb-ft (KA24DE)",
  "transmission": "Five-speed manual or four-speed automatic; convertible automatic only per NICOclub, disputed by CarBuzz",
  "weight": "2,684 lb, per The Morning Call's review of the 1989 car (single source; body and gearbox not stated)",
  "acceleration": "0-60 mph in 8.8 seconds, a claimed figure reported by the Chicago Tribune for the 1989 car; no instrumented test figure was found",
  "suspension": "MacPherson struts in front; multilink independent rear, derived from Nissan's MID-4 mid-engine concept per Road & Track",
  "four_wheel_steering": "Super HICAS, optional on some hatchbacks from 1991",
  "brakes": "Discs standard; antilock brakes $1,400 extra on the 1989 SE fastback",
  "dimensions": "Length 178.0 in, width 66.5 in, height 50.8 in",
  "lateral_grip": "0.82 g, Road & Track, 1989 car",
  "fuel_economy": "EPA city and highway per Consumer Guide: single-cam 20 and 27 mpg manual, 20 and 25 automatic; twin-cam 22 and 28 manual, 21 and 26 automatic",
  "us_price_1989": "$12,999 coupe; $13,199 fastback",
  "us_price_1992": "$14,515 for the base coupe with five-speed to $21,995 for the convertible",
  "us_price_1994": "$23,969, convertible only"
 },
 "summary": "The S13 240SX was Nissan's rear-drive sports coupe for North America, sold in the US for model years 1989 through 1994 as the successor to the 200SX. It came as a notchback coupe and a fastback, joined for 1992 by a convertible that ASC built from finished coupes. The 1989 and 1990 cars used the 2.4-liter single-cam KA24E with 140 hp; from 1991 the twin-cam KA24DE made 155 hp. The turbocharged engines fitted to the Silvia and 180SX in other markets were not sold here. Four-wheel steering, called Super HICAS, was optional on some later hatchbacks. No Nissan production total was found, and the convertible counts in circulation conflict. The Truth About Cars says most were chopped up long ago, and Hagerty that unmodified, uncrashed cars are very difficult to find. As of December 2026 classic.com's benchmark for the model is $15,294, and three 1989 cars it labels original sold for $11,225 to $15,000 during the year.",
 "history": "## A sports coupe shaped by insurance rates\n\nHagerty describes the S13 as conceived as a modest, sensible two-door for the lower end of the market. In the US it had a specific problem to solve. Road & Track, reviewing the 1989 car, wrote that rising liability-insurance rates for young buyers of sporty cars had hurt sales dramatically. The US car therefore came with a normally aspirated four-cylinder only; Nissan, the magazine said, shunned turbocharging or an optional V6 for insurance reasons. The Chicago Tribune called the result a remake of the old 200SX economy car into a sports coupe, and noted that Nissan had stuck with rear drive. The Morning Call's reviewer called the weight-balance argument for rear drive somewhat moot.\n\nRoad & Track traced the 2,389 cc engine to the block of the Nissan Hardbody pickup, and the independent rear suspension to the MID-4, a mid-engine concept sports car. It also compared the 140 hp output with that of the original 240Z's six.\n\n## 1989 and 1990: the single-cam cars\n\nThere were two versions at launch, a formal notchback XE and a fastback SE. The Chicago Tribune gave base prices of $12,999 and $13,199, a 97.4-inch wheelbase, and a claimed 0-60 mph time of 8.8 seconds. Antilock brakes cost $1,400 and were limited to the fastback. Road & Track measured grip at 0.82 g and wrote of an uncanny balance of good stick with excellent impact harshness. The Tribune's complaint was the back seat, which it said was impossible for an adult to use.\n\n## 1991: the twin-cam and HICAS\n\nFor 1991 Nissan redesigned the front bumper and changed to the KA24DE, with dual overhead cams, 16 valves, 155 hp and 160 lb-ft. An LE hatchback joined the range. Four-wheel steering arrived the same year, and some hatchbacks were built with the optional Super HICAS system or a limited-slip differential.\n\n## The convertible\n\nThe open car came for 1992. Coupes were shipped from Japan and converted by ASC in the US, with a power top. Consumer Guide and Cars.com both list it that year as an automatic, and Cars.com gives $21,995. NICOclub says every convertible was built as an automatic. CarBuzz tells it differently, with a 1993 start and a five-speed manual as standard; that conflict is not resolved here. The leather-trimmed LE hatchback was gone for 1993, and by 1994 the convertible was the only 240SX in the catalog, at $23,969. NICOclub says of that year that \"the only 240sx sold were the leftover convertibles from 1993.\" The S14 replaced it for 1995.\n\n## What the US did not get\n\nThe turbocharged engines offered in the S13 abroad were never sold here. The Truth About Cars notes that the Silvia and 180SX were available outside North America with a turbocharged 1.8-liter engine, and Hagerty that American buyers missed the later 202 hp SR20DET, a turbocharged and intercooled four. No turbocharged 240SX was offered.\n\n## From used car to drift car\n\nThe Truth About Cars called the 240SX eminently suitable for drifting. The same site wrote in 2019 that most had been chopped up long ago, with a few remaining original. Hagerty says unmodified and uncrashed cars are very difficult to find.",
 "marketNotes": "As of December 2026 classic.com's benchmark for the S13 240SX is $15,294. classic.com labels its listings Original, Modified, Custom or Project. Original, in its definition, means close to factory specification irrespective of condition; Custom covers highly modified cars with uprated engine swaps or body conversions. On its page for 1989 cars, four of the eleven listings carry the Original & Highly Original label.\n\nThree of those four show a sale price. One with 64,000 miles sold for $15,000 on Bring a Trailer in September 2026, one with 121,000 miles sold for $13,000 through the dealer Takumi Motor Company in December 2026, and one with 166,000 miles sold for $11,225 on Cars & Bids in February 2026. In the same list a Custom car sold for $25,018 on Bring a Trailer in October 2026; it was shown at 135,000 miles but marked TMU, true mileage unknown. A Project car sold for $9,000 in September 2026.\n\nA copy of classic.com's main 240SX page with listings to April 2025 shows a 1989 SE marked original, with 17,000 miles, sold for $39,000 that month, and a 1990 SE with 63,000 miles sold for $22,750 in March 2025. That copy gives $54,000 as the top recorded sale and $5,500 as the lowest.\n\nclassic.com does not say whether these prices include a buyer's premium. No separate convertible or HICAS benchmark was found, so none is given as of December 2026.",
 "whatToLookFor": "The engine dates a stock US car: a KA24E in 1989 and 1990, a KA24DE from 1991, with no turbocharger in either case. The turbocharged SR20DET was not sold here. The front bumper was redesigned for 1991, which eliminated what NICOclub calls the pignose openings of the earlier car.\n\nGarage Dreams names the rear wheel wells and frame rails as rust points, and treats welded plates on the rails as a sign that they had rusted through. It describes accident damage as a nightmare to fix and in many cases irreparable. On manual cars it notes possible synchro wear, and at the rear a sag caused by bad bushings.\n\nHICAS four-wheel steering was optional on some hatchbacks from 1991. NICOclub says most enthusiasts disable it.\n\nOn a convertible, the automatic gearbox is consistent with NICOclub, Consumer Guide and Cars.com. A manual convertible is a contested item: CarBuzz says a five-speed was standard and that manual cars are especially hard to come by, while NICOclub says all were built as automatics.\n\nBody style and trim also date a car. The LE hatchback arrived for 1991 and was gone for 1993, the convertible came for 1992, and in 1994 the convertible was the only body offered.",
 "commonProblems": "NICOclub says a rattling sound from the front of the engine can be the timing chain guides, and Garage Dreams says the tensioner and guides wear over time and need replacement. Consumer Guide is more specific about 1990 cars: the tensioner tends to fail, damaging the timing cover and allowing coolant to leak into the oil pan. Garage Dreams describes oil leaks from the front crank seal as common.\n\nNICOclub ties rust to snow, ice and salt spray, and Garage Dreams points to the rear wheel wells and the frame rails. On manual cars the synchros can wear, and a sagging rear is usually caused by bad bushings. Consumer Guide lists a differential pinion seal prone to leaking on 1992 cars, and a fuel-door catch that breaks easily on 1990-1992 cars, after which the door will not stay closed.\n\nOne recall is listed for the 1991 car on CarComplaints, dated May 24, 1995, for the front seat belt buckles. The release button can break and drop pieces inside, causing improper operation; Consumer Guide lists it for 1990 and 1991 cars. The campaign covered 2,730,462 vehicles in all. NHTSA's own record was not read for this page, and no US repair costs were found in a source worth citing.",
 "valueTrajectory": "New prices ran from $12,999 for a 1989 coupe to $23,969 for a 1994 convertible. Consumer Guide's undated used-car page for the 1990-1994 models gives a good-condition range of $1,000 to $2,600; the page does not say when that applied.\n\nclassic.com's benchmark stood at $16,922 in a copy of its page with listings to April 2025, and is $15,294 as of December 2026. Two readings of a benchmark do not establish a trend.\n\nIndividual sales spread much wider than that. In the April 2025 copy the recorded range runs from $5,500 to $54,000, and a 1989 SE marked original with 17,000 miles sold for $39,000 that month. During 2026, three 1989 cars marked original, with between 64,000 and 166,000 miles, sold for $11,225 to $15,000. A 1989 car marked Custom, with its true mileage unknown, sold for $25,018 in October 2026. These are single sales from a small set of listings, and classic.com's Original label describes specification and not condition.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "rt-1989",
   "title": "R&T's Review of the 1989 240sx",
   "url": "https://forums.nicoclub.com/r-t-s-review-of-the-1989-240sx-t185339.html",
   "publisher": "NICOclub forums (reprint of Road & Track)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Reprint of Road & Track's 1989 review on an owners' forum: 2,389 cc engine from the Hardbody truck block, 140 hp, MID-4 derived rear suspension, 0.82 g, XE notchback and SE fastback, insurance rates and sales. Its specification box is not in the reprint."
  },
  {
   "ref": "tribune-1989",
   "title": "1989 Nissan 240SX review, chicagotribune.com's view",
   "url": "https://www.cars.com/reviews/chicagotribune-coms-view-1420689057825",
   "publisher": "Chicago Tribune via Cars.com",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Period US newspaper review: 1989 base prices $13,199 fastback and $12,999 notchback, claimed 0-60 mph in 8.8 seconds, $1,400 antilock option on the SE fastback, 97.4-inch wheelbase, 178-inch length, rear seat complaint. No author or date shown."
  },
  {
   "ref": "morningcall-1989",
   "title": "1989 Nissan 240SX review, The Morning Call and mcall.com's view",
   "url": "https://www.cars.com/reviews/the-morning-call-and-mcall-coms-view-1420689103037",
   "publisher": "The Morning Call via Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Second period US newspaper review of the 1989 fastback: curb weight 2,684 lb, MacPherson struts in front and a multi-link rear, and the view that the weight-balance argument for rear drive had become moot. No author or date shown."
  },
  {
   "ref": "nico-guide",
   "title": "Nissan 240sx Buying Guide",
   "url": "https://www.nicoclub.com/?p=4911",
   "publisher": "NICOclub",
   "sourceType": "club-forum",
   "reliability": "medium",
   "notes": "Owners' club guide, December 10, 2009: KA24E 140 hp and 152 lb-ft, KA24DE 155 hp and 160 lb-ft, Super HICAS option, ASC convertibles all automatic, no 1994 coupes or hatchbacks, number exported by year and convertibles by year, chain guide rattle, rust. Says the only 1994 sales were leftover 1993 convertibles. No source given for its counts."
  },
  {
   "ref": "frsport",
   "title": "Nissan 240SX Guide to the S13 and S14",
   "url": "https://frsport.com/blogs/tech-articles/240sx",
   "publisher": "FR Sport",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "US parts retailer's guide that states it adapts text and tables from the Wikipedia article Nissan 240SX under CC BY-SA 4.0. Reproduces that article's table under the heading U.S. model-year counts, with convertible counts attributed to American Specialty Cars. Not an independent source for anything NICOclub or another page also states."
  },
  {
   "ref": "hagerty-silvia",
   "title": "How the Nissan Silvia (240SX) went from humble coupe to drift king",
   "url": "https://www.hagerty.com/media/?p=45814",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial history: S13 conceived as a modest two-door, KA24E then 155 hp KA24DE in North America, SR20DET with 202 hp not sold here, four-wheel steering from 1991, scarcity of unmodified cars. Its median values are undated and are not used."
  },
  {
   "ref": "ttac-rare-rides",
   "title": "Rare Rides: A 240SX From 1992, Where Stock Is Wonderful",
   "url": "https://www.thetruthaboutcars.com/2019/09/rare-rides-a-240sx-from-1992-where-stock-is-wonderful/?print=1",
   "publisher": "The Truth About Cars",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Corey Lewis, September 30, 2019: two body styles from the start, 140 hp for the first two model years, turbocharged 1.8 outside North America only, coupes sent to ASC, most cars chopped up with a few original, S14 for 1995."
  },
  {
   "ref": "ttac-curbside",
   "title": "Curbside Classic: 1989 Nissan 240SX (And Silvia/SX History)",
   "url": "https://thetruthaboutcars.com/2010/10/curbside-classic-1989-nissan-240sx-and-silviasx-history/",
   "publisher": "The Truth About Cars",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Paul Niedermeyer, October 21, 2010: US S13 sales of 60,000 to 70,000 in its best years, 140 hp KA24E for 1989-1990, multi-link rear suspension, suitability for drifting."
  },
  {
   "ref": "carbuzz-convertible",
   "title": "Nissan Sold The Drift-Happy 240SX As A Droptop For US Customers",
   "url": "https://www.aol.com/articles/nissan-sold-drift-happy-240sx-151011802.html",
   "publisher": "CarBuzz via AOL",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "Matt Nelson, March 1, 2026: roughly 8,000 convertibles, placed in the 1993 and 1994 model years, five-speed manual said to be standard, original price reportedly around $22,695. Disagrees with the other sources on the start year and is cited for the conflict."
  },
  {
   "ref": "consumerguide",
   "title": "1990-94 Nissan 240SX",
   "url": "https://consumerguide.com/used/1990-94-nissan-240sx",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US model-year changes 1990-1994, 1992 Limited Edition convertible with automatic and power top, SE convertible alone for 1994, dimensions, EPA ratings by gearbox, seat belt recall, fuel-door catch, 1990 chain tensioner, undated used price range of $1,000 to $2,600."
  },
  {
   "ref": "cars-com-1992",
   "title": "1992 Nissan 240SX",
   "url": "https://www.cars.com/research/nissan-240sx-1992/",
   "publisher": "Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US starting prices for eleven 1992 trims, from $14,515 for the base five-speed coupe to $21,995 for the automatic SE Ltd Edition convertible, the only convertible listed. LE fastback $19,320 and $20,145."
  },
  {
   "ref": "cars-com-1994",
   "title": "1994 Nissan 240SX",
   "url": "https://www.cars.com/research/nissan-240sx-1994",
   "publisher": "Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Lists a single 1994 style, a convertible, with a starting price of $23,969."
  },
  {
   "ref": "classic-240sx",
   "title": "Nissan 240SX - S13 Market",
   "url": "https://classic.com/m/nissan/silvia/s13/240sx",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Copy retrieved for this page has listings to April 2025: benchmark $16,922, top sale $54,000, lowest $5,500, a 17,000-mile 1989 SE sold for $39,000 on April 4, 2025 and a 63,000-mile 1990 SE for $22,750 on March 28, 2025."
  },
  {
   "ref": "classic-240sx-p2",
   "title": "Nissan 240SX - S13 Market, page 2",
   "url": "https://www.classic.com/m/nissan/silvia/s13/240sx/?page=2",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: benchmark $15,294 for the S13 240SX. Listings from February to May 2026, with originality labels. Average and top sale fields did not load."
  },
  {
   "ref": "classic-1989",
   "title": "1989 Nissan 240SX - S13 Market",
   "url": "https://www.classic.com/m/nissan/silvia/s13/240sx/year-1989",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: eleven 1989 listings to December 11, 2026, four labeled Original & Highly Original. Sales of $25,018, $15,000, $13,000, $11,225 and $9,000 with mileage and venue. Does not say whether prices include buyer's premium. Shows the $25,018 car's mileage as TMU and defines the Original, Modified, Custom and Project labels."
  },
  {
   "ref": "carcomplaints-1991",
   "title": "Recall List for the 1991 Nissan 240SX",
   "url": "https://www.carcomplaints.com/Nissan/240SX/1991/recalls",
   "publisher": "CarComplaints.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Republishes the federal recall listing for the 1991 car: one recall, front belt buckles, announced May 24, 1995, 2,730,462 units."
  },
  {
   "ref": "garagedreams",
   "title": "Nissan 240SX, 180SX & S13 Silvia Buyer's Guide",
   "url": "https://garagedreams.net/buyers-guide/nissan-240sx-180sx-s13-silvia-buyers-guide",
   "publisher": "Garage Dreams",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Condition guide: rust in rear wheel wells and frame rails, front crank seal leaks, chain tensioner and guides, synchro wear, rear bushings, accident damage, no turbocharged KA24DE in the 240SX."
  },
  {
   "ref": "fandom-240sx",
   "title": "Nissan 240SX",
   "url": "https://automobile.fandom.com/wiki/Nissan_240SX",
   "publisher": "Automobile Wiki (Fandom)",
   "sourceType": "encyclopedia",
   "reliability": "low",
   "notes": "User-edited wiki with no source for its counts. Same totals as NICOclub for 1989-1993 but 1,167 for 1994, and convertibles of 2,102, 3,892 and 1,167 for 1992, 1993 and 1994. Cited only for the disagreement."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "The 240SX was introduced for the 1989 model year as the North American successor to the 200SX, conceived as a modest, sensible two-door for the lower end of the market.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "frsport",
    "hagerty-silvia",
    "tribune-1989",
    "rt-1989"
   ],
   "evidence": [
    {
     "ref": "frsport",
     "quote": "Nissan introduced the 240SX for the 1989 model year as the North American successor to the rear-wheel-drive 200SX."
    },
    {
     "ref": "hagerty-silvia",
     "quote": "Nissan conceived the car as a modest, sensible two-door for the lower end of the market"
    },
    {
     "ref": "tribune-1989",
     "quote": "a remake of the old 200SX economy car into the 240SX sports coupe"
    },
    {
     "ref": "rt-1989",
     "quote": "the 240SX is longer and wider than the 200SX it replaces"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Road & Track wrote in its review of the 1989 240SX that higher US liability-insurance rates for young buyers of sporty cars had hurt sales dramatically.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "rt-1989"
   ],
   "evidence": [
    {
     "ref": "rt-1989",
     "quote": "increases in U.S. auto liability-insurance rates for young buyers of sporty cars has hurt sales dramatically."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Nissan kept rear-wheel drive for the 240SX, and The Morning Call's reviewer called the weight-balance argument for it somewhat moot.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "tribune-1989",
    "morningcall-1989"
   ],
   "evidence": [
    {
     "ref": "tribune-1989",
     "quote": "Nissan stuck with rear drive in the 240SX."
    },
    {
     "ref": "morningcall-1989",
     "quote": "is somewhat of a moot point now."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Road & Track traced the 2,389 cc engine to the Nissan Hardbody truck block and the independent rear suspension to the MID-4 mid-engine concept, and likened the 140 hp output to that of the original 240Z's six.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "rt-1989"
   ],
   "evidence": [
    {
     "ref": "rt-1989",
     "quote": "a somewhat undersquare 2389-cc sohc inline-4 that's basically the bulletproof Nissan Hardbody truck block"
    },
    {
     "ref": "rt-1989",
     "quote": "independent rear suspension derived from the Nissan MID-4 mid-engine concept sports car."
    },
    {
     "ref": "rt-1989",
     "quote": "At 140 net bhp, it develops roughly the same power and torque the original 240Z's 2393-cc sohc inline-6"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1989 and 1990 cars used the single-cam, 12-valve KA24E rated at 140 hp and 152 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "frsport",
    "nico-guide",
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "frsport",
     "quote": "The 1989 and 1990 cars used the single-cam KA24E, rated at 140 hp."
    },
    {
     "ref": "nico-guide",
     "quote": "This engine produces 140hp and 152 lb/ft. tq."
    },
    {
     "ref": "consumerguide",
     "quote": "Horsepower for the 12-valve 4-cylinder engine rated an impressive 140."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 1991 Nissan redesigned the front bumper, eliminating what NICOclub calls the pignose openings of the earlier car, and fitted the twin-cam, 16-valve KA24DE, rated at 155 hp and 160 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "frsport",
    "nico-guide",
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "frsport",
     "quote": "For 1991, Nissan revised the front end and switched to the twin-cam, 155 hp KA24DE."
    },
    {
     "ref": "nico-guide",
     "quote": "produces 155 hp and 160 lb/ft. tq."
    },
    {
     "ref": "consumerguide",
     "quote": "A more potent twin-cam, 16-valve 4-cylinder engine arrived for 1991, as a new LE hatchback replaced the XE."
    },
    {
     "ref": "nico-guide",
     "quote": "The chuki came into production in 1991 and remained until 1994."
    },
    {
     "ref": "nico-guide",
     "quote": "It came with a newly re-designed front bumper that eliminated the “pignose” openings."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1989 car was offered as an XE notchback at $12,999 and an SE fastback at $13,199, with antilock brakes a $1,400 option on the fastback only.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "tribune-1989",
    "rt-1989"
   ],
   "evidence": [
    {
     "ref": "tribune-1989",
     "quote": "Base price on the fastback is $13,199, and on the notchback $12,999."
    },
    {
     "ref": "tribune-1989",
     "quote": "antilock brakes are a very costly option, at $1,400, and will be offered on the SE fastback only, starting in November."
    },
    {
     "ref": "rt-1989",
     "quote": "a formal notchback XE and a performance fastback SE."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The claimed 0-60 mph time for the 1989 240SX was 8.8 seconds; this is a claim reported by the Chicago Tribune, not an instrumented test.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "tribune-1989"
   ],
   "evidence": [
    {
     "ref": "tribune-1989",
     "quote": "The 240SX claims 0- to-60 m.p.h. in 8.8 seconds."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Both launch bodies share a 97.4-inch wheelbase and a length of 178 inches; Consumer Guide lists width at 66.5 inches and height at 50.8 inches.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "tribune-1989",
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "tribune-1989",
     "quote": "Both versions are built on a 97.4-inch wheelbase"
    },
    {
     "ref": "tribune-1989",
     "quote": "are 178 inches long"
    },
    {
     "ref": "consumerguide",
     "quote": "97.4 178.0 66.5 50.8."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Road & Track recorded a limit of adhesion of 0.82 g and praised the balance of grip and ride, while the Chicago Tribune said an adult could not sit in the back seat.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "rt-1989",
    "tribune-1989"
   ],
   "evidence": [
    {
     "ref": "rt-1989",
     "quote": "approaching the car's 0.82g limit of adhesion."
    },
    {
     "ref": "rt-1989",
     "quote": "The 240SX exhibits an uncanny balance of good stick with excellent impact harshness."
    },
    {
     "ref": "tribune-1989",
     "quote": "makes it impossible for an adult to sit in the back seat."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The S13 has MacPherson struts in front, a multilink rear suspension and standard disc brakes, with a five-speed manual or four-speed automatic gearbox.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "morningcall-1989",
    "ttac-curbside",
    "frsport",
    "nico-guide",
    "ttac-rare-rides"
   ],
   "evidence": [
    {
     "ref": "morningcall-1989",
     "quote": "four-wheel independent suspension features MacPherson struts and stabilizer bar up front"
    },
    {
     "ref": "ttac-curbside",
     "quote": "It featured Nissan's excellent multi-link independent suspension"
    },
    {
     "ref": "frsport",
     "quote": "The S13 used front struts and a multilink rear suspension."
    },
    {
     "ref": "nico-guide",
     "quote": "The car was well-equipped with disc brakes standard"
    },
    {
     "ref": "ttac-rare-rides",
     "quote": "Transmissions across the range included a five-speed manual and a four-speed auto."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide lists EPA city and highway ratings for the five-speed manual of 20 and 27 mpg with the single-cam engine and 22 and 28 with the twin-cam, and for the automatic of 20 and 25 and of 21 and 26.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "consumerguide",
     "quote": "20/27"
    },
    {
     "ref": "consumerguide",
     "quote": "20/25"
    },
    {
     "ref": "consumerguide",
     "quote": "22/28"
    },
    {
     "ref": "consumerguide",
     "quote": "21/26"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Four-wheel steering arrived for 1991 and was an option, called Super HICAS, on some hatchbacks; some also had a limited-slip differential. NICOclub says most enthusiasts disable the steering system.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-silvia",
    "nico-guide",
    "frsport"
   ],
   "evidence": [
    {
     "ref": "hagerty-silvia",
     "quote": "Four-wheel steering arrived in 1991, a feature that debuted on the R31 Nissan Skyline."
    },
    {
     "ref": "nico-guide",
     "quote": "some hatchbacks were equipped with optional SUPER HICAS (4 wheel steering) system."
    },
    {
     "ref": "frsport",
     "quote": "Some hatchbacks had a limited-slip differential and Nissan's HICAS rear steering."
    },
    {
     "ref": "nico-guide",
     "quote": "most enthusiasts disable the system"
    },
    {
     "ref": "nico-guide",
     "quote": "Rear spoiler, ABS, VLSD, HICAS, and power moonroof optional."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The turbocharged engines of the Japanese-market Silvia and 180SX were not sold in the US: the turbocharged 1.8-liter was offered only outside North America, American buyers missed the 202 hp SR20DET, and no turbocharged KA24DE was offered.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "ttac-rare-rides",
    "hagerty-silvia",
    "garagedreams"
   ],
   "evidence": [
    {
     "ref": "ttac-rare-rides",
     "quote": "Outside of North America, the 180SX and Silvia were available with a 1.8-liter turbocharged mill."
    },
    {
     "ref": "hagerty-silvia",
     "quote": "American 240SX buyers missed out on the legendary, 202-horse, turbocharged and intercooled SR20DET inline-four."
    },
    {
     "ref": "garagedreams",
     "quote": "No turbocharged version of the KA24DE was ever available for the 240SX S13."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The convertible began as a coupe shipped to the US and converted by ASC, and Consumer Guide records its debut during 1992 in Limited Edition trim with an automatic transmission and a power top.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "nico-guide",
    "ttac-rare-rides",
    "consumerguide",
    "frsport"
   ],
   "evidence": [
    {
     "ref": "nico-guide",
     "quote": "These cars were shipped here as coupes, then converted over by ASC."
    },
    {
     "ref": "ttac-rare-rides",
     "quote": "All examples started out as coupes before their trip to ASC for some domestic chop-top action."
    },
    {
     "ref": "consumerguide",
     "quote": "A convertible debuted during 1992"
    },
    {
     "ref": "consumerguide",
     "quote": "power top, windows, and door locks"
    },
    {
     "ref": "frsport",
     "quote": "The North American convertible arrived in 1992."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "NICOclub states that all S13 convertibles were built as automatics, and Cars.com lists only an automatic for 1992, while CarBuzz says a five-speed manual was standard.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "nico-guide",
    "cars-com-1992",
    "carbuzz-convertible",
    "consumerguide"
   ],
   "conflictNote": "NICOclub states that every convertible was built with an automatic transmission, and Consumer Guide and Cars.com list the 1992 car as an automatic. CarBuzz states that a five-speed manual was standard with the automatic optional, and calls manual convertibles rather hard to come by. No Nissan document was found, and the conflict is unresolved.",
   "evidence": [
    {
     "ref": "nico-guide",
     "quote": "all convertibles were originally built as automatic transmission LE-trim cars"
    },
    {
     "ref": "cars-com-1992",
     "quote": "2dr Convertible Auto SE Ltd Edition"
    },
    {
     "ref": "carbuzz-convertible",
     "quote": "Handling the KA24DE's power was a Nissan-bred five-speed manual transmission as standard."
    },
    {
     "ref": "carbuzz-convertible",
     "quote": "they're rather hard to come by, especially ones equipped with a manual transmission."
    },
    {
     "ref": "consumerguide",
     "quote": "A convertible debuted during 1992 in \"Limited Edition\" trim with a rear spoiler, automatic transmission, and power top,"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Cars.com lists 1992 US starting prices from $14,515 for the base five-speed coupe through $18,265 for the SE automatic fastback, $19,320 and $20,145 for the LE fastback, to $21,995 for the convertible.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cars-com-1992"
   ],
   "evidence": [
    {
     "ref": "cars-com-1992",
     "quote": "2dr Coupe Base 5-Spd Starts at $14,515"
    },
    {
     "ref": "cars-com-1992",
     "quote": "2dr Fastback SE Auto Starts at $18,265"
    },
    {
     "ref": "cars-com-1992",
     "quote": "2dr Fastback LE 5-Spd Starts at $19,320"
    },
    {
     "ref": "cars-com-1992",
     "quote": "2dr Fastback LE Auto Starts at $20,145"
    },
    {
     "ref": "cars-com-1992",
     "quote": "2dr Convertible Auto SE Ltd Edition Starts at $21,995"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The leather-upholstered LE hatchback was gone for 1993. For 1994 the SE convertible was the only body offered, with a Cars.com starting price of $23,969, and NICOclub says the only cars sold that year were leftover convertibles from 1993; the S14 replaced the S13 for 1995.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide",
    "nico-guide",
    "cars-com-1994",
    "ttac-rare-rides"
   ],
   "evidence": [
    {
     "ref": "consumerguide",
     "quote": "Not much change marked the 1993 models, but the leather-upholstered LE hatchback was gone."
    },
    {
     "ref": "consumerguide",
     "quote": "An SE convertible was the sole body style offered for '94"
    },
    {
     "ref": "nico-guide",
     "quote": "Also note that in 1994, no coupes or hatchbacks were built."
    },
    {
     "ref": "cars-com-1994",
     "quote": "Starts at $23,969"
    },
    {
     "ref": "ttac-rare-rides",
     "quote": "replaced the S13 for the '95 model year."
    },
    {
     "ref": "nico-guide",
     "quote": "The only 240sx sold were the leftover convertibles from 1993."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "NICOclub lists the number exported by year, including convertibles, as 68,118 for 1989, 60,582 for 1990, 34,534 for 1991, 27,033 for 1992, 21,471 for 1993 and 1,391 for 1994, rows that add up to 213,129. FR Sport prints the same rows as US model-year counts and credits Wikipedia, so the two are one dataset and not two confirmations.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "nico-guide",
    "frsport"
   ],
   "computed": [
    "213,129"
   ],
   "evidence": [
    {
     "ref": "nico-guide",
     "quote": "Number exported, sorted by year – including convertibles:"
    },
    {
     "ref": "frsport",
     "quote": "1989 | 68,118"
    },
    {
     "ref": "frsport",
     "quote": "1990 | 60,582"
    },
    {
     "ref": "frsport",
     "quote": "1991 | 34,534"
    },
    {
     "ref": "frsport",
     "quote": "1992 | 27,033 | 2,327"
    },
    {
     "ref": "frsport",
     "quote": "1993 | 21,471 | 4,602"
    },
    {
     "ref": "frsport",
     "quote": "1994 | 1,391 | 1,391"
    },
    {
     "ref": "frsport",
     "quote": "U.S. model-year counts"
    },
    {
     "ref": "frsport",
     "quote": "The original reference credited Wikipedia contributors"
    },
    {
     "ref": "frsport",
     "quote": "We reorganized and edited the text and tables."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The Truth About Cars puts US sales of the S13 at 60,000 to 70,000 in its best years.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ttac-curbside"
   ],
   "computed": [
    "60,000"
   ],
   "evidence": [
    {
     "ref": "ttac-curbside",
     "quote": "While the S13 sold 60-70k in the US during its best years"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Convertible counts differ: the table on NICOclub and FR Sport has 2,327 for 1992, 4,602 for 1993 and 1,391 for 1994, which add up to 8,320; the Fandom wiki has 2,102, 3,892 and 1,167, which add up to 7,161; and CarBuzz gives roughly 8,000 for 1993 and 1994.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "frsport",
    "nico-guide",
    "carbuzz-convertible",
    "fandom-240sx"
   ],
   "computed": [
    "8,320",
    "7,161"
   ],
   "conflictNote": "NICOclub and FR Sport carry one table with 2,327 convertibles for 1992, 4,602 for 1993 and 1,391 for 1994, a sum of 8,320; FR Sport says its notes attribute those counts to American Specialty Cars. The Fandom wiki, which is user-edited and names no source, gives 2,102, 3,892 and 1,167, a sum of 7,161, and also gives 1,167 as the total for all 1994 cars where the other table has 1,391. CarBuzz gives roughly 8,000 and limits them to the 1993 and 1994 model years, while Consumer Guide and Cars.com support a 1992 start. NICOclub adds that the only cars sold in 1994 were leftover convertibles from 1993. No Nissan count was found, and the counts are unresolved.",
   "evidence": [
    {
     "ref": "frsport",
     "quote": "1992 | 27,033 | 2,327"
    },
    {
     "ref": "frsport",
     "quote": "1993 | 21,471 | 4,602"
    },
    {
     "ref": "frsport",
     "quote": "1994 | 1,391 | 1,391"
    },
    {
     "ref": "nico-guide",
     "quote": "Number exported, sorted by year – including convertibles:"
    },
    {
     "ref": "carbuzz-convertible",
     "quote": "roughly 8,000 convertible examples being produced for both the 1993 and 1994 model years"
    },
    {
     "ref": "carbuzz-convertible",
     "quote": "It wouldn't be until 1993 that the famous drift machine would offer a convertible roof"
    },
    {
     "ref": "frsport",
     "quote": "The original notes attribute the convertible counts to American Specialty Cars."
    },
    {
     "ref": "fandom-240sx",
     "quote": "1992: 2,102"
    },
    {
     "ref": "fandom-240sx",
     "quote": "1993: 3,892"
    },
    {
     "ref": "fandom-240sx",
     "quote": "1994: 1,167 **ONLY convertibles were sold in 1994"
    },
    {
     "ref": "nico-guide",
     "quote": "The only 240sx sold were the leftover convertibles from 1993."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Unmodified cars are scarce: The Truth About Cars wrote in 2019 that most were chopped up long ago with a few left original, and Hagerty says unmodified and uncrashed cars are very difficult to find.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "ttac-rare-rides",
    "hagerty-silvia"
   ],
   "evidence": [
    {
     "ref": "ttac-rare-rides",
     "quote": "The 240SX was such a car, and most were chopped up long ago."
    },
    {
     "ref": "ttac-rare-rides",
     "quote": "However, a few slipped through the net and managed to remain original."
    },
    {
     "ref": "hagerty-silvia",
     "quote": "It's very difficult to find unmodified/uncrashed cars for sale and when you do, they are very expensive."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmark for the S13 240SX is $15,294.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-240sx-p2",
    "classic-1989"
   ],
   "evidence": [
    {
     "ref": "classic-240sx-p2",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $15,294"
    },
    {
     "ref": "classic-1989",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $15,294"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 four of the eleven 1989 cars on classic.com's page are labeled Original & Highly Original. Three show sale prices, from $11,225 to $15,000: $15,000 at 64,000 miles on Bring a Trailer in September 2026, $13,000 at 121,000 miles through the dealer Takumi Motor Company in December 2026 and $11,225 at 166,000 miles on Cars & Bids in February 2026.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-1989"
   ],
   "evidence": [
    {
     "ref": "classic-1989",
     "quote": "Original & Highly Original"
    },
    {
     "ref": "classic-1989",
     "quote": "$15,000"
    },
    {
     "ref": "classic-1989",
     "quote": "64k mi"
    },
    {
     "ref": "classic-1989",
     "quote": "Sep 8, 2026"
    },
    {
     "ref": "classic-1989",
     "quote": "$13,000"
    },
    {
     "ref": "classic-1989",
     "quote": "121k mi"
    },
    {
     "ref": "classic-1989",
     "quote": "Dec 11, 2026"
    },
    {
     "ref": "classic-1989",
     "quote": "$11,225"
    },
    {
     "ref": "classic-1989",
     "quote": "166k mi"
    },
    {
     "ref": "classic-1989",
     "quote": "Feb 5, 2026"
    },
    {
     "ref": "classic-1989",
     "quote": "Bring a Trailer"
    },
    {
     "ref": "classic-1989",
     "quote": "Takumi Motor Company"
    },
    {
     "ref": "classic-1989",
     "quote": "Cars & Bids"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com records a 1989 car labeled Custom, shown at 135,000 miles and marked TMU, true mileage unknown, sold for $25,018 on Bring a Trailer in October 2026, and a Project car sold for $9,000 in September 2026; the page does not say whether prices include a buyer's premium.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-1989"
   ],
   "evidence": [
    {
     "ref": "classic-1989",
     "quote": "$25,018"
    },
    {
     "ref": "classic-1989",
     "quote": "135k mi TMU"
    },
    {
     "ref": "classic-1989",
     "quote": "Oct 13, 2026"
    },
    {
     "ref": "classic-1989",
     "quote": "$9,000"
    },
    {
     "ref": "classic-1989",
     "quote": "Sep 15, 2026"
    },
    {
     "ref": "classic-1989",
     "quote": "Bring a Trailer"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "A copy of classic.com's main S13 240SX page with listings to April 2025 shows a benchmark of $16,922, a top sale of $54,000 and a lowest sale of $5,500, with a 17,000-mile original 1989 SE sold for $39,000 in April 2025 and a 63,000-mile original 1990 SE for $22,750 in March 2025.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-240sx"
   ],
   "evidence": [
    {
     "ref": "classic-240sx",
     "quote": "CMB $16,922"
    },
    {
     "ref": "classic-240sx",
     "quote": "Top Sale $54,000"
    },
    {
     "ref": "classic-240sx",
     "quote": "Lowest Sale $5,500"
    },
    {
     "ref": "classic-240sx",
     "quote": "17k mi"
    },
    {
     "ref": "classic-240sx",
     "quote": "$39,000"
    },
    {
     "ref": "classic-240sx",
     "quote": "Apr 4, 2025"
    },
    {
     "ref": "classic-240sx",
     "quote": "63k mi"
    },
    {
     "ref": "classic-240sx",
     "quote": "$22,750"
    },
    {
     "ref": "classic-240sx",
     "quote": "Mar 28, 2025"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Consumer Guide's undated used-car page for the 1990-1994 240SX gives a good-condition price range of $1,000 to $2,600.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "consumerguide",
     "quote": "Good condition price range: $1,000"
    },
    {
     "ref": "consumerguide",
     "quote": "$1,000 – $2,600"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "A rattle from the front of the engine can be the timing chain guides, the tensioner and guides wear over time, and front crank seal leaks are common.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "nico-guide",
    "garagedreams"
   ],
   "evidence": [
    {
     "ref": "nico-guide",
     "quote": "A rattling sound from the front of the engine can be the timing chain guides."
    },
    {
     "ref": "garagedreams",
     "quote": "The tensioner and chain guides can wear overtime and will need to be replaced."
    },
    {
     "ref": "garagedreams",
     "quote": "Nissan's cars from the period tended to suffer from leaky oil crank seals (A leak from the front is common)."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Rust affects the rear wheel wells and frame rails and is tied to snow, ice and salt; accident damage is in many cases irreparable, synchros can wear, and a sagging rear is usually caused by bad bushings.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "nico-guide",
    "garagedreams"
   ],
   "evidence": [
    {
     "ref": "nico-guide",
     "quote": "Rust is a common problem for all cars anywhere that snow, ice or salt spray is prevalent."
    },
    {
     "ref": "garagedreams",
     "quote": "Rear wheel wells (run your fingers up the wheel well and watch out for bubbling paint)"
    },
    {
     "ref": "garagedreams",
     "quote": "Frame rails (If there are any welded plates or non-factory parts, the frame rails have rusted through and rusted)."
    },
    {
     "ref": "garagedreams",
     "quote": "Accident damage can be a nightmare to fix and in many cases is irreparable."
    },
    {
     "ref": "garagedreams",
     "quote": "Synchro wear is possible on S13s with manual transmissions."
    },
    {
     "ref": "garagedreams",
     "quote": "caused by bad bushings in the rear."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "A recall announced on May 24, 1995 covers the front seat belt buckles of 1990 and 1991 cars, whose release button can break; the campaign covered 2,730,462 units in all.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide",
    "carcomplaints-1991"
   ],
   "evidence": [
    {
     "ref": "consumerguide",
     "quote": "Front-seatbelt release button can break and pieces can fall inside, causing improper operation."
    },
    {
     "ref": "carcomplaints-1991",
     "quote": "Date Announced MAY 24, 1995"
    },
    {
     "ref": "carcomplaints-1991",
     "quote": "Vehicles Affected 2,730,462"
    },
    {
     "ref": "carcomplaints-1991",
     "quote": "The safety belts would not provide adequate protection to an occupant in a vehicle crash."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide lists a fuel-door catch that breaks easily on 1990-1992 cars.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "consumerguide",
     "quote": "The fuel-door catch breaks easily and the door will not stay closed."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Road & Track wrote that the US 240SX came with a normally aspirated four-cylinder engine only, because Nissan avoided turbocharging or an optional V6 for insurance reasons.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "rt-1989"
   ],
   "evidence": [
    {
     "ref": "rt-1989",
     "quote": "the U.S.-bound 240SX is available with 2.4 liters of normally aspirated 4-cylinder power only."
    },
    {
     "ref": "rt-1989",
     "quote": "Nissan shunned turbocharging or an optional V-6 for insurance reasons."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The Truth About Cars called the rear-drive 240SX eminently suitable for drifting.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ttac-curbside"
   ],
   "evidence": [
    {
     "ref": "ttac-curbside",
     "quote": "eminently suitable for drifting and other such activities"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com labels cars Original, Modified, Custom or Project: Original means close to factory specification irrespective of condition, and Custom covers highly modified cars with uprated engine swaps or body conversions.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-1989"
   ],
   "evidence": [
    {
     "ref": "classic-1989",
     "quote": "Vehicles that are original or close to original factory specifications, irrespective of condition."
    },
    {
     "ref": "classic-1989",
     "quote": "Vehicles with a period-correct engine and body, with multiple significant modifications."
    },
    {
     "ref": "classic-1989",
     "quote": "Highly modified and/or restored vehicles with uprated engine swaps, and/or body conversions."
    },
    {
     "ref": "classic-1989",
     "quote": "Vehicles that are partially operable or non-operable that are suitable for restoration or customization."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide says the timing-chain tensioner on 1990 cars tends to fail, damaging the timing cover and letting coolant leak into the oil pan, and that the differential pinion seal on 1992 cars is prone to leaking.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide"
   ],
   "evidence": [
    {
     "ref": "consumerguide",
     "quote": "Timing-chain tensioner tends to fail, damaging the timing cover and allowing coolant to leak into the oil pan. (1990)"
    },
    {
     "ref": "consumerguide",
     "quote": "The pinion seal on the differential is prone to leaking. (1992)"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Morning Call's review of the 1989 car gives a curb weight of 2,684 lb, a single-source figure that does not state body or gearbox.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "morningcall-1989"
   ],
   "evidence": [
    {
     "ref": "morningcall-1989",
     "quote": "curb weight of 2,684 pounds"
    }
   ]
  }
 ]
};
