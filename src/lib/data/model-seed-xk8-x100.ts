/**
 * Researched model draft - Jaguar XK8 and XKR, X100 generation, US market (1997-2006 model years).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedXk8X100 = {
 "slug": "jaguar/xk8-x100",
 "make": "Jaguar",
 "model": "XK8",
 "generation": "X100",
 "generationCode": "X100",
 "trim": "XK8 and supercharged XKR, coupe and convertible",
 "yearStart": 1997,
 "yearEnd": 2006,
 "bodyStyles": [
  "2-door 2+2 coupe (fixed roof)",
  "2-door 2+2 convertible (power fabric top)"
 ],
 "engines": [
  "4.0-liter AJ-V8, all-aluminum, DOHC, naturally aspirated, 290 hp (XK8, US 1997-2002 model years); torque given as 284 lb-ft by Edmunds and 290 lb-ft at 4,250 rpm by Wikipedia",
  "4.0-liter AJ-V8, supercharged (Eaton M112) and intercooled, 370 hp and 387 lb-ft at 3,600 rpm (XKR, US 2000-2002 model years per Consumer Guide)",
  "4.2-liter AJ34 V8, naturally aspirated, rated 294 hp in US sources and 300 hp at 6,000 rpm in Wikipedia and club tables (XK8, 2003-2006 model years)",
  "4.2-liter AJ34 V8, supercharged, rated 390 hp and 399 lb-ft by MotorWeek and 400 hp and 408 lb-ft by Wikipedia (XKR, 2003-2006 model years)"
 ],
 "productionTotal": null,
 "productionNotes": "Two production totals circulate for the X100 and they do not agree. Wikipedia, citing an XK owners' club production history, gives 90,064 cars built between 1996 and 2005: 19,748 XK8 coupes, 46,760 XK8 convertibles, 9,661 XKR coupes and 13,895 XKR convertibles. Those four rows add to the stated total, and Sports Car Digest's buyer's guide repeats the same 90,064. The jaguarenthusiasts.club model page states 90,616 cars built between 1997 and 2006 and itemizes eight rows split by body, engine and displacement, but its own rows add to 90,516, not 90,616, and its per-body sums run slightly above the Wikipedia figures in every body (19,812 XK8 coupes against 19,748, for example). The two counts also cover different end dates, 2005 in one and 2006 in the other. No source consulted breaks out cars built for the United States, by model year or by market, and Jaguar's own heritage archive was not reached in this research, so no total is stated on this page and no US count is given. On the US record: the US 1997 launch prices come from two period US newspapers, the 2003 MSRPs from Edmunds, and 2000-2006 prices from Consumer Guide; the US engine ratings for the 4.2-liter cars (294 hp and 390 hp) come from Consumer Guide and MotorWeek and differ from the 300 hp and 400 hp figures in Wikipedia and the club table, which appear to be home-market ratings. No NHTSA, EPA or Jaguar US press-kit page was fetched for this draft; the recall summaries come from Consumer Guide and the only EPA figure from a period US newspaper road test. Car and Driver and MotorTrend archive tests were not found; the US period-test category rests on two MotorWeek road tests and two 1997 newspaper reports.",
 "notableTrims": [
  {
   "name": "XK8 4.0 coupe and convertible (US 1997-2002)",
   "note": "The original car: 290 hp AJ-V8, five-speed automatic in a J-gate, $64,900 coupe and $69,900 convertible at the 1997 launch. These are the cars that can carry Nikasil bores and the early secondary timing chain tensioners."
  },
  {
   "name": "XKR 4.0 (US 2000-2002 model years)",
   "note": "Supercharged with an Eaton M112 blower, 370 hp and 387 lb-ft, computer-controlled Bilstein dampers. MotorWeek recorded 5.4 seconds to 60 mph and listed the coupe at $76,800. classic.com dates the XKR's debut to the 1999 model year; Consumer Guide calls the first US car a 2000."
  },
  {
   "name": "XK8 and XKR 4.2 (US 2003-2006)",
   "note": "Larger AJ34 engine in a lighter ribbed aluminum block, six-speed automatic, stability control and BrakeAssist standard. Wikipedia credits the 4.2 with upgraded metal chain tensioners; Classic Motorsports says the earlier tensioners were superseded by the 4.2 parts."
  },
  {
   "name": "Silverstone (2001)",
   "note": "Coupe and convertible edition named for Jaguar's 2001 entry into Formula One, listed by Consumer Guide as new for the 2001 model year."
  },
  {
   "name": "XKR 100 (2002)",
   "note": "Wikipedia records 500 XKR 100 coupes and convertibles combined, made in 2002."
  },
  {
   "name": "Portfolio and Victory Editions (2004 and 2006)",
   "note": "Consumer Guide records 200 XKR convertibles in Portfolio trim for 2004 and a pair of Victory Limited Edition packages for 2006 coupes; Wikipedia dates the Victory Edition's introduction to the 2005 Los Angeles auto show."
  }
 ],
 "specs": {
  "layout": "Front-engine, rear-wheel drive, 2+2 seating",
  "chassis": "Steel unibody on a platform derived from the XJS, per Wikipedia",
  "engine": "4.0-liter AJ-V8 (1997-2002) and 4.2-liter AJ34 V8 (2003-2006), DOHC, all-aluminum; supercharged on the XKR",
  "power": "XK8 4.0: 290 hp. XKR 4.0: 370 hp. 4.2 cars: 294 hp XK8 and 390 hp XKR in US sources; 300 hp and 400 hp in Wikipedia and club tables",
  "torque": "XK8 4.0: 284 lb-ft per Edmunds, 290 lb-ft per Wikipedia. XKR 4.0: 387 lb-ft at 3,600 rpm. XKR 4.2: 399 lb-ft per MotorWeek, 408 lb-ft per Wikipedia",
  "transmission": "Five-speed automatic through 2002 (supplier disputed between sources, see claims); six-speed automatic from 2003, a ZF 6HP26 per Wikipedia. No manual transmission was offered",
  "supercharger": "Eaton M112, intercooled (XKR)",
  "weight": "XKR 4.0 coupe 3,785 lb as tested by MotorWeek for 2000; 3,865 lb quoted by MotorWeek for the 2003 XKR. No XK8 weight documented in the sources consulted",
  "acceleration": "XK8 4.0: under 7 seconds to 60 mph per Edmunds. XKR 4.0: 5.4 seconds (MotorWeek), 5.3 seconds (Jaguar claim per Consumer Guide). XKR 4.2: 5.2 seconds (MotorWeek)",
  "quarter_mile": "XKR 4.0: 13.6 seconds at 107 mph. XKR 4.2: 13.6 seconds at 103 mph (both MotorWeek)",
  "braking": "XKR 4.0: 60-0 mph in 118 feet (MotorWeek 2000)",
  "fuel_economy": "17 mpg city and 24 mpg highway EPA for the 1997 XK8 convertible, as printed in a period US newspaper road test",
  "us_price_1997": "$64,900 coupe, $69,900 convertible at launch; a later retrospective gives $70,495 and $75,495 without a model year",
  "us_price_2003": "XK8 $69,330 coupe and $74,330 convertible; XKR $81,330 coupe and $86,330 convertible (Edmunds MSRP)",
  "production": "90,064 (Wikipedia, Sports Car Digest) or 90,616 (jaguarenthusiasts.club, whose rows add to 90,516); no US count published",
  "designers": "Fergus Pollock under Geoff Lawson (Wikipedia); Geoff Lawson and Fergus Pollock (jaguarenthusiasts.club)"
 },
 "summary": "The X100 XK8 replaced the XJS and carried Jaguar's first V8. It went on sale in the US for the 1997 model year as a coupe at $64,900 and a convertible at $69,900, with a 4.0-liter, 290 hp AJ-V8 and a five-speed automatic as the only gearbox. The supercharged XKR followed with 370 hp; Consumer Guide lists it from the 2000 model year, while classic.com dates its debut to 1999. For 2003 both engines grew to 4.2 liters and gained a six-speed automatic, rated by US sources at 294 hp and 390 hp against the 300 hp and 400 hp in Wikipedia and a club table. The run ended with the 2006 model year. Two production totals are published, 90,064 and 90,616, and neither separates US cars. The early 4.0-liter engines carry two documented weak points, Nikasil cylinder bores that high-sulfur fuel could attack and plastic-bodied secondary timing chain tensioners, and the sources disagree on when Nikasil gave way to steel liners. As of December 2026 classic.com's market benchmark is $10,957 for the XK8 and $16,085 for the XKR.",
 "history": "## Why the XK8 exists\n\nFord took over Jaguar in 1989 and inherited a sports car line that rested on the XJS, which the Christian Science Monitor's 1997 launch report called the overweight, overpriced, overaged XJ-S. The replacement was designed by Fergus Pollock under Geoff Lawson, with the design dated to 1992, and it was built on a modified version of the XJS platform rather than a clean sheet. What was new was the engine. The XK8 was the first Jaguar to use the AJ-V8, an all-aluminum 4.0-liter that the Monitor described as Jaguar's first-ever V8. The styling, by the same account, looked past the XJS to the sports car that made Jaguar famous.\n\n## The 4.0-liter cars, 1997-2002\n\nIn the US the coupe listed at $64,900 and the convertible at $69,900 at launch. A Chicago Tribune test convertible came to $74,700 as tested, with EPA figures of 17 mpg city and 24 highway. Output was 290 hp; torque is 284 lb-ft in Edmunds and 290 lb-ft in Wikipedia. The only gearbox was a five-speed automatic in Jaguar's J-gate, and Edmunds quoted under 7 seconds to 60 mph, while Consumer Guide's test coupe reached 70 mph in less than 7 seconds. Who built that five-speed depends on the source: a Junkyard Gem column names ZF, Sports Car Digest names Mercedes, and Wikipedia assigns the Mercedes W5A580 to the supercharged car. Consumer Guide lists the 2000 XK8 coupe at $66,200 and the 2001 at $69,155.\n\n## The supercharged XKR\n\nThe XKR added an intercooled Eaton M112 supercharger for 370 hp and 387 lb-ft at 3,600 rpm, with computer-controlled Bilstein dampers. Consumer Guide treats it as a 2000 model in the US; classic.com says it debuted for the 1999 model year. MotorWeek's 2000 test recorded 5.4 seconds to 60 mph, the quarter mile in 13.6 seconds at 107 mph, a 3,785 lb test weight and a 118 foot stop from 60 mph, against a $76,800 coupe and $81,800 convertible. Jaguar claimed 5.3 seconds. The 2001 Silverstone coupe and convertible marked Jaguar's entry into Formula One that year.\n\n## The 4.2-liter cars, 2003-2006\n\nFor 2003 Edmunds counted 900 changes. The AJ34 engine was larger but used a lighter ribbed aluminum block, both cars gained a six-speed automatic (a ZF 6HP26 per Wikipedia, and in MotorWeek's words a first among performance coupes), and stability control and BrakeAssist became standard. MotorWeek rated the XKR at 390 hp, up 20, and 399 lb-ft, and recorded 5.2 seconds to 60 mph and 13.6 seconds at 103 mph in the quarter. Edmunds lists 2003 MSRPs of $69,330 and $74,330 for the XK8 coupe and convertible and $81,330 and $86,330 for the XKR. Wikipedia credits the 4.2 with upgraded metal chain tensioners and water pump impellers.\n\n## Editions and the end of the run\n\nWikipedia records 500 XKR 100 cars made in 2002. Consumer Guide records 200 XKR convertibles in Portfolio trim for 2004, appearance changes to the grille, wheels and tailpipes for 2005, and a pair of Victory Limited Edition packages for 2006 coupes, which Wikipedia dates to the 2005 Los Angeles auto show. classic.com's market pages close the generation with the 2006 model year.",
 "marketNotes": "As of December 2026 classic.com puts its market benchmark at $10,957 for the XK8 and $16,085 for the XKR, covering model years 1997 to 2006. classic.com's generation page, in a copy whose most recent listing was dated June 2025, gives an average of $13,947 across 601 tracked sales, a lowest sale of $1,453 and a top sale of $52,000, without naming the cars behind the extremes. In November 2026 classic.com recorded a 2000 XK8 convertible sold for $8,600 on Cars and Bids, two 2000 XK8s at $5,700 and $6,700 on Bring a Trailer, and a 2000 XKR at $9,250 there. classic.com's pages do not say whether these figures include buyer's premium. For comparison with the new price, Edmunds lists the 2003 XK8 coupe at $69,330 MSRP and the 2003 XKR coupe at $81,330, and the 1997 coupe launched at $64,900. Earlier, Mecum's Dallas sale in October 2018 recorded a 2001 XKR sold at $9,350; the classic.com lot page gives no mileage, body style or condition and does not say whether the figure includes buyer's premium. No individual lot page from RM Sotheby's, Gooding or Broad Arrow for an X100 was found in this research.",
 "whatToLookFor": "The engine type is the first thing that separates one early car from another. Sports Car Digest's guide states that early XK8 and XKR engines used Nikasil bore liners, that problems were concentrated in the US because of higher sulfur in fuel, and that a steel-lined engine carries an engine date code after 0008181043. Classic Motorsports dates the Nikasil engines to mid-2001 and describes the failure as the coating flaking off the cylinder walls and compression dropping. Sports Car Digest's changeover is the year 2000 and that date code; Classic Motorsports' is mid-2001. The second item is the secondary timing chain tensioner. The Jaguar Clubs of North America article describes plastic tensioner housings that become brittle with age and a failure that can end the engine, notes that Jaguar redesigned the part three times, and dates a revised part to engine number 98102106XX. Classic Motorsports says the early tensioners were superseded by the parts used in the 4.2-liter engine, and Wikipedia credits the 4.2 with metal tensioners. On the gearbox, Consumer Guide records 1998 five-speed automatics that could make noise in low range or lose reverse or drive, and a 1998-99 recall for cracked gear teeth. The XKR adds a supercharger and computer-controlled dampers to the inventory. The 4.2 engine and six-speed automatic arrived for 2003, and the XKR's first US model year is given as 1999 by classic.com and 2000 by Consumer Guide. Wikipedia records 500 XKR 100 cars, and Consumer Guide records 200 Portfolio XKR convertibles.",
 "commonProblems": "Two engine faults dominate the X100 record, both on the 4.0-liter cars. Nikasil bores: Sports Car Digest attributes failures, particularly in the US, to sulfur in fuel attacking the Nikasil lining, with steel liners after 2000; Classic Motorsports says Nikasil engines were used until mid-2001. The two do not agree on the changeover, and neither gives a failure rate. Timing chain tensioners: the JCNA article describes failure of the camshaft secondary timing chain tensioner as its plastic housing ages, warns of catastrophic engine failure and a replacement bill of $10,000, and records three redesigns, with a revised part from engine number 98102106XX. Classic Motorsports says the early tensioners have been superseded by the parts used in the 4.2-liter engine, and Wikipedia credits the 4.2 with metal tensioners. The JCNA figure is undated and is the only cost figure found. Consumer Guide's recall summaries list a 1997 differential output-shaft retaining ring on the rear suspension that can become displaced, a 1998-99 recall for fine cracks in transmission gear teeth, and a 2006 recall for incorrectly assembled accelerator pedal arms. It also lists five-speed automatic noise in low range and loss of reverse or drive on 1998 cars. No US specialist repair cost for a Nikasil engine was found in this research.",
 "valueTrajectory": "The XK8 began at $64,900 for a 1997 coupe and $69,900 for a convertible; a Junkyard Gem column put the $69,900 figure at about $130,165 in 2022 dollars. The 2003 4.2-liter cars listed at $69,330 for the XK8 coupe and $81,330 for the XKR coupe, per Edmunds. In October 2018 a 2001 XKR sold for $9,350 at Mecum's Dallas sale. As of December 2026 classic.com's benchmark is $10,957 for an XK8 and $16,085 for an XKR, and in November 2026 classic.com recorded a 2000 XK8 convertible at $8,600 on Cars and Bids, two 2000 XK8s at $5,700 and $6,700 and a 2000 XKR at $9,250 on Bring a Trailer. classic.com's generation-page top sale of $52,000 does not identify the car, its year or its variant. Neither the Mecum record nor the classic.com results give a condition grade. No source consulted gives a separate figure for coupes against convertibles, for the 4.2-liter cars against the 4.0-liter cars, or for steel-lined against Nikasil engines.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "csmonitor-1997",
   "title": "Jaguar Revives Its Tradition of Speed With Stunning New XK8 Sports Car",
   "url": "https://www.csmonitor.com//1997/0306/030697.econ.econ.2.html",
   "publisher": "The Christian Science Monitor",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Period US launch report (URL dated March 1997, no byline shown): coupe $64,900 and convertible $69,900; Jaguar's first-ever V8, all-aluminum; styling modeled not on the XJ-S but on the sports car that made Jaguar famous; the 'overweight, overpriced, overaged XJ-S'."
  },
  {
   "ref": "tribune-1997",
   "title": "Chicago Tribune review: 1997 Jaguar XK8 convertible",
   "url": "https://www.cars.com/reviews/chicagotribune-coms-view-1420689083753",
   "publisher": "Chicago Tribune via Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Period US newspaper test of a 1997 XK8 convertible: base $69,900 convertible and $64,900 coupe, $74,700 as tested, 290 hp, five-speed automatic with overdrive fifth, EPA 17 mpg city and 24 highway. No byline or date shown."
  },
  {
   "ref": "junkyard-gem-xk8",
   "title": "Junkyard Gem: 1997 Jaguar XK8 Convertible",
   "url": "https://ca.news.yahoo.com/junkyard-gem-1997-jaguar-xk8-210600950.html",
   "publisher": "Yahoo News (syndicated Junkyard Gem column)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US column: $69,900 original price, about $130,165 in 2022 dollars; 4.0-liter DOHC V8 at 290 hp shared with the XJ8; names the 1997 five-speed automatic as ZF, which conflicts with other sources."
  },
  {
   "ref": "classicmotorsports-xk8",
   "title": "Depreciation Station: 1997-2006 Jaguar XK8",
   "url": "https://classicmotorsports.com/articles/depreciation-station-1997-2006-jaguar-xk8",
   "publisher": "Classic Motorsports",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US magazine retrospective (from the November 2012 issue, staff byline): base price $70,495 coupe and $75,495 convertible with no model year given; Nikasil coating flaking and compression loss, Nikasil engines until mid-2001; tensioners superseded by 4.2 parts. Its transmission history (four-speed ZF to Mercedes five-speed) conflicts with every other source."
  },
  {
   "ref": "consumerguide-xk",
   "title": "1997-06 Jaguar XK8/XK-Series",
   "url": "https://consumerguide.com/used/1997-06-jaguar-xk8xk-series",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US model-year narrative: 290 hp 4.0 with five-speed automatic; XKR added for 2000 at 370 hp; 4.2 engines for 2003 at 294 hp and 390 hp with six-speed automatic; Jaguar 0-60 claim of 5.3 seconds for the XKR; 2000 XK8 coupe $66,200, 2001 $69,155; Silverstone 2001, Portfolio 200 XKR convertibles 2004, Victory 2006; recall and trouble-spot summaries."
  },
  {
   "ref": "edmunds-1997",
   "title": "1997 Jaguar XK-Series Review",
   "url": "https://www.edmunds.com/jaguar/xk-series/1997/coupe/review",
   "publisher": "Edmunds",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "1997 review: 290 hp and 284 lb-ft, five-speed automatic in the J-gate, under 7 seconds to 60 mph. MSRP shown as N/A. Its 'what's new' text also mentions a five-speed manual, which no other source supports and which is not used here."
  },
  {
   "ref": "edmunds-2003",
   "title": "2003 Jaguar XK-Series Review",
   "url": "https://www.edmunds.com/jaguar/xk-series/2003/review",
   "publisher": "Edmunds",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "2003 US MSRP: XK8 coupe $69,330, XK8 convertible $74,330, XKR coupe $81,330, XKR convertible $86,330; two new engines with a six-speed automatic; stability control and BrakeAssist standard; 900 changes."
  },
  {
   "ref": "motorweek-2000-xkr",
   "title": "2000 Jaguar XKR (Program #1913)",
   "url": "https://motorweek.org/road_tests/2000_jaguar_xkrprogram_1913",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test: 370 hp and 387 lb-ft, Eaton M112 supercharger with torque at 3,600 rpm, five-speed automatic, computer-controlled Bilstein dampers, 0-60 mph 5.4 seconds, quarter mile 13.6 seconds at 107 mph, 3,785 lb, 60-0 mph in 118 feet, $76,800 coupe and $81,800 convertible."
  },
  {
   "ref": "motorweek-2003-xkr",
   "title": "2003 Jaguar XKR (Program #2228)",
   "url": "https://motorweek.org/road_tests/2003_jaguar_xkr_program_2228",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test of the 4.2: AJ34 V8 in a lighter ribbed aluminum block, 390 hp (up 20) and 399 lb-ft (up 12), new six-speed automatic, 0-60 mph 5.2 seconds, quarter mile 13.6 seconds at 103 mph, 3,865 lb (not labeled curb weight), XKR coupe from $81,975."
  },
  {
   "ref": "wikipedia-x100",
   "title": "Jaguar XK (X100)",
   "url": "https://en.wikipedia.org/wiki/Jaguar_XK_(X100)",
   "publisher": "Wikipedia",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "Pointer source: 90,064 built 1996-2005 with body split (19,748 / 46,760 / 9,661 / 13,895) citing an XK club production history; designer Fergus Pollock under Geoff Lawson (1992); XJS-derived platform; Ford took over Jaguar in 1989; engine outputs including 300 hp and 400 hp for the 4.2; Mercedes W5A580 on the supercharged car; ZF 6HP26 on the 4.2; metal chain tensioners on the 4.2; 500 XKR 100 cars; Silverstone and Victory editions."
  },
  {
   "ref": "jec-xk8",
   "title": "Jaguar XK8 (X100)",
   "url": "https://jaguarenthusiasts.club/en/standard-swallow-16-hp/jaguar-xk8-x100",
   "publisher": "jaguarenthusiasts.club",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Model page stating 90,616 XK8 and XKR built 1997-2006 with eight itemized rows by body and engine (16,331 / 38,133 / 6,380 / 8,835 for the 4.0 cars; 3,481 / 8,880 / 3,366 / 5,110 for the 4.2 cars) that add to 90,516; 300 hp and 400 hp for the 4.2 cars; designers Geoff Lawson and Fergus Pollock."
  },
  {
   "ref": "sportscardigest-guide",
   "title": "Buying a Jaguar XK8/XKR: Tips for a Happy Jaguar Purchase",
   "url": "https://www.supercars.net/blog/jaguar-xk8-xkr",
   "publisher": "Sports Car Digest (via supercars.net)",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Buyer's guide: early engines with Nikasil bore liners, problems particularly in the US because of higher-sulfur fuel, steel liners after 2000, steel-lined engine date code after 0008181043; early cars fitted with flawed tensioners; 90,064 total; five-speed automatic described as Mercedes-sourced 1997-2003."
  },
  {
   "ref": "motorious-guide",
   "title": "Jaguar XK8/XKR Buying Guide",
   "url": "https://www.motorious.com/articles/highlights/jaguar-xk8-xkr-buying-guide/",
   "publisher": "Motorious",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "Buying guide by Gillian Carmoodie: early models fitted with flawed tensioners; both Nikasil and steel-lined engines exist; 4.2 engine fitted to XK8 and XKR in 2003. Values are in pounds and not used."
  },
  {
   "ref": "jcna-tensioners",
   "title": "A Warning for Jaguar V8 Owners",
   "url": "https://jcna.com/v8-chain-tensioners-problems",
   "publisher": "Jaguar Clubs of North America",
   "sourceType": "club-forum",
   "reliability": "medium",
   "notes": "US club technical article (no author named): secondary timing chain tensioner failure from brittle plastic housings, catastrophic engine failure and a $10,000 replacement bill, three redesigns, revised part from engine No. 98102106XX, technical bulletin 303-30 dated 12-98 with a noise dampener clip."
  },
  {
   "ref": "classic-xk-1stgen",
   "title": "Jaguar XK - 1st Gen Market",
   "url": "https://www.classic.com/m/jaguar/xk/1st-gen",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Generation page (copy with most recent listing dated June 6, 2025): average $13,947, lowest sale $1,453, top sale $52,000, 601 sales, model years 1997 to 2006. Cars behind the low and top sales not named."
  },
  {
   "ref": "classic-xk-2000",
   "title": "2000 Jaguar XK - 1st Gen Market",
   "url": "https://www.classic.com/m/jaguar/xk/1st-gen/year-2000",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: CMB $10,957 for the XK8 (1997-2006) and $16,085 for the XKR (1999-2006); recent results including a 2000 XK8 convertible at $8,600 on Cars and Bids (November 30, 2026), 2000 XK8s at $5,700 and $6,700 and a 2000 XKR at $9,250 on Bring a Trailer (November 2026)."
  },
  {
   "ref": "classic-xkr-1stgen",
   "title": "Jaguar XKR - 1st Gen Market",
   "url": "https://www.classic.com/m/jaguar/xk/1st-gen/xkr/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: XKR CMB $16,085; XKR debuted for the 1999 model year with 370 hp. Its recent-results figures are not used: one car is listed in Canada with currency not stated, and two sit beside an upgrade-to-view-price prompt."
  },
  {
   "ref": "classic-xk8-1stgen",
   "title": "Jaguar XK8 - 1st Gen Market",
   "url": "https://www.classic.com/m/jaguar/xk/1st-gen/xk8/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: XK8 CMB $10,957; XK8 launched for the 1997 model year as the XJS successor in coupe and convertible; first Jaguar with the AJ-V8, 290 hp; all 4.0 cars with a five-speed automatic; 4.2 from 2003."
  },
  {
   "ref": "classic-mecum-dallas-2018",
   "title": "2001 Jaguar XKR, Mecum Dallas (2018), Lot T117",
   "url": "https://classic.com/a/mecum-dallas-2018-7k4Z24a/lots/2001-jaguar-xkr-x4ylLqp?page=29",
   "publisher": "classic.com (Mecum lot record)",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Mecum Dallas, October 3-6, 2018: 2001 XKR, Lot T117, sold at $9,350. No mileage (TMU), body style or color given; buyer's premium not stated."
  }
 ],
 "claims": [
  {
   "section": "specs",
   "claimText": "At the US launch for the 1997 model year the XK8 coupe listed at $64,900 and the convertible at $69,900.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["csmonitor-1997", "tribune-1997", "junkyard-gem-xk8"],
   "evidence": [
    { "ref": "csmonitor-1997", "quote": "The coupe rolls out of the showroom at $64,900, with a convertible at $69,900." },
    { "ref": "tribune-1997", "quote": "Base price is $69,900 for the convertible, $64,900 for the coupe." },
    { "ref": "junkyard-gem-xk8", "quote": "A cool $69,900, which would be around $130,165 in 2022 dollars." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Classic Motorsports gives the XK8's base price new as $70,495 for the coupe and $75,495 for the convertible, which differs from the $64,900 and $69,900 in two 1997 launch reports.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["classicmotorsports-xk8", "csmonitor-1997"],
   "conflictNote": "The Christian Science Monitor and the Chicago Tribune give $64,900 for the coupe and $69,900 for the convertible at the 1997 launch. Classic Motorsports, in a 2012 retrospective, gives $70,495 and $75,495 without naming a model year; the difference may be a later model year or a destination charge, but no source consulted says which. Not resolved here.",
   "evidence": [
    { "ref": "classicmotorsports-xk8", "quote": "When new, the XK8 was an expensive car with a base price in coupe form of $70,495; the convertible went for $75,495." },
    { "ref": "csmonitor-1997", "quote": "The coupe rolls out of the showroom at $64,900, with a convertible at $69,900." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Chicago Tribune's 1997 test convertible was priced at $74,700 as tested, with a five-speed automatic and EPA ratings of 17 mpg city and 24 mpg highway; this is a single-source fuel economy figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["tribune-1997"],
   "evidence": [
    { "ref": "tribune-1997", "quote": "Price as tested: $74,700." },
    { "ref": "tribune-1997", "quote": "EPA mileage: 17 m.p.g. city/24 m.p.g. highway" },
    { "ref": "tribune-1997", "quote": "The V-8 is teamed with a 5-speed automatic with 5th gear overdrive to conserve fuel." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 4.0-liter XK8 is rated at 290 hp in every source consulted, but its torque is given as 284 lb-ft by Edmunds and 290 lb-ft by Wikipedia.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["edmunds-1997", "wikipedia-x100", "junkyard-gem-xk8", "classic-xk8-1stgen"],
   "conflictNote": "Edmunds states 290 hp and 284 lb-ft. Wikipedia states 290 hp at 6,100 rpm and 290 lb-ft at 4,250 rpm. The Junkyard Gem column and classic.com agree on 290 hp but give no torque figure. The torque difference is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "edmunds-1997", "quote": "It makes an impressive 290 horsepower and 284 lb-ft of torque," },
    { "ref": "wikipedia-x100", "quote": "290 lb⋅ft (393 N⋅m) at 4,250 rpm" },
    { "ref": "junkyard-gem-xk8", "quote": "The engine is a 4.0-liter Jaguar DOHC V8 rated at 290 horsepower, same as the one in the XJ8." },
    { "ref": "classic-xk8-1stgen", "quote": "the AJ-V8- 4.0L V8 engine capable of 290hp" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The sources disagree on who built the five-speed automatic used through 2002: one names ZF for the 1997 car, one says Mercedes for 1997 onward, and Classic Motorsports describes a four-speed ZF replaced by a Mercedes five-speed; Wikipedia, without contradicting either, assigns a Mercedes W5A580 to the supercharged car.",
   "confidence": "low",
   "status": "disputed",
   "sourceRefs": ["junkyard-gem-xk8", "sportscardigest-guide", "wikipedia-x100", "classicmotorsports-xk8"],
   "conflictNote": "The Junkyard Gem column says the 1997 car had a mandatory five-speed ZF automatic. Sports Car Digest says the five-speed automatic was sourced from Mercedes for 1997 to 2003. Classic Motorsports says a four-speed ZF automatic was upgraded to a Mercedes five-speed, which conflicts with the period US tests that all describe a five-speed from 1997. The supplier by engine and year is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "junkyard-gem-xk8", "quote": "The transmission in 1997 was a mandatory five-speed ZF automatic, regardless of which side of the Atlantic you lived on." },
    { "ref": "sportscardigest-guide", "quote": "a 5-speed automatic transmission sourced from Mercedes (1997 – 2003)" },
    { "ref": "wikipedia-x100", "quote": "a Mercedes W5A580 five-speed transmission to the Supercharged version" },
    { "ref": "classicmotorsports-xk8", "quote": "the four-speed, ZF-sourced automatic was upgraded to a Mercedes-Benz five-speed unit." }
   ]
  },
  {
   "section": "history",
   "claimText": "Consumer Guide treats the supercharged XKR as a 2000 model in the US, while classic.com says it debuted for the 1999 model year.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["consumerguide-xk", "motorweek-2000-xkr", "classic-xkr-1stgen"],
   "conflictNote": "Consumer Guide states Jaguar added the supercharged XKR for 2000. classic.com states the XKR debuted for the 1999 model year and lists its range as 1999 to 2006. Whether any XKR was titled as a 1999 model in the US is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "consumerguide-xk", "quote": "Jaguar added something new for 2000: a supercharged XKR model with a 370-horsepower engine" },
    { "ref": "motorweek-2000-xkr", "quote": "the XKR’s supercharged and intercooled AJ-V8 engine roars with 370 horsepower and a crushing 387 pound-feet of torque." },
    { "ref": "classic-xkr-1stgen", "quote": "The Jaguar XKR was a performance focused variant of the 1st Gen XK that debuted for the 1999 model year." }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek's 2000 XKR test recorded 370 hp and 387 lb-ft from an Eaton M112 supercharger with peak torque at 3,600 rpm, 0-60 mph in 5.4 seconds, the quarter mile in 13.6 seconds at 107 mph, a weight of 3,785 lb and a 118 foot stop from 60 mph; Jaguar claimed 5.3 seconds to 60 mph.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["motorweek-2000-xkr", "consumerguide-xk"],
   "evidence": [
    { "ref": "motorweek-2000-xkr", "quote": "thanks to a high pressure Eaton M112 blower, all that torque is available at only 3,600 rpm." },
    { "ref": "motorweek-2000-xkr", "quote": "a 0-to-60 time of only 5.4 seconds" },
    { "ref": "motorweek-2000-xkr", "quote": "a 1/4 mile blast of 13.6 seconds at 107 miles-per-hour." },
    { "ref": "motorweek-2000-xkr", "quote": "despite a muscular weight of 3,785 pounds." },
    { "ref": "motorweek-2000-xkr", "quote": "haul the hefty XKR down from 60 in an average of only 118 feet." },
    { "ref": "consumerguide-xk", "quote": "Jaguar claimed the supercharged XKR could accelerate to 60 mph in 5.3 seconds." }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek listed the 2000 XKR at $76,800 for the coupe and $81,800 for the convertible, with computer-controlled Bilstein dampers; Consumer Guide lists the 2000 XK8 coupe at $66,200 and the 2001 XK8 coupe at $69,155.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["motorweek-2000-xkr", "consumerguide-xk"],
   "evidence": [
    { "ref": "motorweek-2000-xkr", "quote": "the price of admission begins at $76,800." },
    { "ref": "motorweek-2000-xkr", "quote": "Choose the XKR convertible, and it’s an even loftier $81,800." },
    { "ref": "motorweek-2000-xkr", "quote": "computer controlled Bilstien shocks" },
    { "ref": "consumerguide-xk", "quote": "XK8 2-door coupe | $ 66,200" },
    { "ref": "consumerguide-xk", "quote": "XK8 2-door coupe | $ 69,155" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Edmunds lists 2003 US MSRPs of $69,330 for the XK8 coupe, $74,330 for the XK8 convertible, $81,330 for the XKR coupe and $86,330 for the XKR convertible, with stability control and BrakeAssist newly standard and 900 changes in all.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["edmunds-2003"],
   "evidence": [
    { "ref": "edmunds-2003", "quote": "XK8 2dr Coupe (4.2L 8cyl 6A) - $69,330 MSRP" },
    { "ref": "edmunds-2003", "quote": "XK8 2dr Convertible (4.2L 8cyl 6A) (Most Popular) - $74,330 MSRP" },
    { "ref": "edmunds-2003", "quote": "XKR 2dr Coupe (4.2L 8cyl S/C 6A) - $81,330 MSRP" },
    { "ref": "edmunds-2003", "quote": "XKR 2dr Convertible (4.2L 8cyl S/C 6A) - $86,330 MSRP" },
    { "ref": "edmunds-2003", "quote": "Standard safety equipment now includes a stability control system and BrakeAssist." },
    { "ref": "edmunds-2003", "quote": "In all, there are 900 changes to Jaguar's beautiful XK." }
   ]
  },
  {
   "section": "specs",
   "claimText": "For the 2003 XKR coupe Edmunds gives an MSRP of $81,330 while MotorWeek's road test gives a starting price of $81,975.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["edmunds-2003", "motorweek-2003-xkr"],
   "conflictNote": "Edmunds lists the 2003 XKR coupe at $81,330 MSRP. MotorWeek states the XKR coupe starts at $81,975. The $645 gap may be a destination charge, but neither source says so. Not resolved by any source consulted here.",
   "computed": ["$645"],
   "evidence": [
    { "ref": "edmunds-2003", "quote": "XKR 2dr Coupe (4.2L 8cyl S/C 6A) - $81,330 MSRP" },
    { "ref": "motorweek-2003-xkr", "quote": "The Jaguar XKR Coupe starts at $81,975." }
   ]
  },
  {
   "section": "specs",
   "claimText": "US sources rate the 2003-2006 4.2-liter engines at 294 hp for the XK8 and 390 hp and 399 lb-ft for the XKR, while Wikipedia and the jaguarenthusiasts.club table give 300 hp for the XK8 and 400 hp and 408 lb-ft for the XKR.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["consumerguide-xk", "motorweek-2003-xkr", "wikipedia-x100", "jec-xk8"],
   "conflictNote": "Consumer Guide states 294 hp for the XK8 and 390 hp for the XKR; MotorWeek states 390 hp, up 20 from the 4.0, and 399 lb-ft. Wikipedia states 300 hp at 6,000 rpm for the XK8 and 400 hp at 6,100 rpm with 408 lb-ft for the XKR, and the jaguarenthusiasts.club table gives 300 hp and 400 hp. The pattern suggests US and home-market ratings, but no source consulted states that, so it is not resolved here.",
   "evidence": [
    { "ref": "consumerguide-xk", "quote": "a 4.2-liter V8 with slightly more power: 294 horsepower for the XK8, 390 for the supercharged XKR" },
    { "ref": "motorweek-2003-xkr", "quote": "a gain of 12 pound- feet of torque to 399." },
    { "ref": "wikipedia-x100", "quote": "408 lb⋅ft (553 N⋅m) at 3,500 rpm" },
    { "ref": "jec-xk8", "quote": "298 kW / 400 hp @ 6,100 rpm" }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek's 2003 XKR test describes the new 4.2-liter AJ34 in a lighter ribbed aluminum block, a new six-speed automatic that MotorWeek calls a first among performance coupes, 0-60 mph in 5.2 seconds, the quarter mile in 13.6 seconds at 103 mph and a 3,865 lb car; Wikipedia identifies the six-speed as a ZF 6HP26.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["motorweek-2003-xkr", "wikipedia-x100", "consumerguide-xk"],
   "evidence": [
    { "ref": "motorweek-2003-xkr", "quote": "While larger than last year’s 4.0-liter, the AJ34 is built with a lighter ribbed aluminum block." },
    { "ref": "motorweek-2003-xkr", "quote": "But all of which is fed through a new 6-speed automatic transmission, a first among performance coupes." },
    { "ref": "motorweek-2003-xkr", "quote": "punches the XKR to 60 in 5.2-seconds." },
    { "ref": "motorweek-2003-xkr", "quote": "through the 1/4 mile in 13.6 seconds at 103 miles-per-hour." },
    { "ref": "motorweek-2003-xkr", "quote": "Better than a 3865-pound Grand Touring car has any right to deliver." },
    { "ref": "wikipedia-x100", "quote": "the new ZF 6HP26 six-speed automatic transmission was fitted in both versions of the 4.2-litre model." },
    { "ref": "consumerguide-xk", "quote": "Both mate to a new 6-speed automatic transmission." }
   ]
  },
  {
   "section": "production",
   "claimText": "Wikipedia, citing an XK club production history, gives 90,064 X100 cars built between 1996 and 2005, and Sports Car Digest repeats 90,064; jaguarenthusiasts.club states 90,616 built between 1997 and 2006, but its own eight itemized rows add to 90,516.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["wikipedia-x100", "sportscardigest-guide", "jec-xk8"],
   "conflictNote": "Wikipedia and Sports Car Digest state 90,064. jaguarenthusiasts.club states 90,616, and the eight rows it prints (16,331, 38,133, 6,380, 8,835, 3,481, 8,880, 3,366 and 5,110) add to 90,516, so that page disagrees with itself as well as with the other two. The two counts also use different date ranges. Not resolved by any source consulted here; productionTotal is null.",
   "computed": ["90,516"],
   "evidence": [
    { "ref": "wikipedia-x100", "quote": "Between 1996 and 2005, Jaguar built 90,064 XKs:" },
    { "ref": "sportscardigest-guide", "quote": "In total, 90,064 vehicles were made" },
    { "ref": "jec-xk8", "quote": "A total of 90,616 Jaguar XK8 and XKR cars were produced between 1997 and 2006" },
    { "ref": "jec-xk8", "quote": "Produced: 16,331" },
    { "ref": "jec-xk8", "quote": "Produced: 38,133" },
    { "ref": "jec-xk8", "quote": "Produced: 6,380" },
    { "ref": "jec-xk8", "quote": "Produced: 8,835" },
    { "ref": "jec-xk8", "quote": "Produced: 3,481" },
    { "ref": "jec-xk8", "quote": "Produced: 8,880" },
    { "ref": "jec-xk8", "quote": "Produced: 3,366" },
    { "ref": "jec-xk8", "quote": "Produced: 5,110" }
   ]
  },
  {
   "section": "production",
   "claimText": "By body, Wikipedia gives 19,748 XK8 coupes, 46,760 XK8 convertibles, 9,661 XKR coupes and 13,895 XKR convertibles; the jaguarenthusiasts.club rows for the XK8 coupe add to 19,812, so the per-body counts differ as well, and neither source separates US cars.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["wikipedia-x100", "jec-xk8"],
   "conflictNote": "Wikipedia gives 19,748 XK8 coupes; jaguarenthusiasts.club gives 16,331 4.0 and 3,481 4.2 XK8 coupes, which add to 19,812. The same pattern holds in each body, with the club rows slightly higher. Neither source gives a US or market breakdown. Not resolved by any source consulted here.",
   "computed": ["19,812"],
   "evidence": [
    { "ref": "wikipedia-x100", "quote": "19,748 XK8 coupé" },
    { "ref": "wikipedia-x100", "quote": "46,760 XK8 convertible" },
    { "ref": "wikipedia-x100", "quote": "9,661 XKR coupé" },
    { "ref": "wikipedia-x100", "quote": "13,895 XKR convertible" },
    { "ref": "jec-xk8", "quote": "Produced: 16,331" },
    { "ref": "jec-xk8", "quote": "Produced: 3,481" }
   ]
  },
  {
   "section": "history",
   "claimText": "Ford took over Jaguar in 1989; the X100 was designed by Fergus Pollock under Geoff Lawson, sits on a platform derived from the XJS, and introduced the AJ-V8, Jaguar's first V8.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["wikipedia-x100", "jec-xk8", "csmonitor-1997", "classic-xk8-1stgen"],
   "evidence": [
    { "ref": "wikipedia-x100", "quote": "when Ford Motor Company took over Jaguar in 1989" },
    { "ref": "wikipedia-x100", "quote": "Designer: Fergus Pollock under Geoff Lawson (1992)" },
    { "ref": "jec-xk8", "quote": "Designers Geoff Lawson and Fergus Pollock sought to give the new model a family resemblance" },
    { "ref": "csmonitor-1997", "quote": "Jaguar's first-ever V-8 engine is all-aluminum, and in the best Jaguar tradition, muscular and smooth." },
    { "ref": "classic-xk8-1stgen", "quote": "For the 1997 model year, the Jaguar XK8 was launched as a successor of the XJS." }
   ]
  },
  {
   "section": "history",
   "claimText": "Edmunds quoted the 1997 XK8 at under 7 seconds to 60 mph with a five-speed automatic in Jaguar's J-gate, and Consumer Guide's 4.0-liter test coupe reached 70 mph in less than 7 seconds.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["edmunds-1997", "consumerguide-xk"],
   "evidence": [
    { "ref": "edmunds-1997", "quote": "enabling the car to launch to 60 mph in less than 7 seconds." },
    { "ref": "edmunds-1997", "quote": "an enhanced five-speed automatic transmission whose knob and lever rest in the familiar J-gate." },
    { "ref": "consumerguide-xk", "quote": "vaulted to 70 mph in less than 7 seconds." }
   ]
  },
  {
   "section": "history",
   "claimText": "Special editions: the 2001 Silverstone coupe and convertible marked Jaguar's 2001 Formula One entry; Wikipedia records 500 XKR 100 cars made in 2002; Consumer Guide records 200 Portfolio XKR convertibles for 2004, appearance changes to the grille, wheels and tailpipes for 2005, and Victory Edition packages for 2006, which Wikipedia dates to the 2005 Los Angeles auto show.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-xk", "wikipedia-x100"],
   "evidence": [
    { "ref": "consumerguide-xk", "quote": "New for 2001 were a Silverstone coupe and convertible" },
    { "ref": "wikipedia-x100", "quote": "Produced in celebration of Jaguar's 2001 entry in to Formula One (F1) racing." },
    { "ref": "wikipedia-x100", "quote": "500 'XKR 100' coupés and convertibles combined total were made in 2002." },
    { "ref": "consumerguide-xk", "quote": "Jaguar produced 200 XKR convertibles in Portfolio trim" },
    { "ref": "consumerguide-xk", "quote": "Appearance changes to the grille, wheels, and tailpipes" },
    { "ref": "consumerguide-xk", "quote": "New for '06 is a pair of Victory Limited Edition packages for coupes." },
    { "ref": "wikipedia-x100", "quote": "Introduced at the 2005 Los Angeles International Auto Show, the Victory Edition was offered in model year 2006" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Early 4.0-liter engines used Nikasil cylinder bores, with failures attributed to high-sulfur US fuel, but the sources disagree on the changeover: Sports Car Digest says steel liners after 2000 and an engine date code after 0008181043, while Classic Motorsports says Nikasil engines were used until mid-2001.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["sportscardigest-guide", "classicmotorsports-xk8", "motorious-guide"],
   "conflictNote": "Sports Car Digest states that steel liners replaced Nikasil after the year 2000 and that a steel-lined engine has a date code after 0008181043. Classic Motorsports states the Nikasil engines were used until mid-2001. Motorious confirms both engine types exist without dates. The changeover date is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "sportscardigest-guide", "quote": "These engines experienced problems, particularly in the US, where fuels had higher concentrations of sulfur." },
    { "ref": "sportscardigest-guide", "quote": "After the year 2000, Jaguar incorporated steel liners in the cylinders instead of Nikasil." },
    { "ref": "sportscardigest-guide", "quote": "The engine date code should be after 0008181043 if it is steel-lined." },
    { "ref": "classicmotorsports-xk8", "quote": "In some cases, the Nikasil coating applied to the cylinder walls flaked off, leading to a drop in compression." },
    { "ref": "classicmotorsports-xk8", "quote": "These engines were used until mid-2001." },
    { "ref": "motorious-guide", "quote": "Regardless of whether you opt for a Nikasil or steel-lined engine" }
   ]
  },
  {
   "section": "problems",
   "claimText": "The early AJ-V8's camshaft secondary timing chain tensioners have plastic housings that become brittle with age; the JCNA puts the cost of the resulting engine failure at $10,000, records three redesigns and a technical bulletin dated 12-98, and Wikipedia credits the 4.2 engine with upgraded metal tensioners.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["jcna-tensioners", "sportscardigest-guide", "classicmotorsports-xk8", "wikipedia-x100", "motorious-guide"],
   "evidence": [
    { "ref": "jcna-tensioners", "quote": "the plastic housing of the tensioners become brittle with age" },
    { "ref": "jcna-tensioners", "quote": "can lead to catastrophic engine failure and a replacement bill of $10,000" },
    { "ref": "jcna-tensioners", "quote": "Jaguar has redesigned the secondary tensioner 3 times since V8 introduction." },
    { "ref": "jcna-tensioners", "quote": "This change commenced with engine No. 98102106XX" },
    { "ref": "sportscardigest-guide", "quote": "early models were fitted with flawed tensioners." },
    { "ref": "classicmotorsports-xk8", "quote": "Both are prone to premature wear and have been superseded by the parts used in the later 4.2-liter engine." },
    { "ref": "wikipedia-x100", "quote": "upgraded metal chain tensioners and water pump impellers, solving the common engine failures" },
    { "ref": "motorious-guide", "quote": "This is likely to occur in an early model as these were fitted with flawed tensioners" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide's recall summaries list a 1997 rear differential output-shaft retaining ring that can become displaced, a 1998-99 recall for cracked transmission gear teeth and a 2006 recall for incorrectly assembled accelerator pedal arms, and its trouble spots include 1998 five-speed automatics that could lose reverse or drive.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["consumerguide-xk"],
   "evidence": [
    { "ref": "consumerguide-xk", "quote": "Differential output-shaft retaining ring on rear suspension can become displaced" },
    { "ref": "consumerguide-xk", "quote": "fine cracks in gear teeth of geartrain inside transmission can result in breakage of teeth" },
    { "ref": "consumerguide-xk", "quote": "Acceleration pedal arms were assembled incorrectly" },
    { "ref": "consumerguide-xk", "quote": "The 5-speed transmission may make noise when accelerating in low range or lose reverse or drive." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's market benchmark is $10,957 for the X100 XK8 and $16,085 for the X100 XKR.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-xk-2000", "classic-xk8-1stgen", "classic-xkr-1stgen"],
   "evidence": [
    { "ref": "classic-xk-2000", "quote": "CMB (CLASSIC.COM Market Benchmark) $10,957" },
    { "ref": "classic-xk-2000", "quote": "CMB (CLASSIC.COM Market Benchmark) $16,085" },
    { "ref": "classic-xk8-1stgen", "quote": "$10,957" },
    { "ref": "classic-xkr-1stgen", "quote": "$16,085" }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com's X100 generation page, in a copy whose latest listing was dated June 2025, shows an average of $13,947 across 601 sales, a lowest sale of $1,453 and a top sale of $52,000, without naming those cars.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-xk-1stgen"],
   "evidence": [
    { "ref": "classic-xk-1stgen", "quote": "Avg $13,947" },
    { "ref": "classic-xk-1stgen", "quote": "Sales Count 601" },
    { "ref": "classic-xk-1stgen", "quote": "Lowest Sale $1,453" },
    { "ref": "classic-xk-1stgen", "quote": "Top Sale $52,000" },
    { "ref": "classic-xk-1stgen", "quote": "Jun 6, 2025" }
   ]
  },
  {
   "section": "market",
   "claimText": "Results recorded by classic.com in November 2026 include a 2000 XK8 convertible at $8,600 on Cars and Bids and a 2000 XKR at $9,250 on Bring a Trailer; the pages do not say whether these include buyer's premium.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-xk-2000"],
   "evidence": [
    { "ref": "classic-xk-2000", "quote": "$8,600" },
    { "ref": "classic-xk-2000", "quote": "$9,250" }
   ]
  },
  {
   "section": "market",
   "claimText": "Two 2000 XK8s sold on Bring a Trailer in November 2026 for $5,700 and $6,700, per classic.com.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-xk-2000"],
   "evidence": [
    { "ref": "classic-xk-2000", "quote": "$5,700" },
    { "ref": "classic-xk-2000", "quote": "$6,700" }
   ]
  },
  {
   "section": "market",
   "claimText": "At Mecum's Dallas sale in October 2018 a 2001 XKR, Lot T117, sold at $9,350; the record gives no mileage, body style or condition and does not say whether the figure includes buyer's premium.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-mecum-dallas-2018"],
   "evidence": [
    { "ref": "classic-mecum-dallas-2018", "quote": "$9,350" },
    { "ref": "classic-mecum-dallas-2018", "quote": "Mecum Dallas (2018)" },
    { "ref": "classic-mecum-dallas-2018", "quote": "This auction ended Oct 6, 2018." }
   ]
  },
  {
   "section": "market",
   "claimText": "A Junkyard Gem column put the 1997 XK8's $69,900 price at about $130,165 in 2022 dollars.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["junkyard-gem-xk8"],
   "evidence": [
    { "ref": "junkyard-gem-xk8", "quote": "A cool $69,900, which would be around $130,165 in 2022 dollars." }
   ]
  }
 ]
};
