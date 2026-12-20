/**
 * Researched model draft - Pontiac Fiero (1984-1988).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seedFiero = {
 "slug": "pontiac/fiero",
 "make": "Pontiac",
 "model": "Fiero",
 "generation": null,
 "generationCode": null,
 "trim": null,
 "yearStart": 1984,
 "yearEnd": 1988,
 "bodyStyles": [
  "2-door, 2-passenger coupe, notchback roofline (Coupe, Sport Coupe, SE)",
  "2-door, 2-passenger fastback coupe (GT, from the 1986 model year)"
 ],
 "engines": [
  "2.5-liter (153 cu in) Iron Duke inline four, naturally aspirated, 92 hp and 132 lb-ft; conceptcarz gives the 1984 peaks at 4,000 rpm and 2,800 rpm",
  "2.5-liter Iron Duke inline four as listed by conceptcarz for 1987 and 1988: 98 hp at 4,800 rpm, with 132 lb-ft at 2,800 rpm (1987) and 135 lb-ft at 3,200 rpm (1988)",
  "2.8-liter (170 cu in) V6, naturally aspirated, from the 1985 model year; rated 140 hp and 170 lb-ft by Old Cars Weekly and Wikipedia, 130 hp and 160 lb-ft by Hagerty for the 1985 GT, and 135 hp and 160 lb-ft by conceptcarz for 1987 and 1988 (disputed)",
  "2.7-liter Super Duty 4, 232 hp, fitted only to the three race-day pace cars for the 1984 Indianapolis 500"
 ],
 "productionTotal": null,
 "productionNotes": "The five-year total of 370,168 Fieros is published by classic.com's model page, by conceptcarz and by the Wikipedia article (read here through the Wikiwand mirror, because the Wikipedia page itself could not be retrieved in this session). None of the three names where the figure comes from, and no General Motors or Pontiac production record, registry or reference book was reached for this page. The by-year breakdown rests on one publisher, conceptcarz: 136,840 for 1984, 76,371 for 1985, 83,974 for 1986, 44,432 for 1987 and 26,401 for 1988. 1984 is the only year a second source supports, through Hagerty's description of nearly 137,000 standard 1984 cars sold. Those five yearly figures add to 368,018, which is 2,150 short of the 370,168 total that conceptcarz itself also prints. Nothing retrieved explains the gap; it could come from calendar-year against model-year counting, from cars outside the trim tables, or from an error in either figure, and none of those is documented. For that reason productionTotal is null and the total is carried as a disputed claim. The 1986 split is the one year itemized by trim: 9,143 Coupes, 24,866 Sport Coupes, 32,305 SE Coupes and 17,660 GT Coupes, which add to the 83,974 total. For the 1984 Indy Pace Car edition, Wikipedia says approximately 2,000 were sold and Hagerty says 2000 were built. Coverage notes: US prices new are documented for 1984 (Consumer Guide, Wikipedia, conceptcarz) and for the 1985 GT (Hagerty), with only conceptcarz price ranges for 1985 through 1988. Weight and acceleration each rest on a single source (conceptcarz for weight, Old Cars Weekly for 0-60 mph). The Road & Track 1984 test reproduced by Curbside Classic is in scanned images the fetch could not read, so no figures were taken from it. The NHTSA recall record was read through CarComplaints.com's reproduction of it, because the NHTSA-sourced Justia page returned an error.",
 "notableTrims": [
  {
   "name": "1984 Coupe, Sport Coupe and SE (Iron Duke four)",
   "note": "The original car: 92 hp from the 2.5-liter four, plastic body panels, and prices that Wikipedia lists from $7,999 for the Coupe to $9,599 for the SE. It is also the model year at the center of the engine-fire record."
  },
  {
   "name": "1984 Indy Pace Car edition",
   "note": "Approximately 2,000 sold per Wikipedia (Hagerty says 2000 were built), using the production 92 hp Iron Duke. The three race-day pace cars carried a 2.7-liter Super Duty 4 at 232 hp; the replicas did not."
  },
  {
   "name": "1985 GT (2.8-liter V6)",
   "note": "The first V6 year. Hagerty gives the 1985 GT an MSRP of $11,795 and rates the V6 at 130 hp; other sources rate it higher, which is one of this page's open disputes."
  },
  {
   "name": "1986-1988 GT fastback",
   "note": "The fastback roofline arrived for 1986, sometimes called a 1986 1/2 model. conceptcarz counts 17,660 GT coupes in 1986. As of December 2026 classic.com's GT benchmark is $12,550."
  },
  {
   "name": "1988 cars, new suspension",
   "note": "The last model year brought a suspension designed for the car in place of the Citation and Chevette parts used before. conceptcarz counts 26,401 cars for that year."
  },
  {
   "name": "Formula",
   "note": "Tracked by classic.com as its own submarket; its specification is not itemized in the sources retrieved for this page. As of December 2026 classic.com's benchmark for the Formula is $15,796, the highest of the submarkets on its Fiero page."
  }
 ],
 "specs": {
  "layout": "Mid-engine two-seat coupe",
  "chassis": "Plastic exterior body panels (Consumer Guide's \"Plastic Pontiac\"); frame construction details not documented in the sources retrieved for this page",
  "engine": "2.5-liter Iron Duke inline four, all years; 2.8-liter V6 from the 1985 model year",
  "power": "Iron Duke 92 hp (1984), 98 hp at 4,800 rpm (1987-1988 per conceptcarz); V6 rated 140 hp, 130 hp or 135 hp depending on source (disputed)",
  "torque": "Iron Duke 132 lb-ft (1984), 135 lb-ft (1988 per conceptcarz); V6 170 lb-ft or 160 lb-ft depending on source (disputed)",
  "transmission": "Five-speed manual recorded on 1987 GT sales tracked by classic.com; the full transmission lineup by year is not documented in the sources retrieved for this page",
  "weight": "2,460 lb for the 1984 car, conceptcarz's figure (single source)",
  "acceleration": "0-60 mph in around 11.5 seconds for a four-cylinder car with the four-speed manual, with the V6 clipping 3 seconds from that, per Old Cars Weekly (single source)",
  "fuel_economy": "1984: EPA combined estimate of 25 mpg for the base car and 24 mpg for the Sport Coupe, per Consumer Guide",
  "suspension": "1984-1987 used Citation and Chevette components per Hagerty; a suspension designed for the car arrived for 1988",
  "price_new_1984": "$7,999 Coupe, $8,499 Sport Coupe, $9,599 SE (Wikipedia); Consumer Guide confirms $7,999 plus destination for the base car",
  "price_new_1985_gt": "$11,795 MSRP (Hagerty)",
  "price_new_1985_1988": "conceptcarz ranges: $8,490-$11,790 (1985), $8,950-$12,880 (1986), $8,300-$13,490 (1987), $9,000-$14,000 (1988)",
  "production_total": "370,168 as published by classic.com, conceptcarz and Wikipedia; conceptcarz's yearly figures add to 368,018 (disputed)",
  "indy_pace_car_edition": "Approximately 2,000 sold for 1984 (Wikipedia), Iron Duke 92 hp; race-day pace cars used a 2.7-liter Super Duty 4 at 232 hp",
  "recall": "Engine compartment fire recall 90V104000, NHTSA record dated April 23, 1990; covers parts on four-cylinder and V6 cars"
 },
 "summary": "The Fiero is Pontiac's mid-engine two-seater, sold in the US for the 1984 through 1988 model years. Its engineers sold it to General Motors management as an efficient commuter car, and the first cars carried the 2.5-liter Iron Duke four at 92 hp under plastic body panels, from a base price of $7,999. A 2.8-liter V6 arrived for 1985, the GT took a fastback roofline for 1986, and the 1988 cars got a suspension designed for the car in place of the Citation and Chevette parts used before. The car is also remembered for engine fires: Wikipedia cites a rate of one for every 508 cars sold, and the fire recall reached the NHTSA record in April 1990. classic.com, conceptcarz and Wikipedia publish a five-year total of 370,168, which conceptcarz's own yearly figures, from 136,840 in 1984 to 26,401 in 1988, do not quite add up to. As of December 2026 classic.com's market benchmark is $12,550 for a GT, $15,796 for a Formula and $5,386 for a base car.",
 "history": "## Why the Fiero exists\n\nThe Fiero began with Pontiac engineers who wanted a compact car that would reinvigorate the brand, and the team got it past General Motors management by calling it an efficient commuter car. The engine was the 2.5-liter Iron Duke four, and The Autopian records that its oil capacity was cut to three quarts to make it fit the car. Hagerty notes that the suspension used Citation and Chevette components until 1988. The body was plastic panels, enough for Consumer Guide's period nickname, the Plastic Pontiac. The Truth About Cars reports that Pontiac lost $2,000 on each Fiero it made, a single-source figure.\n\n## 1984: the Iron Duke car and the pace car\n\nWikipedia lists the 1984 Coupe at $7,999, the Sport Coupe at $8,499 and the SE at $9,599; Consumer Guide confirms the base car at $7,999 plus destination. The Iron Duke made 92 hp and 132 lb-ft. Consumer Guide's period review found that the car handled well and was aggressively priced, and that its main faults were heavy steering, with no power assist offered, a lack of brake feel and little storage space; it gives the EPA combined estimate as 25 mpg for the base car and 24 for the Sport Coupe. Road & Track's introduction and test is reproduced by Curbside Classic, whose Paul Niedermeyer reads it as a review that pulled its punches. The Fiero paced the 1984 Indianapolis 500. Hagerty records three race-day cars with a 2.7-liter Super Duty 4 at 232 hp; the Indy Pace Car edition sold to customers, approximately 2,000 per Wikipedia, used the production Iron Duke. conceptcarz puts 1984 production at 136,840, and Old Cars Weekly puts a four-speed car at around 11.5 seconds to 60 mph.\n\n## The V6 and the GT, 1985-1987\n\nThe 2.8-liter V6 arrived for 1985, and Hagerty gives the 1985 GT an MSRP of $11,795; Old Cars Weekly says the V6 clipped 3 seconds from the 0-60 mph time. conceptcarz counts 76,371 cars for 1985. What the V6 made is not settled by the sources here: Old Cars Weekly and Wikipedia rate it at 140 hp and 170 lb-ft, Hagerty at 130 hp and 160 lb-ft for the 1985 GT, and conceptcarz at 135 hp and 160 lb-ft for 1987 and 1988. The GT took the fastback roofline for 1986, sometimes called a 1986 1/2 model. conceptcarz itemizes 1986 as 9,143 Coupes, 24,866 Sport Coupes, 32,305 SE Coupes and 17,660 GT Coupes, 83,974 in all, then 44,432 cars for 1987, the year it also lists the four at 98 hp.\n\n## 1988: the suspension, and the end\n\nFor the 1988 model year the Fiero got a suspension designed for it. Hagerty describes it as ditching the Citation and Chevette parts, and Wikipedia notes that many see a resemblance to Lotus designs; eBay Motors' history says the GT benefited from the redesign through improved handling. It came as sales were falling. eBay Motors notes that sales declined steadily across the five-year run, and conceptcarz counts 26,401 cars for 1988. classic.com, conceptcarz and Wikipedia publish a total of 370,168, while conceptcarz's five yearly figures add to 368,018.\n\n## The fires\n\nWikipedia states that Fieros caught fire at a rate of one for every 508 cars sold and that Pontiac was aware of 260 fires and ten minor injuries; The Autopian gives the count as anywhere from 260 to 300. The Autopian ties the fires to the reduced oil capacity and, quoting Engine Builder, to a batch of connecting rods with poor metallurgy. When the recall came is itself disputed in the sources: The Autopian says all 1984 cars were recalled in late 1987, The Truth About Cars says all 244,000 four-cylinder cars were recalled in January 1990, and the NHTSA record for campaign 90V104000 is dated April 23, 1990.",
 "marketNotes": "As of December 2026 classic.com's Fiero page lists market benchmarks by submarket: $12,550 for the GT, $15,796 for the Formula, $9,452 for the SE, $7,074 for the Sport Coupe and $5,386 for the base model. The page as retrieved did not load its overall average, lowest sale, top sale or sales count, so no all-Fiero figure is given here. classic.com's 1987 model-year page, also as of December 2026, carries a benchmark of $13,094. Its lowest recorded sale is $6,200 for a 1987 GT five-speed in McKinney, Texas, on March 15, 2025, and its highest is $22,000 for a 1987 GT five-speed in Pasadena, California, on May 30, 2024. Other results shown on the page include $8,000 for a 1987 GT five-speed on July 26, 2025, with no location given, and $15,000 and $10,750 for two 1987 GT five-speeds on May 15, 2025, listed in Scottsdale, Arizona and Palo Alto, California. classic.com names at most a city for these sales, not an auction house or sale, and the page as retrieved does not say whether the figures include a buyer's premium, so neither is stated here. No individual auction lot page was retrieved for this research, and condition is not given for any of these results. On one model year, the recorded sales run from $6,200 to $22,000.",
 "whatToLookFor": "The first separation is engine. Every year offered the 2.5-liter Iron Duke four; the 2.8-liter V6 arrived for 1985, and Hagerty's 1985 GT is a V6 car. The roofline is the second: the GT took the fastback for 1986, so a 1985 GT has the notchback roof shared with the other trims. The third is the 1988 model year, the only one with the suspension designed for the car rather than the Citation and Chevette parts. As of December 2026 the Formula leads classic.com's submarket benchmarks. An Indy Pace Car edition is a 1984 car with the production 92 hp Iron Duke, approximately 2,000 sold per Wikipedia; the Super Duty 4 belonged only to the three race-day cars. The GM campaign kit described by the Pennock's Fiero Forum recall page included a new dipstick on every year, a new exhaust manifold, heat stove and oxygen sensor on 1984-1986 cars, replacement of the 5 exhaust-side head bolts on 1984-1987 four-cylinder engines, a larger oil filter on all four-cylinder cars, and an exhaust manifold fix and oil deflector on the V6. A permanent white label recording the recall and the installing dealer was to be affixed to each car. Fuel system retorquing and hose replacement were also authorized under the campaign.",
 "commonProblems": "The engine fires come first. The NHTSA campaign 90V104000, dated April 23, 1990, lists the contributing faults as PCV grommet oil leaks, transmission oil cooler leaks and piston connecting rod failures, along with fuel rail leaks, coolant leaks and rocker cover oil leaks, and states that an engine compartment fire can spread to the passenger compartment and injure occupants. The Autopian traces the four-cylinder fires to an oil capacity reduced to three quarts and to a batch of connecting rods with poor metallurgy. Wikipedia cites 260 fires known to Pontiac with ten minor injuries; The Autopian gives a range of 260 to 300. Hagerty describes the engine fires and recalls as attaching to the 1984 and 1985 cars, while the GM campaign document described by Pennock's Fiero Forum lists all five model years with year-specific kits. Beyond the fires, Consumer Guide's period review records heavy steering on a car with no power assist offered, a lack of brake feel and limited storage space. Old Cars Weekly also discusses overheating after coolant service, but its wording could not be quoted in this research, so no detail is given here. Repair costs for any of these were not documented in the sources retrieved.",
 "valueTrajectory": "Wikipedia lists the 1984 Coupe at $7,999 and Hagerty gives the 1985 GT an MSRP of $11,795. As of December 2026 classic.com's benchmark for a GT is $12,550 and for a base car $5,386. The Formula, at $15,796, is the highest submarket benchmark on classic.com's page; for the later years only conceptcarz's price ranges when new are available, about $9,000 to $14,000 for 1988, so no trim-level sticker comparison is made here. For a single model year, 1987, classic.com records sales between $6,200 and $22,000 from May 2024 to July 2025, with a benchmark of $13,094. What this research cannot show is direction. No dated series of past benchmarks was retrieved, so whether these figures are rising, flat or falling is not documented here, and no auction lot page was retrieved to anchor an earlier price point. The production curve is the other input: conceptcarz counts 136,840 cars in 1984 and 26,401 in 1988, the last model year.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "classic-fiero",
   "title": "Pontiac Fiero Market",
   "url": "https://www.classic.com/m/pontiac/fiero",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: submarket benchmarks GT $12,550, Formula $15,796, SE $9,452, Sport Coupe $7,074, base model $5,386. States the Fiero was built from 1984 to 1988 with a total production of 370,168 units. Overall average, lowest sale, top sale and sales count did not load."
  },
  {
   "ref": "classic-fiero-1987",
   "title": "1987 Pontiac Fiero Market",
   "url": "https://www.classic.com/m/pontiac/fiero/year-1987",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "As of December 2026: 1987 benchmark $13,094; lowest sale $6,200 for a 1987 GT 5-Speed on March 15, 2025; highest $22,000 for a 1987 GT 5-Speed on May 30, 2024; recent sales of $8,000 (July 26, 2025), $15,000 and $10,750 (May 15, 2025). Venue and buyer's premium not stated."
  },
  {
   "ref": "conceptcarz-1984",
   "title": "1984 Pontiac Fiero",
   "url": "https://www.conceptcarz.com/s9873/pontiac-fiero.aspx",
   "publisher": "conceptcarz",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1984 production of 136,840; five-year total of 370,168; 1984 price range of about $7,999 to $9,600; Iron Duke 92 hp at 4,000 rpm and 132 lb-ft at 2,800 rpm; weight 2,460 lb."
  },
  {
   "ref": "conceptcarz-1985",
   "title": "1985 Pontiac Fiero - conceptcarz.com",
   "url": "https://www.conceptcarz.com/vehicle/z394/vehicle/z1523/z33401/view/f1/f1season.aspx",
   "publisher": "conceptcarz",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1985 production of 76,371 from the page's production comparison table; 1985 price range $8,490 to $11,790. No trim split for 1985."
  },
  {
   "ref": "conceptcarz-1986",
   "title": "1986 Pontiac Fiero",
   "url": "https://www.conceptcarz.com/s1740/pontiac-fiero.aspx",
   "publisher": "conceptcarz",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1986 production table: total 83,974; Coupe 9,143, Sport Coupe 24,866, SE Coupe 32,305, GT Coupe 17,660. Price $8,950-$12,880. Lists the V6 at several outputs, including 140 hp at 5,200 rpm."
  },
  {
   "ref": "conceptcarz-1987",
   "title": "1987 Pontiac Fiero",
   "url": "https://www.conceptcarz.com/s14188/pontiac-fiero.aspx",
   "publisher": "conceptcarz",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1987 production of 44,432; price range about $8,300 to $13,490; four-cylinder 98 hp at 4,800 rpm and 132 lb-ft; V6 135 hp at 4,500 rpm and 160 lb-ft at 3,600 rpm."
  },
  {
   "ref": "conceptcarz-1988",
   "title": "1988 Pontiac Fiero",
   "url": "https://www.conceptcarz.com/s9717/pontiac-fiero.aspx",
   "publisher": "conceptcarz",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "1988 production of 26,401 (no trim split); price range about $9,000 to $14,000; four-cylinder 98 hp at 4,800 rpm and 135 lb-ft at 3,200 rpm; V6 135 hp at 4,900 rpm and 160 lb-ft."
  },
  {
   "ref": "wikiwand-fiero",
   "title": "Pontiac Fiero",
   "url": "https://www.wikiwand.com/en/articles/Fiero",
   "publisher": "Wikiwand (mirror of the English Wikipedia article)",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "Total of 370,168 over five years; about 2,000 Indy Pace Car replicas with the 92 hp Iron Duke; V6 rated 140 hp and 170 lb-ft; fastback roofline first offered on the 1986 GT (1986 1/2); 1988 suspension likened to Lotus designs; 1984 prices $7,999 Coupe, $8,499 Sport Coupe, $9,599 SE; fires at one per 508 cars sold, 260 fires and ten minor injuries. Pointer only; the Wikipedia page itself could not be retrieved."
  },
  {
   "ref": "hagerty-pacecar",
   "title": "Pontiac's 1984 Indy pace car Fiero was the mid-engine firecracker we never got",
   "url": "https://hagerty.com/media/?p=56234",
   "publisher": "Hagerty Media",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial article (not a valuation page): about 2,000 Indy Pace Car edition Fieros built in 1984 against nearly 137,000 standard models sold; three race-day pace cars with a 2.7-liter Super Duty 4 at 232 hp."
  },
  {
   "ref": "hagerty-fps-1985gt",
   "title": "Final Parking Space: 1985 Pontiac Fiero GT",
   "url": "https://hagerty.com/media/?p=380753",
   "publisher": "Hagerty Media (Murilee Martin)",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "1985 Fiero GT MSRP $11,795; V6 rated at 130 hp and 160 lb-ft; 1988 suspension replaced Citation and Chevette parts; engine fires and recalls associated with the 1984 and 1985 cars."
  },
  {
   "ref": "ttac-formula",
   "title": "Rare Rides: A Completely Stock 1988 Pontiac Fiero Formula (Part I)",
   "url": "https://www.thetruthaboutcars.com/2020/10/rare-rides-a-completely-stock-1988-pontiac-fiero-formula-part-i/?print=1",
   "publisher": "The Truth About Cars (Corey Lewis)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Origin of the project with Pontiac engineers, sold to management as an efficient commuter car; Pontiac lost $2,000 per car; recall of all 244,000 four-cylinder Fieros in January 1990."
  },
  {
   "ref": "autopian-fires",
   "title": "How A Rare Flaw Literally Burned The Reputation Of The Pontiac Fiero",
   "url": "https://www.theautopian.com/how-a-rare-flaw-literally-burned-the-reputation-of-the-pontiac-fiero/",
   "publisher": "The Autopian",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Fire causes: Iron Duke oil capacity cut to three quarts to fit the car, a batch of connecting rods with poor metallurgy (quoting Engine Builder); 260 to 300 fires; recall of all 1984 models in late 1987; over 100,000 built in the first year."
  },
  {
   "ref": "carcomplaints-90v104000",
   "title": "Pontiac Recall: Engine (90V104000)",
   "url": "https://carcomplaints.com/Pontiac/Fiero/1985/recalls/engine-90v104000.shtml",
   "publisher": "CarComplaints.com (reproducing the NHTSA recall record)",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "NHTSA campaign 90V104000 dated April 23, 1990: PCV grommet oil leaks, transmission oil cooler leaks, connecting rod failures, fuel rail, coolant and rocker cover leaks; engine compartment fire can spread to the passenger compartment; 102,162 vehicles on this record."
  },
  {
   "ref": "fiero-nl-recall",
   "title": "Do You Recall?",
   "url": "https://www.fiero.nl/ogre/recall.htm",
   "publisher": "Pennock's Fiero Forum",
   "sourceType": "club-forum",
   "reliability": "low",
   "notes": "Owner-club summary of GM document 88-C-23 dated 06/90: all 1984-1988 Pontiac-plant cars; year-specific kits (dipstick, exhaust manifold, heat stove, five exhaust-side head bolts on 1984-1987 fours, larger oil filter), V6 exhaust manifold fix and oil deflector, white recall label."
  },
  {
   "ref": "oldcars-four-cyl",
   "title": "A look at the four-cylinder Fiero",
   "url": "https://www.oldcarsweekly.com/features/a-look-at-the-four-cylinder-fiero",
   "publisher": "Old Cars Weekly (Bryan Raab Davis)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Four-cylinder 92 hp and 132 lb-ft; V6 140 hp and 170 lb-ft from 1985; 0-60 mph in around 11.5 seconds with the four-speed manual, V6 clipping 3 seconds; discusses fire causes and coolant-service overheating in wording not quoted here."
  },
  {
   "ref": "consumerguide-1984",
   "title": "Review Flashback: 1984 Pontiac Fiero",
   "url": "https://blog.consumerguide.com/review-flashback-1984-pontiac-fiero/",
   "publisher": "Consumer Guide Automotive",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Consumer Guide's period review of the 1984 car: base car $7,999 plus destination; handled well and aggressively priced; heavy steering with no power assist offered, lack of brake feel, storage space; EPA combined 25 mpg base and 24 Sport Coupe; Plastic Pontiac nickname."
  },
  {
   "ref": "curbside-rt-1984",
   "title": "R&T Vintage Introduction and Review: 1984 Pontiac Fiero",
   "url": "https://curbsideclassic.com/vintage-reviews/rt-vintage-introduction-and-review-1984-pontiac-fiero-early-enthusiasm-but-i-sense-some-equivocating",
   "publisher": "Curbside Classic (Paul Niedermeyer)",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Reproduces Road & Track's 1984 introduction and test as scanned images; the commentary reads the review as equivocal. No R&T figures were legible to the fetch."
  },
  {
   "ref": "ebay-killed",
   "title": "What Killed Pontiac's Sports Car Just When It Was Getting Good?",
   "url": "https://www.ebay.com/motors/blog/what-killed-the-pontiac-fiero-just-when-it-was-getting-good",
   "publisher": "eBay Motors Blog (Jim Travers)",
   "sourceType": "journalism",
   "reliability": "low",
   "notes": "Fiero GT benefited from a redesigned suspension for improved handling; sales declined steadily across the five-year run. No figures."
  }
 ],
 "claims": [
  {
   "section": "production",
   "claimText": "classic.com, conceptcarz and Wikipedia each publish a five-year total of 370,168 Fieros, none naming its origin, but conceptcarz's own yearly figures of 136,840, 76,371, 83,974, 44,432 and 26,401 add to 368,018, which is 2,150 fewer.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "classic-fiero",
    "conceptcarz-1984",
    "wikiwand-fiero",
    "conceptcarz-1985",
    "conceptcarz-1986",
    "conceptcarz-1987",
    "conceptcarz-1988"
   ],
   "computed": [
    "368,018",
    "2,150"
   ],
   "conflictNote": "classic.com, conceptcarz and Wikipedia state a total of 370,168, and none of them names where the figure comes from. conceptcarz's yearly figures (136,840 for 1984, 76,371 for 1985, 83,974 for 1986, 44,432 for 1987, 26,401 for 1988) sum to 368,018, a difference of 2,150. Whether the gap reflects calendar-year against model-year counting or an error in either figure is not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "classic-fiero",
     "quote": "built from 1984 to 1988 with a total production of 370,168 units"
    },
    {
     "ref": "conceptcarz-1984",
     "quote": "Pontiac produced 370,168 examples of the Fiero from 1984 to 1988."
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "A total of 370,168 Fieros were manufactured over five years' production"
    },
    {
     "ref": "conceptcarz-1984",
     "quote": "Pontiac produced 136,840 examples of the Fiero in 1984."
    },
    {
     "ref": "conceptcarz-1985",
     "quote": "76,371"
    },
    {
     "ref": "conceptcarz-1986",
     "quote": "Total 1986 Fiero production : | 83,974"
    },
    {
     "ref": "conceptcarz-1987",
     "quote": "Pontiac produced 44,432 examples of the Fiero in 1987."
    },
    {
     "ref": "conceptcarz-1988",
     "quote": "Total 1988 Fiero production : | 26,401"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "conceptcarz gives 1984 production as 136,840, and Hagerty describes nearly 137,000 standard 1984 models sold, so the two agree on the first year.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1984",
    "hagerty-pacecar"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1984",
     "quote": "Pontiac produced 136,840 examples of the Fiero in 1984."
    },
    {
     "ref": "hagerty-pacecar",
     "quote": "Only 2000 Indy Pace Car edition Fieros were built in 1984, a tiny fraction of the nearly 137,000 standard models sold"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "conceptcarz itemizes 1986 production as 9,143 Coupes, 24,866 Sport Coupes, 32,305 SE Coupes and 17,660 GT Coupes, 83,974 in total; no second source for the 1986 split was found.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1986"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1986",
     "quote": "Total 1986 Fiero production : | 83,974"
    },
    {
     "ref": "conceptcarz-1986",
     "quote": "Coupe 2 dr. 2 P : | 9,143"
    },
    {
     "ref": "conceptcarz-1986",
     "quote": "Sport Coupe 2 dr. 2 P : | 24,866"
    },
    {
     "ref": "conceptcarz-1986",
     "quote": "SE Coupe 2 dr. 2 P : | 32,305"
    },
    {
     "ref": "conceptcarz-1986",
     "quote": "GT Coupe 2 dr. 2 P : | 17,660"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "conceptcarz gives 1987 production as 44,432 and 1988 production as 26,401; these are single-publisher figures with no trim split for either year.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1987",
    "conceptcarz-1988"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1987",
     "quote": "Pontiac produced 44,432 examples of the Fiero in 1987."
    },
    {
     "ref": "conceptcarz-1988",
     "quote": "Total 1988 Fiero production : | 26,401"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "conceptcarz gives 1985 production as 76,371 and a 1985 price range of $8,490 to $11,790; no trim split or second source for 1985 was retrieved.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1985"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1985",
     "quote": "76,371"
    },
    {
     "ref": "conceptcarz-1985",
     "quote": "1985 Pontiac Fiero Price Range: $8,490 - $11,790"
    }
   ]
  },
  {
   "section": "production",
   "claimText": "Approximately 2,000 Indy Pace Car edition Fieros were sold for 1984 per Wikipedia, which Hagerty gives as 2000 built, using the production 92 hp Iron Duke four.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-pacecar",
    "wikiwand-fiero"
   ],
   "evidence": [
    {
     "ref": "hagerty-pacecar",
     "quote": "Only 2000 Indy Pace Car edition Fieros were built in 1984, a tiny fraction of the nearly 137,000 standard models sold"
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "Approximately 2,000 of these vehicles were sold."
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "2.5 L (153 cu in) 92 hp (69 kW) Iron Duke engine"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Three Fieros were built as race-day pace cars for the 1984 Indianapolis 500, each with a 2.7-liter Super Duty 4 engine producing 232 hp; this rests on one Hagerty article.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-pacecar"
   ],
   "evidence": [
    {
     "ref": "hagerty-pacecar",
     "quote": "Three Indy pace cars Fieros were built for race-day duty, each with a 2.7-liter Super Duty 4 engine producing 232 hp."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1984 Iron Duke four is rated at 92 hp and 132 lb-ft, with conceptcarz giving the peaks at 4,000 rpm and 2,800 rpm.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1984",
    "oldcars-four-cyl"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1984",
     "quote": "with 92 BHP (67.712 KW) @ 4000 RPM and 132 Ft-Lbs (179 NM) @ 2800 RPM"
    },
    {
     "ref": "oldcars-four-cyl",
     "quote": "92 hp and 132 lb.-ft. of torque."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "conceptcarz lists the four-cylinder at 98 hp at 4,800 rpm for 1987 and 1988, with 132 lb-ft for 1987 and 135 lb-ft at 3,200 rpm for 1988; both pages are from one publisher.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1987",
    "conceptcarz-1988"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1987",
     "quote": "98 HP (72.128 KW) @ 4800 RPM"
    },
    {
     "ref": "conceptcarz-1987",
     "quote": "132 Ft-Lbs (179 NM) @ 2800 RPM"
    },
    {
     "ref": "conceptcarz-1988",
     "quote": "135 Ft-Lbs (183 NM) @ 3200 RPM"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "conceptcarz lists the 1984 Fiero's weight as 2,460 lb; this is a single-source figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1984"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1984",
     "quote": "Weight : | 2460 lbs | 1115.837 kg"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Old Cars Weekly puts a four-cylinder Fiero with the four-speed manual at around 11.5 seconds to 60 mph, slightly slower with the automatic, and says the V6 clipped 3 seconds from the 0-60 mph sprint; this is a single source.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "oldcars-four-cyl"
   ],
   "evidence": [
    {
     "ref": "oldcars-four-cyl",
     "quote": "With a four-speed manual, a Fiero would hit 60 mph in around 11.5 seconds while cars with the “auto-box” lost a tick or so."
    },
    {
     "ref": "oldcars-four-cyl",
     "quote": "clipped 3 seconds of the 0-60-mph sprint"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The output of the 2.8-liter V6 offered from 1985 differs by source: 140 hp and 170 lb-ft (Old Cars Weekly, Wikipedia), 130 hp and 160 lb-ft for the 1985 GT (Hagerty), and 135 hp and 160 lb-ft for 1987 and 1988 (conceptcarz).",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "oldcars-four-cyl",
    "wikiwand-fiero",
    "hagerty-fps-1985gt",
    "conceptcarz-1987",
    "conceptcarz-1988"
   ],
   "conflictNote": "Old Cars Weekly and Wikipedia give 140 hp and 170 lb-ft. Hagerty gives 130 hp and 160 lb-ft for the 1985 GT. conceptcarz gives 135 hp and 160 lb-ft for 1987 and 1988, with the power peak at 4,500 rpm on its 1987 page and 4,900 rpm on its 1988 page, and also lists 140 hp at 5,200 rpm on its 1986 page. Whether these are different years, different ratings or errors is not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "oldcars-four-cyl",
     "quote": "140 hp and 170 lb.-ft. of torque."
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "A 2.8 L (170 cu in) V6 engine rated at 140 hp (100 kW) and 170 lb⋅ft (230 N⋅m) was put into the car"
    },
    {
     "ref": "hagerty-fps-1985gt",
     "quote": "It was rated at 130 horsepower and 160 pound-feet, and it resulted in a respectably quick car."
    },
    {
     "ref": "conceptcarz-1987",
     "quote": "160 Ft-Lbs (217 NM) @ 3600 RPM"
    },
    {
     "ref": "conceptcarz-1988",
     "quote": "135 BHP (99.36 KW) @ 4900 RPM"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "The 1984 base Coupe started at $7,999, with the Sport Coupe at $8,499 and the SE at $9,599; Consumer Guide confirms the base price as $7,999 plus destination, and conceptcarz gives a 1984 range of about $7,999 to $9,600.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "wikiwand-fiero",
    "consumerguide-1984",
    "conceptcarz-1984"
   ],
   "evidence": [
    {
     "ref": "wikiwand-fiero",
     "quote": "The starting price for the Fiero Coupe was $7,999."
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "The starting price was $8,499"
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "starting at $9,599"
    },
    {
     "ref": "consumerguide-1984",
     "quote": "the base car, available for $7999 plus destination"
    },
    {
     "ref": "conceptcarz-1984",
     "quote": "The 1984 Pontiac Fiero cost approximately $7,999 to $9,600 (USD) when new."
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "Hagerty gives the MSRP of the 1985 Fiero GT as $11,795; this is a single-source figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "hagerty-fps-1985gt"
   ],
   "evidence": [
    {
     "ref": "hagerty-fps-1985gt",
     "quote": "The MSRP for the 1985 Fiero GT was $11,795, or $34,481 in today’s money"
    }
   ]
  },
  {
   "section": "specs",
   "claimText": "conceptcarz gives price ranges when new of $8,950 to $12,880 for 1986, about $8,300 to $13,490 for 1987 and about $9,000 to $14,000 for 1988; no second source for these years was retrieved.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "conceptcarz-1986",
    "conceptcarz-1987",
    "conceptcarz-1988"
   ],
   "evidence": [
    {
     "ref": "conceptcarz-1986",
     "quote": "$8,950-$12,880"
    },
    {
     "ref": "conceptcarz-1987",
     "quote": "The 1987 Pontiac Fiero cost approximately $8,300 to $13,490 (USD) when new."
    },
    {
     "ref": "conceptcarz-1988",
     "quote": "The 1988 Pontiac Fiero cost approximately $9,000 to $14,000 (USD) when new."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "The fastback roofline was first offered on the 1986 GT, sometimes called a 1986 1/2 model, and conceptcarz counts 17,660 GT coupes for 1986.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikiwand-fiero",
    "conceptcarz-1986"
   ],
   "evidence": [
    {
     "ref": "wikiwand-fiero",
     "quote": "This was the first time the fastback roofline was offered, sometimes referred to as a \"1986½\" model"
    },
    {
     "ref": "conceptcarz-1986",
     "quote": "GT Coupe 2 dr. 2 P : | 17,660"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "For the 1988 model year the Fiero received a new suspension designed for the car, replacing Citation and Chevette components, and the GT gained improved handling from it; sales declined across the five-year run.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": [
    "hagerty-fps-1985gt",
    "wikiwand-fiero",
    "ebay-killed"
   ],
   "evidence": [
    {
     "ref": "hagerty-fps-1985gt",
     "quote": "For the 1988 model year, the Fiero got a bespoke new suspension that ditched the Citation and Chevette stuff"
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "The 1988 Fiero brought a new suspension design, thought by many to have a striking resemblance to those designed by Lotus"
    },
    {
     "ref": "ebay-killed",
     "quote": "the Pontiac Fiero GT benefitted from a redesigned suspension for improved handling"
    },
    {
     "ref": "ebay-killed",
     "quote": "sales steadily declined during its five-year run"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Pontiac engineers wanted a compact car to reinvigorate the brand and sold the Fiero to management as an efficient commuter car; The Truth About Cars reports that Pontiac lost $2,000 on each one, a single-source figure.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "ttac-formula"
   ],
   "evidence": [
    {
     "ref": "ttac-formula",
     "quote": "its engineers wanted to build a compact vehicle which would reinvigorate the Pontiac brand"
    },
    {
     "ref": "ttac-formula",
     "quote": "the Fiero team sold it to management by calling it an efficient commuter car"
    },
    {
     "ref": "ttac-formula",
     "quote": "Each time they made a Fiero, Pontiac lost $2,000."
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Consumer Guide's period review found the 1984 Fiero, the Plastic Pontiac, handled well and was aggressively priced, faulted its heavy steering with no power assist offered, its lack of brake feel and its storage space, and gave an EPA combined estimate of 25 mpg falling to 24 for the Sport Coupe.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "consumerguide-1984"
   ],
   "evidence": [
    {
     "ref": "consumerguide-1984",
     "quote": "The \"Plastic Pontiac\" handled well, and was very aggressively priced."
    },
    {
     "ref": "consumerguide-1984",
     "quote": "Primary complaints centered on the car's heavy steering (power assist was not offered) and a lack of brake feel."
    },
    {
     "ref": "consumerguide-1984",
     "quote": "dropping from an EPA-estimated 25 mpg combined to 24"
    }
   ]
  },
  {
   "section": "history",
   "claimText": "Road & Track's 1984 introduction and test of the Fiero is reproduced by Curbside Classic, whose Paul Niedermeyer reads the magazine's verdict as having pulled its punches.",
   "confidence": "low",
   "status": "verified",
   "sourceRefs": [
    "curbside-rt-1984"
   ],
   "evidence": [
    {
     "ref": "curbside-rt-1984",
     "quote": "Once again they pulled their punches."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "Wikipedia states Fieros caught fire at a rate of one for every 508 cars sold and that Pontiac was aware of 260 fires with ten minor injuries; The Autopian gives the count as 260 to 300.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "wikiwand-fiero",
    "autopian-fires"
   ],
   "evidence": [
    {
     "ref": "wikiwand-fiero",
     "quote": "Fieros were catching fire at the rate of one for every 508 cars sold"
    },
    {
     "ref": "wikiwand-fiero",
     "quote": "Pontiac is aware of 260 fires attributable to the condition, along with ten reported minor injuries."
    },
    {
     "ref": "autopian-fires",
     "quote": "the number of Fiero engine fires has been listed as anywhere from 260 to 300 incidents."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "The Autopian ties the four-cylinder fires to an oil capacity reduced to three quarts to fit the Iron Duke into the car and to a batch of connecting rods with poor metallurgy, and Hagerty associates the fires and recalls with the 1984 and 1985 cars.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "autopian-fires",
    "hagerty-fps-1985gt"
   ],
   "evidence": [
    {
     "ref": "autopian-fires",
     "quote": "decreasing the capacity to a mere three quarts in the name of making the Duke fit into the Fiero"
    },
    {
     "ref": "autopian-fires",
     "quote": "bad patch of connecting rods (due to poor metallurgy) made it past quality control"
    },
    {
     "ref": "hagerty-fps-1985gt",
     "quote": "the widely publicized engine fires and recalls of the 1984 and 1985 cars"
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "The date and scope of the fire recall differ by source: The Autopian says all 1984 models were recalled in late 1987, The Truth About Cars says all 244,000 four-cylinder Fieros were recalled in January 1990, and the NHTSA record for campaign 90V104000 is dated April 23, 1990 and lists 102,162 vehicles.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": [
    "autopian-fires",
    "ttac-formula",
    "carcomplaints-90v104000",
    "fiero-nl-recall"
   ],
   "conflictNote": "The Autopian dates a recall of all 1984 models to late 1987. The Truth About Cars says all 244,000 four-cylinder cars were recalled in January 1990. The NHTSA record reproduced by CarComplaints.com dates campaign 90V104000 to April 23, 1990 and lists 102,162 vehicles on the record viewed, and the owner-club page cites a GM document dated June 1990. Whether there was an earlier 1987 campaign, and how the 244,000 and 102,162 figures relate, is not resolved by any source consulted here.",
   "evidence": [
    {
     "ref": "autopian-fires",
     "quote": "Pontiac was forced to recall all 1984 models in late 1987."
    },
    {
     "ref": "ttac-formula",
     "quote": "The company did recall all 244,000 four-cylinder Fieros, but not until January of 1990."
    },
    {
     "ref": "carcomplaints-90v104000",
     "quote": "Date Announced APR 23, 1990"
    },
    {
     "ref": "carcomplaints-90v104000",
     "quote": "Vehicles Affected 102,162"
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "It is based on GM Document # 88-C-23 Date 06/90."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "NHTSA campaign 90V104000 lists PCV grommet oil leaks, transmission oil cooler leaks and piston connecting rod failures among the causes and states that an engine compartment fire can spread to the passenger compartment; the GM campaign covered all 1984-1988 cars with year-specific kits, including replacement of the 5 exhaust-side head bolts on 1984-1987 fours and a V6 oil deflector.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "carcomplaints-90v104000",
    "fiero-nl-recall"
   ],
   "evidence": [
    {
     "ref": "carcomplaints-90v104000",
     "quote": "PCV grommet oil leaks, transmission oil cooler leaks, piston connecting rod failures"
    },
    {
     "ref": "carcomplaints-90v104000",
     "quote": "An engine compartment fire can spread to the passenger compartment and injure occupants."
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "The 4 cylinder head bolt problem is part of the recall but only covers the 5 exhaust side bolts on 84-87 motors."
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "There is one recall for the V6 to fix exhaust manifold problems and add an oil deflector."
    }
   ]
  },
  {
   "section": "problems",
   "claimText": "The recall kits added a new dipstick on every year, a new exhaust manifold, heat stove and oxygen sensor on 1984-1986 cars and a larger oil filter on all four-cylinder cars; fuel system retorquing, fittings or hose replacement were authorized, and a permanent white label recording the recall and installing dealer was to be affixed to each car.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "fiero-nl-recall",
    "carcomplaints-90v104000"
   ],
   "evidence": [
    {
     "ref": "fiero-nl-recall",
     "quote": "New exhaust manifold, heat stove, New dipstick, 5 head bolts, exhaust manifold shield (between manifold and block),"
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "new O2 sensor, heat reflective tape for wires,"
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "Additionally there is an increase in oil filter size for all 4 cyl."
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "Repairs to fuel system including retorque, new fittings, or hose replacements are authorized."
    },
    {
     "ref": "fiero-nl-recall",
     "quote": "A permanent white label with the recall and installing dealer information is to be affixed to the car."
    },
    {
     "ref": "carcomplaints-90v104000",
     "quote": "Correct or install new components to prevent unreasonable fire risk."
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's market benchmarks for the Fiero by submarket are $12,550 for the GT, $15,796 for the Formula, $9,452 for the SE, $7,074 for the Sport Coupe and $5,386 for the base model.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-fiero"
   ],
   "evidence": [
    {
     "ref": "classic-fiero",
     "quote": "11 for sale CMB (CLASSIC.COM Market Benchmark) $12,550"
    },
    {
     "ref": "classic-fiero",
     "quote": "2 for sale CMB (CLASSIC.COM Market Benchmark) $15,796"
    },
    {
     "ref": "classic-fiero",
     "quote": "5 for sale CMB (CLASSIC.COM Market Benchmark) $9,452"
    },
    {
     "ref": "classic-fiero",
     "quote": "0 for sale CMB (CLASSIC.COM Market Benchmark) $7,074"
    },
    {
     "ref": "classic-fiero",
     "quote": "0 for sale CMB (CLASSIC.COM Market Benchmark) $5,386"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's 1987 Fiero benchmark is $13,094, with a lowest recorded sale of $6,200 for a 1987 GT five-speed on March 15, 2025 and a highest of $22,000 for a 1987 GT five-speed on May 30, 2024; the page does not name the venue or say whether a buyer's premium is included.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-fiero-1987"
   ],
   "evidence": [
    {
     "ref": "classic-fiero-1987",
     "quote": "CMB $13,094"
    },
    {
     "ref": "classic-fiero-1987",
     "quote": "$6,200"
    },
    {
     "ref": "classic-fiero-1987",
     "quote": "$22,000"
    },
    {
     "ref": "classic-fiero-1987",
     "quote": "1987 Pontiac Fiero GT 5-Speed"
    }
   ]
  },
  {
   "section": "market",
   "claimText": "Sold 1987 Fiero results shown on classic.com's 1987 page include $8,000 for a GT five-speed on July 26, 2025 with no location given, and $15,000 and $10,750 for two GT five-speeds on May 15, 2025, listed in Scottsdale, Arizona and Palo Alto, California.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": [
    "classic-fiero-1987"
   ],
   "evidence": [
    {
     "ref": "classic-fiero-1987",
     "quote": "$8,000"
    },
    {
     "ref": "classic-fiero-1987",
     "quote": "$15,000"
    },
    {
     "ref": "classic-fiero-1987",
     "quote": "$10,750"
    }
   ]
  }
 ]
};
