/**
 * Researched model draft - Alfa Romeo GTV, 105 Series coupe (1963-1977 production; last US model year 1974).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedGtv105 = {
 "slug": "alfa-romeo/gtv-105",
 "make": "Alfa Romeo",
 "model": "GTV",
 "generation": "105 Series",
 "generationCode": "105",
 "trim": "Giulia Sprint GT, Sprint GT Veloce, 1750 GT Veloce and 2000 GT Veloce coupes",
 "yearStart": 1965,
 "yearEnd": 1974,
 "bodyStyles": [
  "2-door 2+2 coupe (fixed roof), Bertone body styled by Giorgetto Giugiaro"
 ],
 "engines": [
  "1,570 cc Alfa Romeo twin-cam inline four, Giulia Sprint GT: 105 hp at 6,000 rpm (122 hp SAE gross), single-source figure from Wikipedia",
  "1,570 cc twin-cam inline four, Giulia Sprint GT Veloce: 108 hp at 6,000 rpm (125 hp SAE gross), single-source figure from Wikipedia",
  "1,779 cc twin-cam inline four, 1750 GT Veloce: 120 hp at 5,500 rpm, given by Wikipedia as 122 metric horsepower (120 hp); Hagerty prints 122 hp, matching Wikipedia's metric figure; 132 hp gross per Motor Sport; SPICA mechanical fuel injection on US cars",
  "1,962 cc twin-cam inline four, 2000 GT Veloce: 130 hp at 5,500 rpm with SPICA injection, given by Wikipedia as 132 metric horsepower (130 hp); Sports Car Market prints 132 hp, matching Wikipedia's metric figure"
 ],
 "productionTotal": null,
 "productionNotes": "No single production total is given for the 105 Series coupes on this page, because the sources disagree at almost every step and none of them counts US cars. For the Giulia Sprint GT, both figures come from the same Wikipedia page over different year spans: its production table gives 21,542 cars for 1963 to 1966, while its text says 21,902 were produced from 1963 to 1965; nothing else consulted here settles which is right. The Sprint GT Veloce figure of 14,240 rests on Wikipedia alone. The 1750 GT Veloce is the sharpest conflict: Wikipedia says that according to some, 44,269 were made, and that others calculate 32,265 because of two typographic errors in Fusi's reference book, while conceptcarz states that 32,265 were built between 1967 and 1972. The typographic-error explanation names the source of the gap but no source consulted says which reading is right. Hagerty supplies partial year counts that fit inside either total without settling it: 919 cars in 1967 and 11,542 in 1970, worldwide. For the 2000 GT Veloce, Wikipedia gives 37,459, and Hagerty gives 6,700 built worldwide in 1971 and 10,210 in 1972. None of these sources separates US-specification SPICA cars from carbureted cars, and none gives a US-market count for any variant. The US model-year window itself is contested for the 1750: Hagerty says the US allotment came for the 1971 model year, while a California dealer describes a SPICA 1750 GTV sold new in California as a 1969 car. No source consulted documents which Sprint GT and Sprint GT Veloce model years were sold new in the US. No verified US list price exists for any 105 Series coupe in the sources consulted for this page, so no price when new is given. No US period road test from Road & Track or Car and Driver could be retrieved in this research; the period driving account is a 1968 Motor Sport test of a British car, used for driving character only.",
 "notableTrims": [
  {
   "name": "Giulia Sprint GT (1963 launch)",
   "note": "The original step-front car, the scalino, with the 1,570 cc engine. Revealed at the newly opened Arese plant in September 1963. Its production total is stated two different ways in the same reference."
  },
  {
   "name": "Giulia Sprint GT Veloce",
   "note": "The more powerful step-front car built from 1965 to 1968, with 108 hp against the Sprint GT's 105 hp in Wikipedia's figures. The last of the step-front GTVs."
  },
  {
   "name": "1750 GT Veloce (US SPICA)",
   "note": "The car that lost the step front, gained four headlamps and the 1,779 cc engine, and in US form became, in Hagerty's words, among the first Alfas fitted with SPICA mechanical fuel injection. When the first US cars arrived is itself disputed."
  },
  {
   "name": "2000 GT Veloce (US SPICA)",
   "note": "The 1,962 cc car introduced in 1971, which replaced the 1750 in the US in mid-1972 and was the last 105 coupe sold here, with 1974 its final US model year."
  },
  {
   "name": "Giulia Sprint GTC",
   "note": "The cabriolet spun off the Sprint GT, with around 1000 built according to Hagerty. Not a coupe and not a US GTV, but the rarest body on this platform."
  }
 ],
 "specs": {
  "layout": "Front-mounted inline four, rear-wheel drive",
  "chassis": "Unit-body steel coupe on the Giulia 105 platform, body by Bertone, styled by Giorgetto Giugiaro",
  "engine": "Alfa Romeo twin-cam inline four: 1,570 cc (Sprint GT and Sprint GT Veloce), 1,779 cc (1750 GT Veloce), 1,962 cc (2000 GT Veloce)",
  "power": "1750: 120 hp at 5,500 rpm (Wikipedia: 122 metric horsepower, 120 hp; Hagerty prints 122 hp; 132 hp gross per Motor Sport). 2000: 130 hp at 5,500 rpm (Wikipedia: 132 metric horsepower, 130 hp; Sports Car Market prints 132 hp)",
  "torque": "Not documented in the sources consulted for this page",
  "transmission": "Five-speed manual, rear-wheel drive",
  "weight": "Not documented in the sources consulted for this page",
  "acceleration": "0-50 mph in 6.8 seconds in Motor Sport's 1968 test of a British-market carbureted 1750 GT Veloce; no US road test figure retrieved",
  "fuel_system_us": "SPICA mechanical fuel injection on US-market cars, driven by a toothed belt from the crankshaft pulley; carburetors elsewhere",
  "brakes": "Booster-assisted, described by Motor Sport in 1968 as smooth and progressive",
  "fuel_economy": "26 mpg (Imperial gallons) in Motor Sport's 1968 test of a carbureted British car; no US figure retrieved",
  "body_design": "Bertone coupe styled by Giorgetto Giugiaro; step-front (scalino) hood line on Sprint GT and Sprint GT Veloce, dropped for the 1750 GT Veloce",
  "us_model_years": "Disputed start for the 1750 GT Veloce (1969 or 1971 model year); 2000 GT Veloce last sold in the US as a 1974 model year car",
  "us_list_price": "No verified US list price exists in the sources consulted for this page",
  "production": "Disputed: 1750 GT Veloce 44,269 (Wikipedia, attributed to some) or 32,265 (conceptcarz; Wikipedia attributes the gap to typographic errors in Fusi's book); 2000 GT Veloce 37,459 (Wikipedia); no US count published"
 },
 "summary": "The 105 Series GTV is the Bertone-bodied, Giugiaro-styled coupe Alfa Romeo built on its Giulia mechanicals, and the line of it that reached American buyers with mechanical fuel injection. No source consulted documents which Sprint GT and Sprint GT Veloce model years were sold new in the US. It began as the 1,570 cc Giulia Sprint GT, revealed at the newly opened Arese plant in September 1963, gained the Sprint GT Veloce in 1965, grew to the 1,779 cc 1750 GT Veloce in 1967 and to the 1,962 cc 2000 GT Veloce in 1971. Cars bound for the United States carried SPICA mechanical fuel injection instead of carburetors, and the 2000 GTV's last US model year was 1974, when it could no longer meet US safety and emissions rules. The production record is unsettled: Wikipedia reports 44,269 1750 GTVs according to some and 32,265 by others reading Fusi's reference book differently, conceptcarz gives 32,265, and no source counts US cars. As of November 2026 classic.com's market benchmark for a 2000 GTV is $46,269 and for a 1750 GTV $50,605. The 105 Spider shares much of the running gear and has its own page.",
 "history": "## A coupe that opened a factory\n\nThe GTV began as the Giulia Sprint GT, and its first public appearance was tied to Alfa Romeo's own expansion: the car was revealed at a press event at the newly opened Arese plant on September 9, 1963, and shown at the Frankfurt Motor Show later that month. The body shape that every later version kept was drawn by Giorgetto Giugiaro at Bertone. The original nose had a stepped hood line, which gave the early cars the name scalino, or step front. Goodwood's buyer's guide records that the Sprint GT spawned a rare GTC cabriolet, of which Hagerty puts production at around 1000, and then the more powerful GT Veloce.\n\n## Sprint GT and Sprint GT Veloce\n\nThe Sprint GT used the 1,570 cc twin-cam four at 105 hp at 6,000 rpm, or 122 hp by the SAE gross method, according to Wikipedia. Its production total is stated twice on that page over different year spans, 21,542 cars for 1963 to 1966 in the table and 21,902 for 1963 to 1965 in the text. The Sprint GT Veloce followed in 1965, ran until 1968 and made 108 hp at 6,000 rpm; Wikipedia puts its production at 14,240. Those single-source figures are the only ones this research found for the step-front cars, and no source consulted documents which of their model years were sold new in the United States.\n\n## The 1750 GT Veloce and SPICA\n\nThe 1750 GT Veloce entered production in 1967, and Hagerty counts 919 built that year. Its engine grew to 1,779 cc, the step front went away, and the nose gained four headlamps. Output is 120 hp at 5,500 rpm; Wikipedia gives it as 122 metric horsepower (120 hp), Hagerty prints 122 hp, matching Wikipedia's metric figure, and Motor Sport's 132 is a gross rating on a different basis. Motor Sport's 1968 test of a British car ran 0-50 mph in 6.8 seconds. For the US the change that mattered was fuel delivery. Hagerty writes that US versions became the first Alfas fitted with SPICA fuel injection, and that cars bound for the US all received it as an effort to comply with environmental requirements. When those cars first arrived is not agreed. Hagerty says the 1750 GTV arrived in the United States in 1971; a California dealer describes a SPICA 1750 GTV sold new in California as a 1969 car, and Wikipedia has US-market Alfas fuel injected from 1968 onward. Hagerty adds that 11,542 1750 GTVs were built worldwide in 1970.\n\n## The 2000 GT Veloce, the last one sold here\n\nThe 2000 GT Veloce was introduced in 1971 with the engine taken out to 1,962 cc, and Wikipedia records that in the US the 2000 range replaced the 1750s in mid-1972. Hagerty and Wikipedia give 130 hp at 5,500 rpm for the SPICA engine, Wikipedia also giving it as 132 metric horsepower; Sports Car Market printed 132 hp in 1994, matching Wikipedia's metric figure. Hagerty counts 6,700 built worldwide in 1971 and 10,210 in 1972, and Wikipedia puts the total at 37,459. North American cars carried their turn signals below the bumper rather than on top, the 1750 arrived with larger taillamp clusters, and 1971 and 1972 cars wore large marker lights in the front and rear fenders. By 1975 the 2000 GTV could not meet US safety and emissions requirements, so 1974 was its last US model year, though classic.com records production running on to 1977 for other markets.\n\n## What the record does not say\n\nThe sources consulted agree on the shape of the line and disagree on its size. The 1750 GT Veloce total is 44,269 according to some, per Wikipedia, or 32,265 per conceptcarz, and Wikipedia traces the gap to two typographic errors in Fusi's reference book without saying which reading is right. None of the sources separates SPICA cars from carbureted ones, none counts US deliveries, and none documents a US list price. The open questions an American owner has about a 105 coupe, how many came here and what they cost, are the ones the published record leaves blank.",
 "marketNotes": "As of November 2026 classic.com's market benchmark for the 2000 GTV is $46,269, for the 1750 GTV $50,605, for the Sprint GTV $49,302 and for the base Sprint GT $50,317. classic.com's benchmarks draw on sales worldwide, and its 1970 1750 GTV market includes sales recorded in euros, pounds and Australian dollars alongside US sales. classic.com's 1970 1750 GTV market, as of November 2026, shows a benchmark of $52,716 and an average of $51,512 across 7 recorded sales, with the lowest at $30,319 and the top at $112,000 for a car sold in Warren, Michigan on November 18, 2023. Several of those 7 sales took place in Europe and Australia, so the 1970 figures mix US and non-US cars. The auction ceiling reached by a restored car is higher: RM Sotheby's sold a 1969 1750 GT Veloce at its Monterey 2019 sale for $117,600, a car described as a no-expense-spared restoration in European-delivery configuration; the lot page does not say whether that figure includes buyer's premium. Hagerty's editorial guidance puts excellent-condition cars in the region of $100,000 or more, without a date on the figure. The sources consulted do not break the benchmarks down by US SPICA cars, carburetor-converted cars and home-market cars. No individual lot page for a US-specification SPICA car was fetched for this research.",
 "whatToLookFor": "A 105 coupe is a steel unit-body car from the 1960s and early 1970s, and the sources agree on where the steel goes first. Hagerty lists the lower valences, radiator supports, the bottoms of the doors and the bottoms of the A-pillars, and singles out rust where the trailing arms mount to the underbody. Goodwood adds the sills, the jacking points, the suspension mounts and the front crossmember. US cars left the factory with SPICA mechanical injection; the SPICA pump is driven by a toothed belt from the crankshaft pulley, and Centerline, a US Alfa parts supplier, warns that a broken belt will leave the car stranded. US identity also shows in details Hagerty describes: turn signals below the bumper rather than on top, the larger taillamp clusters on the 1750, and the large fender marker lights of 1971 and 1972. Whether a given 1750 is an early US car or a later one is not something the published record settles, because the sources disagree on whether US 1750 deliveries began with the 1969 or the 1971 model year. In the transmission, Sports Car Market reported in 1994 that second-gear synchros wear out after 10,000 miles of hard shifting, and Goodwood notes that awkward first-to-second shifts when cold are common.",
 "commonProblems": "Hagerty names the rust areas as the lower valences, radiator supports, door bottoms, A-pillar bottoms and the trailing arm mounts on the underbody; Goodwood names the sills, jacking points, suspension mounts, valances and front crossmember, and calls rust, surface or structural, inevitable. In the transmission, Sports Car Market wrote in 1994 that second-gear synchros disappear after 10,000 miles of ham-fisted shifting, and put a transmission overhaul at under $1,000 including parts and labor, a 1994 figure that has not been updated by any source consulted here. Goodwood reports awkward first-to-second shifts when cold as common. On the SPICA injection fitted to US cars, Sports Car Market called it problematic at best for the 2000 GTV. Centerline lists the toothed SPICA drive belt for 1969 to 1981 US Spider, GTV, Berlina and Alfetta models at $28.90 as of November 2026 and notes that a broken belt strands the car. Goodwood's engine notes cover leaks, warped heads, weeping gaskets and contaminated oil or coolant. No NHTSA recall data was retrieved for this page, and no source consulted documents a recall campaign for a US GTV.",
 "valueTrajectory": "Hagerty's editorial account of the market is that 2000 GTV values rose 118 percent between 2016 and 2021, and that the 1750 GTV rose 159 percent over the same period. As of November 2026 classic.com's benchmarks put the 2000 GTV at $46,269 and the 1750 GTV at $50,605, with the earlier Sprint GTV at $49,302 and the Sprint GT at $50,317. classic.com's benchmarks draw on sales worldwide, and its 1970 1750 GTV market includes sales recorded in euros, pounds and Australian dollars alongside US sales. In classic.com's 1970 1750 GTV market, recorded sales run from $30,319 to $112,000, the top being a car sold in Warren, Michigan on November 18, 2023, and RM Sotheby's Monterey 2019 result of $117,600 for a restored European-delivery 1969 1750 GT Veloce marks the restored-car ceiling the sources document. The sources consulted do not separate US SPICA cars from carbureted or converted cars in any of these figures. No verified US list price exists for any of these cars in the sources consulted, so no figure is given here for how values compare with the price new.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "wikipedia-105-coupes",
   "title": "Alfa Romeo 105/115 Series Coupés",
   "url": "https://en.wikipedia.org/wiki/Alfa_Romeo_105/115_Series_Coup%C3%A9s",
   "publisher": "Wikipedia",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "Pointer source. Sprint GT revealed at Arese on September 9, 1963 and shown at Frankfurt; Giugiaro for Bertone; scalino step front; Sprint GT 1,570 cc, 105 hp at 6,000 rpm (122 SAE gross), production 21,542 in the table and 21,902 in the text; Sprint GT Veloce 1965-1968, 108 hp, 14,240 built; 1750 GTV 1,779 cc, 120 hp at 5,500 rpm, late 1967, 44,269 according to some; 2000 GTV 1,962 cc, 130 hp at 5,500 rpm with SPICA, 37,459 built, replaced the 1750 in the US in mid-1972; US Alfas fuel injected from 1968."
  },
  {
   "ref": "hagerty-gtv-buyers-guide",
   "title": "Your handy 1967-77 Alfa Romeo GTV buyer's guide",
   "url": "https://hagerty.com/media/?p=151329",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "US editorial buyer's guide: US cars all SPICA for environmental compliance; US 1750 allotment for the 1971 model year; 1750 at 122 hp; 2000 SPICA 130 hp at 5,500 rpm; worldwide production 919 1750s in 1967, 11,542 in 1970, 6,700 2000s in 1971 and 10,210 in 1972; US-market turn indicators below bumper, larger taillamps, 1971-72 marker lights; last US model year 1974; rust areas; 2000 GTV up 118 percent and 1750 up 159 percent from 2016 to 2021."
  },
  {
   "ref": "hagerty-gtv-handsome",
   "title": "Alfa Romeo's GTV epitomizes the handsome, sporting classic car",
   "url": "https://www.hagerty.com/media/?p=362074",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Second Hagerty editorial: US 1750 GT Veloce the first Alfas fitted with SPICA; last GTVs sold in America were 1974 model year; Bertone lines styled by Giugiaro; GTC around 1000 built; excellent-condition cars in the region of $100,000 or more (undated)."
  },
  {
   "ref": "conceptcarz-1750gtv",
   "title": "Alfa Romeo 1750 GT Veloce",
   "url": "https://www.conceptcarz.com/vehicle/z10910/alfa-romeo-1750-gt-veloce1750-gt-veloce.aspx",
   "publisher": "conceptcarz.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "States 1750 GTV production from 1967 to 1972 with 32,265 built, the competing figure to Wikipedia's 44,269; four-headlamp body; around 120 hp; replaced by the 2000 in 1972."
  },
  {
   "ref": "motorsport-1968",
   "title": "The Alfa Romeo 1750 GTV",
   "url": "https://www.motorsportmagazine.com/archive/article/october-1968/22/the-alfa-romeo-1750-gtv/",
   "publisher": "Motor Sport",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "British period road test, October 1968, carbureted British car, used for driving character only: 1,779 cc, 132 hp gross at 5,500 rpm, 0-50 mph in 6.8 seconds, 26 mpg (Imperial), booster-assisted brakes smooth and progressive, five-speed transmission, understeer when pushed."
  },
  {
   "ref": "scm-gtv2000",
   "title": "Alfa Romeo GTV 2000",
   "url": "https://www.sportscarmarket.com/columns/archives/alfa-romeo/alfa-romeo-gtv-2000",
   "publisher": "Sports Car Market",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "US profile dated April 1, 1994: GTV 2000 sold from 1972 to 1974; SPICA injection, 132 hp at 5,500 rpm; SPICA problematic at best; second-gear synchros gone after 10,000 miles of hard shifting; transmission overhaul under $1,000 parts and labor (1994)."
  },
  {
   "ref": "goodwood-guide",
   "title": "Alfa Romeo Giulia 105/115 Coupe buyer's guide",
   "url": "https://insurance.goodwood.com/buyers-guide/alfa-romeo-giulia-105-115-coupe/",
   "publisher": "Goodwood Insurance",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "British guide, used for history and fault patterns only, not values: Sprint GT spawned the GTC and GT Veloce; step front dropped with the 1750 GT Veloce in 1968; rust in sills, jacking points, suspension mounts, valances and front crossmember; awkward first-to-second shifts when cold; engine leaks and warped heads."
  },
  {
   "ref": "centerline-spica-belt",
   "title": "Fuel Injection Belt, SPICA (FB241)",
   "url": "https://centerlinealfa.com/catalog/fuel-injection-belt-spica",
   "publisher": "Centerline Alfa Products",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "US parts supplier: SPICA pump drive belt for 1969-81 US Spider, GTV, Berlina and Alfetta; $28.90 as of November 2026; a broken belt leaves the car stranded."
  },
  {
   "ref": "fantasyjunction-1969",
   "title": "1969 Alfa Romeo GTV 1750",
   "url": "https://fantasyjunction.com/sold/1969-alfa-romeo-gtv-1750-2/overview",
   "publisher": "Fantasy Junction",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "California dealer description of a sold 1969 SPICA fuel-injected 1750 GTV offered for US delivery and sold new in California; 105/115 coupes first released in 1963. No price or production data."
  },
  {
   "ref": "classic-2000gtv",
   "title": "Alfa Romeo Giulia 2000 GTV Market",
   "url": "https://www.classic.com/m/alfa-romeo/giulia/type-105/coupe/sprint-gt-gtv/gtv/2000/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Market description: introduced in 1971 replacing the 1750 GTV, 2.0-liter twin-cam four at 130 hp, five-speed manual, production ended 1977. No figures returned on this page."
  },
  {
   "ref": "classic-2000gtv-1972",
   "title": "1972 Alfa Romeo Giulia 2000 GTV Market",
   "url": "https://www.classic.com/m/alfa-romeo/giulia/type-105/coupe/sprint-gt-gtv/gtv/2000/year-1972/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of November 2026: CMB $46,269 for the 2000 GTV market, with related CMBs of $50,605 (1750 GTV), $49,302 (Sprint GTV) and $50,317 (Sprint GT base)."
  },
  {
   "ref": "classic-1750gtv-1970",
   "title": "1970 Alfa Romeo Giulia 1750 GTV Market",
   "url": "https://www.classic.com/m/alfa-romeo/giulia/type-105/coupe/sprint-gt-gtv/gtv/1750/year-1970/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of November 2026: CMB $52,716, average $51,512, 7 sales, lowest $30,319, top $112,000 (Warren, Michigan, November 18, 2023); sales include Sweden, Germany, Australia and Britain."
  },
  {
   "ref": "classic-1750gtv",
   "title": "Alfa Romeo Giulia 1750 GTV Market",
   "url": "https://www.classic.com/m/alfa-romeo/giulia/type-105/coupe/sprint-gt-gtv/gtv/1750/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Market description: 1750 GTV introduced in 1967 to replace the Giulia Sprint GTV, 120 hp, five-speed manual, built until 1972 when superseded by the 2000 GT Veloce. No figures returned on this page."
  },
  {
   "ref": "rm-monterey-2019",
   "title": "1969 Alfa Romeo 1750 GT Veloce by Bertone",
   "url": "https://rmsothebys.com/auctions/mo19/lots/r0072-1969-alfa-romeo-1750-gt-veloce-by-bertone",
   "publisher": "RM Sotheby's",
   "sourceType": "auction-house",
   "reliability": "high",
   "notes": "Monterey 2019, lot 363: sold for $117,600; no-expense-spared restoration, European-delivery configuration (delivered to Alfa Romeo Germany); page does not state whether the figure includes buyer's premium; 1750 GTV peak power 120 bhp at 5,500 rpm."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "The Giulia Sprint GT was revealed at a press event at the newly opened Arese plant on September 9, 1963, displayed later the same month at the Frankfurt Motor Show, and its body was styled by Giorgetto Giugiaro at Bertone.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes",
    "hagerty-gtv-handsome"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "It was revealed at a press event held at the then newly opened Arese plant on 9 September 1963."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "displayed later the same month at the Frankfurt Motor Show"
    },
    {
     "ref": "hagerty-gtv-handsome",
     "quote": "The crisp Bertone lines, styled by Giorgetto Giugiaro,"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The original Bertone body is known as the scalino or step front, and the step-front hood line was dropped with the introduction of the 1750 GT Veloce, which Goodwood dates to 1968 and which incorporated four headlamps.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes",
    "goodwood-guide",
    "conceptcarz-1750gtv"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "In its original form the Bertone body is known as scalino (step) or 'step front'."
    },
    {
     "ref": "goodwood-guide",
     "quote": "the biggest change came in 1968 with the introduction of the 1750 GT Veloce (or GTV)"
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "incorporated four headlamps"
    },
    {
     "ref": "conceptcarz-1750gtv",
     "quote": "It delivered around 120 horsepower and was installed in a four-headlamp version of the existing bodyshell."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The Sprint GT spawned a rare GTC cabriolet, of which Hagerty puts production at around 1000, and then the more powerful GT Veloce.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "goodwood-guide",
    "hagerty-gtv-handsome"
   ],
   "evidence": [
    {
     "ref": "goodwood-guide",
     "quote": "1963 Giulia Sprint GT spawned a rare GTC cabriolet and then a more powerful GT Veloce"
    },
    {
     "ref": "hagerty-gtv-handsome",
     "quote": "with only around 1000 examples built"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Giulia Sprint GT used the 1,570 cc twin-cam engine at 105 hp at 6,000 rpm, or 122 hp SAE gross; this is a single-source figure from Wikipedia and is carried at medium confidence.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "on the Sprint GT this engine produced 106 PS DIN (78 kW; 105 hp) or 122 PS SAE gross at 6000 rpm."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "The Giulia Sprint GT was fitted with the 1570 cc displacement version"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Wikipedia states Giulia Sprint GT production two ways on the same page, over different year spans: 21,542 cars for 1963 to 1966 in its production table, and 21,902 cars for 1963 to 1965 in its text.",
   "confidence": "low",
   "status": "disputed",
   "sourceRefs": [
    "wikipedia-105-coupes"
   ],
   "conflictNote": "Both figures come from the same Wikipedia page and cover different year spans: the production table gives 21,542 Sprint GTs for 1963 to 1966, the body text gives 21,902 for 1963 to 1965. No other source consulted here gives a Sprint GT total, so this is unresolved.",
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "| Sprint GT | from 1963 to 1966 | 21,542 |"
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "In total 21,902 Giulia Sprint GT were produced from 1963 to 1965."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The Giulia Sprint GT Veloce was built from 1965 to 1968 with 108 hp at 6,000 rpm, and Wikipedia puts its production at 14,240; these are single-source figures.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "By then total Giulia Sprint GT Veloce production amounted to 14,240 examples."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "As a result, it produced 109 PS DIN (80 kW; 108 hp) or 125 PS SAE at 6,000 rpm."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "Production began in 1965 and ended in 1968."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1750 GT Veloce entered production in 1967 with the engine enlarged to 1,779 cc, and Hagerty counts 919 built in 1967.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes",
    "motorsport-1968",
    "hagerty-gtv-buyers-guide",
    "classic-1750gtv"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "the engine capacity was increased to 1779 cc displacement."
    },
    {
     "ref": "motorsport-1968",
     "quote": "By increasing the size to an actual 1,779 c.c. it has lost nothing."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "In 1967, Alfa Romeo produced a slim 919 1750 GT Veloces."
    },
    {
     "ref": "classic-1750gtv",
     "quote": "Introduced in 1967 and intended to replace the Giulia Sprint GTV"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1750 GT Veloce's output is 120 hp at 5,500 rpm per classic.com, Wikipedia and RM Sotheby's; Wikipedia gives it as 122 metric horsepower (120 hp), Hagerty prints 122 hp, matching Wikipedia's metric figure, and Motor Sport's 1968 figure of 132 hp at 5,500 rpm is a gross rating on a different basis.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-1750gtv",
    "wikipedia-105-coupes",
    "hagerty-gtv-buyers-guide",
    "motorsport-1968",
    "rm-monterey-2019"
   ],
   "evidence": [
    {
     "ref": "classic-1750gtv",
     "quote": "capable of producing 120hp, paired to a 5-speed manual transmission that sent power to the rear wheels."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "Peak power from the engine was increased to 122 PS (90 kW; 120 hp) at 5500 rpm."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "an almost 10 percent increase in horsepower to 122"
    },
    {
     "ref": "motorsport-1968",
     "quote": "the gross maximum power is 132 b.h.p. at 5,500 r.p.m."
    },
    {
     "ref": "rm-monterey-2019",
     "quote": "the peak power from the engine was increased to 120 bhp at 5,500 rpm."
    }
   ]
  },
  {
   "section": "production",
   "claimText": "The 1750 GT Veloce production total is disputed: Wikipedia reports 44,269 according to some and says others calculate 32,265 because of two typographic errors in Fusi's reference book, while conceptcarz states 32,265 were built from 1967 to 1972; Hagerty counts 11,542 built worldwide in 1970.",
   "confidence": "low",
   "status": "disputed",
   "sourceRefs": [
    "wikipedia-105-coupes",
    "conceptcarz-1750gtv",
    "hagerty-gtv-buyers-guide"
   ],
   "conflictNote": "Wikipedia states that according to some, 44,269 1750 GTVs were made, and that others calculate 32,265 due to two typographic errors in Fusi's reference book; it does not say which reading is correct. conceptcarz states 32,265 were built from 1967 to 1972. Hagerty's year counts of 919 for 1967 and 11,542 for 1970 fit either total. The difference is not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "According to some, 44,269 1750 GTVs were made before their replacement came along."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "Others calculate it as 32,265 1750 GTVs, due to two typographic errors of Fusi's famous reference book."
    },
    {
     "ref": "conceptcarz-1750gtv",
     "quote": "Production of the 1750 GTV lasted from 1967 to 1972 with 32,265 examples built."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "For 1970, worldwide, Alfa Romeo built 11,542 1750 GTVs."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Hagerty writes that US versions of the 1750 GT Veloce were the first Alfas fitted with SPICA fuel injection, and that all US-bound cars received it to comply with environmental requirements.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-gtv-handsome",
    "hagerty-gtv-buyers-guide",
    "wikipedia-105-coupes"
   ],
   "evidence": [
    {
     "ref": "hagerty-gtv-handsome",
     "quote": "U.S. versions became the first Alfas to be fitted with SPICA fuel injection"
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "Cars bound for the U.S. all received SPICA fuel injection"
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "From 1968 onward, Alfa Romeo models for the US market were fitted with fuel injection systems instead of carburetors."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The first US model year of the SPICA 1750 GTV is disputed: Hagerty says the 1750 GTV arrived in the United States in 1971 and dates the US allotment to the 1971 model year, while a California dealer describes a SPICA 1750 GTV sold new in California as a 1969 car.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "hagerty-gtv-buyers-guide",
    "fantasyjunction-1969",
    "wikipedia-105-coupes"
   ],
   "conflictNote": "Hagerty states that the 1750 GTV arrived in the United States in 1971 and that the US allotment came for the 1971 model year. Fantasy Junction describes a 1969 SPICA 1750 GTV offered for US delivery and sold new in California. Wikipedia states that Alfa Romeo models for the US market were fuel injected from 1968 onward, without naming the 1750 GTV's first US year. Centerline lists its SPICA belt for 1969 to 1981 US Spider, GTV, Berlina and Alfetta models, which does not say which GTV. The conflict is unresolved by any source consulted here.",
   "evidence": [
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "our allotment of these cars came for the 1971 model year"
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "When the 1750 GTV arrived in the United States in 1971, it had much larger taillamp clusters."
    },
    {
     "ref": "fantasyjunction-1969",
     "quote": "the SPICA fuel-injected 1750 GTV (Veloce) which was offered for US delivery examples"
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "From 1968 onward, Alfa Romeo models for the US market were fitted with fuel injection systems instead of carburetors."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 2000 GT Veloce was introduced in 1971 replacing the 1750 GTV, with displacement increased to 1,962 cc, and Wikipedia records that in the US the 2000 range replaced the 1750s in mid-1972.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes",
    "classic-2000gtv"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "The engine displacement was increased to 1962 cc."
    },
    {
     "ref": "classic-2000gtv",
     "quote": "Introduced in 1971 replacing the 1750 GTV"
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "the US market 2000 range which replaced the 1750s in mid-1972"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The SPICA-injected 2000 GT Veloce engine is rated at 130 hp at 5,500 rpm by Hagerty, Wikipedia and classic.com; Wikipedia gives it as 132 metric horsepower (130 hp), and Sports Car Market prints 132 hp, matching Wikipedia's metric figure.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-gtv-buyers-guide",
    "wikipedia-105-coupes",
    "scm-gtv2000",
    "classic-2000gtv"
   ],
   "evidence": [
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "SPICA fuel injected engines (bound for the U.S.) turned out 130 hp at 5500 rpm."
    },
    {
     "ref": "wikipedia-105-coupes",
     "quote": "The engine produced 132 PS (97 kW; 130 hp) at 5500 rpm with the SPICA fuel injection."
    },
    {
     "ref": "scm-gtv2000",
     "quote": "with SPICA injection that produced 132hp at 5,500rpm in standard trim."
    },
    {
     "ref": "classic-2000gtv",
     "quote": "the 2000 was powered by a 2.0L Twin-Cam Inline four engine capable of producing 130hp"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Wikipedia puts 2000 GT Veloce production at 37,459, and Hagerty counts 6,700 built worldwide in 1971 and 10,210 in 1972; no source gives a US count.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikipedia-105-coupes",
    "hagerty-gtv-buyers-guide"
   ],
   "evidence": [
    {
     "ref": "wikipedia-105-coupes",
     "quote": "37,459 2000 GTVs were made before production ended."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "Worldwide, in 1971, Alfa Romeo produced 6700 2000 GTVs."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "In 1972, that rose to 10,210, a number Alfa would never see again."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "By 1975 the 2000 GTV could not meet US safety and emissions requirements, so 1974 was its last US model year; Sports Car Market dates US sales of the GTV 2000 to 1972 through 1974, and classic.com records production ending in 1977.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-gtv-buyers-guide",
    "hagerty-gtv-handsome",
    "scm-gtv2000",
    "classic-2000gtv"
   ],
   "evidence": [
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "By 1975, the 2000 GTV couldn't meet U.S. safety and emissions requirements, so the last model year sold here was 1974"
    },
    {
     "ref": "hagerty-gtv-handsome",
     "quote": "The last GTVs sold in America were 1974 model-year vehicles"
    },
    {
     "ref": "scm-gtv2000",
     "quote": "From 1972 to 1974, what most Alfisti consider to be the ultimate Alfa sports coupe was sold, the GTV 2000."
    },
    {
     "ref": "classic-2000gtv",
     "quote": "The Giulia 2000 GTV ended production in 1977."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "North American cars carried turn signals below the bumper, the 1750 GTV arrived in the US with larger taillamp clusters, and 1971 and 1972 cars wore large marker lights in the front and rear fenders; this rests on one Hagerty article.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-gtv-buyers-guide"
   ],
   "evidence": [
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "North American market Alfas always had turn indicators mounted below the bumper, rather than on top of it."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "gigantic marker lights stuck in the front and rear fenders for 1971–72"
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "When the 1750 GTV arrived in the United States in 1971, it had much larger taillamp clusters."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Motor Sport's October 1968 test of a British-market 1750 GTV recorded 0-50 mph in 6.8 seconds and 26 mpg in Imperial gallons, and described the booster-assisted brakes as smooth and progressive.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "motorsport-1968"
   ],
   "evidence": [
    {
     "ref": "motorsport-1968",
     "quote": "The car purrs up to 30 m.p.h. in three seconds, 50 is broken at 6.8 sec., and the legal limit at 12.7 sec."
    },
    {
     "ref": "motorsport-1968",
     "quote": "the petrol consumption worked out at 26 m.p.g."
    },
    {
     "ref": "motorsport-1968",
     "quote": "The brakes are superb for, with booster, the action is both smooth and progressive"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "No source consulted gives a count of 105 Series coupes sold in the United States, separates SPICA cars from carbureted cars, or documents a US list price, so no verified US list price exists on this page.",
   "confidence": "high",
   "status": "unverified",
   "sourceRefs": [
    "fantasyjunction-1969",
    "hagerty-gtv-buyers-guide"
   ],
   "evidence": [
    {
     "ref": "fantasyjunction-1969",
     "quote": "the SPICA fuel-injected 1750 GTV (Veloce) which was offered for US delivery examples"
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "our allotment of these cars came for the 1971 model year"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of November 2026 classic.com's market benchmark is $46,269 for the 2000 GTV, $50,605 for the 1750 GTV, $49,302 for the Sprint GTV and $50,317 for the base Sprint GT.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-2000gtv-1972"
   ],
   "evidence": [
    {
     "ref": "classic-2000gtv-1972",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $46,269"
    },
    {
     "ref": "classic-2000gtv-1972",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $50,605"
    },
    {
     "ref": "classic-2000gtv-1972",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $49,302"
    },
    {
     "ref": "classic-2000gtv-1972",
     "quote": "CMB (CLASSIC.COM Market Benchmark) $50,317"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of November 2026 classic.com's 1970 1750 GTV market shows a benchmark of $52,716 and an average of $51,512 across 7 sales, with the lowest at $30,319 and the top at $112,000 for a car sold in Warren, Michigan on November 18, 2023.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "classic-1750gtv-1970"
   ],
   "evidence": [
    {
     "ref": "classic-1750gtv-1970",
     "quote": "CMB $52,716"
    },
    {
     "ref": "classic-1750gtv-1970",
     "quote": "Avg $51,512"
    },
    {
     "ref": "classic-1750gtv-1970",
     "quote": "Sales Count 7"
    },
    {
     "ref": "classic-1750gtv-1970",
     "quote": "Lowest Sale $30,319"
    },
    {
     "ref": "classic-1750gtv-1970",
     "quote": "Top Sale $112,000"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "RM Sotheby's sold a restored, European-delivery 1969 1750 GT Veloce at its Monterey 2019 sale for $117,600; the lot page does not state whether the figure includes buyer's premium.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "rm-monterey-2019"
   ],
   "evidence": [
    {
     "ref": "rm-monterey-2019",
     "quote": "$117,600 USD | Sold"
    },
    {
     "ref": "rm-monterey-2019",
     "quote": "Stunning, no-expense-spared restoration."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Hagerty reports that 2000 GTV values rose 118 percent and 1750 GTV values 159 percent between 2016 and 2021, and puts excellent-condition cars in the region of $100,000 or more without dating that figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-gtv-buyers-guide",
    "hagerty-gtv-handsome"
   ],
   "evidence": [
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "The difference in price between a 2000 GTV in 2016 and 2021 is 118 percent."
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "The 1750 GTV jumped 159 percent in the same time period."
    },
    {
     "ref": "hagerty-gtv-handsome",
     "quote": "#2 (Excellent) condition cars fetching in the region of $100,000 or more."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Rust attacks the lower valences, radiator supports, door bottoms, A-pillar bottoms and trailing arm mounts according to Hagerty, and the sills, jacking points, suspension mounts, valances and front crossmember according to Goodwood.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-gtv-buyers-guide",
    "goodwood-guide"
   ],
   "evidence": [
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "Lower valences and radiator supports are prone to rust"
    },
    {
     "ref": "hagerty-gtv-buyers-guide",
     "quote": "Spotted an Alfa that's rusted where the trailing arms mount to the underbody?"
    },
    {
     "ref": "goodwood-guide",
     "quote": "Inevitably rust – be that on the surface or more serious structural corrosion"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Sports Car Market reported in 1994 that second-gear synchros disappear after 10,000 miles of hard shifting and that a transmission overhaul cost under $1,000 including parts and labor; Goodwood notes awkward first-to-second shifts when cold as common.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "scm-gtv2000",
    "goodwood-guide"
   ],
   "evidence": [
    {
     "ref": "scm-gtv2000",
     "quote": "The second gear synchros in the transmissions disappear after 10,000 miles of ham-fisted shifting."
    },
    {
     "ref": "scm-gtv2000",
     "quote": "transmission overhauls can be accomplished for under $1,000 including parts and labor."
    },
    {
     "ref": "goodwood-guide",
     "quote": "Awkward shifts from first to second common when cold"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Sports Car Market called the SPICA injection problematic at best, and Centerline lists the SPICA drive belt for 1969 to 1981 US GTVs at $28.90 as of November 2026, noting that a broken belt leaves the car stranded.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "scm-gtv2000",
    "centerline-spica-belt"
   ],
   "evidence": [
    {
     "ref": "scm-gtv2000",
     "quote": "The SPICA fuel injection is problematic at best."
    },
    {
     "ref": "centerline-spica-belt",
     "quote": "$28.90"
    },
    {
     "ref": "centerline-spica-belt",
     "quote": "as a broken belt will leave you stranded."
    }
   ]
  }
 ]
};
