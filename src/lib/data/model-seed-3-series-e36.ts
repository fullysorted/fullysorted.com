/**
 * Researched model draft - BMW 3 Series, E36 (1992-1999 US model years, non-M cars).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seed3SeriesE36 = {
 "slug": "bmw/3-series-e36",
 "make": "BMW",
 "model": "3 Series",
 "generation": "E36, US market",
 "generationCode": "E36",
 "trim": "318i, 318is, 318ti, 323i, 323is, 325i, 325is, 325iC, 328i, 328is",
 "yearStart": 1992,
 "yearEnd": 1999,
 "bodyStyles": [
  "4-door sedan",
  "2-door coupe",
  "2-door convertible (new body from the 1994 model year)",
  "2-door ti hatchback (318ti)"
 ],
 "engines": [
  "2.5-liter inline six (325i, M50B25), 24 valves, naturally aspirated, 189 hp",
  "2.8-liter inline six (328i, M52B28), naturally aspirated, 190 hp and 207 lb-ft",
  "2.5-liter inline six (323i and 323is, M52B25), naturally aspirated, 168 hp and 181 lb-ft",
  "1.8-liter four-cylinder (318i, and 318ti at launch), naturally aspirated, 138 hp and 129 lb-ft in the 1995 318ti",
  "1.9-liter four-cylinder (four-cylinder cars from mid-1996), naturally aspirated"
 ],
 "productionTotal": null,
 "productionNotes": "No exact production total is given here, for the E36 as a whole or for the US cars. BMW Group Classic's page on the E36 sedan supplies a production window, 07/1990 to 11/1998, and says the sedan was the E36 body with the highest sales figures, but it prints no count. One enthusiast site, bimmertips.com, publishes a table by body style, model and market. It says the numbers were cross checked with multiple sources without naming any of them, and its 328i row is printed with a misplaced comma. A figure from a single source of that kind does not go into this history, so its totals are not repeated. BMWBlog puts total output at 2.7 million units between 1990 and 2000. That is a worldwide figure for the whole E36 line, M cars included, from a single source, and it is not a US count. No other source consulted gives a count for the US cars, for a single model year, or for any one model such as the 318ti or 323is.\n\nThe years on this page are US model years. The 1992 redesign reached the sedan and coupe first, and the convertible took the new body for 1994. The all-new 3 Series arrived for 1999, but E36 cars overlapped it: Consumer Guide covers the 318ti as a 1995-99 car, and classic.com lists a 1999 323i Convertible within its E36 market.\n\nThree other gaps remain. The only curb weight found is Consumer Guide's approximate figure for the 318ti. Engine displacement in cc is not given by the sources consulted. No source consulted sets out which E36 body styles or models BMW kept out of the United States, so none is named here.",
 "notableTrims": [
  {
   "name": "325i and 325is (from 1992)",
   "note": "The launch six. The 1992 sedan started at $27,990 and the 325is coupe at $29,100. The 1992 325iC convertible still used the previous-generation body. The 24-valve 2.5-liter engine was rated at 189 hp."
  },
  {
   "name": "328i and 328is (from 1996)",
   "note": "The 2.8-liter car. Horsepower rose by one, to 190, and torque went up 14 percent to 207 lb-ft. classic.com tracks the 328is as its own market, with a benchmark of $11,194 as of December 2026."
  },
  {
   "name": "323i and 323is (from 1998)",
   "note": "Badged 323 but built with a 2.5-liter six. Offered only as a coupe and a convertible. MotorWeek ran the 323is to 60 mph in 7.3 seconds."
  },
  {
   "name": "318ti hatchback (from 1995)",
   "note": "The $19,900 entry car, with the tail cut short and a simpler rear suspension from the previous 3 Series."
  },
  {
   "name": "318ti with the California Package",
   "note": "A $3,030 package built around a large electrically operated folding canvas sunroof. The roof became a stand-alone option starting in 1997."
  },
  {
   "name": "318i and 318is",
   "note": "The four-cylinder cars, at 1.8 liters and then 1.9 liters from mid-1996. The 318 coupe and convertible gave way to the 323 for 1998."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive",
  "chassis": "106.3 in wheelbase and 174.5 in overall length (1992 325i sedan)",
  "engine": "Inline six of 2.5 or 2.8 liters; four-cylinder of 1.8 or 1.9 liters",
  "power": "189 hp (325i); 190 hp (328i); 168 hp (323is); 138 hp (318ti)",
  "torque": "207 lb-ft (328i); 181 lb-ft (323is); 129 lb-ft (1995 318ti)",
  "transmission": "5-speed manual; 4-speed automatic optional, $800 on the 1992 325i",
  "weight": "About 2,700 lb for the 318ti (Consumer Guide's approximate figure); not given for the other models in the sources consulted",
  "acceleration": "0-60 mph in 7.0 seconds (1996 328i), 7.3 seconds (1998 323is) and 9.2 seconds (1995 318ti), all MotorWeek; 7.8 seconds claimed for the 1992 325i",
  "quarter_mile": "15.3 seconds at 83 mph (1996 328i); 15.5 seconds at 90 mph (1998 323is); 17 seconds at 83 mph (1995 318ti), all MotorWeek",
  "suspension_rear": "Multi-link; simpler semi-trailing arm design on the 318ti",
  "brakes": "Vented rear discs added on the 328 models for 1996",
  "drag_coefficient": "0.33 (325i, as reported in Roundel, June 1992)",
  "fuel_economy": "18 mpg city and 26 mpg highway, 1992 325i manual",
  "us_list_price_1992": "$27,990 (325i sedan); $29,100 (325is coupe); $36,320 (325iC convertible, previous-generation body)",
  "us_list_price_later": "$19,900 (1995 318ti); $32,900 (1996 328i); $29,270 (1998 323is)",
  "diagnostics": "OBD-II on the 328i, per Turner Motorsport"
 },
 "summary": "The E36 is the 3 Series BMW sold in the United States from the 1992 model year, first as a 325i sedan and 325is coupe, then with a four-cylinder 318, a new-body convertible for 1994 and, from 1995, the short-tailed 318ti hatchback. The 1992 325i started at $27,990 with a 189 hp 2.5-liter six. The 328i replaced it for 1996 with 190 hp and 207 lb-ft, and MotorWeek recorded 7.0 seconds to 60 mph. For 1998 the 2.5-liter engine came back in a car badged 323. Specialists report older water pumps with plastic impellers, cracked shock towers, sagging headliners and door panels that come loose. As of December 2026 classic.com's benchmark is $11,194 for the 328is, $11,464 for the 325is and $10,591 for the 318ti, and the 318i sales it lists for 2026 run from $6,100 to $14,500. No US production count is documented. The E36 M3 and the earlier E30 have their own pages.",
 "history": "## A bigger 3 Series, reworked for America\n\nBMW's own archive describes the third-generation 3 Series as a car with a substantially improved aerodynamic design, planned from the start as a four-door. It was also larger. The Chicago Tribune's 1992 review put the wheelbase up 5 inches to 106.3 inches and the length up 4.5 inches to 174.5 inches, and credited the longer stance with a smoother ride and more room inside.\n\nThe car did not reach American buyers unchanged. Roundel, the BMW Car Club of America's magazine, reported in June 1992 that BMW had been forced to modify the new 325i for the 1992 model year because of persistent noise and vibration problems. The same article quoted a press kit figure of 60 percent more torsional rigidity and a drag coefficient of 0.33.\n\n## The 325i, 1992 to 1995\n\nThe 1992 sedan started at $27,990 and the 325is coupe at $29,100. The 325iC convertible, at $36,320, was still the previous-generation car; Consumer Guide says convertibles stuck with that design until 1994. The 2.5-liter six moved from a single overhead camshaft to dual cams and gained 21 hp, for 189 hp. The Tribune was not fully persuaded. It quoted a claim of 7.8 seconds to 60 mph and said it had expected more off the line. An automatic added $800 and leather $1,100.\n\nRoundel's survey of early owners drew seventeen replies. One owner wrote of initially finding the car stark and plasticky, especially after looking at a Lexus or a Mercedes-Benz. Another praised the five-speed gearbox as the slickest they had ever shifted.\n\nVariable valve timing reached the six for 1993. For 1994 every 3 Series gained a passenger airbag, and the convertible at last took the styling the sedan had worn since 1992.\n\n## The $19,900 hatchback\n\nLate in the 1995 model year BMW added the 318ti at $19,900, at a time when a 3 Series sedan started north of $25,000. Consumer Guide says the overall length came down by more than nine inches, all of it out of the rear overhang. The multi-link rear suspension gave way to a simpler semi-trailing arm layout from the previous 3 Series. MotorWeek noted a new dash and a more liberal use of plastic.\n\nThe 1.8-liter four made 138 hp and 129 lb-ft. MotorWeek needed 9.2 seconds to reach 60 mph, while Consumer Guide's later account estimates about 8.5. A $3,030 California Package brought a large powered canvas roof, which became a stand-alone option starting in 1997.\n\n## The 328i, 1996\n\nThe 1996 model year brought new engines across the board. The four grew to 1.9 liters partway through the year. The six grew to 2.8 liters and the car was renamed 328i. Turner Motorsport dates that change to 1995, without saying whether it means the calendar or the model year; Consumer Guide places it in the 1996 models. The headline output barely moved: one more horsepower, for 190. The change was in torque, which Edmunds put at 14 percent more, up to 207 lb-ft. MotorWeek recorded 7.0 seconds to 60 mph and 15.3 seconds at 83 mph for the quarter mile, and called the car a worthy successor to the 325. Its base price was $32,900, and $35,570 as tested. The 328 models also received vented rear disc brakes.\n\n## A 323 with a 2.5, and the overlap with 1999\n\nFor 1998 the 318 coupe and convertible were replaced by a more expensive model called the 323. The badge understated the engine, which was a 2.5-liter six. It was rated at 168 hp and 181 lb-ft, and it came only as a coupe or a convertible. MotorWeek ran a 323is to 60 mph in 7.3 seconds and wrote that it came close to equaling the larger 2.8. That car had a base price of $29,270 and totaled $30,735 as tested, with side airbags and traction control standard.\n\nThe 3 Series was all new for 1999, but the E36 did not end at once. The 318ti continued through 1999, and classic.com lists a 1999 323i Convertible as an E36.",
 "marketNotes": "The benchmarks here come from classic.com's 318i page, retrieved in December 2026, which also lists the figures for related E36 models. The page does not date its benchmarks. As of December 2026 classic.com's figures are $11,464 for the 325is, $11,194 for the 328is, $10,591 for the 318ti, $8,620 for the 323i and $8,350 for the 318is.\n\nIt divides the 325i and 328i by body and gearbox. Its 325i lines include $13,269 for the manual coupe, $12,531 for the manual convertible and $8,515 for the manual sedan. Its 328i lines include $11,172 for the manual sedan, $9,898 for the manual convertible and $7,961 for the automatic sedan. No benchmark is shown for the 318i.\n\nThe same page lists 318i sales in 2026. On Bring a Trailer a 1994 car brought $6,100 on December 23, a 1998 car $13,750 on November 3, a 1995 car $14,500 on August 19 and a 1993 car $9,600 on August 12. A 1995 car sold privately for $7,500 on July 27, and a 1993 car made $10,000 on Cars & Bids on January 26.\n\nclassic.com's page for 1996 cars shows 2025 sales. Two 328i M-Sport cars brought $35,000 and $13,500 in October, a 328is $20,056 in September and a 328i Convertible $12,800 in July. A 318i brought $15,000 in October, and two 318i convertibles $5,100 and $4,600 in June. The results as retrieved do not say whether prices include a buyer's premium, and they carry no condition grade.",
 "whatToLookFor": "Turner Motorsport identifies the six-cylinder cars by engine: the M50B25 in the 325i, the M52B28 in the 328i and a 2.5-liter M52B25 in the 323i. It describes the 328i as OBD-II. Consumer Guide records variable valve timing on the sixes from 1993. The 318ti has a simpler semi-trailing arm rear suspension in place of the multi-link design.\n\nFCP Euro calls the cooling system the most common point of failure on the E36, and says older water pumps have plastic impellers known to fail. Turner adds that a coolant drip is entirely possible on these cars.\n\nFCP Euro also describes shock towers that crack from regular stress, and rear subframes that tear away from the chassis on cars that have not been reinforced. Rust, in its account, does not hide very well on an E36. A UK owner site says the rear of the rear wheel arch is always the first part to rust.\n\nInside, Turner reports door panels that fall out or sag and missing trim pieces, and FCP Euro reports headliners that sag as the foam deteriorates. Turner describes a failed VANOS unit, part of the variable valve timing system, as sounding like marbles in a tin can.",
 "commonProblems": "Cooling: FCP Euro, a US parts retailer, calls this easily the most common point of failure on the E36 and says older water pumps have plastic impellers that are known to fail. A UK owner site places the plastic impeller on M50 engines and possibly early M52s. Consumer Guide also lists a recall on 1992-95 cars for a cooling system component whose failure can raise coolant temperature significantly.\n\nRear shock mounts and body: FCP Euro says the shock towers are known for cracks caused by regular stress, and that the rear subframe can tear away from the chassis if it has not been reinforced. The UK owner site says the rear shock mounts themselves often fail. No mileage interval is given here because only that one site offers one.\n\nInterior: Turner Motorsport says door panels notoriously fall out and the rest are prone to sagging. FCP Euro says it is extremely common for the headliner to sag. The owner site calls glove box rattles on pre-1995 models a design fault.\n\nOil leaks and bushings: FCP Euro names the valve cover gasket at the rear of the engine as the most common oil leak. The owner site ties vibration under braking from speed to worn lower control arm bushings.\n\nVANOS: Turner describes a failed unit as sounding like marbles in a tin can. No US repair cost for any of these faults is documented in the sources used here.",
 "valueTrajectory": "Three retrieved copies of classic.com pages give benchmarks for the same E36 models. The first has a newest listing dated April 27, 2025. The second has a newest entry dated June 12, 2026. The third was retrieved in December 2026. classic.com does not date the benchmarks themselves, so the dates here belong to the copies.\n\nIn that order, the 328is stood at $10,962, $13,027 and $11,194. The 325is stood at $13,185, $10,894 and $11,464. The 318ti stood at $8,539, $9,401 and $10,591. The 323i stood at $10,335, $9,448 and $8,620, and the 318is at $7,882, $7,757 and $8,350.\n\nThe 318ti figure is higher in each later copy and the 323i figure is lower in each. The 328is, 325is and 318is figures moved in both directions. As of December 2026 the five benchmarks run from $8,350 for the 318is to $11,464 for the 325is.\n\nThe pages retrieved do not explain the changes, and three copies are not a continuous price record. No source consulted here offers a documented forecast, so none is given.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "bimmerlife-roundel-1992",
   "title": "30 Years Ago: BMW 325i Reviews",
   "url": "https://bimmerlife.com/2022/06/13/30-years-ago-bmw-325i-reviews/",
   "publisher": "BimmerLife (BMW Car Club of America)",
   "sourceType": "club-forum",
   "reliability": "medium",
   "notes": "Reprint of a June 1992 Roundel article: NVH changes to the 1992 325i, press kit rigidity figure, 0.33 drag coefficient, seventeen owner replies with comments on cabin plastics and gearbox."
  },
  {
   "ref": "tribune-1992",
   "title": "chicagotribune.com's view (1992 BMW 325i)",
   "url": "https://www.cars.com/reviews/chicagotribune-coms-view-1420689073757",
   "publisher": "Chicago Tribune via Cars.com",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period review of the 1992 325i: $27,990 base price, option prices, 189 hp, claimed 7.8 seconds to 60 mph, wheelbase and length growth, 18/26 mpg."
  },
  {
   "ref": "cars-com-1992",
   "title": "1992 BMW 325",
   "url": "https://www.cars.com/research/bmw-325-1992",
   "publisher": "Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "1992 US starting prices by body: 325i sedan $27,990, 325iS coupe $29,100, 325iC convertible $36,320."
  },
  {
   "ref": "cg-six",
   "title": "1992-98 BMW 325i/328i/323i",
   "url": "https://consumerguide.com/used/1992-98-bmw-325i328i323i",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US year-to-year changes for the six-cylinder cars: dual cams and 21 more horsepower for 1992, variable valve timing 1993, passenger airbag 1994, 328i for 1996, 323 for 1998, cooling system recall."
  },
  {
   "ref": "cg-four",
   "title": "1992-98 BMW 318i",
   "url": "https://consumerguide.com/used/1992-98-bmw-318i",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US year-to-year changes for the four-cylinder cars: 1.9-liter engine mid-1996, 318ti launch late 1995, convertible restyle, 318 coupe and convertible replaced by the 323, all-new car for 1999."
  },
  {
   "ref": "cg-318ti",
   "title": "Cheap Wheels: 1995-99 BMW 318ti",
   "url": "https://blog.consumerguide.com/cheap-wheels-1995-99-bmw-318ti/",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "318ti in the US: $19,900 base price, more than nine inches shorter, 138 hp, about 2,700 lb, about 8.5 seconds to 60 mph, $3,030 California Package, changes through 1999."
  },
  {
   "ref": "motorweek-318ti",
   "title": "1995 BMW 318ti",
   "url": "https://motorweek.org/road_tests/1995_bmw_318ti",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test: 138 hp, 129 lb-ft, 0-60 in 9.2 seconds, quarter mile 17 seconds at 83 mph, $19,900 base, semi-trailing arm rear suspension, plastic in the dash."
  },
  {
   "ref": "motorweek-328i",
   "title": "1996 BMW 328i",
   "url": "https://motorweek.org/road_tests/1996_bmw_328i/",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test: 190 hp, 207 lb-ft, 0-60 in 7.0 seconds, quarter mile 15.3 seconds at 83 mph, $32,900 base and $35,570 as tested."
  },
  {
   "ref": "motorweek-323is",
   "title": "1998 BMW 323is",
   "url": "https://www.motorweek.org/reviews/road_tests/1998_bmw_323is",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test: 2.5-liter six with 168 hp and 181 lb-ft, 0-60 in 7.3 seconds, quarter mile 15.5 seconds at 90 mph, $29,270 base and $30,735 as tested, standard side airbags and traction control."
  },
  {
   "ref": "edmunds-1996",
   "title": "1996 BMW 3 Series Review",
   "url": "https://www.edmunds.com/bmw/3-series/1996/st-36/review/",
   "publisher": "Edmunds",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "1996 US model-year changes: new engines across the board, 328 at 190 hp and 207 lb-ft with a 14 percent torque increase, vented rear disc brakes on 328 models."
  },
  {
   "ref": "bmw-classic-sedan",
   "title": "BMW 3 Series Sedan (E36)",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-464-0.bmw-3-series-sedan-e36.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Manufacturer archive: sedan production window 07/1990 to 11/1998, aerodynamic design, planned as a four-door from the start, sedan the best-selling E36 body. No production count."
  },
  {
   "ref": "bimmertips-production",
   "title": "BMW E36 Production Data Numbers",
   "url": "https://bimmertips.com/bmw-e36-production-data-numbers/",
   "publisher": "BimmerTips",
   "sourceType": "specialist",
   "reliability": "low",
   "notes": "Enthusiast production table by body, model and market. Names no underlying source and prints the 328i row with a misplaced comma. Cited to show the gap, not to supply a figure."
  },
  {
   "ref": "turner-guide",
   "title": "BMW E36 Buyers Guide",
   "url": "https://www.turnermotorsport.com/t-BMW_E36_Buyers_Guide",
   "publisher": "Turner Motorsport",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US tuner and parts seller: engine codes M50B25, M52B28 and M52B25 by model, OBD-II, weak cooling, door card and trim faults, VANOS noise."
  },
  {
   "ref": "fcp-guide",
   "title": "How To Buy And Own A BMW E36",
   "url": "https://www.fcpeuro.com/blog/how-to-buy-and-own-a-bmw-e36",
   "publisher": "FCP Euro",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US parts retailer guide: cooling system as most common failure, plastic impellers, shock tower cracks, subframe tearing, headliner sag, valve cover gasket leak, rust."
  },
  {
   "ref": "unixnerd-problems",
   "title": "BMW E36 Three Series - Problems and Common Faults",
   "url": "https://unixnerd.co.uk/e36problems.html",
   "publisher": "unixnerd.co.uk",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "UK owner site, used for fault patterns only: plastic impeller by engine, rear shock mounts, glove box rattle on pre-1995 cars, wheel arch rust, control arm bushings."
  },
  {
   "ref": "classic-318i",
   "title": "BMW 3 Series E36 318i Market",
   "url": "https://www.classic.com/m/bmw/3-series/e36/318i",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Copy retrieved December 25, 2026: six 2026 US 318i sales with price, date and venue, plus undated benchmarks for related E36 models: 325is, 328is, 318ti, 323i, 318is and the 325i and 328i by body and gearbox."
  },
  {
   "ref": "classic-e36-2026",
   "title": "BMW 3 Series E36 Market (listing page 2)",
   "url": "https://www.classic.com/m/bmw/3-series/e36/?page=2",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Earlier copy, used only for comparison. Benchmarks by E36 model in a copy whose newest entry is June 12, 2026: 328is, 325is, 323i, 318ti, 318is. Overall statistics did not load."
  },
  {
   "ref": "classic-e36-2025",
   "title": "BMW 3 Series E36 Market",
   "url": "https://classic.com/m/bmw/3-series/e36",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Earlier stored copy, newest listing dated April 27, 2025, with benchmarks for the same models. Also lists a 1999 323i Convertible as an E36."
  },
  {
   "ref": "bmwblog-history",
   "title": "BMW E36 3 Series History",
   "url": "https://www.bmwblog.com/2025/02/25/bmw-e36-3-series-history",
   "publisher": "BMWBlog",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Worldwide output of the whole E36 line, 1990 to 2000, given as 2.7 million units. Not a US figure and not broken down by model."
  },
  {
   "ref": "classic-1996",
   "title": "1996 BMW 3 Series E36 Market",
   "url": "https://www.classic.com/m/bmw/3-series/e36/year-1996",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Individual 2025 sales of 1996 cars: two 328i M-Sport cars, a 328is coupe, a 328i Convertible, a 318i and two 318i convertibles, with price and date. Venue not shown on the sold rows."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "The 1992 325i sedan started at $27,990 in the US, the 325is coupe at $29,100 and the 325iC convertible at $36,320; the 1992 convertible still used the previous-generation body.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "cg-six",
    "cars-com-1992",
    "tribune-1992"
   ],
   "evidence": [
    {
     "ref": "cg-six",
     "quote": "Convertibles, however, stuck with the previous design until 1994."
    },
    {
     "ref": "cars-com-1992",
     "quote": "Starts at $27,990"
    },
    {
     "ref": "cars-com-1992",
     "quote": "Starts at $29,100"
    },
    {
     "ref": "cars-com-1992",
     "quote": "Starts at $36,320"
    },
    {
     "ref": "tribune-1992",
     "quote": "Base price of the325i is $27,990, just below the magic $30,000 mark"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "On the 1992 325i the electronically controlled four-speed automatic was an $800 option and leather upholstery $1,100.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "tribune-1992",
    "bimmerlife-roundel-1992"
   ],
   "evidence": [
    {
     "ref": "tribune-1992",
     "quote": "Among the major options, automatic runs $800, leather upholstery $1,100, heated seats $350,"
    },
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "electronically-controlled four-speed automatic"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1992 325i used a 2.5-liter, 24-valve inline six rated at 189 hp, a gain of 21 hp that came with a change from a single overhead camshaft to dual cams.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "tribune-1992",
    "cg-six"
   ],
   "evidence": [
    {
     "ref": "tribune-1992",
     "quote": "The 325i is powered by a new 2.5-liter, 189-h.p., 24-valve, in-line 6- cylinder engine"
    },
    {
     "ref": "cg-six",
     "quote": "Switching from a single overhead camshaft to dual cams, the inline 2.5-liter six-cylinder engine added 21 horsepower."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Chicago Tribune quoted a claimed 0-60 mph time of 7.8 seconds for the 1992 325i and said it had anticipated more off the line; fuel economy was listed as 18 mpg city and 26 mpg highway with the manual.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "tribune-1992"
   ],
   "evidence": [
    {
     "ref": "tribune-1992",
     "quote": "We anticipated a bit more off-the-line oomph, considering the claim of 0 to 60 m.p.h. in 7.8 seconds."
    },
    {
     "ref": "tribune-1992",
     "quote": "Fuel economy: 18 m.p.g. city/26 m.p.g highway manual; 18/25 automatic"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The E36 325i grew 5 inches in wheelbase to 106.3 inches and 4.5 inches in length to 174.5 inches, and the Tribune credited the longer stance with a smoother ride and more room.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "tribune-1992"
   ],
   "evidence": [
    {
     "ref": "tribune-1992",
     "quote": "Wheelbase has swelled by 5 inches, to 106.3 inches, and length has grown by 4.5 inches, to 174.5 inches."
    },
    {
     "ref": "tribune-1992",
     "quote": "The longer stance provides a smoother ride and gives those inside more room to appreciate it."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Roundel reported in June 1992 that BMW had been forced to modify the 325i for the 1992 model year over noise and vibration problems, and quoted a press kit figure of 60 percent more torsional rigidity and a drag coefficient of 0.33.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "bimmerlife-roundel-1992"
   ],
   "evidence": [
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "BMW has been forced to modify the new 325i for the 1992 model year due to persistent NHV problems."
    },
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "The press kit says torsional rigidity has been increased by 60 percent"
    },
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "give the 325i a respectable drag coefficient of 0.33"
    },
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "This article originally ran in the June 1992 edition of BMW CCA's Roundel magazine."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Seventeen early 325i owners answered Roundel's survey; one initially found the car stark and plasticky and another called the five-speed gearbox the slickest they had shifted.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "bimmerlife-roundel-1992"
   ],
   "evidence": [
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "Our sampling of 325i owners is admittedly small – seventeen responded."
    },
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "Initially, I found the 325i (especially after looking at cars like the Lexus or even the Benz) stark and plasticky."
    },
    {
     "ref": "bimmerlife-roundel-1992",
     "quote": "The five-speed gearbox is the slickest I ever shifted."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Consumer Guide records variable valve timing on the six-cylinder engines for 1993, and for 1994 a passenger airbag on all 3 Series models and the 1992 styling on the convertible.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cg-six",
    "cg-four"
   ],
   "evidence": [
    {
     "ref": "cg-six",
     "quote": "Six-cylinder engines adopted variable valve timing that was claimed to boost low-speed response and increase fuel economy."
    },
    {
     "ref": "cg-six",
     "quote": "All 3-Series models gained a passenger-side airbag."
    },
    {
     "ref": "cg-four",
     "quote": "Convertibles finally got the new styling that had first appeared in ’92"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 318ti arrived late in the 1995 model year at $19,900, when a 3 Series sedan started above $25,000.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-318ti",
    "cg-318ti",
    "cg-four"
   ],
   "evidence": [
    {
     "ref": "motorweek-318ti",
     "quote": "A very reasonable $19,900."
    },
    {
     "ref": "cg-318ti",
     "quote": "The big talking point in the States was the $19,900 base price when a 3-Series sedan started north of $25,000."
    },
    {
     "ref": "cg-four",
     "quote": "Late in 1995, BMW launched a low-budget 318ti hatchback"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 318ti was more than nine inches shorter overall, all of it from the rear overhang, and used a simpler semi-trailing arm rear suspension from the previous 3 Series in place of the multi-link design.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "cg-318ti",
    "motorweek-318ti"
   ],
   "evidence": [
    {
     "ref": "cg-318ti",
     "quote": "overall length was reduced by more than nine inches, with all of that chopped out of the rear overhang."
    },
    {
     "ref": "cg-318ti",
     "quote": "The hatchback was fitted with a simpler—and no doubt less expensive—rear suspension from the previous-generation 3-Series."
    },
    {
     "ref": "motorweek-318ti",
     "quote": "a simpler semi-trailing arm suspension replaces the familiar multi-link setup."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1995 318ti used the 1.8-liter four from the 318i sedan, rated at 138 hp and 129 lb-ft, and MotorWeek recorded a 17-second quarter mile at 83 mph.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-318ti",
    "cg-318ti"
   ],
   "evidence": [
    {
     "ref": "motorweek-318ti",
     "quote": "the same 1.8-liter 4-cylinder unit that powers the 318i sedan"
    },
    {
     "ref": "motorweek-318ti",
     "quote": "It drives the rear wheels with 138 horsepower"
    },
    {
     "ref": "motorweek-318ti",
     "quote": "129 pound-feet of torque"
    },
    {
     "ref": "motorweek-318ti",
     "quote": "quarter-mile runs of 17 seconds, ending at 83 miles per hour"
    },
    {
     "ref": "cg-318ti",
     "quote": "It was good for a so-so 138 horsepower at a lofty 6000 rpm."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Sources differ on the 318ti's 0-60 mph time: MotorWeek recorded 9.2 seconds in 1995 and Consumer Guide gives about 8.5 seconds.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "motorweek-318ti",
    "cg-318ti"
   ],
   "conflictNote": "MotorWeek's period road test states 9.2 seconds. Consumer Guide's later article states about 8.5 seconds without describing a test. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "motorweek-318ti",
     "quote": "which is good for 0 to 60 in 9.2 seconds"
    },
    {
     "ref": "cg-318ti",
     "quote": "figure a 0-60-mph time of about 8.5 seconds."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "A $3,030 California Package for the 318ti included a large electrically operated folding canvas sunroof, which became a stand-alone option starting in 1997.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cg-318ti"
   ],
   "evidence": [
    {
     "ref": "cg-318ti",
     "quote": "Also new was a $3030 California Package that included a large electrically operated folding canvas sunroof."
    },
    {
     "ref": "cg-318ti",
     "quote": "became a stand-alone option starting in '97."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "MotorWeek described the 318ti's new dash and more liberal use of plastic as giving the cockpit a more utilitarian look.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "motorweek-318ti"
   ],
   "evidence": [
    {
     "ref": "motorweek-318ti",
     "quote": "A new dash, and more liberal use of plastic, gives the cockpit a more utilitarian look"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 1996 the six grew to 2.8 liters and the car became the 328i, with one more horsepower for a total of 190 and torque up 14 percent to 207 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "cg-six",
    "motorweek-328i",
    "edmunds-1996"
   ],
   "evidence": [
    {
     "ref": "cg-six",
     "quote": "A bigger (2.8-liter) engine went into 1996 models soon after the start of production, and the cars were renamed 328i."
    },
    {
     "ref": "motorweek-328i",
     "quote": "Now this adds only one horsepower, for a total of 190."
    },
    {
     "ref": "motorweek-328i",
     "quote": "for a total of 207 pound-feet!"
    },
    {
     "ref": "edmunds-1996",
     "quote": "a 14 percent increase in torque (now up to 207)."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Consumer Guide places the change from the 325i to the 328i in the 1996 models, while Turner Motorsport dates it to 1995.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "cg-six",
    "turner-guide"
   ],
   "conflictNote": "Consumer Guide states 1996 models. Turner Motorsport states 1995 without saying whether it means the calendar or the model year. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "cg-six",
     "quote": "A bigger (2.8-liter) engine went into 1996 models soon after the start of production, and the cars were renamed 328i."
    },
    {
     "ref": "turner-guide",
     "quote": "The 325i was succeeded by the slightly more powerful M52B28-equipped 328i in 1995"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide gives an approximate weight of 2,700 lb for the 318ti, the only curb weight found for an E36 in the sources consulted.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cg-318ti"
   ],
   "evidence": [
    {
     "ref": "cg-318ti",
     "quote": "These cars weighed in at about 2700 pounds"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "BMWBlog puts total worldwide output of the E36 line between 1990 and 2000 at 2.7 million units, a single-source figure that is not a US count.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "bmwblog-history"
   ],
   "evidence": [
    {
     "ref": "bmwblog-history",
     "quote": "It was built between 1990 and 2000, with a total output of 2.7 million units."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek's 1996 328i reached 60 mph in 7.0 seconds and ran the quarter mile in 15.3 seconds at 83 mph; the base price was $32,900 and the test car $35,570.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-328i"
   ],
   "evidence": [
    {
     "ref": "motorweek-328i",
     "quote": "which decreases 0 to 60 time to a rapid 7.0 seconds flat."
    },
    {
     "ref": "motorweek-328i",
     "quote": "The quarter-mile time drops as well, to 15.3 seconds, at 83 miles per hour."
    },
    {
     "ref": "motorweek-328i",
     "quote": "Base price is $32,900."
    },
    {
     "ref": "motorweek-328i",
     "quote": "our test car comes to $35,570."
    },
    {
     "ref": "motorweek-328i",
     "quote": "It is a worthy successor to the 325."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1996 3 Series received new engines across the board, the four growing to 1.9 liters in mid-1996, and 328 models gained vented rear disc brakes.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "edmunds-1996",
    "cg-four"
   ],
   "evidence": [
    {
     "ref": "edmunds-1996",
     "quote": "receives new engines across the board."
    },
    {
     "ref": "edmunds-1996",
     "quote": "328 models get vented rear disc brakes to minimize brake fade."
    },
    {
     "ref": "cg-four",
     "quote": "A bigger (1.9-liter) 4-cylinder engine went into mid-1996 models."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "For 1998 the 318 coupe and convertible were replaced by the more expensive 323, sold only as a coupe and convertible and powered by a 2.5-liter six rated at 168 hp and 181 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "cg-four",
    "cg-six",
    "motorweek-323is"
   ],
   "evidence": [
    {
     "ref": "cg-four",
     "quote": "The 318 coupe and convertible models were replaced by more-expensive models called the 323."
    },
    {
     "ref": "cg-six",
     "quote": "Called the 323, the new model was available only in coupe and convertible bodystyles."
    },
    {
     "ref": "motorweek-323is",
     "quote": "its well-known 2.5-liter inline six"
    },
    {
     "ref": "motorweek-323is",
     "quote": "making 168 horsepower and 181 pound-feet of torque"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek's 1998 323is ran 0-60 mph in 7.3 seconds and the quarter mile in 15.5 seconds at 90 mph, with a base price of $29,270, a tested total of $30,735, and side airbags and traction control as standard.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-323is"
   ],
   "evidence": [
    {
     "ref": "motorweek-323is",
     "quote": "consistent 0 to 60 runs of 7.3 seconds"
    },
    {
     "ref": "motorweek-323is",
     "quote": "a quarter mile run of 15.5 seconds at 90 miles per hour"
    },
    {
     "ref": "motorweek-323is",
     "quote": "Base price is $29,270"
    },
    {
     "ref": "motorweek-323is",
     "quote": "And our test car’s total tab was $30,735"
    },
    {
     "ref": "motorweek-323is",
     "quote": "standard door-mounted side-impact air bags"
    },
    {
     "ref": "motorweek-323is",
     "quote": "standard all-speed, All-Season Traction control"
    },
    {
     "ref": "motorweek-323is",
     "quote": "A performance that comes close to equaling that of the larger 2.8-liter inline 6"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Turner Motorsport lists the 325i with the M50B25 engine, the 328i with the M52B28 and the 323i with a 2.5-liter M52B25, and describes the 328i as OBD-II.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "turner-guide"
   ],
   "evidence": [
    {
     "ref": "turner-guide",
     "quote": "The next step up is the 325i, which had the M50B25."
    },
    {
     "ref": "turner-guide",
     "quote": "The 325i was succeeded by the slightly more powerful M52B28-equipped 328i in 1995"
    },
    {
     "ref": "turner-guide",
     "quote": "A 323i model was also available with a slightly smaller M52B25 that kept the 2.5-liter displacement."
    },
    {
     "ref": "turner-guide",
     "quote": "These cars also were OBDII."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The 3 Series was all new for 1999, but E36 cars overlapped it: the 318ti continued through 1999 and classic.com lists a 1999 323i Convertible in its E36 market.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cg-four",
    "cg-318ti",
    "classic-e36-2025"
   ],
   "evidence": [
    {
     "ref": "cg-four",
     "quote": "The 3-Series was all new for 1999."
    },
    {
     "ref": "cg-318ti",
     "quote": "Otherwise, changes were modest through 1999."
    },
    {
     "ref": "classic-e36-2025",
     "quote": "1999 BMW 323i Convertible"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "BMW Group Classic gives the E36 sedan's production window as 07/1990 to 11/1998, says it was designed from the start as a four-door, and calls it the E36 body with the highest sales figures.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-classic-sedan"
   ],
   "evidence": [
    {
     "ref": "bmw-classic-sedan",
     "quote": "Production 07/1990 - 11/1998"
    },
    {
     "ref": "bmw-classic-sedan",
     "quote": "it was designed from the start as a four-door vehicle"
    },
    {
     "ref": "bmw-classic-sedan",
     "quote": "the bodywork form of the E36 with the highest sales figures"
    },
    {
     "ref": "bmw-classic-sedan",
     "quote": "The third model generation of the 3 Series launched at the end of 1990 had a substantially improved aerodynamic design."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The only E36 production table found, at bimmertips.com, says its numbers were cross checked without naming the sources and prints its 328i row with a misplaced comma, so no production total is stated on this page.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "bimmertips-production"
   ],
   "evidence": [
    {
     "ref": "bimmertips-production",
     "quote": "The E36 production data numbers have been cross checked with multiple sources."
    },
    {
     "ref": "bimmertips-production",
     "quote": "18,0302"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "FCP Euro calls the cooling system the most common point of failure on the E36 and says older water pumps have plastic impellers known to fail; a UK owner site places the plastic impeller on M50 and possibly early M52 engines.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "fcp-guide",
    "unixnerd-problems",
    "turner-guide"
   ],
   "evidence": [
    {
     "ref": "fcp-guide",
     "quote": "This is easily the most common point of failure on the E36 and will have to be done sooner or later."
    },
    {
     "ref": "fcp-guide",
     "quote": "plastic impellers that are known to fail."
    },
    {
     "ref": "unixnerd-problems",
     "quote": "M50 engines and possibly early M52s use a water pump with a plastic impeller."
    },
    {
     "ref": "turner-guide",
     "quote": "BMWs have notoriously weak cooling systems that fail in all kinds of fun ways, so a coolant drip is entirely possible."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide lists a recall covering 1992-95 cars for a cooling system component whose failure can significantly raise coolant temperature.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cg-six",
    "cg-four"
   ],
   "evidence": [
    {
     "ref": "cg-six",
     "quote": "Malfunction or failure of cooling system component can result in significantly increased coolant temperature"
    },
    {
     "ref": "cg-four",
     "quote": "Malfunction or failure of cooling system component can result in significantly increased coolant temperature"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "FCP Euro reports cracked shock towers and rear subframes that tear away from the chassis when not reinforced, and a UK owner site reports that rear shock mounts often fail.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "fcp-guide",
    "unixnerd-problems"
   ],
   "evidence": [
    {
     "ref": "fcp-guide",
     "quote": "The shock towers are known for cracks and failures caused by regular stress."
    },
    {
     "ref": "fcp-guide",
     "quote": "E36's are known to have the rear subframe tear away from the chassis if they haven't been reinforced."
    },
    {
     "ref": "unixnerd-problems",
     "quote": "Rear shock mounts often go at 40-60K."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Interior faults reported by specialists include door panels that fall out or sag, missing trim and sagging headliners; a UK owner site calls glove box rattles on pre-1995 models a design fault.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "turner-guide",
    "fcp-guide",
    "unixnerd-problems"
   ],
   "evidence": [
    {
     "ref": "turner-guide",
     "quote": "Door cards notoriously fall out and the rest are prone to sagging or being ripped out entirely."
    },
    {
     "ref": "turner-guide",
     "quote": "Look for missing trim pieces."
    },
    {
     "ref": "fcp-guide",
     "quote": "It's extremely common for the headliner to sag; the foam deteriorates between the fabric and the headliner board."
    },
    {
     "ref": "unixnerd-problems",
     "quote": "Glove box rattles are common on pre-95 models, this is a design fault."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Specialist and owner sources also report valve cover gasket oil leaks, VANOS units that rattle when they fail, worn lower control arm bushings and rust that starts at the rear wheel arch.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "fcp-guide",
    "turner-guide",
    "unixnerd-problems"
   ],
   "evidence": [
    {
     "ref": "fcp-guide",
     "quote": "The most common is the valve cover gasket at the rear of the motor."
    },
    {
     "ref": "fcp-guide",
     "quote": "It doesn't hide very well on the E36, so a basic look around the car will tell you all you need to know."
    },
    {
     "ref": "turner-guide",
     "quote": "Listen for the 'marbles in a tin can' sound that signifies a failed VANOS unit."
    },
    {
     "ref": "unixnerd-problems",
     "quote": "Vibration when braking from speed is often due to worn lower control arm bushings."
    },
    {
     "ref": "unixnerd-problems",
     "quote": "The rear of the rear wheel arch is always the first bit to rust."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com lists 2026 sales of 318i cars on Bring a Trailer at $6,100 (1994 car, December 23), $13,750 (1998 car, November 3), $14,500 (1995 car, August 19) and $9,600 (1993 car, August 12), a private sale of a 1995 car at $7,500 on July 27, and a 1993 car at $10,000 on Cars & Bids on January 26.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-318i"
   ],
   "evidence": [
    {
     "ref": "classic-318i",
     "quote": "$6,100"
    },
    {
     "ref": "classic-318i",
     "quote": "$13,750"
    },
    {
     "ref": "classic-318i",
     "quote": "$14,500"
    },
    {
     "ref": "classic-318i",
     "quote": "$9,600"
    },
    {
     "ref": "classic-318i",
     "quote": "$7,500"
    },
    {
     "ref": "classic-318i",
     "quote": "$10,000"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's undated benchmarks are $11,464 for the 325is, $11,194 for the 328is, $10,591 for the 318ti, $8,620 for the 323i and $8,350 for the 318is.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-318i"
   ],
   "evidence": [
    {
     "ref": "classic-318i",
     "quote": "$11,464"
    },
    {
     "ref": "classic-318i",
     "quote": "$11,194"
    },
    {
     "ref": "classic-318i",
     "quote": "$10,591"
    },
    {
     "ref": "classic-318i",
     "quote": "$8,620"
    },
    {
     "ref": "classic-318i",
     "quote": "$8,350"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's undated benchmarks for the 325i are $13,269 for the manual coupe, $12,531 for the manual convertible and $8,515 for the manual sedan, and for the 328i $11,172 for the manual sedan, $9,898 for the manual convertible and $7,961 for the automatic sedan.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-318i"
   ],
   "evidence": [
    {
     "ref": "classic-318i",
     "quote": "$13,269"
    },
    {
     "ref": "classic-318i",
     "quote": "$12,531"
    },
    {
     "ref": "classic-318i",
     "quote": "$8,515"
    },
    {
     "ref": "classic-318i",
     "quote": "$11,172"
    },
    {
     "ref": "classic-318i",
     "quote": "$9,898"
    },
    {
     "ref": "classic-318i",
     "quote": "$7,961"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "In an earlier copy of classic.com's E36 page, with its newest entry dated June 12, 2026, the benchmarks were $13,027 for the 328is, $10,894 for the 325is, $9,448 for the 323i, $9,401 for the 318ti and $7,757 for the 318is.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-e36-2026"
   ],
   "evidence": [
    {
     "ref": "classic-e36-2026",
     "quote": "$13,027"
    },
    {
     "ref": "classic-e36-2026",
     "quote": "$10,894"
    },
    {
     "ref": "classic-e36-2026",
     "quote": "$9,448"
    },
    {
     "ref": "classic-e36-2026",
     "quote": "$9,401"
    },
    {
     "ref": "classic-e36-2026",
     "quote": "$7,757"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "In a copy of classic.com's E36 page with its newest listing dated April 27, 2025, the benchmarks were $10,962 for the 328is, $13,185 for the 325is, $10,335 for the 323i, $8,539 for the 318ti and $7,882 for the 318is.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-e36-2025"
   ],
   "evidence": [
    {
     "ref": "classic-e36-2025",
     "quote": "$10,962"
    },
    {
     "ref": "classic-e36-2025",
     "quote": "$13,185"
    },
    {
     "ref": "classic-e36-2025",
     "quote": "$10,335"
    },
    {
     "ref": "classic-e36-2025",
     "quote": "$8,539"
    },
    {
     "ref": "classic-e36-2025",
     "quote": "$7,882"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com's page for 1996 cars lists 2025 sales of two 328i M-Sport cars at $35,000 (October 11) and $13,500 (October 10), a 318i at $15,000 (October 22), a 328is coupe at $20,056 (September 2), a 328i Convertible at $12,800 (July 23) and two 318i convertibles at $5,100 and $4,600 in June.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-1996"
   ],
   "evidence": [
    {
     "ref": "classic-1996",
     "quote": "$35,000"
    },
    {
     "ref": "classic-1996",
     "quote": "$13,500"
    },
    {
     "ref": "classic-1996",
     "quote": "$15,000"
    },
    {
     "ref": "classic-1996",
     "quote": "$20,056"
    },
    {
     "ref": "classic-1996",
     "quote": "$12,800"
    },
    {
     "ref": "classic-1996",
     "quote": "$5,100"
    },
    {
     "ref": "classic-1996",
     "quote": "$4,600"
    }
   ]
  }
 ]
};
