/**
 * Researched model draft - Ford Mustang S197 (2005-2014).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedMustangS197 = {
 "slug": "ford/mustang-s197",
 "make": "Ford",
 "model": "Mustang",
 "generation": "S197, fifth generation",
 "generationCode": "S197",
 "trim": null,
 "yearStart": 2005,
 "yearEnd": 2014,
 "bodyStyles": [
  "2-door coupe",
  "2-door convertible"
 ],
 "engines": [
  "4.0-liter single-overhead-cam V6, naturally aspirated, 210 hp and 240 lb-ft (2005 V6)",
  "4.6-liter single-overhead-cam V8, naturally aspirated, 300 hp (2005 GT); torque 315 lb-ft per MotorWeek, 320 lb-ft per Wikipedia and CJ Pony Parts",
  "4.6-liter single-overhead-cam V8, 315 hp at 6,000 rpm and 325 lb-ft at 4,250 rpm (2008-2009 Bullitt; 2010 GT)",
  "3.7-liter double-overhead-cam aluminum V6, naturally aspirated, 305 hp (V6 from 2011)",
  "5.0-liter four-valve Ti-VCT V8, naturally aspirated, 412 hp and 390 lb-ft (2011 GT); 420 hp at 6,500 rpm and 390 lb-ft at 4,250 rpm (2013-2014 GT)",
  "5.0-liter Ti-VCT V8, 444 hp and 380 lb-ft (2012-2013 Boss 302)",
  "5.4-liter supercharged V8, 500 hp at 6,000 rpm and 480 lb-ft at 4,500 rpm with an iron block (2007 Shelby GT500); 550 hp and 510 lb-ft with an aluminum block (from 2011)",
  "5.8-liter supercharged V8, 662 hp and 631 lb-ft (2013-2014 Shelby GT500)"
 ],
 "productionTotal": null,
 "productionNotes": "No factory production total is documented here, so none is given. What the sources carry is US sales by model year. CJ Pony Parts lists 160,975 for 2005, 166,530 for 2006, 134,626 for 2007, 91,251 for 2008, 66,623 for 2009, 73,716 for 2010, 70,438 for 2011, 82,995 for 2012, 77,186 for 2013 and 82,635 for 2014. Wikipedia's US column has the same figure in nine of the ten years and 90,706 for 2012. Added up, the CJ Pony Parts rows come to 1,006,975 and the Wikipedia rows to 1,014,686. CJ Pony Parts calls its table production in the text and US sales in the heading. Matching rows of that kind may share one origin, so the agreement is not treated as independent confirmation, and neither table splits coupes from convertibles or V6 cars from GTs.\n\nThe special models are better counted, though not evenly. CJ Pony Parts prints Boss 302 numbers by color. Its rows add up to 3,250 standard cars and 766 Laguna Secas for 2012, and 3,553 standard cars and 763 Laguna Secas for 2013. Wikipedia's Laguna Seca figure is the planned one, 750 a year and 1,500 in all. For the GT500KR, Wikipedia puts 2008 model-year production at 1,011 including prototypes, with 712 more for 2009, which add up to 1,723. CJ Pony Parts gives 1,571 across the same two years. The difference is not resolved. No count for the Bullitt or for the standard Shelby GT500 is documented here.",
 "notableTrims": [
  {
   "name": "Mustang GT, 2005-2009",
   "note": "The 4.6-liter single-cam V8 at 300 hp in the first S197 body. Consumer Guide lists the 2005 GT Deluxe coupe at $25,140; MotorWeek quoted $24,995."
  },
  {
   "name": "Bullitt, 2008-2009",
   "note": "A package on the GT Premium coupe, listed by Consumer Guide at $3,310, with 315 hp and a 5-speed manual. The GT did not reach 315 hp until 2010."
  },
  {
   "name": "Mustang GT 5.0, 2011-2014",
   "note": "The 5.0-liter four-valve V8 in the regular GT, 412 hp at introduction and 420 hp for 2013. The 2011 GT Base coupe listed at $29,645."
  },
  {
   "name": "Boss 302, 2012-2013",
   "note": "444 hp and a $40,310 list price for 2012. The rows in CJ Pony Parts' color tables add up to 3,250 standard cars for 2012 and 3,553 for 2013."
  },
  {
   "name": "Boss 302 Laguna Seca, 2012-2013",
   "note": "Rear seats removed for chassis bracing, Recaro seats and a Torsen limited-slip differential. Listed at $47,305. The plan was 750 a year per Wikipedia; CJ Pony Parts' color rows add up to 766 and 763."
  },
  {
   "name": "Shelby GT500, 2007-2014",
   "note": "Supercharged throughout, from 500 hp in 2007 to 550 hp in 2011 and 662 hp in 2013. The coupe went from $40,930 for 2007 to $54,650 for 2014."
  },
  {
   "name": "Shelby GT500KR, 2008-2009",
   "note": "A limited-edition coupe. Wikipedia gives 1,011 for the 2008 model year including prototypes and 712 for 2009; CJ Pony Parts gives 1,571 across both years."
  },
  {
   "name": "Shelby GT-H, 2006",
   "note": "The Hertz rental car. Hertz ordered 500 for 2006, and an intake, exhaust and tune took output to 319 hp."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive",
  "chassis": "Ford's D2C platform, described by MotorWeek as derived from the DEW98 platform of the Lincoln LS and Jaguar S-Type",
  "engine": "2005: 4.0-liter V6 or 4.6-liter V8; from 2011: 3.7-liter V6 or 5.0-liter V8; supercharged 5.4-liter and 5.8-liter V8s in the Shelby GT500",
  "power": "V6 210 hp (2005), 305 hp (2011); GT 300 hp (2005), 315 hp (2010), 412 hp (2011), 420 hp (2013); Boss 302 444 hp; GT500 500 hp (2007), 550 hp (2011), 662 hp (2013)",
  "torque": "V6 240 lb-ft (2005); GT 315 lb-ft per MotorWeek or 320 lb-ft per Wikipedia and CJ Pony Parts (2005), 325 lb-ft (2010), 390 lb-ft (2011); Boss 302 380 lb-ft; GT500 480 lb-ft (2007), 510 lb-ft (2011), 631 lb-ft (2013)",
  "transmission": "5-speed manual or 5-speed automatic on the 2005 V6 and GT; 6-speed manual standard on the 2011 V6 Base with a 6-speed automatic optional; the Bullitt came with a 5-speed manual",
  "weight": "3,300 lb coupe and 3,476 lb convertible (Consumer Guide specification table, single source); Boss 302 3,632 lb (CJ Pony Parts, single source)",
  "acceleration": "2005 GT 0-60 mph in 5.0 seconds and V6 in 7.0 seconds, MotorWeek; Ford claimed around 5.2 seconds for the GT; Consumer Guide recorded 6.9 seconds in an automatic V6 coupe",
  "suspension": "MacPherson struts in front; three-link solid rear axle with coil springs and a Panhard rod",
  "wheelbase": "107.1 in (2,720 mm)",
  "length": "187.6 in (4,765 mm)",
  "body_stiffness": "31 percent stiffer than the previous Mustang (MotorWeek and Automotive Industries)",
  "fuel_economy": "2011 V6: 30 mpg highway expected by Ford before final EPA figures; 2011 GT: 25 mpg highway projected",
  "us_list_price_2005": "V6 $19,410 and GT $24,995 per MotorWeek; $19,215 and $25,140 per Consumer Guide",
  "us_list_price_2011": "$22,145 V6 Base coupe, $29,645 GT Base coupe",
  "assembly": "Flat Rock Assembly Plant, Flat Rock, Michigan"
 },
 "summary": "The S197 is the 2005-2014 Mustang. It had a new chassis and an interior drawn to evoke the original car, and it kept a solid rear axle partly because existing Mustang owners insisted on one. It splits into three mechanical periods. The 2005 GT had a 4.6-liter V8 with 300 hp. The 2010 car brought new styling, a better interior and 15 more horsepower. For 2011 both regular engines were replaced, with a 305 hp 3.7-liter V6 and a 412 hp 5.0-liter V8. Around those sit the Shelby GT500 from 2007, the 2008-2009 Bullitt and the 2012-2013 Boss 302. US sales went from 166,530 for 2006 to 66,623 for 2009, and two published tables disagree on 2012, so no production total is given here. As of December 2026 classic.com's benchmark is $37,953 for a Boss 302, $48,884 for the Laguna Seca version and $13,006 for a 2010-2014 base V6. A 2012 Boss 302 listed at $40,310 when new.",
 "history": "## The axle the owners wanted\n\nWork on the S197 began in 1999 under chief engineer Hau Thai-Tang. Sid Ramnarace drew the original design through late 2001, and it was finalized in mid-2002. The SN95 Mustang it replaced has its own page. The new car started from the rear-drive architecture of the Lincoln LS and Jaguar S-Type, which MotorWeek named as DEW98; Wikipedia lists the finished platform under its own code, D2C.\n\nFord did not give the car an independent rear suspension. It designed a new three-link solid axle instead, with coil springs and a Panhard rod. Wikipedia's account gives reduced cost and weight as the benefits. Automotive Industries, writing at launch, added another reason: strong input from existing Mustang owners, who insisted on the solid axle.\n\n## 2005: old look, new structure\n\nThe interior of the 2005 car was designed to evoke the look of the original. The body was 31 percent stiffer than the previous one, and the wheelbase grew by almost 6 inches to 107.1 inches. The base car had a 4.0-liter V6 with 210 hp in place of a 193 hp 3.8. The GT kept a 4.6-liter V8 but went from 260 hp to 300 hp. MotorWeek timed the GT at 5.0 seconds to 60 mph and the V6 at 7.0. It quoted base prices of $19,410 and $24,995; Consumer Guide's price table has $19,215 and $25,140. The cars were built at Flat Rock, Michigan.\n\nUS sales reached 166,530 for the 2006 model year. They were 91,251 for 2008 and 66,623 for 2009.\n\n## Shelby, Hertz and Bullitt\n\nSpecial versions arrived early. Hertz ordered 500 Shelby GT-H cars for 2006, with an intake, exhaust and tune good for 319 hp. The Shelby GT500 followed for 2007 with a supercharged, iron-block 5.4-liter V8 rated at 500 hp and a coupe price of $40,930. A limited-edition GT500KR came for 2008.\n\nThe Bullitt, sold for 2008 and 2009, was a smaller step. It was a $3,310 package on the GT Premium coupe, with a 5-speed manual and 315 hp from the 4.6-liter V8.\n\n## 2010 body, 2011 engines\n\nThe 2010 Mustang had new styling, an upgraded interior and 15 more horsepower for the GT, which brought it to 315 hp. That engine lasted one model year in the new body. For 2011 Ford replaced both regular engines. The V6 became an all-aluminum 3.7-liter twin-cam with 305 hp, 5 hp more than the 2005 GT, and Ford expected 30 mpg on the highway from it. The GT got a 5.0-liter four-valve V8 with 412 hp and 390 lb-ft. A V6 Base coupe listed at $22,145 and a GT Base coupe at $29,645. The GT500 moved to an aluminum block and 550 hp, 10 hp more than in 2010.\n\n## Boss 302 and the last cars\n\nFord revived the Boss 302 name for 2012 with 444 hp from the 5.0, a $40,310 price, and a TracKey that changed some 300 engine calibration parameters for track use. The Laguna Seca version gave up its rear seats for chassis bracing. Nearly all of the 2012 Laguna Secas were black or silver, but CJ Pony Parts' color table also lists one in Grabber Blue and one in School Bus Yellow.\n\nFor 2013 the GT rose to 420 hp and the GT500 to 662 hp from a supercharged 5.8-liter V8. The Boss 302 ended that year. The S197 ran through 2014, when a GT500 convertible listed at $59,650.",
 "marketNotes": "As of December 2026 classic.com puts its market benchmark for a 2012-2013 Boss 302 at $37,953 and for the Boss 302 Laguna Seca at $48,884. A standard GT from 2010-2014 is at $22,840, a group that takes in the 2010 car with the 4.6-liter engine as well as the 5.0 cars. A base-model V6 from 2010-2014 is at $13,006. The Boss 302S is at $58,282 and the Cobra Jet at $66,539. These are classic.com's own benchmark figures across a group of cars, not the price of any one car.\n\nFor the earlier cars classic.com shows $17,626 beside the standard 2005-2009 GT and $23,502 beside the 2008-2009 Bullitt, as of December 2026. Those two figures are not labeled as benchmarks on its page. No benchmark for the Shelby GT500 is documented here.\n\nList prices when new were $40,310 for the 2012 Boss 302 and $47,305 for the Laguna Seca. An undated Hagerty article says average values for excellent Boss 302s were down 12 percent over three years and gives the Laguna Seca a 22 percent premium over the standard car.",
 "whatToLookFor": "The standard 2005-2009 GT has the 4.6-liter V8 at 300 hp; the Bullitt has 315 hp and the Shelby GT-H 319 hp. A 2010 GT has the later body with the 4.6 at 315 hp. The 412 hp 5.0 arrived for 2011, and 420 hp for 2013. The V6 went from the 4.0-liter to the 305 hp 3.7-liter in 2011.\n\nThe Bullitt was a package on the GT Premium coupe with a 5-speed manual, so an automatic or a convertible does not match the listed specification. The GT500 engine is an iron-block 5.4-liter in the 2007 car, an aluminum-block 5.4-liter from 2011 and a 5.8-liter for 2013 and 2014.\n\nCJ Pony Parts' color table for the standard Boss 302 lists Competition Orange, Race Red, Performance White, Kona Blue and Yellow Blaze for 2012, and School Bus Yellow, Race Red, Gotta Have It Green, Performance White and Grabber Blue for 2013. The 2013 cars added hood extractors; the engine and mechanical parts are the same in both years. A Laguna Seca has no rear seats, and it has Recaro seats and a Torsen limited-slip differential.\n\nA good car has a record showing that its recalls were done, including the driver's airbag inflator recall that covers 2005-2014 cars. On a 2005-2007 convertible, a top that sits square and latches cleanly is a point in its favor. A poor car shows the reverse: a worn top, an early V8 with spark plugs broken off in a past service, or a 2007-2009 GT500 that is hard to get into first or reverse.",
 "commonProblems": "Consumer Guide lists a recall of 2005-2014 cars for the driver's front airbag, which can absorb moisture and cause the inflator to rupture. It also lists a transmission recall on 2012-2013 cars: the gearbox may not go into reverse when the lever is moved there, and the dashboard R light may not come on. NHTSA campaign numbers are not documented here.\n\nSpark plug removal is a reported fault on the early V8. Owner complaints on CarComplaints.com for the 2005 car describe plugs that come apart when someone tries to change them, which one owner blames on the design. These are owner reports from a small sample, and a repair cost is not documented here.\n\nConsumer Guide's trouble list ties three more faults to particular years. Some 2005-2006 cars hesitate after a long spell at highway speed because the fuel pump does not deliver enough volume. On 2005-2007 convertibles the top can wear early, its bows can move out of place and it can become difficult to latch. The 2007-2009 Shelby GT500 can have clutch and transmission trouble that makes first or reverse hard to engage.",
 "valueTrajectory": "The 2012 Boss 302 listed at $40,310 when new. As of December 2026 classic.com's benchmark for the 2012-2013 Boss 302 is $37,953. The Laguna Seca listed at $47,305, and its benchmark across the same two model years is $48,884. The list prices are in the dollars of the day, with no adjustment for inflation.\n\nAn undated Hagerty article reports a 12 percent fall over three years for excellent Boss 302s. Because it carries no date, that three-year span cannot be placed against the classic.com figures. The article and classic.com both put the Laguna Seca above the standard Boss 302.\n\nFor the regular cars classic.com gives $22,840 for the 2010-2014 standard GT and $13,006 for the 2010-2014 base V6, both benchmarks as of December 2026. It shows $17,626 for the 2005-2009 standard GT and $23,502 for the 2008-2009 Bullitt without the benchmark label. These are single readings, and no earlier figures are documented here to set them against. The Shelby GT500 coupe listed at $40,930 for 2007 and $54,650 for 2014; no benchmark for it is documented here.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "consumerguide-s197",
   "title": "2005-14 Ford Mustang",
   "url": "https://consumerguide.com/used/2005-14-ford-mustang",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US model-year changes, outputs by year, list-price tables (2005 GT Deluxe $25,140; 2007 GT500 $40,930; 2011 V6 $22,145 and GT $29,645; 2012 Boss 302 $40,310; 2014 GT500 $54,650), Bullitt package $3,310, weights, road-test 0-60, trouble spots and recall wording."
  },
  {
   "ref": "motorweek-2005",
   "title": "2005 Ford Mustang",
   "url": "https://motorweek.org/road_tests/2005_ford_mustang_program_2405",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test: 210 and 300 hp, 0-60 in 5.0 (V8) and 7.0 seconds (V6), base prices $19,410 and $24,995, DEW98-derived platform, 31 percent stiffer, three-link solid axle with Panhard rod, 107.1 inch wheelbase."
  },
  {
   "ref": "ford-2011-powertrains",
   "title": "New Mustang with New Powertrains in High Demand",
   "url": "https://ophelia.sdsu.edu:8443/ford/06-03-2012/news-center/press-releases-detail/pr-new-mustang-with-new-powertrains-32120.html",
   "publisher": "Ford Motor Company (archived copy hosted by San Diego State University)",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Ford press release for 2011: 305 hp 3.7-liter V6 with 30 mpg highway expected, 412 hp and 390 lb-ft 5.0-liter V8 with 25 mpg projected, GT500 at 550 hp and 510 lb-ft with aluminum block, 10 hp over 2010."
  },
  {
   "ref": "wikipedia-s197",
   "title": "Ford Mustang (fifth generation)",
   "url": "https://en.wikipedia.org/wiki/Ford_Mustang_(fifth_generation)",
   "publisher": "Wikipedia",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "US sales by model year 2005-2014 with 90,706 for 2012, D2C platform, 1999 program start under Hau Thai-Tang, Sid Ramnarace design, Flat Rock assembly, GT500 rating at launch, Laguna Seca 750 a year, GT500KR 1,011 for 2008 and 712 for 2009, 2005 GT torque of 320 lb-ft, MacPherson strut front suspension, 500 Hertz cars."
  },
  {
   "ref": "cjpp-sales",
   "title": "Mustang Sales by Year",
   "url": "https://www.cjponyparts.com/resources/mustang-sales-throughout-years",
   "publisher": "CJ Pony Parts",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Table of US sales by model year, 2005 through 2014, with 82,995 for 2012. The page's text calls the same figures production numbers."
  },
  {
   "ref": "cjpp-s197-history",
   "title": "History of the 2005-2014 Ford Mustang",
   "url": "https://www.cjponyparts.com/resources/s197-mustang-history",
   "publisher": "CJ Pony Parts",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "2005-2009 GT at 300 hp and 320 lb-ft, 2010 GT at 315 hp and 325 lb-ft, 2013-2014 GT at 420 hp and 390 lb-ft, Bullitt sold for 2008 and 2009, GT-H at 319 hp, GT500KR total of 1,571 over two years. Its engine table labels the 2010 4.6-liter engine DOHC, while Wikipedia calls the GT's 4.6 SOHC."
  },
  {
   "ref": "cjpp-boss-302",
   "title": "2012-2013 Mustang Boss 302 Specs & Comparison",
   "url": "https://www.cjponyparts.com/resources/2012-2013-mustang-boss-302",
   "publisher": "CJ Pony Parts",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Boss 302 production by color for 2012 and 2013, standard and Laguna Seca; list prices $40,310 and $47,305; 444 hp and 380 lb-ft; 3,632 lb; TracKey; 2012 to 2013 differences."
  },
  {
   "ref": "ai-online-2004",
   "title": "Engineering an Icon",
   "url": "https://www.ai-online.com/2004/06/engineering-an-icon/",
   "publisher": "Automotive Industries",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "June 2004 trade article (date from the URL): solid axle kept partly because existing Mustang owners insisted on it, Lincoln LS and Jaguar S-Type platform origin, body 31 percent stiffer, move to Flat Rock."
  },
  {
   "ref": "hagerty-boss-302",
   "title": "2012-13 Boss 302s are peak solid-axle Mustang",
   "url": "https://www.hagerty.com/media/valuation/2012-13-boss-302s-are-peak-solid-axle-mustang/",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Editorial article, undated in the copy read: 444 hp, Laguna Seca equipment (rear seats deleted, bracing, Recaro seats, Torsen differential), 22 percent Laguna Seca premium, excellent-condition values down 12 percent over three years."
  },
  {
   "ref": "carwhere-gt500",
   "title": "Ford Shelby GT500 history, 1967-1970, 2007-2014, 2020-2022",
   "url": "https://www.carwhere.com/ford/history/shelby-gt500",
   "publisher": "CarWhere",
   "sourceType": "specialist",
   "reliability": "low",
   "notes": "Supporting source for GT500 output by period: 500 hp iron-block 5.4 in 2007, 550 hp and 510 lb-ft for 2011-2012, 662 hp and 631 lb-ft for 2013-2014. States that production was not published in the sources it reviewed."
  },
  {
   "ref": "carcomplaints-plugs",
   "title": "2005 Ford Mustang: Broken Spark Plugs",
   "url": "https://www.carcomplaints.com/Ford/Mustang/2005/engine/broken_sparkplugs.shtml",
   "publisher": "CarComplaints.com",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner complaints that 2005 V8 spark plugs come apart on removal. Used for the fault pattern only; the page's repair cost and mileage come from two complaints and are not quoted."
  },
  {
   "ref": "classic-boss-302",
   "title": "Ford Mustang Boss 302 - S-197 II - 5th Gen Market",
   "url": "https://www.classic.com/m/ford/mustang/5th-gen/s-197-ii/boss-302",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: benchmark of $37,953 for the 2012-2013 Boss 302. States that the model ended in 2013. The averages and sale extremes had not loaded in the copy read. The page does not say whether sale prices include buyer's premium."
  },
  {
   "ref": "classic-s197-ii-2013",
   "title": "2013 Ford Mustang - S-197 II - 5th Gen Market",
   "url": "https://www.classic.com/m/ford/mustang/5th-gen/s-197-ii/year-2013/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: benchmarks by submarket for 2010-2014 cars, including standard GT $22,840, base V6 $13,006, Boss 302 $37,953, Laguna Seca $48,884, Boss 302S $58,282 and Cobra Jet $66,539. Its submarket list shows $17,626 for the 2005-2009 standard GT and $23,502 for the 2008-2009 Bullitt with no benchmark label. No Shelby GT500 benchmark."
  }
 ],
 "claims": [
  {
   "section": "production",
   "claimText": "US sales of the 2012 model year Mustang are given as 82,995 by CJ Pony Parts and 90,706 by Wikipedia; the ten-year totals of the two tables are 1,006,975 and 1,014,686.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "cjpp-sales",
    "wikipedia-s197"
   ],
   "conflictNote": "CJ Pony Parts states 82,995 US sales for 2012. Wikipedia states 90,706. Their other nine rows from 2005 to 2014 are identical, so the difference in the ten-year totals is the 2012 row alone. Not resolved by any source consulted here.",
   "computed": [
    "1,006,975",
    "1,014,686"
   ],
   "evidence": [
    {
     "ref": "cjpp-sales",
     "quote": "| 2012 | 82,995 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2012 | 90,706 | 5,181 | 1,231 | 951"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2005 | 160,975 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2006 | 166,530 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2007 | 134,626 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2008 | 91,251 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2009 | 66,623 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2010 | 73,716 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2011 | 70,438 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2013 | 77,186 |"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2014 | 82,635 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2005 | 160,975 | 10,045 | 2,253 | 745"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2006 | 166,530 | 9,150 | 2,952 | 752"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2007 | 134,626 | 7,987 | 2,052 | 602"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2008 | 91,251 | 6,261 | 1,769 | 904"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2009 | 66,623 | 5,200 | 1,655 | 511"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2010 | 73,716 | 5,232 | 1,558 | 747"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2011 | 70,438 | 4,433 | 1,272 | 994"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2013 | 77,186 | 5,054 | 926 | 635"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2014 | 82,635 | 5,605 | 1,035 | 556"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "US Mustang sales by model year were 160,975 for 2005, 166,530 for 2006, 134,626 for 2007, 91,251 for 2008 and 66,623 for 2009.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-sales",
    "wikipedia-s197"
   ],
   "evidence": [
    {
     "ref": "cjpp-sales",
     "quote": "| 2005 | 160,975 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2005 | 160,975 | 10,045 | 2,253 | 745"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2006 | 166,530 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2006 | 166,530 | 9,150 | 2,952 | 752"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2007 | 134,626 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2007 | 134,626 | 7,987 | 2,052 | 602"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2008 | 91,251 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2008 | 91,251 | 6,261 | 1,769 | 904"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2009 | 66,623 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2009 | 66,623 | 5,200 | 1,655 | 511"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "US Mustang sales by model year were 73,716 for 2010, 70,438 for 2011, 77,186 for 2013 and 82,635 for 2014.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-sales",
    "wikipedia-s197"
   ],
   "evidence": [
    {
     "ref": "cjpp-sales",
     "quote": "| 2010 | 73,716 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2010 | 73,716 | 5,232 | 1,558 | 747"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2011 | 70,438 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2011 | 70,438 | 4,433 | 1,272 | 994"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2013 | 77,186 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2013 | 77,186 | 5,054 | 926 | 635"
    },
    {
     "ref": "cjpp-sales",
     "quote": "| 2014 | 82,635 |"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "2014 | 82,635 | 5,605 | 1,035 | 556"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "CJ Pony Parts describes its year-by-year table as production numbers in the text and as US sales in the heading, so the figures are not firm evidence of factory production.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-sales"
   ],
   "evidence": [
    {
     "ref": "cjpp-sales",
     "quote": "View the table below to see the production numbers for each model year of the Ford Mustang."
    },
    {
     "ref": "cjpp-sales",
     "quote": "Ford Mustang U.S. Sales by Model Year"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The rows of CJ Pony Parts' Boss 302 color tables add up to 3,250 standard cars for 2012 and 3,553 for 2013, a single-source count.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-boss-302"
   ],
   "computed": [
    "3,250",
    "3,553"
   ],
   "evidence": [
    {
     "ref": "cjpp-boss-302",
     "quote": "Competition Orange (1,135)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Race Red (721)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Performance White (589)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Kona Blue (553)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Yellow Blaze Metallic Tri-Coat (252)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "School Bus Yellow (856)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Race Red (798)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Gotta Have it Green (792)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Performance White (672)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Grabber Blue (435)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "only a few more than 4,000 models were built for each year"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The Boss 302 Laguna Seca was planned at 750 cars a year, 1,500 in all, according to Wikipedia, while the rows of CJ Pony Parts' color tables add up to 766 for 2012 and 763 for 2013.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "wikipedia-s197",
    "cjpp-boss-302"
   ],
   "conflictNote": "Wikipedia states a planned 750 Laguna Secas a year for a total of 1,500. CJ Pony Parts' color counts add up to 766 for 2012 and 763 for 2013. Not resolved by any source consulted here.",
   "computed": [
    "766",
    "763"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "Only 750 Laguna Seca versions will be built each year for the two-year run (for a total of 1500)."
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Black (613)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Ingot Silver (151)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Grabber Blue (1)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "School Bus Yellow (1)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Black (501)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "School Bus Yellow (262)"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "CJ Pony Parts' 2012 Laguna Seca color table lists 613 black cars, 151 in Ingot Silver, one in Grabber Blue and one in School Bus Yellow.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-boss-302"
   ],
   "evidence": [
    {
     "ref": "cjpp-boss-302",
     "quote": "Black (613)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Ingot Silver (151)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "Grabber Blue (1)"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "School Bus Yellow (1)"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Wikipedia gives GT500KR production as 1,011 for the 2008 model year including prototypes and 712 for 2009, which add up to 1,723, while CJ Pony Parts gives 1,571 for the two years.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "wikipedia-s197",
    "cjpp-s197-history"
   ],
   "conflictNote": "Wikipedia states 1,011 for 2008 including prototypes and 712 for 2009, a sum of 1,723. CJ Pony Parts states 1,571 across 2008 and 2009. Not resolved by any source consulted here.",
   "computed": [
    "1,723"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "Production for the 2008 model year was limited to 1,011 units (including prototypes)"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "with another 712 KR models built for the 2009 model year."
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "The GT500 King of the Road edition was a limited edition for 2008 and 2009."
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "In those two years, 1,571 were produced, exactly matching the original production figure."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Hertz ordered 500 Shelby GT-H cars for the 2006 model year, and an intake, exhaust and tune raised output to 319 hp.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-s197",
    "cjpp-s197-history"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "A total of 500 units were ordered by Hertz for the 2006 model year"
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "a Ford Racing air intake, premium exhaust, and tune increased horsepower to 319."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Development of the S197 began in 1999 under chief engineer Hau Thai-Tang; Sid Ramnarace drew the original design through late 2001 and it was finalized in mid-2002.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-s197"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "Development on the S197 program began in 1999 under chief engineer Hau Thai-Tang"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "Originally designed by Sid Ramnarace through late 2001 and finalized in mid-2002"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Ford fitted a new three-link solid rear axle with coil springs and a Panhard rod rather than an independent rear suspension, partly on the insistence of existing Mustang owners and with lower cost and weight as benefits.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2005",
    "ai-online-2004",
    "wikipedia-s197"
   ],
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "rather than an independent rear, Ford designed a new 3-link solid axle."
    },
    {
     "ref": "motorweek-2005",
     "quote": "It’s probably the most sophisticated coil spring solid axle out there, with a Panhard rod for lateral control"
    },
    {
     "ref": "ai-online-2004",
     "quote": "It was also a consequence of strong input from the existing Mustang owner body, which insisted on the solid axle."
    },
    {
     "ref": "wikipedia-s197",
     "quote": "This live axle rear suspension, while sacrificing handling, provides the benefits of reduced cost and weight"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2005 Mustang's chassis derived from the DEW98 platform of the Lincoln LS and Jaguar S-Type, is cataloged under Ford's D2C code, and was 31 percent stiffer than the previous car.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2005",
    "ai-online-2004",
    "wikipedia-s197"
   ],
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "Derived from the DEW98 platform used on the Lincoln LS and Jaguar S-Type, it’s 31% stiffer than before."
    },
    {
     "ref": "ai-online-2004",
     "quote": "The new Mustang's body structure is 31 percent stiffer than the previous model"
    },
    {
     "ref": "ai-online-2004",
     "quote": "the modern, rear-drive platform of the Lincoln LS/Jaguar S-Type"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "It was based on the Ford D2C platform."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The S197 has a 107.1 inch wheelbase, almost 6 inches longer than before, and a length of 187.6 inches.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2005",
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "Wheelbase grows to 107.1 inches, a gain of almost 6."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "107.1 187.6 73.9 54.5 3300"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide's specification table lists 3,300 lb for the coupe and 3,476 lb for the convertible, a single-source figure that is not tied to a particular engine.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "107.1 187.6 73.9 54.5 3300"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "107.1 187.6 73.9 55.7 3476"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2005 V6 made 210 hp and 240 lb-ft from 4.0 liters in place of a 193 hp 3.8, and the 2005 GT made 300 hp from 4.6 liters, up from 260 hp.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2005",
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "This pony gets its power from either a 4.0-liter single-cam V6, with 210 horsepower and 240 pound-feet of torque"
    },
    {
     "ref": "motorweek-2005",
     "quote": "the GT’s 4.6-liter single-cam V8 with a healthy 300 horsepower and 315 pound-feet of torque"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "The V6 was a 210-hp 4.0-liter in place of the previous 193-hp 3.8. GTs reprised a 4.6-liter V8, but with 300 hp vs. 260."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Torque of the 2005 GT's 4.6-liter V8 is given as 315 lb-ft by MotorWeek and as 320 lb-ft by Wikipedia and CJ Pony Parts.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "motorweek-2005",
    "wikipedia-s197",
    "cjpp-s197-history"
   ],
   "conflictNote": "MotorWeek states 315 lb-ft. Wikipedia and the CJ Pony Parts engine table state 320 lb-ft at 4,500 rpm. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "the GT’s 4.6-liter single-cam V8 with a healthy 300 horsepower and 315 pound-feet of torque"
    },
    {
     "ref": "wikipedia-s197",
     "quote": "The engine produces 300 hp (224 kW) at 5,750 rpm and 320 lb⋅ft (434 N⋅m) of torque at 4,500 rpm."
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "| 4.6L DOHC V8 | 300 hp @ 5,750 RPM | 320 lb-ft @ 4,500 RPM | GT | 2005-2009 |"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2005 Mustang has a MacPherson strut front suspension.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2005",
    "wikipedia-s197"
   ],
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "Up front a straightforward MacPherson strut design."
    },
    {
     "ref": "wikipedia-s197",
     "quote": "The Mustang had a MacPherson strut front suspension with reverse \"L\" lower control arms."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The V6 and V8 cars of 2005-2006 were each available with a 5-speed manual or a 5-speed automatic; for 2011 the V6 Base had a 6-speed manual as standard and a 6-speed automatic was optional.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197",
    "motorweek-2005"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "Both were available with a 5-speed manual or a 5-speed automatic transmission"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "6-speed manual transmission"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "6-speed automatic transmission"
    },
    {
     "ref": "motorweek-2005",
     "quote": "Transmissions are all 5-speeds. Tremec manuals, or the automatic used in the Thunderbird and Lincoln LS."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek recorded 0-60 mph in 5.0 seconds in the 2005 V8 and 7.0 seconds in the V6; Consumer Guide recorded 6.9 seconds in an automatic V6 coupe, and Ford claimed around 5.2 seconds for the GT.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-2005",
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "V-8 0-60 in 5.0 seconds flat. The V-6 is no slouch either at 7.0 seconds."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "a test automatic-transmission coupe did 6.9 sec 0-60 mph"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Ford claimed around 5.2 sec 0-60 with either transmission"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 2005 Mustang's US base prices are given as $19,410 for the V6 and $24,995 for the GT by MotorWeek, and as $19,215 and $25,140 by Consumer Guide.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "motorweek-2005",
    "consumerguide-s197"
   ],
   "conflictNote": "MotorWeek states $19,410 for the V6 and $24,995 for the GT. Consumer Guide's table states $19,215 and $25,140. The sources do not say whether the prices date from different points in the model year. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "motorweek-2005",
     "quote": "Despite everything that’s new, the 2005 Mustang V6 carries a base price of only $19,410."
    },
    {
     "ref": "motorweek-2005",
     "quote": "Or opt for the V8 Mustang GT starting at $24,995."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Base Deluxe 2-door coupe | $ 19,215 | $ 17,773 | $ 675"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "GT Deluxe 2-door coupe | $ 25,140 | $ 23,066 | $ 675"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The interior of the 2005 Mustang was designed to evoke the look of the original car.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ai-online-2004"
   ],
   "evidence": [
    {
     "ref": "ai-online-2004",
     "quote": "Though the interior of the '05 Mustang is designed to evoke the look of the original car"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Assembly of the S197 took place at the Flat Rock Assembly Plant in Flat Rock, Michigan.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-s197",
    "ai-online-2004"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "Assembly took place at the Flat Rock Assembly Plant in Flat Rock, Michigan."
    },
    {
     "ref": "ai-online-2004",
     "quote": "the Mustang's move to the Flat Rock plant"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2008-2009 Bullitt had a 4.6-liter single-cam V8 with 315 hp at 6,000 rpm and 325 lb-ft at 4,250 rpm and a 5-speed manual.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197",
    "wikipedia-s197",
    "cjpp-s197-history"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "The Bullitt had a 315-hp 4.6-liter V8 and 5-speed manual transmission."
    },
    {
     "ref": "wikipedia-s197",
     "quote": "The Bullitt uses a version of the Mustang GT's aluminum 4.6 L SOHC V8."
    },
    {
     "ref": "wikipedia-s197",
     "quote": "Total power output is 315 hp (235 kW) at 6,000 rpm and 325 lb⋅ft (441 N⋅m) of torque at 4,250 rpm."
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "The S197 Bullitt was available for two years, 2008 and 2009."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Consumer Guide lists the Bullitt as a $3,310 package on the GT Premium coupe, a single-source price.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "Bullitt Pkg. | GT Premium coupe | 3310 | 2879"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 2010 Mustang had new styling, an upgraded interior and 15 more horsepower, which gave the GT 315 hp at 6,000 rpm and 325 lb-ft at 4,250 rpm.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197",
    "cjpp-s197-history"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "The 2010 Ford Mustang was revamped with new styling, an upgraded interior, and 15 more horsepower"
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "315 hp @ 6,000 RPM | 325 lb-ft @ 4,250 RPM | GT | 2010"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 2011 the V6 became an all-aluminum twin-cam 3.7-liter with 305 hp and the GT received a 5.0-liter four-valve V8 with 412 hp and 390 lb-ft.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "ford-2011-powertrains",
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "ford-2011-powertrains",
     "quote": "This new engine delivers 305 horsepower and an expected best-in-class EPA fuel efficiency of 30 mpg on the highway"
    },
    {
     "ref": "ford-2011-powertrains",
     "quote": "a new, high-performance, all-aluminum Duratec 3.7-liter dual overhead-cam (DOHC)"
    },
    {
     "ref": "ford-2011-powertrains",
     "quote": "The Mustang GT's modern 5.0-liter four-valve, Ti-VCT V-8 engine delivers 412 horsepower and 390 ft.-lb. of torque."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "The base model now carried a 305-horsepower 3.7-liter V6, the GT got a 412-hp 5.0-liter V8"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Ford expected 30 mpg highway from the 2011 V6 and projected 25 mpg highway for the 2011 GT.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ford-2011-powertrains"
   ],
   "evidence": [
    {
     "ref": "ford-2011-powertrains",
     "quote": "This new engine delivers 305 horsepower and an expected best-in-class EPA fuel efficiency of 30 mpg on the highway"
    },
    {
     "ref": "ford-2011-powertrains",
     "quote": "fuel economy of 25 mpg highway is projected to be better than the previous model"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 2011 V6 Base coupe listed at $22,145 and the GT Base coupe at $29,645, single-source figures from Consumer Guide's price table.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "V6 Base 2-door coupe | $ 22,145 | $ 21,078 | $ 850"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "GT Base 2-door coupe | $ 29,645 | $ 27,385 | $ 850"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2007 Shelby GT500 had a supercharged iron-block 5.4-liter V8 rated at 500 hp at 6,000 rpm and 480 lb-ft at 4,500 rpm.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-s197",
    "carwhere-gt500"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "was rated at 500 hp (507 PS; 373 kW) at 6,000 rpm and 480 lb⋅ft (651 N⋅m) of torque at 4,500 rpm."
    },
    {
     "ref": "carwhere-gt500",
     "quote": "5.4L supercharged V8, iron block"
    },
    {
     "ref": "carwhere-gt500",
     "quote": "500 hp (2007)"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2011 GT500 moved to an aluminum-block supercharged 5.4-liter V8 with 550 hp and 510 lb-ft, 10 hp more than the 2010 car.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "ford-2011-powertrains",
    "carwhere-gt500"
   ],
   "evidence": [
    {
     "ref": "ford-2011-powertrains",
     "quote": "powered by an all-new aluminum-block 5.4-liter supercharged V-8 engine"
    },
    {
     "ref": "ford-2011-powertrains",
     "quote": "This produces 550 horsepower and 510 ft.-lb. of torque, a 10 horsepower increase versus the 2010 model."
    },
    {
     "ref": "carwhere-gt500",
     "quote": "550 hp, 510 lb-ft"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 2013 the GT rose to 420 hp and the GT500 to 662 hp, with 631 lb-ft from the GT500's supercharged 5.8-liter engine.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197",
    "cjpp-s197-history",
    "carwhere-gt500"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "For 2013, the GT's horsepower rose to 420."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "horsepower jumped to 662."
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "420 hp @ 6,500 RPM | 390 lb-ft @ 4,250 RPM | GT | 2013-2014"
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "By its final year of production, the GT500 featured a 5.8L engine that could produce over 600 hp."
    },
    {
     "ref": "carwhere-gt500",
     "quote": "662 hp, 631 lb-ft"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The Shelby GT500 coupe listed at $40,930 for 2007 and $54,650 for 2014, and the 2014 convertible at $59,650, single-source figures from Consumer Guide.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "Shelby GT500 2-door coupe | $ 40,930 | $ 37,018 | 745"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Shelby GT500 2-door coupe | $ 54,650 | $ 49,869 | $ 795"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Shelby GT500 2-door convertible | $ 59,650 | $ 54,432 | $ 795"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2012-2013 Boss 302 had a 5.0-liter V8 with 444 hp and 380 lb-ft, and CJ Pony Parts gives its weight as 3,632 lb.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "cjpp-boss-302",
    "consumerguide-s197",
    "hagerty-boss-302"
   ],
   "evidence": [
    {
     "ref": "cjpp-boss-302",
     "quote": "444 hp, Hi-Po 302 cubic inch Ti-VCT 5.0 liter V8"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "380 lb-ft"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "3,632 lbs"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "A Boss 302 model was added to the Ford Mustang stable for 2012, boasting a 444-horsepower version"
    },
    {
     "ref": "hagerty-boss-302",
     "quote": "the Boss 302 churned out 444 ponies"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 2012 Boss 302 listed at $40,310 and the Laguna Seca version at $47,305; only the first figure has a second source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-boss-302",
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "cjpp-boss-302",
     "quote": "$40,310, $47,305 (Laguna Seca)"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Boss 302 2-door coupe | $ 40,310 | $ 36,999 | $ 795"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Ford revived the Boss 302 name for the 2012 model year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-s197",
    "cjpp-s197-history"
   ],
   "evidence": [
    {
     "ref": "wikipedia-s197",
     "quote": "Ford revived the Boss 302 nameplate for 2012."
    },
    {
     "ref": "cjpp-s197-history",
     "quote": "In 2012, Ford revived the Boss 302 nameplate."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The TracKey changes some 300 parameters of the Boss 302's engine calibration for track use.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-boss-302"
   ],
   "evidence": [
    {
     "ref": "cjpp-boss-302",
     "quote": "The TracKey changes some 300 parameters of engine calibration to optimize the set-up for track use."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Boss 302 Laguna Seca replaced the rear seats with chassis bracing and had Recaro seats and a Torsen limited-slip differential.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-boss-302"
   ],
   "evidence": [
    {
     "ref": "hagerty-boss-302",
     "quote": "ditched the rear seats for some chassis bracing and included racing tires, Recaro seats, and a Torsen limited slip"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2012 and 2013 Boss 302 share the same engine and mechanical parts; the 2013 car added hood extractors.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "cjpp-boss-302"
   ],
   "evidence": [
    {
     "ref": "cjpp-boss-302",
     "quote": "exactly the same engine and mechanical bits between the two years"
    },
    {
     "ref": "cjpp-boss-302",
     "quote": "2013 added a tire mobility kit and hood extractors to help reduce heat, plus some fancier technology inside the cabin."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's market benchmark for the 2012-2013 Boss 302 is $37,953 and the model ended in 2013.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-boss-302"
   ],
   "evidence": [
    {
     "ref": "classic-boss-302",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $37,953"
    },
    {
     "ref": "classic-boss-302",
     "quote": "Production of the fifth generation Mustang Boss 302 continued until 2013, when the model was discontinued."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmarks are $48,884 for the Boss 302 Laguna Seca and $13,006 for the 2010-2014 base V6.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-s197-ii-2013"
   ],
   "evidence": [
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Ford Mustang Boss 302 Laguna Seca - S-197 II - 5th Gen"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "$48,884"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Ford Mustang V6 - Base Model - S-197 II - 5th Gen"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $13,006"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmark for the standard 2010-2014 Mustang GT is $22,840, and it shows $17,626 for the standard 2005-2009 GT and $23,502 for the 2008-2009 Bullitt without labeling those two as benchmarks.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-s197-ii-2013"
   ],
   "evidence": [
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Ford Mustang GT - Standard Variants 2010 to 2014"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $22,840"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Standard Variants (2005 to 2009)"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "$17,626"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Bullitt (2008 to 2009)"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "$23,502"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's benchmarks are $58,282 for the Boss 302S and $66,539 for the 2010-2014 Cobra Jet.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-s197-ii-2013"
   ],
   "evidence": [
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Ford Mustang Boss 302S - S-197 II - 5th Gen"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "$58,282"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "Ford Mustang Cobra Jet - S-197 II - 5th Gen"
    },
    {
     "ref": "classic-s197-ii-2013",
     "quote": "$66,539"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "An undated Hagerty article reports excellent-condition Boss 302 values down 12 percent over three years and a 22 percent premium for the Laguna Seca.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-boss-302"
   ],
   "evidence": [
    {
     "ref": "hagerty-boss-302",
     "quote": "average #2 (Excellent) values down 12 percent over the past three years"
    },
    {
     "ref": "hagerty-boss-302",
     "quote": "the Laguna Seca variant carries a 22-percent premium over standard Boss 302s"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide lists a recall of 2005-2014 cars because the driver's front airbag can absorb moisture and cause the inflator to rupture.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "The driver's front airbag can absorb moisture and cause the inflator to rupture."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "2005-14 Mustang Description: The driver’s front airbag can absorb moisture"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide lists a recall of 2012-2013 cars whose transmission may not go into reverse and whose dashboard R light may not illuminate.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "Transmission may not go into reverse when the drive puts the shift lever into position for reverse."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "When vehicle is in reverse, dashboard \"R\" light may not illuminate."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "2012-13 Mustang Description: Transmission may not go into reverse when the drive puts"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Owners of 2005 cars report on CarComplaints.com that the spark plugs come apart when being changed, and one attributes it to the design.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": [
    "carcomplaints-plugs"
   ],
   "evidence": [
    {
     "ref": "carcomplaints-plugs",
     "quote": "Due to a defect in design, the spark plugs come apart when attempting to change them."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide's trouble spots include highway-speed hesitation from low fuel pump volume on 2005-2006 cars, convertible top wear and latching faults on 2005-2007 cars, and difficulty engaging first or reverse on the 2007-2009 Shelby GT500.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-s197"
   ],
   "evidence": [
    {
     "ref": "consumerguide-s197",
     "quote": "Hesitation after cruising at highway speeds for extended period due to insufficient volume from fuel pump."
    },
    {
     "ref": "consumerguide-s197",
     "quote": "(2005-06)"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Numerous convertible top problems including premature wear, bows out of place, difficulty latching closed"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "(2005-07)"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "Shelby GT 500 may have the following clutch/transmission symptoms: hard to engage first or reverse"
    },
    {
     "ref": "consumerguide-s197",
     "quote": "(2007-09)"
    }
   ]
  }
 ]
};
