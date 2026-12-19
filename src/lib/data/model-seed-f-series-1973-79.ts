/**
 * Researched model draft - Ford F-Series, sixth generation (US model years 1973-1979).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedFSeries197379 = {
 "slug": "ford/f-series-1973-79",
 "make": "Ford",
 "model": "F-Series",
 "generation": "Sixth generation",
 "generationCode": null,
 "trim": null,
 "yearStart": 1973,
 "yearEnd": 1979,
 "bodyStyles": [
  "2-door regular cab pickup (Styleside and Flareside beds)",
  "2-door SuperCab extended cab pickup (from the 1974 model year)",
  "F-250 4x4 Highboy regular cab pickup (divorced transfer case, through 1977)"
 ],
 "engines": [
  "240 cubic inch inline six, replaced by the 300 six on the order sheet",
  "300 cubic inch (4.9 liter) inline six, rated at 117 hp in the Wikipedia table and 120 hp by The Autopian for the 1975 F-150",
  "302 cubic inch small-block V8, 130 hp per Wikipedia",
  "360 and 390 cubic inch FE V8s; the 390 was replaced by the 400",
  "400 cubic inch V8 from 1977, 169 hp",
  "460 cubic inch (7.5 liter) V8, 220 hp per Hagerty, offered for the last time in 1979; neither the 390 nor the 460 was offered with four-wheel drive"
 ],
 "productionTotal": null,
 "productionNotes": "No source consulted gives a production total for the 1973-1979 generation, and none is stated here. Hagerty says only that Ford built millions of F-Series trucks between 1973 and 1979. The model-by-model figures come from two reference books, the Standard Catalog of Light-Duty Ford Trucks 1905-2002 and the Ford Pickup Truck Red Book 1946-93, as compiled side by side by FORDification.net; neither book was read directly for this page. The two agree on the 1975 F-150 once SuperCabs are counted: 80,917 regular-cab F-150s plus 20,958 SuperCabs make the Red Book's 101,875 for 1975, and the Standard Catalog notes that Ford records show no 4x4 F-150 production that year. In other years they diverge. For 1973 the Red Book gives 463,241 F-100s and the Standard Catalog 429,664. For 1977 the Red Book gives 367,374 F-150s and the Standard Catalog 337,068; Ford-Trucks.com repeats the 367,374 figure, which makes it a restatement of the Red Book rather than an independent count. For 1979 the figures are 439,976 and 400,399. For 1978 only the Standard Catalog figure of 422,264 F-150s is usable, because FORDification prints the same Red Book block under both 1977 and 1978, which also leaves the 1977 Red Book figure resting on that shared block. No source explains the gap, and no source separates Highboy production from other F-250 4x4s. Truck-line totals are not used here to infer any one model's production. Two research categories are thin. No period US road test (Motor Trend, Car and Driver, Road & Track or a truck magazine) could be fetched, so this page carries no tested acceleration, braking or fuel economy figure and no curb weight. The US price new rests on one source per figure: NADA's $2,889 for a 1973 F-100, as published by The Drive, and The Autopian's $4,002 for a 1975 F-150, which does not name its source. TTAC publishes two annual sales figures for the generation without a clear model year attached; they are not used.",
 "notableTrims": [
  {
   "name": "F-150 (from the 1975 model year)",
   "note": "The new half-ton between the F-100 and F-250, rated at 6,050 lb gross vehicle weight against the F-100's 5,500 lb. Ford's product planning minutes record its approval by Henry Ford II on November 21, 1973. Listed at $4,002 for 1975 per The Autopian."
  },
  {
   "name": "F-250 4x4 Highboy (1973-1977)",
   "note": "Divorced transfer case, F-350 frame rail spacing and almost 6 inches of extra ride height per Ford-Trucks.com. Replaced by a married transfer case as a running change during 1977. Hagerty names the V8 Highboy among the most expensive trucks of the generation."
  },
  {
   "name": "SuperCab (from the 1974 model year)",
   "note": "Ford's extended cab, introduced September 21, 1973 for the 1974 model year, adding 22 inches to the wheelbase. The 1975 SuperCab count was 20,958 F-150s against 16,792 F-100s and 29,622 F-250s."
  },
  {
   "name": "Ranger Lariat (1978-1979)",
   "note": "The top trim from 1978, with cloth interior trim, above the Custom, Ranger and Ranger XLT. Hagerty notes that parts specific to low-volume trim levels are the hard ones to find."
  },
  {
   "name": "Explorer package (from 1974)",
   "note": "Offered on the F-100, F-250 and F-350 for 1974 per Wikipedia; Hagerty lists Explorer among the trim levels of the generation."
  },
  {
   "name": "F-150 4x4",
   "note": "Ford records show no 4x4 F-150 production for 1975. Hagerty's market writers single out the F-150 4x4 with the 351 for its rise in value."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive or part-time four-wheel drive",
  "chassis": "Separate frame; the F-250 4x4 Highboy used the narrower frame rail spacing of the F-350 (Wikipedia)",
  "engine": "240 or 300 cubic inch inline six; 302, 360, 390, 400 or 460 cubic inch V8 depending on year and model",
  "power": "300 six: 117 hp (Wikipedia) or 120 hp (The Autopian, 1975 F-150); 302: 130 hp; 400: 169 hp; 460: 220 hp per Hagerty",
  "torque": "Not documented in the sources fetched for this page",
  "transmission": "Manual or automatic; the 1975 F-150 was offered with either (The Autopian). Transmission and axle codes are on the warranty plate",
  "weight": "Curb weight not documented in the sources fetched. Gross vehicle weight rating 6,050 lb for the F-150 against 5,500 lb for the F-100 (Ford)",
  "acceleration": "No period US road test was found; no tested acceleration figure is given",
  "payload_1975_f150": "2,085 lb short wheelbase and 2,325 lb long wheelbase per The Autopian (single source)",
  "supercab": "From the 1974 model year, introduced September 21, 1973; adds 22 inches to the wheelbase",
  "four_wheel_drive": "Divorced transfer case on the Highboy through a 1977 running change to a married case; neither the 390 nor the 460 offered with four-wheel drive; no 4x4 F-150 recorded for 1975",
  "price_new": "1973 F-100 $2,889 (NADA via The Drive); 1975 F-150 $4,002 (The Autopian); both single-source",
  "model_years_us": "1973 through 1979; F-150 from 1975; 1978 restyle with single-piece grille",
  "trims": "Custom, Ranger, Ranger XLT, Explorer package, Ranger Lariat from 1978",
  "vin_identification": "Fourth character of the VIN gives the engine, fifth the assembly plant; the warranty plate gives wheelbase in inches, gross vehicle weight rating, paint, axle and transmission codes",
  "sales_position": "F-Series the best-selling truck line in the US from 1977 per Ford"
 },
 "summary": "The sixth-generation F-Series covers US model years 1973 through 1979, and it is the generation in which the F-Series became the best-selling truck line in the country, from 1977 by Ford's own account. It opened as the F-100, F-250 and F-350, gained the SuperCab extended cab for 1974, which added 22 inches to the wheelbase, and gained the F-150 for 1975: a half-ton rated at 6,050 lb gross vehicle weight against the F-100's 5,500 lb, slotted between the F-100 and F-250 as Ford's answer to new emissions rules for light trucks. The F-250 4x4 Highboy, raised by its divorced transfer case, ended with a running change during 1977, the same year the 400 replaced the 390. The 1978 restyle brought a single-piece grille and the Ranger Lariat. Production by model is printed in two reference books whose F-150 counts differ in several years, and no source totals the generation. As of December 2026 classic.com's market benchmark for a 1975-1979 F-150 is $33,024.",
 "history": "## Why the F-150 exists\n\nThe F-150 was a regulatory answer before it was a model. Ford began fitting catalytic converters from the 1975 model year, and the new emissions standards weighed heavily on light trucks. Ford's response, in its own retelling, was a lightweight truck that would fit between the F-100 and F-250: the F-150, with a 6,050 lb gross vehicle weight rating against the F-100's 5,500 lb. Wikipedia and TTAC both describe the higher rating as the way around emissions requirements that applied to lighter trucks. The product planning minutes that Ford reproduces for the F-150 and E-150 series carry the line approving them, signed off by Henry Ford II on November 21, 1973. The Autopian puts the 1975 F-150's US price at $4,002, and its payload at 2,085 lb on the short wheelbase and 2,325 lb on the long. Ford's own phrase for the idea was the ride comfort of an F-100 with the load rating of an F-250.\n\n## 1973 and 1974: the new cab and the SuperCab\n\nThe sixth generation was introduced for the 1973 model year as the F-100, F-250 and F-350. NADA's figure, as published by The Drive, puts the 1973 F-100's original price at $2,889. For 1974, introduced on September 21, 1973, the line added the SuperCab, an extended cab that added 22 inches to the wheelbase; Ford-Trucks.com dates the first extended cab to 1973, the calendar year of that introduction. Trim ran from Custom through Ranger to Ranger XLT, and an Explorer package was offered on the F-100, F-250 and F-350 for 1974. The 300 cubic inch six replaced the 240 six, alongside the 302 small-block V8 and the 360, 390 and 460.\n\n## The Highboy and the four-wheel-drive trucks\n\nThe F-250 4x4 of this era is the Highboy. Its divorced transfer case, mounted apart from the transmission, raised the ride height by almost 6 inches according to Ford-Trucks.com, and it used the narrower frame rail spacing of the F-350. Hagerty dates Highboy production from 1973 to 1977. As a running change during the 1977 model year Ford introduced a married transfer case attached to the transmission, and Ford-Trucks.com records the 1977 Highboy as the last time a major manufacturer used the divorced layout in 4x4 production. Neither the 390 nor the 460 was offered with four-wheel drive. Ford records show no 4x4 F-150 for 1975.\n\n## 1976 to 1979: square headlights, the 400 and the Lariat\n\nThe headlights gained a square frame for 1976. For 1977 the 400 replaced the 390, and the F-Series became the best-selling truck line in the country. For 1978 the split grille gave way to a larger single-piece grille, and the Ranger Lariat arrived as the top trim, with cloth interior trim. The 460 was offered for the last time in 1979, the final year of the generation.\n\n## Two books, two sets of numbers\n\nProduction by model is printed in the Standard Catalog of Light-Duty Ford Trucks and the Ford Pickup Truck Red Book, as compiled by FORDification.net. For the 1975 F-150 they agree once SuperCabs are counted: 80,917 regular-cab F-150s and 20,958 SuperCabs make the Red Book's 101,875. For 1977 the Standard Catalog prints 337,068 F-150s and the Red Book 367,374; for 1979, 400,399 and 439,976. No source consulted explains the difference, which is why this page gives no generation total.",
 "marketNotes": "As of December 2026 classic.com's market benchmark for a sixth-generation F-150, which it lists for 1975 to 1979, is $33,024. The page's average price, sales count and high and low sales did not load when fetched, so only the benchmark is quoted here. Individual results recorded on classic.com show the spread by originality. A 1977 F250 pickup with an automatic, which classic.com classes as original or highly original, sold for $30,800 at Mecum Houston in April 2022; the page does not say whether that figure includes buyer's premium. A custom-built 1977 F-250 Highboy offered at Mecum Dallas/Fort Worth, in a listing dated October 2026, was not sold at a high bid of $42,000; the page does not say whether buyer's premium applies, and classic.com classes its originality as custom, so it marks the modified end of the market rather than a stock benchmark. Hagerty's market writers report that a #2 condition F-150 4x4 with the 351 rose 20 percent over a year while the same truck in #3 condition rose nearly four percent, and that younger buyers make up 40 percent of the market. Hagerty's buyer's guide puts project trucks under $10,000 and names the V8 Highboy F-250 among the most expensive trucks of the generation. Neither Hagerty article carries a date on the page as fetched, so their percentages describe the market when written.",
 "whatToLookFor": "On these trucks the fourth character of the VIN gives the engine and the fifth the assembly plant, and the warranty plate gives the actual wheelbase in inches, the gross vehicle weight rating, the paint code and the axle and transmission codes. The rating is what separates an F-150 from an F-100: 6,050 lb against 5,500 lb. A SuperCab carries 22 inches more wheelbase than the equivalent regular cab. Four-wheel-drive claims have firm edges. Ford records show no 4x4 F-150 production for 1975, and neither the 390 nor the 460 was offered with four-wheel drive, so a 4x4 with either engine is not a factory combination. A Highboy has the divorced transfer case, mounted apart from the transmission, and the narrower F-350 frame rail spacing; as a running change during the 1977 model year Ford introduced a married transfer case attached to the transmission. The 1978 and 1979 trucks are told apart from earlier ones by the single-piece grille, and the Ranger Lariat is a 1978 and 1979 trim. Hagerty notes that parts specific to a low-volume trim level are the difficult ones to source. Hagerty rates the generation extremely prone to rust and singles out trucks from the northeastern United States.",
 "commonProblems": "Hagerty's buyer's guide says that as with any truck from that era, the 1973-1979 F-Series is extremely prone to rust, especially trucks from the northeastern corner of the United States. The cab corners are the repair that specialist writing returns to. A Street Trucks step-by-step on a dentside cab corner replaces only the bad metal, keeps as much factory metal as possible, uses 16 or 18 gauge sheet metal for patches and seals the inside after cleaning surface rust, with the replacement panel bought from Auto Metal Direct. Hagerty finds no particular mechanical trouble spots on the generation. The harder problem is trim: Hagerty names anything specific to a low-volume trim level as difficult to source, more so than the mechanical parts. On four-wheel-drive trucks the transfer case layout matters to parts supply, since the Highboy's divorced case gave way to a married case during 1977. No NHTSA recall or complaint data for these model years was fetched for this page, and no US shop published a repair cost that could be cited, so no dollar figure for rust or mechanical repair is given here.",
 "valueTrajectory": "Hagerty's buyer's guide records the median value of a #2 condition sixth-generation F-Series climbing 191 percent over five years, then plateauing after a strong push in 2018 and 2019. Its later market piece finds the generation ticking up again while the wider market came back down, with a #2 F-150 4x4 with the 351 up 20 percent over a year and the comparable Chevrolet K10 up nine percent but still thousands cheaper. Neither article is dated on the page. As of December 2026 classic.com's benchmark for a 1975-1979 F-150 is $33,024, against a 1975 F-150 price new of $4,002 per The Autopian. Hagerty places the V8 Highboy F-250 among the most expensive trucks of the generation and project trucks under $10,000, and notes that engine differences make for slight variations in valuation. At the modified end, a custom-built 1977 Highboy listed at Mecum Dallas/Fort Worth in October 2026 was not sold at a high bid of $42,000.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "ford-50th",
   "title": "The Understated Debut of an Icon: Celebrating 50 Years of Ford F-150",
   "url": "https://www.fromtheroad.ford.com/us/en/articles/2025/f-150-50th-anniversary",
   "publisher": "Ford Motor Company (From the Road)",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Ford's own October 2025 history by Shelby Long: F-150 launched for the 1975 model year between the F-100 and F-250; F-150 GVW 6,050 lb against F-100 5,500 lb; catalytic converters from 1975; product planning minutes approved by Henry Ford II on November 21, 1973; F-Series the best-selling truck line in the country from 1977; SuperCab availability on the F-150. No prices or production figures."
  },
  {
   "ref": "hagerty-guide",
   "title": "Your handy 1973-79 Ford F-Series buyer's guide",
   "url": "https://hagerty.com/media/?p=273579",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Undated buyer's guide: SuperCab from 1974 adding 22 inches of wheelbase; F-150 introduced 1975; square headlight frames from 1976; 1978 update; engine list including the 400 at 169 hp and the 460 at 220 hp; 390 and 460 not offered with 4x4; Highboy 1973 to 1977; trim names; Ranger Lariat 1978; rust, especially northeastern trucks; no particular mechanical trouble spots; low-volume trim parts difficult; #2 median up 191 percent over five years; project trucks under $10,000; plateau after 2018 and 2019."
  },
  {
   "ref": "hagerty-insider",
   "title": "Ford's '73-79 F-Series just won't quit",
   "url": "https://www.hagerty.com/media/?p=335283",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Undated Hagerty Insider market piece: #2 F-150 4x4 with the 351 up 20 percent over a year, #3 up nearly four percent; younger buyers 40 percent of the market; Chevrolet K10 up nine percent but thousands cheaper; generation ticking up as the wider market came down; engine differences make slight variations in value. Reader comments not used."
  },
  {
   "ref": "classic-f150",
   "title": "Ford F-150 - 6th Gen Market",
   "url": "https://www.classic.com/m/ford/f-series/6th-gen/f150",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Fetched December 2026: CMB $33,024 for the 1975 to 1979 sixth-generation F-150; average, sales count and high and low sale panels did not load. Description states the sixth generation was introduced for the 1973 model year and 1979 was its last year."
  },
  {
   "ref": "classic-mecum-houston-2022",
   "title": "Lot S73.1: 1977 Ford F250 Pickup, Mecum Houston (2022)",
   "url": "https://classic.com/a/mecum-houston-2022-Z47wLM4/lots/1977-ford-f250-pickup-pgoL2op?page=42",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Mecum Houston lot S73.1, April 2, 2022: 1977 F250 pickup, automatic, originality 'Original & Highly Original', sold for $30,800. Page does not state mileage, engine or whether the price includes buyer's premium; not stated to be a Highboy."
  },
  {
   "ref": "classic-mecum-dfw-2026",
   "title": "1977 Ford F-250 Highboy, Mecum Dallas/Fort Worth (2026)",
   "url": "https://www.classic.com/veh/1977-ford-f-250-highboy-f26hr026562-n3rOlA4/",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "medium",
   "notes": "Custom-built 1977 F-250 Highboy at Mecum Dallas/Fort Worth, listing posted October 23, 2026: not sold, $42,000 high bid; originality 'Custom'; buyer's premium not stated. Prior sales in the AI summary are not used."
  },
  {
   "ref": "thedrive-prices",
   "title": "Here's How Much the Ford F-150 Has Increased in Price Over the Decades",
   "url": "https://www.thedrive.com/news/34333/heres-how-much-the-ford-f-150-has-increased-in-price-over-the-decades",
   "publisher": "The Drive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Caleb Jacobs, June 2020: 1973 F-100 (sixth generation) original price $2,889, with original MSRPs credited to the National Automobile Dealers Association. No other 1973-1979 prices."
  },
  {
   "ref": "autopian-1975",
   "title": "The 2024 Ford F-150 Is Over $15,000 More Expensive Than The 1975 F-150, How Much Better Is It?",
   "url": "https://theautopian.com/the-2024-ford-f-150-is-way-more-expensive-than-the-1975-f-150-how-much-better-is-it",
   "publisher": "The Autopian",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Zoe Skyforest, May 2024: 1975 F-150 US price $4,002 (source of price not named); 300 cubic inch six at 120 hp; manual or automatic; payload 2,085 lb short wheelbase and 2,325 lb long wheelbase; GVWR 6,050 lb."
  },
  {
   "ref": "fordtrucks-history",
   "title": "Ford Truck History Part 4: 1973-1979",
   "url": "https://www.ford-trucks.com/?p=119366",
   "publisher": "Ford-Trucks.com",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Enthusiast-site history: F-150 GVWR 6,050 lb as the answer to emissions standards; 367,374 F-150s in 1977 (the Red Book figure); first extended cab dated 1973; Highboy ride height raised almost 6 inches by the divorced transfer case; 1977 Highboy the last divorced 4x4 from a major maker; 460 offered for the last time in 1979; F-150 best-selling truck within two years."
  },
  {
   "ref": "fordification-production",
   "title": "1973-1979 Ford F-series Production Numbers",
   "url": "https://fordification.net/tech/production-numbers.htm",
   "publisher": "FORDification.net",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Side-by-side transcription of the Standard Catalog of Light-Duty Ford Trucks 1905-2002 and the Ford Pickup Truck Red Book 1946-93. 1973 F-100: Red Book 463,241, Standard Catalog 429,664. 1975 F-150: Red Book 101,875, Standard Catalog 80,917 regular cab plus 20,958 SuperCab; no 4x4 F-150 recorded for 1975. 1977 F-150: 367,374 against 337,068. 1978 F-150: Standard Catalog 422,264 (Red Book block duplicates 1977). 1979 F-150: 439,976 against 400,399."
  },
  {
   "ref": "fordification-vin",
   "title": "1973-1979 Ford truck VIN and warranty plate decoding",
   "url": "https://fordification.net/tech/vin.htm",
   "publisher": "FORDification.net",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "VIN decoder for the generation: fourth character is the engine, fifth the assembly plant, model year by serial number range; the rating or warranty plate shows actual wheelbase in inches, gross vehicle weight rating, paint, axle and transmission codes. Used for US model-year and configuration identification."
  },
  {
   "ref": "wikipedia",
   "title": "Ford F-Series (sixth generation)",
   "url": "https://en.wikipedia.org/wiki/Ford_F-Series_(sixth_generation)",
   "publisher": "Wikipedia",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "Pointer source: F-150 for 1975 to circumvent emissions standards; SuperCab for 1974, introduced September 21, 1973; Highboy F-350 frame rail spacing and divorced transfer case; 1977 running change to a married transfer case; 1978 single-piece grille; Ranger Lariat from 1978; Explorer package 1974; engine table with 300 six at 117 hp, 302 at 130 hp, 400 at 169 hp; F-Series passed Chevrolet C/K in 1977."
  },
  {
   "ref": "ttac",
   "title": "Sixth Gen (1973-1979) Ford F-Series Trucks: Ford Takes the Leadership Position",
   "url": "https://www.thetruthaboutcars.com/cars/news-blog/sixth-gen-1973-1979-ford-f-series-trucks-ford-takes-the-leadership-position-45136036",
   "publisher": "The Truth About Cars",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "August 2026 contributor piece. Reliability set to low: every quote used here sits in the page's AI-generated summary block, so nothing rests on this source alone. States: F-150 positioned between F-100 and F-250 with a GVWR that avoided some emissions requirements; SuperCab added 22 inches of wheelbase; 351M and 400M replaced 360 and 390; F-150 the only half-ton Ford with four-wheel drive; standard disc brakes on 4x4 models and a Bicentennial Edition; 1978 grille and rectangular headlights; Ranger Lariat top trim; trim ladder. Its two annual sales figures lack a clear year and are not used."
  },
  {
   "ref": "drivingline",
   "title": "A History Of The 1973-1979 Ford F-Series, The Forgotten Classic Truck You Can Still Afford",
   "url": "https://drivingline.com/articles/a-history-of-the-1973-1979-ford-f-series-the-forgotten-classic-truck-you-can-still-afford",
   "publisher": "Drivingline",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Market framing only: describes the generation as among the most affordable old-school pickups on the market, with lower collector interest than the Chevrolet trucks. Its statement that the F-150 arrived in 1973 conflicts with Ford's own 1975 date and is not used."
  },
  {
   "ref": "streettrucks-rust",
   "title": "Preserving Classics: A Step-by-Step Guide to Simplified Dentside Rust Repair",
   "url": "https://www.streettrucksmag.com/preserving-classics-a-step-by-step-guide-to-simplified-dentside-rust-repair/",
   "publisher": "Street Trucks",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Devan Ence, February 2024: cab corner replacement on a 1973-1979 Ford truck; replace only the bad metal; 16 or 18 gauge sheet metal for patches; panel from Auto Metal Direct; inside sealed after cleaning surface rust. No costs."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "The F-150 was launched for the 1975 model year as a lightweight truck positioned between the F-100 and the F-250.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["ford-50th", "hagerty-guide", "ttac"],
   "evidence": [
    { "ref": "ford-50th", "quote": "This year we celebrate the 50th anniversary of the 1975 F-150's launch." },
    { "ref": "ford-50th", "quote": "This same model year, Ford rolled out a lightweight truck option that would fit between the F-100 and F-250." },
    { "ref": "hagerty-guide", "quote": "The introduction of the Ford F-150 in 1975 combined all three of these influences into one single vehicle design." },
    { "ref": "ttac", "quote": "The major development was the introduction of the F-150, positioned between the F-100 and F-250." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The F-150 carried a gross vehicle weight rating of 6,050 lb against 5,500 lb for the F-100.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["ford-50th", "fordtrucks-history", "autopian-1975"],
   "evidence": [
    { "ref": "ford-50th", "quote": "For reference: The F-100’s GVW stood at 5,500 pounds, whereas the F-150 clocked in at" },
    { "ref": "ford-50th", "quote": "whereas the F-150 clocked in at 6,050 pounds and had a maximum load rating" },
    { "ref": "fordtrucks-history", "quote": "Ford's answer to this problem was the F-150, with a slightly higher GVWR of 6,050 pounds" },
    { "ref": "autopian-1975", "quote": "With a gross vehicle weight rating of 6,050 pounds," }
   ]
  },
  {
   "section": "history",
   "claimText": "The F-150's higher weight rating was a response to the new emissions standards for light trucks, arriving in the same 1975 model year that Ford began fitting catalytic converters.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["ford-50th", "wikipedia", "ttac", "fordtrucks-history"],
   "evidence": [
    { "ref": "ford-50th", "quote": "Ford began adding catalytic converters to their vehicles beginning in the 1975 model year" },
    { "ref": "wikipedia", "quote": "For 1975, the F-150 was introduced; a higher-payload version of the F-100 (intended to circumvent emissions standards)," },
    { "ref": "ttac", "quote": "Its higher GVWR also allowed it to avoid certain emissions requirements at the time." },
    { "ref": "fordtrucks-history", "quote": "When the new emissions standards commenced, it affected light trucks substantially." }
   ]
  },
  {
   "section": "history",
   "claimText": "Ford's product planning minutes for the F-150 and E-150 series, reproduced in Ford's 50th anniversary history, record approval by Henry Ford II on November 21, 1973, and Ford describes the aim as the ride comfort of an F-100 with the load rating of an F-250. Single-source, from the manufacturer.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["ford-50th"],
   "evidence": [
    { "ref": "ford-50th", "quote": "Approved by Mr. Henry Ford II on November 21, 1973." },
    { "ref": "ford-50th", "quote": "team the ride comfort of an F-100 with the load rating of an F-250" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Autopian puts the 1975 F-150's US price at $4,002, and its payload at 2,085 lb on the short wheelbase and 2,325 lb on the long wheelbase; the price source is not named and the figures are single-source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["autopian-1975"],
   "evidence": [
    { "ref": "autopian-1975", "quote": "The first F-150 dropped in 1975, hitting the US market at a price of $4,002." },
    { "ref": "autopian-1975", "quote": "Back in 1975, the F-150 had a payload of 2,085 pounds in the short wheelbase configuration," },
    { "ref": "autopian-1975", "quote": "or up to 2,325 pounds in long wheelbase form." }
   ]
  },
  {
   "section": "specs",
   "claimText": "NADA's original price for the 1973 F-100, as published by The Drive, is $2,889; this is the only documented US price for the 1973 truck found in this research.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["thedrive-prices"],
   "evidence": [
    { "ref": "thedrive-prices", "quote": "1973 Ford F-100 (Sixth Generation): $2,889" },
    { "ref": "thedrive-prices", "quote": "Original MSRPs are provided by the National Automobile Dealers Association," }
   ]
  },
  {
   "section": "specs",
   "claimText": "The rated output of the 300 cubic inch six is given as 117 hp in Wikipedia's engine table and as 120 hp by The Autopian for the 1975 F-150.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["wikipedia", "autopian-1975"],
   "conflictNote": "Wikipedia's US engine table lists the 300 cubic inch six at 117 hp for 1973-1979. The Autopian states 120 hp for the 1975 F-150's 300 six. Neither source says which model year, emissions calibration or weight class its figure applies to. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "wikipedia", "quote": "117 hp (87 kW)" },
    { "ref": "autopian-1975", "quote": "It made 120 horsepower from its 4.9-liter displacement." }
   ]
  },
  {
   "section": "history",
   "claimText": "The SuperCab extended cab was added for the 1974 model year, introduced on September 21, 1973, and added 22 inches to the wheelbase; Ford-Trucks.com dates the first F-100 extended cab to 1973, the calendar year of that introduction.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "ttac", "wikipedia", "fordtrucks-history"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "In 1974, Ford added the SuperCab option, which extended the truck's wheelbase by 22 inches" },
    { "ref": "ttac", "quote": "Ford introduced the SuperCab, adding 22 inches to the wheelbase and providing substantially more interior space" },
    { "ref": "wikipedia", "quote": "For 1974 (introduced September 21, 1973), the F-Series became available in an" },
    { "ref": "fordtrucks-history", "quote": "Ford equipped the F-100 with an extended cab for the first time in 1973." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The engine range opened with the 302 small-block V8, rated at 130 hp in Wikipedia's table, and the 360, 390 and 460 V8s, with the 300 six replacing the 240 six; the 400 replaced the 390, rated at 169 hp, and the 460 was cut to 220 hp.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "wikipedia"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "a small-block V-8 (302 cu-in) and a trio of big-block V-8s (360-, 390-, and 460 cu-in)." },
    { "ref": "hagerty-guide", "quote": "The 240-cu-in six was struck from the order sheet, replaced by the 300-cu-in six," },
    { "ref": "hagerty-guide", "quote": "The following year the 390-cu-in V-8 was replaced by a 169-hp, 400-cu-in small-block," },
    { "ref": "hagerty-guide", "quote": "The 460-cu-in remained as the only available big-block, with output cut to 220 hp." },
    { "ref": "wikipedia", "quote": "169 hp (126 kW)" },
    { "ref": "wikipedia", "quote": "130 hp (97 kW)" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Neither the 390 nor the 460 V8 was offered with four-wheel drive, and Ford records show no 4x4 F-150 production for 1975.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "fordification-production"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "Neither the 390 nor the 460 engine was available with four-wheel drive." },
    { "ref": "fordification-production", "quote": "(1) Ford records do not indicate any 4x4 production of F150s" }
   ]
  },
  {
   "section": "history",
   "claimText": "The F-250 4x4 Highboy was built from 1973 to 1977 with a divorced transfer case and the narrower frame rail spacing of the F-350; Ford-Trucks.com says the divorced case raised ride height by almost 6 inches, and a running change during the 1977 model year introduced a married transfer case.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "wikipedia", "fordtrucks-history"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "a unique F-250 \"Highboy\" was manufactured from 1973 to 1977" },
    { "ref": "wikipedia", "quote": "these trucks used the narrower frame rail spacing of the F-350 and a divorced transfer case" },
    { "ref": "wikipedia", "quote": "As a running change during the 1977 model year, Ford introduced a \"married\" transfer case (attached to the transmission);" },
    { "ref": "fordtrucks-history", "quote": "known affectionately as “High Boy” due to the divorced transfer case raising the ride height by almost 6 inches" },
    { "ref": "fordtrucks-history", "quote": "The 1977 Highboy marked the last time the “divorced” configuration was used by a major manufacturer in 4×4 production." }
   ]
  },
  {
   "section": "history",
   "claimText": "For 1978 the split grille gave way to a larger single-piece grille, and the Ranger Lariat became the top trim, with cloth interior trim.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["wikipedia", "ttac", "hagerty-guide"],
   "evidence": [
    { "ref": "wikipedia", "quote": "For 1978, the split grille gave way to a larger single-piece item which no longer incorporated the" },
    { "ref": "wikipedia", "quote": "with the Ranger Lariat trim introduced in 1978 with cloth interior trim," },
    { "ref": "ttac", "quote": "The new Ranger Lariat became the top trim." },
    { "ref": "hagerty-guide", "quote": "The 1978 Ranger Lariat foretold of our future with King Ranch–grade trucks" }
   ]
  },
  {
   "section": "history",
   "claimText": "Trim levels ran from Custom through Ranger and Ranger XLT, with an Explorer package offered on the F-100, F-250 and F-350 for 1974; headlights gained a square frame for 1976.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "ttac", "wikipedia"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "Numerous trim levels were available, with the Custom Ranger, Explorer, Custom, Ranger XLT, and Ranger Lariat" },
    { "ref": "hagerty-guide", "quote": "Starting in 1976, the headlights gained a square frame." },
    { "ref": "ttac", "quote": "Trim levels expanded from the basic Custom through Ranger to the upscale Ranger XLT" },
    { "ref": "wikipedia", "quote": "For 1974, the Explorer package was offered on the F-100, F-250, and F-350" }
   ]
  },
  {
   "section": "history",
   "claimText": "The sixth generation was introduced for the 1973 model year and ended with 1979, the last year the 460 V8 was offered; from 1977 the F-Series was the best-selling truck line in the US.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-f150", "fordtrucks-history", "ford-50th", "wikipedia"],
   "evidence": [
    { "ref": "classic-f150", "quote": "The sixth-generation Ford F-Series was introduced for the 1973 model year." },
    { "ref": "classic-f150", "quote": "1979 would also be the last year for Sixth Generation production." },
    { "ref": "fordtrucks-history", "quote": "Ford offered the 460ci V8 for the last time in 1979." },
    { "ref": "ford-50th", "quote": "Starting in 1977, the F-Series became the best-selling truck line in the country" },
    { "ref": "wikipedia", "quote": "In 1977, the model line surpassed the" }
   ]
  },
  {
   "section": "production",
   "claimText": "For the 1977 model year the Standard Catalog of Light-Duty Ford Trucks gives 337,068 F-150s and the Ford Pickup Truck Red Book gives 367,374.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["fordification-production", "fordtrucks-history"],
   "conflictNote": "The Standard Catalog of Light-Duty Ford Trucks 1905-2002, as transcribed by FORDification.net, prints 337,068 F-150s for 1977. The Ford Pickup Truck Red Book 1946-93, on the same page, prints 367,374, and Ford-Trucks.com repeats 367,374 without naming a source. FORDification.net prints the same Red Book block under both 1977 and 1978, so the Red Book row quoted here is that shared block. Neither book was read directly here and no source explains the 30,306-truck difference. Not resolved by any source consulted here.",
   "computed": ["30,306"],
   "evidence": [
    { "ref": "fordification-production", "quote": "F-150 - 337,068" },
    { "ref": "fordification-production", "quote": "224,704 367,374 203,488 60,108" },
    { "ref": "fordtrucks-history", "quote": "The F-150's first year on top of the food chain, 1977, saw 367,374 units leave the factory." }
   ]
  },
  {
   "section": "production",
   "claimText": "The two reference books also disagree for 1979, where the Standard Catalog gives 400,399 F-150s and the Red Book 439,976, and for 1973, where they give 429,664 and 463,241 F-100s.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["fordification-production"],
   "conflictNote": "As transcribed side by side by FORDification.net, the Standard Catalog of Light-Duty Ford Trucks prints 400,399 F-150s for 1979 and 429,664 F-100s for 1973; the Ford Pickup Truck Red Book prints 439,976 and 463,241. The page compiles two independent books, so this is a disagreement between them, not two snapshots of one figure. Not resolved by any source consulted here.",
   "evidence": [
    { "ref": "fordification-production", "quote": "F-150 - 400,399" },
    { "ref": "fordification-production", "quote": "253,373 439,976 210,325 81,636" },
    { "ref": "fordification-production", "quote": "F100 - 429,664" },
    { "ref": "fordification-production", "quote": "463,241 198,026 62,760" },
    { "ref": "fordification-production", "quote": "These are the production numbers as printed in the Standard Catalog of Light-Duty Ford Trucks 1905-2002" }
   ]
  },
  {
   "section": "production",
   "claimText": "For 1975, the first F-150 year, the books reconcile on the F-150: 80,917 regular-cab F-150s plus 20,958 SuperCab F-150s make the Red Book's 101,875; the 1975 SuperCab count was 16,792 F-100s, 20,958 F-150s, 29,622 F-250s and 2,816 F-350s; for 1978 only the Standard Catalog's 422,264 F-150s is usable.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["fordification-production"],
   "evidence": [
    { "ref": "fordification-production", "quote": "F150 Regular Cab 80,917 (1)" },
    { "ref": "fordification-production", "quote": "84 SuperCab Pickup 16,792 20,958 29,622 2,816" },
    { "ref": "fordification-production", "quote": "228,064 101,875 177,22 44,432" },
    { "ref": "fordification-production", "quote": "F-150 - 422,264" }
   ]
  },
  {
   "section": "production",
   "claimText": "No source consulted gives a production total for the 1973-1979 generation; Hagerty says only that Ford built millions of F-Series trucks in those years, so this page gives no total.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-guide"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "Needless to say, Ford built millions of F-Series trucks between 1973 and 1979." }
   ]
  },
  {
   "section": "specs",
   "claimText": "On these trucks the fourth character of the VIN identifies the engine and the fifth the assembly plant, and the warranty plate carries the actual wheelbase in inches and the gross vehicle weight rating.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["fordification-vin"],
   "evidence": [
    { "ref": "fordification-vin", "quote": "The fourth digit of the warranty or vehicle identification number indicates basic engine identification." },
    { "ref": "fordification-vin", "quote": "The fifth digit of the warranty or vehicle identification number indicates the plant at which the vehicle was assembled." },
    { "ref": "fordification-vin", "quote": "The actual wheelbase in inches is shown on the rating or warranty plate." },
    { "ref": "fordification-vin", "quote": "The gross vehicle weight rating for the vehicle (based on minimum equipment required)." }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's market benchmark for the 1975-1979 sixth-generation F-150 is $33,024; its average and high and low sales did not load when fetched.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-f150"],
   "evidence": [
    { "ref": "classic-f150", "quote": "CMB (CLASSIC.COM Market Benchmark) $33,024" },
    { "ref": "classic-f150", "quote": "Ford F-150 - 6th Gen (1975 to 1979)" }
   ]
  },
  {
   "section": "market",
   "claimText": "A 1977 F250 pickup with an automatic, classed by classic.com as original or highly original, sold for $30,800 at Mecum Houston on April 2, 2022; the page does not say whether the figure includes buyer's premium.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-mecum-houston-2022"],
   "evidence": [
    { "ref": "classic-mecum-houston-2022", "quote": "$30,800" },
    { "ref": "classic-mecum-houston-2022", "quote": "Lot S73.1: 1977 Ford F250 Pickup" },
    { "ref": "classic-mecum-houston-2022", "quote": "Originality: Original & Highly Original" }
   ]
  },
  {
   "section": "market",
   "claimText": "A custom-built 1977 F-250 Highboy offered at Mecum Dallas/Fort Worth was listed in October 2026 and not sold at a high bid of $42,000; the page does not say whether buyer's premium applies.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-mecum-dfw-2026"],
   "evidence": [
    { "ref": "classic-mecum-dfw-2026", "quote": "$42,000" },
    { "ref": "classic-mecum-dfw-2026", "quote": "Mecum Dallas/Fort Worth (2026)" }
   ]
  },
  {
   "section": "market",
   "claimText": "Hagerty's market writers report a #2 condition F-150 4x4 with the 351 up 20 percent over a year and the same truck in #3 condition up nearly four percent, with younger buyers making up 40 percent of the market, and says engine differences make for slight variations in valuation; the article is undated on the page.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-insider"],
   "evidence": [
    { "ref": "hagerty-insider", "quote": "a similar condition F-150 4×4 with a 351-cubic inch engine is up 20 percent over the same period." },
    { "ref": "hagerty-insider", "quote": "The same F-150 in #3 condition is up nearly four percent." },
    { "ref": "hagerty-insider", "quote": "Younger buyers represent a full 40 percent of the market, while Gen X and baby boomers retain healthy shares" },
    { "ref": "hagerty-insider", "quote": "it's up nine percent for #2 and #3 conditions, though it's still thousands cheaper than the Dentside." },
    { "ref": "hagerty-insider", "quote": "engine differences make for slight variations in valuation" }
   ]
  },
  {
   "section": "market",
   "claimText": "Hagerty's buyer's guide records the median #2 condition value climbing 191 percent over five years before plateauing after 2018 and 2019, project trucks under $10,000, and the V8 Highboy F-250 among the most expensive trucks of the generation; Drivingline counts the generation among the most affordable old-school pickups.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "drivingline"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "Over the past five years, the median price of a #2 (Excellent) condition F-Series has climbed by an astonishing 191 percent," },
    { "ref": "hagerty-guide", "quote": "With project truck prices sitting at under $10,000," },
    { "ref": "hagerty-guide", "quote": "values have plateaued after a strong push in 2018 and 2019" },
    { "ref": "hagerty-guide", "quote": "In fact, the Highboy F-250 with a V-8 is one of the most expensive of the '73–79 trucks out there," },
    { "ref": "drivingline", "quote": "among the most affordable old school pickups on the market." }
   ]
  },
  {
   "section": "problems",
   "claimText": "The 1973-1979 F-Series is extremely prone to rust, especially trucks from the northeastern United States; Hagerty finds no particular mechanical trouble spots, and parts specific to low-volume trim levels are the difficult ones to source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["hagerty-guide", "streettrucks-rust"],
   "evidence": [
    { "ref": "hagerty-guide", "quote": "As with any truck from that era, the 1973–79 Ford F-Series is extremely prone to rust." },
    { "ref": "hagerty-guide", "quote": "This is especially true if the vehicle hailed from the northeastern corner of the United States," },
    { "ref": "hagerty-guide", "quote": "Mechanically, there are no particular trouble-spots to watch out for," },
    { "ref": "hagerty-guide", "quote": "Difficult-to-source parts include anything that was specific to a low-volume trim level." },
    { "ref": "streettrucks-rust", "quote": "replacing a cab corner in a ‘73-’79 Ford truck." }
   ]
  },
  {
   "section": "problems",
   "claimText": "A Street Trucks cab corner repair on a 1973-1979 Ford replaces only the bad metal, keeps as much factory metal as possible and uses 16 or 18 gauge sheet metal for patches; no cost is given.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["streettrucks-rust"],
   "evidence": [
    { "ref": "streettrucks-rust", "quote": "I only look to replace the bad metal and retain as much of the factory metal as possible." },
    { "ref": "streettrucks-rust", "quote": "I either use 16- or 18-gauge sheetmetal for all my patches." }
   ]
  }
 ]
};
