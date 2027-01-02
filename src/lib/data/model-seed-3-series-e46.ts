/**
 * Researched model draft - BMW 3 Series E46, US market (1999-2006).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seed3SeriesE46 = {
 "slug": "bmw/3-series-e46",
 "make": "BMW",
 "model": "3 Series",
 "generation": "E46, US market",
 "generationCode": "E46",
 "trim": "323i, 325i, 328i, 330i, xi all-wheel drive and 330i Performance Package (ZHP)",
 "yearStart": 1999,
 "yearEnd": 2006,
 "bodyStyles": [
  "4-door sedan",
  "2-door coupe",
  "2-door convertible",
  "Sport wagon"
 ],
 "engines": [
  "2.5-liter (152 cu in) inline-six, 170 hp and 181 lb-ft, 323 models",
  "2.8-liter (170 cu in) inline-six, 193 hp and 206 lb-ft, 328 models",
  "2.5-liter (152 cu in) inline-six, 184 hp and 175 lb-ft, 325 models from 2001",
  "3.0-liter (182 cu in) inline-six, 225 hp, with torque given as 214 lb-ft by MotorWeek, 330 models from 2001",
  "3.0-liter (182 cu in) inline-six in Performance Package tune, 235 hp, with a tachometer limit 300 rpm higher than the standard 330i"
 ],
 "productionTotal": null,
 "productionNotes": "No US production or sales total for the E46 was found in this research, so no total is given here. BMW Group Classic gives a production period of December 1997 to November 2006 and describes the E46 as the best-selling BMW series, with over 3 million units sold. That is a rounded worldwide statement. It is not divided by body style or market, and the page does not say whether the M3 is inside it.\n\nFor the 330i Performance Package, known by the option shorthand ZHP, classic.com prints one figure: 6,569 examples of the 330i ZHP sedan built by the end of production in 2005. The page does not name its source and does not say whether the count is US cars only. No second source for it was retrieved. A community reference site, E46 Vault, prints a larger combined figure for the package that includes convertibles, credits it to community VIN registry counts, and states that BMW published no official figure. Because that is a single community source, its numbers are not repeated here. The two figures measure different groups of cars, so they do not contradict each other.\n\nSeveral gaps remain. BMW's later release on the package for coupes and convertibles, and its 2001 model-year press kit, could not be retrieved. The price of the Performance Package is not stated in the BMW release that was read, and no US list price for it is documented here. Curb weights were not published in any source retrieved. The sources also do not itemize the 2006 US line by model. No count was found for the 325xi, the 330xi, the wagon or the manual-transmission cars.",
 "notableTrims": [
  {
   "name": "330i Performance Package (ZHP), 2003-2005 sedan",
   "note": "The factory option that took the 330i to 235 hp and added a six-speed manual, a shorter final drive ratio, firmer suspension and 18-inch wheels. classic.com gives it a market benchmark of $15,719 as of January 2027."
  },
  {
   "name": "330i, 2001-2005",
   "note": "The standard 3.0-liter sedan at 225 hp. MotorWeek recorded 6.8 seconds to 60 mph and a 105-foot stop from 60 mph, its best stop in a three-car comparison."
  },
  {
   "name": "330xi, from 2001",
   "note": "Permanent all-wheel drive with torque split 38 percent front and 62 percent rear. MotorWeek's car reached 60 mph in 6.2 seconds, quicker than its rear-drive 330i."
  },
  {
   "name": "325xi sedan and sport wagon, from 2001",
   "note": "The 184 hp engine with the same permanent all-wheel drive, sold as a sedan and as a wagon. No count of either body was found."
  },
  {
   "name": "323i, 1999-2000",
   "note": "The entry sedan moved from a four-cylinder engine to a 170 hp six, at a base price of $26,400 for 1999."
  },
  {
   "name": "328i, 1999-2000",
   "note": "The larger-engined launch sedan at 193 hp and $33,400 for 1999. It was replaced by the 330i for 2001, which gives it a two-year US run."
  }
 ],
 "specs": {
  "layout": "Front-mounted inline-six; rear-wheel drive, or permanent all-wheel drive on xi sedans and wagons",
  "chassis": "All-new body for 1999, described by BMW as having increased rigidity over its predecessor",
  "engine": "Inline-six in 2.5, 2.8 and 3.0-liter sizes",
  "power": "170 hp (323), 193 hp (328), 184 hp (325), 225 hp (330), 235 hp (330i Performance Package)",
  "torque": "181 lb-ft (323), 206 lb-ft (328), 175 lb-ft (325), 214 lb-ft (330, per MotorWeek; Consumer Guide's range for the 3.0-liter begins at 211)",
  "transmission": "Five-speed manual standard, five-speed automatic optional; six-speed manual with the Performance Package; sequential manual offered for 2004 except on the 330Ci",
  "weight": "Not documented in the sources retrieved; MotorWeek put the weight added by all-wheel drive at slightly less than 200 lb",
  "acceleration": "0-60 mph: 7.5 seconds 328i (Consumer Guide), 6.8 seconds 330i and 6.2 seconds 330xi (MotorWeek), 6 seconds 330i Performance Package (BMW claim)",
  "quarter_mile": "15.1 seconds at 96 mph 330i and 14.7 seconds at 96 mph 330xi, both MotorWeek",
  "braking_60_to_0": "105 feet, 330i, MotorWeek",
  "awd_torque_split": "38 percent front, 62 percent rear",
  "wheels_performance_package": "18-inch, with mixed-size performance tires",
  "us_base_price_1999": "323i sedan $26,400, or $26,970 with destination; 328i sedan $33,400",
  "us_base_price_2001": "325i sedan $26,990; 330i sedan $33,990 per Consumer Guide and $34,560 per MotorWeek, a difference of $570; 330xi $36,220",
  "us_price_2005": "330Ci coupe $37,300; 325i wagon $31,200"
 },
 "summary": "The E46 is the 3 Series BMW sold in the United States from the 1999 model year, when it arrived as a four-door sedan with a choice of two inline-sixes. The 323i replaced a 138 hp four-cylinder entry car with a 170 hp six, at a base price of $26,400. Coupes, convertibles and a sport wagon followed, and for 2001 the engines became the 184 hp 325 and the 225 hp 330, with permanent all-wheel drive offered on sedans and wagons as the xi. In 2003 BMW added the 330i Performance Package, the car owners call the ZHP, with 235 hp and a six-speed manual. BMW puts worldwide E46 sales at over 3 million, and no US total was found. As of January 2027 classic.com's benchmark for the ZHP sedan is $15,719, while recent recorded sales of standard 330i sedans run from under $5,000 to above $30,000. Known faults include plastic cooling parts and cracking at the rear subframe. The E46 M3 has its own page.",
 "history": "## A six-cylinder entry car\n\nThe job of the E46 was to replace BMW's best-selling line. Consumer Guide used that description of the 3 Series when it recorded the 1999 redesign. In the United States the clearest change was at the bottom of the range. The previous entry sedan had a four-cylinder engine with 138 hp. The new 323i had a six with 170 hp, and BMW of North America based it at $26,400, or $26,970 with destination charges. The 328i was priced at $33,400.\n\nBMW's pricing release of June 1998 promised first shipments to US dealers that August. It described an all-new body with increased rigidity and passenger space, and engines with steplessly variable valve timing on both camshafts. Consumer Guide lists the 323i at 181 lb-ft and the 328i at 193 hp and 206 lb-ft, and records a 328i reaching 60 mph in 7.5 seconds.\n\n## The range fills out\n\nOnly the sedan was new at launch. Coupes with the new design reached the US in summer 1999. The new convertible followed in the first quarter of 2000. A sport wagon joined during 2000 with a one-piece tailgate and a window that opened separately. A five-speed manual was standard and a five-speed automatic was optional.\n\nThe badge on the trunk did not match the displacement: the 323i had a 2.5-liter engine. That ended for 2001, when the 2.5-liter cars became the 325i and 325Ci.\n\n## The 330 and the xi\n\nThe 2001 model year brought the 3.0-liter 330 series, with 32 more horsepower than the 2.8-liter cars it replaced. The renamed 325 models were rated at 184 hp and 175 lb-ft. Permanent all-wheel drive became available in summer 2000 on 325xi and 330xi sedans and wagons.\n\nMotorWeek tested both versions of the larger car. Its 330i reached 60 mph in 6.8 seconds and ran the quarter mile in 15.1 seconds at 96 mph. BMW's own claim, as Consumer Guide records it, was 6.4 seconds with the manual and 7.0 with the automatic. Against a Mercedes-Benz C320 and a Lexus IS 300 it made the shortest stop from 60 mph, 105 feet. The program said that for handling straight out of the box \"it doesn't get any better than this,\" and in the same test called the steering \"so over-boosted, it's almost devoid of any feeling.\"\n\nThe 330xi sent 38 percent of its torque to the front and 62 percent to the rear, and the hardware added slightly less than 200 lb. It was still quicker to 60 mph than the rear-drive car, at 6.2 seconds. Its base price was $36,220.\n\n## The Performance Package\n\nOn December 13, 2002, BMW announced the 330i Performance Package. Output rose by ten horsepower to 235, and the engine's limit on the tachometer rose by 300 rpm. The package added a six-speed manual, a first for the 330i, with a shorter final drive ratio and suspension tuned more aggressively than the 330i's standard sport setup. Inside were an Alcantara-covered sport steering wheel and matching sport seats. BMW claimed 0-60 mph in 6 seconds.\n\nProduction was set to begin in March 2003, with first cars at dealers in April. BMW's release never uses a nickname; enthusiasts and classic.com use ZHP. According to classic.com the sedan was built until 2005, with 6,569 made.\n\n## The end of the run\n\nFor 2004 a sequential manual transmission was offered on every 3 Series except the 330Ci. Consumer Guide's 2005 entry has the coupe, convertible and wagon continuing with the existing design while the sedan was due for a makeover for 2006. BMW Group Classic dates the end of E46 production to November 2006.",
 "marketNotes": "As of January 2027 classic.com's market benchmark for the E46 330i ZHP sedan is $15,719. Its recorded sales in the second half of 2026 show how wide the range is. A 2004 car with 27,000 miles brought $35,000 through Bimmers Curated on November 6, 2026. A 2003 car with 71,000 miles sold for $29,100 on Bring a Trailer on August 13, 2026. At the other end, a 2004 car with 147,000 miles brought $6,430 on Bring a Trailer on July 5, 2026.\n\nclassic.com shows no benchmark for the standard 330i, so individual sales are the only guide retrieved here. As of January 2027 the top one among the listings read is $33,500 for a 2002 manual sedan with 15,000 miles, sold on Bring a Trailer on April 27, 2026. A 2001 manual car with 140,000 miles brought $6,200 on Cars & Bids on October 23, 2026. A 2004 automatic sold for $3,740 at Barrett-Jackson in Las Vegas on September 10, 2026; the listing shows TMU where the mileage would be.\n\nAll of these sale prices are as recorded by classic.com. The listing pages do not say whether the figures include buyer's premium, and they give no condition grade. No average price was displayed for either group when the pages were read. No market figure was retrieved for the 323, 325 or 328 models, the all-wheel-drive cars, the wagon or the convertible, so none is given.",
 "whatToLookFor": "Among the 2026 sales read on classic.com, the four highest were manual 330i or Performance Package cars with 15,000 to 71,000 miles. The standard 330i sales below $5,000 were all automatics, and the manual and ZHP cars that brought between $6,000 and $6,500 had 140,000 miles or more.\n\nBMW's release for the Performance Package sedan lists the 235 hp engine, the six-speed manual, the shorter final drive ratio, the more aggressive sport suspension, 18-inch wheels with mixed-size performance tires, the Alcantara sport steering wheel, an anthracite headliner and black cube aluminum trim. The tachometer also carries a limit 300 rpm higher than the standard car's. Production was scheduled from March 2003, so an earlier 330i predates the package.\n\nE46 Vault, a community technical site, says rear subframe cracking affects all E46 models. The warning signs it lists are clunking from the rear under acceleration or braking, visible cracks in the floor pan and cracking paint around the subframe mounts.\n\nIn the cooling system, 1A Auto names the plastic coolant reservoir, the thermostat housing and the water pump as leak points.\n\nThe xi cars are a separate case. They carry extra driveline hardware and, per MotorWeek, slightly less than 200 lb of added weight. At the end of the run the model year and the generation part ways: Consumer Guide has the sedan changing design for 2006, so a 2006 sedan belongs to the following generation.",
 "commonProblems": "Rear subframe mounting: E46 Vault, a community technical site, calls cracking a well-documented structural issue that affects all E46 models. UroTuning, a US parts retailer, says the subframe can weaken and crack over many miles. Neither source gives a failure rate, and no repair cost was retrieved.\n\nCooling system: 1A Auto, a US parts retailer, reports that the plastic coolant reservoir can crack over time and that the thermostat housing and water pump are common leak points. It gives no mileage at which they fail.\n\nVANOS: UroTuning says the piston seal O-rings in the variable valve timing unit are prone to fail, in a section on the VANOS fitted to BMW's M52 and M54 engines.\n\nOther wear: 1A Auto also lists deteriorating rubber control arm bushings, oil filter housing seals that weaken and crack, and window regulators that make a cracking noise or stop working.\n\nTakata air bags: on May 4, 2023, NHTSA announced that BMW had issued a Do Not Drive warning for 90,000 vehicles built between 2000 and 2006. The 2000-2006 3 Series (E46) is on the list, and the alert is addressed to owners whose cars still have an open Takata air bag recall.\n\nOther recalls: Consumer Guide's recall list includes side airbags on 1999 cars that were unduly sensitive to certain noncrash impacts, and an engine-fan motor on 2001 cars whose failure could overload electrical circuitry. BMW's 2017 blower-regulator wiring recall, NHTSA 17V-676, covered 702,965 vehicles, but its 3 Series sedan entry starts with the 2006 model year and its coupe and convertible entries start with 2007, after the E46 versions of each. No dollar figures for repairs were documented in the sources read.",
 "valueTrajectory": "In 2001 the 330i sedan had a US retail price of $33,990 in Consumer Guide's table. As of January 2027 most of the 330i sales read on classic.com fall well below that, including $6,200 for a 140,000-mile manual car in October 2026 and $3,740 for an automatic at Barrett-Jackson in September 2026. Low mileage changes the picture: a 2002 manual car with 15,000 miles brought $33,500 in April 2026, close to the 2001 list price before any allowance for inflation.\n\nFor the Performance Package sedan, classic.com shows a benchmark of $15,719 as of January 2027. The sales it lists for that car in the second half of 2026 run from $6,430 for a car with 147,000 miles to $35,000 for one with 27,000 miles. For the standard 330i the page read for this research shows no benchmark.\n\nWhether these prices are rising or falling is not documented here. The pages retrieved show a current benchmark and individual 2026 sales, with no benchmark from an earlier year to compare against. The same is true of the 323, 325 and 328 models and the wagons, for which no value history was found.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "bmw-1999-pricing",
   "title": "BMW Announces 1999 3 Series Sedan Pricing",
   "url": "https://www2020.theautochannel.com/news/press/date/19980611/press013365.html",
   "publisher": "BMW of North America, via The Auto Channel",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "BMW of North America pricing release, June 1998: 323i $26,400 ($26,970 with destination), 328i $33,400, first shipments in August, 170 hp six against the previous 138 hp four, all-new body, variable timing on both camshafts."
  },
  {
   "ref": "bmw-zhp-2002",
   "title": "BMW Introduces the 330i Performance Package",
   "url": "https://www.press.bmwgroup.com/usa/article/detail/T0022155EN_US/bmw-introduces-the-330i-performance-package",
   "publisher": "BMW of North America",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "US release dated December 13, 2002: 235 hp, six-speed manual, shorter final drive, 300 rpm higher limit, 18-inch wheels, 0-60 in 6 seconds claimed, production from March 2003. Gives no price or production count."
  },
  {
   "ref": "bmw-classic-e46",
   "title": "BMW 3 Series (E46)",
   "url": "https://www.bmwgroup-classic.com/en/models/bmw-classics/product-description-page.ad-5-1.bmw-3-series-e46.html",
   "publisher": "BMW Group Classic",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Production period 12/1997 to 11/2006 and the statement of over 3 million units sold worldwide. No split by body, market or model."
  },
  {
   "ref": "consumerguide-e46",
   "title": "1999-05 BMW 3-Series",
   "url": "https://consumerguide.com/used/1999-05-bmw-3-series/",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US year-by-year changes 1999-2005, engine output tables, retail prices by model year, 328i 0-60 of 7.5 seconds, BMW's 330i claims of 6.4 and 7.0 seconds, and a recall list."
  },
  {
   "ref": "motorweek-330xi",
   "title": "2001 BMW 330xi Program #2038",
   "url": "https://motorweek.org/road_tests/2001_bmw_330xi_program_2038",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period road test of the 330xi: 6.2 seconds to 60 mph against 6.8 for the 330i, quarter mile 14.7 at 96 mph, 38/62 torque split, under 200 lb added, $36,220 base price, 225 hp and 214 lb-ft."
  },
  {
   "ref": "motorweek-comparison",
   "title": "2001 3 Car Comparison: Luxury Sport Sedans",
   "url": "https://motorweek.org/road_tests/comparison_tests/2001_3_car_comparison_luxury_sport_sedans/",
   "publisher": "MotorWeek",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US period comparison of the 330i with the Mercedes-Benz C320 and Lexus IS 300: 6.8 seconds to 60, quarter mile 15.1 at 96 mph, 105-foot stop, $34,560 starting price, handling praise and steering criticism."
  },
  {
   "ref": "classic-330i-zhp",
   "title": "BMW 330i ZHP - E46 Market",
   "url": "https://www.classic.com/m/bmw/3-series/e46/330i-zhp",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Read January 2027: benchmark $15,719, sedan built 2003 to 2005, 6,569 examples (source not named), and dated 2026 sales with mileage and venue. Average price did not load."
  },
  {
   "ref": "classic-330i",
   "title": "BMW 330i - E46 Market",
   "url": "https://www.classic.com/m/bmw/3-series/e46/330i",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Read January 2027: dated 2026 sales of standard 330i sedans with mileage, transmission and venue. No benchmark shown; average price did not load."
  },
  {
   "ref": "classic-e46",
   "title": "BMW 3 Series - E46 Market",
   "url": "https://www.classic.com/m/bmw/3-series/e46/?page=1",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Read January 2027: overview of E46 sub-markets; repeats the $15,719 benchmark for the 330i ZHP. Market-wide average and sales range did not load."
  },
  {
   "ref": "e46vault-zhp",
   "title": "ZHP Performance Package",
   "url": "https://catatwo.github.io/e46vault/overview/zhp-package",
   "publisher": "E46 Vault",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Community technical site: 235 hp and 222 lb-ft for the package, and the statement that BMW published no official production figure. Its own registry-based totals are not used."
  },
  {
   "ref": "e46vault-subframe",
   "title": "Rear Subframe Cracking",
   "url": "https://catatwo.github.io/e46vault/problems/subframe-cracks",
   "publisher": "E46 Vault",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Community technical site: subframe cracking affects all E46 models, with a list of symptoms. No failure rate, model-year limits or repair cost."
  },
  {
   "ref": "1a-auto-e46",
   "title": "Common BMW 3 Series E46 Problems: 4th Generation (1997 to 2006)",
   "url": "https://blog.1aauto.com/4th-gen-bmw-3-series-e46-problems/",
   "publisher": "1A Auto",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US parts retailer article: plastic coolant reservoir, thermostat housing and water pump leaks, control arm bushings, oil filter housing seals, window regulators. No mileages or costs."
  },
  {
   "ref": "urotuning-e46",
   "title": "The Most Common BMW E46 Problems",
   "url": "https://www.urotuning.com/blogs/news/the-most-common-bmw-e46-problems",
   "publisher": "UroTuning",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US parts retailer article, May 26, 2022: VANOS piston seal O-rings prone to fail and subframe cracking over many miles. The VANOS section names the M52 and M54 engines."
  },
  {
   "ref": "nhtsa-17v676",
   "title": "Part 573 Safety Recall Report 17V-676",
   "url": "https://static.nhtsa.gov/odi/rcl/2017/RCLRPT-17V676-6395.PDF",
   "publisher": "National Highway Traffic Safety Administration",
   "sourceType": "government",
   "reliability": "high",
   "notes": "Blower-regulator wiring recall covering 702,965 vehicles. Sedan entry begins with model year 2006; coupe and convertible entries begin with 2007. Used to show the limits of the recall."
  },
  {
   "ref": "nhtsa-takata-dnd",
   "title": "BMW Takata Air Bag Recall Update, Do Not Drive",
   "url": "https://www.nhtsa.gov/press-releases/bmw-takata-recall-do-not-drive-warning",
   "publisher": "National Highway Traffic Safety Administration",
   "sourceType": "government",
   "reliability": "high",
   "notes": "Consumer alert dated May 4, 2023: BMW Do Not Drive warning for 90,000 vehicles built between 2000 and 2006. Lists the 2000-2006 3 Series (E46) including M3, and addresses owners with an open Takata recall."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "BMW of North America based the 1999 323i sedan at $26,400, or $26,970 with destination, and the 328i at $33,400.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-1999-pricing"
   ],
   "evidence": [
    {
     "ref": "bmw-1999-pricing",
     "quote": "the 323i sedan is base-priced at just $26,400, or $26,970 including destination charges."
    },
    {
     "ref": "bmw-1999-pricing",
     "quote": "the '99 model comes in at $33,400."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1999 323i had a 170 hp engine where its predecessor had a four-cylinder engine of 138 hp, and first US shipments were due in August 1998.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-1999-pricing",
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "bmw-1999-pricing",
     "quote": "delivering 170 horsepower vs. the predecessor's four-cylinder engine of 138 hp."
    },
    {
     "ref": "bmw-1999-pricing",
     "quote": "In August, BMW Centers across the U.S. will begin receiving their first shipments"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine HP | | 170"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The E46 was an all-new body with increased rigidity, replacing what Consumer Guide called BMW's best-selling line, and BMW's release describes steplessly variable valve timing on both camshafts.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46",
    "bmw-1999-pricing"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "BMW redesigned its best-selling line, the near-luxury 3-Series, for 1999."
    },
    {
     "ref": "bmw-1999-pricing",
     "quote": "An all-new body, with new styling, increased rigidity, enhanced passive safety"
    },
    {
     "ref": "bmw-1999-pricing",
     "quote": "increased passenger space"
    },
    {
     "ref": "bmw-1999-pricing",
     "quote": "steplessly variable valve timing on both camshafts"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide rates the US 2.5-liter 323 at 170 hp and 181 lb-ft, the 2.8-liter 328 at 193 hp and 206 lb-ft, and the later 2.5-liter 325 at 184 hp and 175 lb-ft.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "Engine Size (liters/cubic inches) | | 2.5/152"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine HP | | 170"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine Torque (lb-ft) | | 181"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine Size (liters/cubic inches) | | 2.8/170"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine HP | | 193"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine Torque (lb-ft) | | 206"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine HP | | 184"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine Torque (lb-ft) | | 175"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "In the US the new coupes arrived in summer 1999, the convertibles in the first quarter of 2000, and a sport wagon with a separate-opening window during 2000.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "Coupes with the new design debuted in summer 1999"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "restyled convertibles did not appear until the first quarter of 2000"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "A sport wagon also joined the lineup during 2000, with a one-piece tailgate and separate-opening window."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "For 2001 the 323 models were renamed 325i and 325Ci, the 3.0-liter 330 series arrived with 32 more horsepower than the 2.8-liter, and permanent all-wheel drive became available in summer 2000 on 325xi and 330xi sedans and wagons.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "The former 323i sedan, 323Ci coupe/convertible and 323i sport wagon were now called 325i/325Ci"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "the 330 series, via a 3.0-liter six that produced 32 more horsepower than the previous 2.8-liter"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Permanent all-wheel drive became available in summer 2000, in 325xi and 330xi sedans and wagons."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "A five-speed manual was standard with a five-speed automatic optional, and for 2004 a sequential manual transmission was offered on all 3 Series models except the 330Ci.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "A five-speed manual transmission was standard, with five-speed automatic optional."
    },
    {
     "ref": "consumerguide-e46",
     "quote": "A new sequential manual transmission is available on all 3-series models except the 330Ci for ’04."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The standard US 330i was rated at 225 hp; MotorWeek gives its torque as 214 lb-ft, while Consumer Guide's range for the 3.0-liter engine runs from 211 to 222 lb-ft.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "motorweek-comparison",
    "motorweek-330xi",
    "consumerguide-e46"
   ],
   "conflictNote": "MotorWeek states 214 lb-ft for the 2001 330i and 330xi. Consumer Guide's table for the 3.0-liter engine starts at 211 lb-ft, below MotorWeek's figure. Not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "motorweek-comparison",
     "quote": "although its 225 horsepower gives it the top rating of the three"
    },
    {
     "ref": "motorweek-comparison",
     "quote": "its 214 pound-feet of torque is also the weakest"
    },
    {
     "ref": "motorweek-330xi",
     "quote": "Torque: 214 Lb Feet."
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine HP | | 225-235"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Engine Torque (lb-ft) | | 211-222"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2001 330i sedan's US starting price is given as $33,990 by Consumer Guide, with a separate $645 destination charge, and as $34,560 by MotorWeek.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "consumerguide-e46",
    "motorweek-comparison"
   ],
   "conflictNote": "Consumer Guide lists $33,990 for the 2001 330i. MotorWeek gives $34,560. The difference is $570, which is the destination charge Consumer Guide shows for 2000. No source consulted states what the MotorWeek figure includes, so this is not resolved.",
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "330i 4-door sedan | 33,990 | 30,750 | 645"
    },
    {
     "ref": "motorweek-comparison",
     "quote": "the 2001 330i starting at $34,560"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "323i 4-door sedan | $ 26,990 | $ 24,450 | $ 570"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Other US prices were $26,990 for the 2001 325i sedan, $36,220 for the 2001 330xi, and $37,300 for the 330Ci coupe and $31,200 for the 325i wagon in 2005.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46",
    "motorweek-330xi"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "325i 4-door sedan | $ 26,990 | $ 24,450 | $ 645"
    },
    {
     "ref": "motorweek-330xi",
     "quote": "It also carries a base price of $36,220."
    },
    {
     "ref": "consumerguide-e46",
     "quote": "330Ci 2-door coupe | 37,300 | 34,125 | 695"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "325i 4-door wagon | $ 31,200 | $ 28,570 | $ 695"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "MotorWeek recorded 6.8 seconds to 60 mph for the 330i, with a 15.1-second quarter mile at 96 mph and a 105-foot stop from 60 mph that was the best in its test with the Mercedes-Benz C320 and Lexus IS 300.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-comparison"
   ],
   "evidence": [
    {
     "ref": "motorweek-comparison",
     "quote": "As the 330i shoots to 60 in 6.8 seconds"
    },
    {
     "ref": "motorweek-comparison",
     "quote": "through the quarter mile trap in 15.1 seconds at 96 mph"
    },
    {
     "ref": "motorweek-comparison",
     "quote": "the 330i notched a test best stop from 60 in 105 feet"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "MotorWeek praised the 330i's handling and criticized its steering in the same comparison test.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-comparison"
   ],
   "evidence": [
    {
     "ref": "motorweek-comparison",
     "quote": "when it comes to straight-out-of-the box handling prowess, it doesn't get any better than this."
    },
    {
     "ref": "motorweek-comparison",
     "quote": "so over-boosted, it's almost devoid of any feeling."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 330xi splits torque 38 percent front and 62 percent rear, its all-wheel-drive system adds slightly less than 200 lb, and MotorWeek's car reached 60 mph in 6.2 seconds and ran the quarter mile in 14.7 seconds at 96 mph.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "motorweek-330xi"
   ],
   "evidence": [
    {
     "ref": "motorweek-330xi",
     "quote": "Torque is split 38 percent front, 62 percent rear."
    },
    {
     "ref": "motorweek-330xi",
     "quote": "slightly less than 200 pounds"
    },
    {
     "ref": "motorweek-330xi",
     "quote": "the 330xi hit 60 in just 6.2 seconds versus 6.8 seconds in the 330i."
    },
    {
     "ref": "motorweek-330xi",
     "quote": "The quarter mile passed in 14.7 seconds at 96 mph."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Consumer Guide records a 328i reaching 60 mph in 7.5 seconds, and BMW's claim for the 330i of 6.4 seconds with the manual and 7.0 with the automatic.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "A 328i accelerated to 60 mph in 7.5 seconds"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "BMW claimed that the later 330i could do it in 6.4 seconds with manual shift, or 7.0 with automatic."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The 330i Performance Package raised output by ten horsepower to 235 and added a six-speed manual for the first time in a 330i, a shorter final drive ratio, a 300 rpm higher limit and 18-inch wheels with mixed-size tires.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-zhp-2002",
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "bmw-zhp-2002",
     "quote": "yield a ten horsepower increase to 235."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "For the first time in a 330i a six-speed manual transmission will be standard."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "The package also includes a shorter final drive ratio."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "the tachometer reflects the modified engine's 300 higher rpm limit."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "18-inch wheels with mixed-size performance tires"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "A new 330i sedan Performance Package option included a 10 hp increase, 6-speed manual, 18-inch wheels"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "BMW announced the Performance Package on December 13, 2002, scheduled production from March 2003 with first cars in April, and claimed 0-60 mph in 6 seconds.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-zhp-2002"
   ],
   "evidence": [
    {
     "ref": "bmw-zhp-2002",
     "quote": "Fri Dec 13 09:30:00 CET 2002"
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "Production of the 330i Performance Package will begin in March 2003 with the first cars arriving at BMW centers in April."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "the 330i with a Performance Package will accelerate from 0 - 60 miles-per-hour in 6 seconds"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Performance Package brought a more aggressively tuned sport suspension, an Alcantara sport steering wheel with matching sport seats, an anthracite headliner and black cube aluminum trim.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-zhp-2002"
   ],
   "evidence": [
    {
     "ref": "bmw-zhp-2002",
     "quote": "a new sports suspension, more aggressively tuned than the 330i's standard sport suspension."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "sport seats matching the Alcantara sport steering wheel."
    },
    {
     "ref": "bmw-zhp-2002",
     "quote": "An anthracite headliner and Black cube aluminum trim complete an ambiance tailored to the enthusiast."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "classic.com says the 330i ZHP sedan was built from the 2003 model year until 2005 with 6,569 examples made; it names no source and does not say whether the count is US cars only, and E46 Vault states that BMW published no official figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-330i-zhp",
    "e46vault-zhp"
   ],
   "evidence": [
    {
     "ref": "classic-330i-zhp",
     "quote": "The 330i ZHP sedan was introduced for the 2003 model year and was built until 2005."
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "Production of the 330i ZHP ended in 2005, with a total of 6,569 examples built."
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "Near the end of E46 3 Series production, BMW introduced the Performance Package (ZHP)."
    },
    {
     "ref": "e46vault-zhp",
     "quote": "BMW published no official figure."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "BMW Group Classic gives an E46 production period of December 1997 to November 2006 and over 3 million units sold, without a split by body style or market.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "bmw-classic-e46"
   ],
   "evidence": [
    {
     "ref": "bmw-classic-e46",
     "quote": "12/1997 - 11/2006"
    },
    {
     "ref": "bmw-classic-e46",
     "quote": "the best-selling BMW series with over 3 million units sold"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Consumer Guide has the coupe, convertible and wagon continuing with the existing design for 2005 while the sedan was to be redesigned for 2006.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "The coupe, convertible, and wagon continue with the current design, while sedans get a makeover for 2006."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of January 2027 classic.com's market benchmark for the E46 330i ZHP sedan is $15,719.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-330i-zhp",
    "classic-e46"
   ],
   "evidence": [
    {
     "ref": "classic-330i-zhp",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $15,719"
    },
    {
     "ref": "classic-e46",
     "quote": "$15,719"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com records 2026 sales of 330i ZHP sedans at $35,000 for a 2004 car with 27,000 miles on November 6 through Bimmers Curated, $29,100 for a 2003 car with 71,000 miles on August 13, and $6,430 for a 2004 car with 147,000 miles on July 5, the last two on Bring a Trailer.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-330i-zhp"
   ],
   "evidence": [
    {
     "ref": "classic-330i-zhp",
     "quote": "$35,000"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "27k mi"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "Nov 6, 2026"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "$29,100"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "71k mi"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "Aug 13, 2026"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "$6,430"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "147k mi"
    },
    {
     "ref": "classic-330i-zhp",
     "quote": "Jul 5, 2026"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com records 2026 sales of standard 330i sedans at $33,500 for a 2002 manual car with 15,000 miles on Bring a Trailer on April 27, $6,200 for a 2001 manual car with 140,000 miles on Cars & Bids on October 23, and $3,740 for a 2004 automatic at Barrett-Jackson in Las Vegas on September 10 with its mileage shown as TMU.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-330i"
   ],
   "evidence": [
    {
     "ref": "classic-330i",
     "quote": "2002 BMW 330i M-Sport Wayne, Pennsylvania, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$33,500"
    },
    {
     "ref": "classic-330i",
     "quote": "15k mi"
    },
    {
     "ref": "classic-330i",
     "quote": "Apr 27, 2026"
    },
    {
     "ref": "classic-330i",
     "quote": "2001 BMW 330i M-Sport Santa Cruz County, California, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$6,200"
    },
    {
     "ref": "classic-330i",
     "quote": "140k mi"
    },
    {
     "ref": "classic-330i",
     "quote": "Oct 23, 2026"
    },
    {
     "ref": "classic-330i",
     "quote": "2004 BMW 330i M-Sport Las Vegas, Nevada, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$3,740"
    },
    {
     "ref": "classic-330i",
     "quote": "Sep 10, 2026"
    },
    {
     "ref": "classic-330i",
     "quote": "TMU"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "E46 Vault, a community technical site, says rear subframe cracking affects all E46 models, and UroTuning, a US parts retailer, says the subframe weakens and cracks over many miles; neither gives a failure rate.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": [
    "e46vault-subframe",
    "urotuning-e46"
   ],
   "evidence": [
    {
     "ref": "e46vault-subframe",
     "quote": "This is a well-documented structural issue that affects all E46 models."
    },
    {
     "ref": "urotuning-e46",
     "quote": "Over many miles, this will weaken the subframe and crack it."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "1A Auto reports that the E46's plastic coolant reservoir can crack over time and that the thermostat housing and water pump are common leak points.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "1a-auto-e46"
   ],
   "evidence": [
    {
     "ref": "1a-auto-e46",
     "quote": "The coolant reservoir that is plastic can crack over time"
    },
    {
     "ref": "1a-auto-e46",
     "quote": "The thermostat housing and water pump are also common areas that can leak."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "UroTuning says the piston seal O-rings in the VANOS unit are prone to fail, in a section on the system fitted to BMW's M52 and M54 engines.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "urotuning-e46"
   ],
   "evidence": [
    {
     "ref": "urotuning-e46",
     "quote": "The VANOS camshaft hubs were fitted to BMW's M52 and M54 engines"
    },
    {
     "ref": "urotuning-e46",
     "quote": "With this extra pressure, the piston seal O-rings are prone to fail."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "1A Auto lists control arm bushings that deteriorate, oil filter housing seals that weaken and crack, and window regulators that make a cracking noise or stop working.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "1a-auto-e46"
   ],
   "evidence": [
    {
     "ref": "1a-auto-e46",
     "quote": "The rubber bushings on the control arms that hold the backside of the control arm may deteriorate"
    },
    {
     "ref": "1a-auto-e46",
     "quote": "The seals on the filter housing can weaken over time and eventually crack."
    },
    {
     "ref": "1a-auto-e46",
     "quote": "Window regulator may make a cracking noise or may not work at all"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Consumer Guide's recall list includes oversensitive side airbags on 1999 cars and an engine-fan motor on 2001 cars whose failure can overload electrical circuitry.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-e46"
   ],
   "evidence": [
    {
     "ref": "consumerguide-e46",
     "quote": "Side airbag system is unduly sensitive to certain noncrash impacts"
    },
    {
     "ref": "consumerguide-e46",
     "quote": "Failure of engine-fan motor can cause electrical circuitry to overload and fail"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "NHTSA recall 17V-676, for blower-regulator wiring, covers 702,965 vehicles, but its 3 Series sedan entry begins with the 2006 model year and its coupe and convertible entries with 2007.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "nhtsa-17v676"
   ],
   "evidence": [
    {
     "ref": "nhtsa-17v676",
     "quote": "Number of potentially involved : 702,965"
    },
    {
     "ref": "nhtsa-17v676",
     "quote": "Vehicle 1 : 2006-2011 BMW 3 Series Sedan (323i, 325i, 325xi, 328i, 328xi, 330i, 330xi, 335i, "
    },
    {
     "ref": "nhtsa-17v676",
     "quote": "Vehicle 3 : 2007-2011 BMW 3 Series Coupe (328i, 328i xDrive, 328xi, 335i, 335i xDrive, 335is, "
    },
    {
     "ref": "nhtsa-17v676",
     "quote": "Vehicle 4 : 2007-2011 BMW 3 Series Convertible (328i, 335i, 335is, M3)"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "NHTSA announced on May 4, 2023 that BMW had issued a Do Not Drive warning for 90,000 vehicles built between 2000 and 2006; its list includes the 2000-2006 3 Series (E46), and the alert is addressed to owners with an open Takata air bag recall.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "nhtsa-takata-dnd"
   ],
   "evidence": [
    {
     "ref": "nhtsa-takata-dnd",
     "quote": "BMW has issued a “Do Not Drive” warning today for 90,000 vehicles built between 2000 and 2006"
    },
    {
     "ref": "nhtsa-takata-dnd",
     "quote": "2000-2006 BMW 3 Series (E46) including M3"
    },
    {
     "ref": "nhtsa-takata-dnd",
     "quote": "If you own one of these vehicles and still have an open Takata air bag recall"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "E46 Vault, a community technical site, lists clunking from the rear under acceleration or braking, visible cracks in the floor pan and cracking paint around the subframe mounts as warning signs of rear subframe cracking.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": [
    "e46vault-subframe"
   ],
   "evidence": [
    {
     "ref": "e46vault-subframe",
     "quote": "Clunking from rear under acceleration or braking"
    },
    {
     "ref": "e46vault-subframe",
     "quote": "Visible cracks in floor pan (check from inside and underneath)"
    },
    {
     "ref": "e46vault-subframe",
     "quote": "Cracking paint around subframe mount area"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com records other 2026 sales of standard 330i sedans at $29,750 for a 2003 manual car with 70,000 miles on May 18, and of three automatics: $4,830 for a 2005 car with 86,000 miles, $4,100 for a 2001 car with 203,000 miles and $1,750 for a 2005 car with 177,000 miles.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-330i"
   ],
   "evidence": [
    {
     "ref": "classic-330i",
     "quote": "2003 BMW 330i M-Sport Plano, Texas, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$29,750"
    },
    {
     "ref": "classic-330i",
     "quote": "70k mi"
    },
    {
     "ref": "classic-330i",
     "quote": "May 18, 2026"
    },
    {
     "ref": "classic-330i",
     "quote": "2005 BMW 330i Phoenixville, Pennsylvania, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$4,830"
    },
    {
     "ref": "classic-330i",
     "quote": "86k mi"
    },
    {
     "ref": "classic-330i",
     "quote": "2001 BMW 330i M-Sport Fort Collins, Colorado, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$4,100"
    },
    {
     "ref": "classic-330i",
     "quote": "203k mi"
    },
    {
     "ref": "classic-330i",
     "quote": "2005 BMW 330i Humble, Texas, USA"
    },
    {
     "ref": "classic-330i",
     "quote": "$1,750"
    },
    {
     "ref": "classic-330i",
     "quote": "177k mi"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "E46 Vault, a community technical site, prints a combined total for ZHP cars that includes convertibles and credits it to community VIN registry counts; no second source for it was retrieved.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": [
    "e46vault-zhp"
   ],
   "evidence": [
    {
     "ref": "e46vault-zhp",
     "quote": "Total ZHP production: ~14,500 units, including ~4,600 convertibles (community VIN registry counts"
    }
   ]
  }
 ]
};
