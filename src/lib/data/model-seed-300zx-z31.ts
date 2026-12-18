/**
 * Researched model draft - Nissan 300ZX, Z31 (US model years 1984-1989).
 * Cross-checked across independent sources; seeded as status='draft' for review.
 */
export const seed300zxZ31 = {
 "slug": "nissan/300zx-z31",
 "make": "Nissan",
 "model": "300ZX",
 "generation": "Z31",
 "generationCode": "Z31",
 "trim": null,
 "yearStart": 1984,
 "yearEnd": 1989,
 "bodyStyles": [
  "2-door two-seat hatchback coupe, fixed roof or lift-off glass T-tops",
  "2-door 2+2 hatchback coupe"
 ],
 "engines": [
  "VG30E V6 of the VG30 family, naturally aspirated, overhead cam, 160 hp for 1984-1987 and 165 hp for 1988-1989 in US specification",
  "2,960 cc VG30ET V6, turbocharged, overhead cam, 200 hp at 5,200 rpm and 227 lb-ft at 3,600 rpm for 1984-1987; 205 hp for 1988-1989 with a low-inertia T25 turbocharger and 8.3:1 compression"
 ],
 "productionTotal": null,
 "productionNotes": "No production total for the Z31 is given because only one source consulted states one. Curbside Classic says almost 330,000 were built between late 1983 and 1989; no Nissan document or registry figure was found to confirm it, and it covers all markets, not the US alone. For the US, the Eighties Cars site gives 75,351 cars produced for the US market for the 1984 model year, of which 5,148 were 50th Anniversary Editions, and Wikipedia states that over 70,000 were sold in North America in 1985 alone. No other US model-year count was found. The limited editions are better documented. Nissan's US newsroom states that 5,148 50th Anniversary Editions were built for the US market and 300 for Canada, and Wikipedia gives the same figures; Classic Motorsports and Grassroots Motorsports round it to roughly 5,000. Classic Motorsports also reports that some dealers added the anniversary badges to regular cars, so a count of badged cars would overstate the real number. For the 1988 Shiro Special, Wikipedia, Sports Car Market and RM Sotheby's all give 1,002 for the US market, and Wikipedia dates the run to January through March 1988. These agree, and no source found disputes either limited-edition count. US prices come from period and secondary sources rather than a Nissan price sheet: Eighties Cars for 1984, three undated Morning Call newspaper reviews for the Turbo in the following years, and Sports Car Market for 1988. No naturally aspirated price after 1984 and no 1989 price was found. Not covered here: NHTSA recall and complaint records and EPA fuel economy ratings for these model years, because the EPA page did not load and no NHTSA page was retrieved. The Car and Driver 0-60 mph figure is cited secondhand through Eighties Cars, not from the magazine's own archive, and Wikipedia was read through the Wikiwand mirror.",
 "notableTrims": [
  {
   "name": "300ZX (VG30E, naturally aspirated)",
   "note": "The base car, 160 hp through 1987 and 165 hp for 1988 and 1989, offered as a two-seater and as a 2+2. classic.com's market benchmark for the naturally aspirated car is $12,838 as of December 2026."
  },
  {
   "name": "300ZX Turbo (VG30ET)",
   "note": "200 hp and 227 lb-ft, 205 hp from 1988, with an in-cabin adjustable shock option. classic.com's Turbo benchmark is $15,805 as of December 2026."
  },
  {
   "name": "1984 50th Anniversary Edition",
   "note": "A Turbo built to mark Nissan's founding in December 1933: flares and skirts, black and gray paint with gold trim, gold-accented turbine-style wheels, embroidered leather and an electronically controlled sport suspension. Nissan counts 5,148 for the US. classic.com benchmark $27,094 as of December 2026."
  },
  {
   "name": "1986 update",
   "note": "Wider look with flared fenders and side skirts, carrying most of the anniversary car's cosmetic items onto the regular car. The Morning Call quoted a 1986 Turbo base price of $21,099."
  },
  {
   "name": "1987-1989 restyle",
   "note": "The larger restyle: more aerodynamic bumpers and fog lamps in the front air dam. The 1988 and 1989 cars add 5 hp to both engines."
  },
  {
   "name": "1988 Shiro Special",
   "note": "Pearl white Turbo with Recaro seats, traditional gauges, a stiffened suspension and a limited-slip differential, 1,002 built for the US. Stickered at $25,349 per Sports Car Market; classic.com benchmark $22,579 as of December 2026."
  }
 ],
 "specs": {
  "layout": "Front engine, rear-wheel drive, hatchback coupe",
  "chassis": "Steel unibody based on the chassis of the 280ZX, two-seat and 2+2 versions",
  "engine": "VG30E naturally aspirated V6; 2,960 cc VG30ET turbocharged V6, overhead cam",
  "power": "VG30E 160 hp and VG30ET 200 hp at 5,200 rpm (1984-1987); 165 hp and 205 hp (1988-1989)",
  "torque": "227 lb-ft at 3,600 rpm for the VG30ET per Nissan USA and The Morning Call; 173 lb-ft for the 1984 naturally aspirated car per Classic Motorsports (single source)",
  "transmission": "Five-speed manual or optional four-speed automatic",
  "weight": "2,921 lb in a 1984 specification block (Classic Motorsports); about 3,000 lb (Curbside Classic, 2010); 3,267 lb for a 1986 Turbo and 3,265 lb for a 1987 Turbo (The Morning Call)",
  "acceleration": "0-60 mph in 7.3 seconds for a Turbo with the four-speed automatic, Car and Driver as cited by Eighties Cars; Curbside Classic gives 7.3 seconds for an '85 Turbo and 8.7 seconds for an '87 2+2",
  "drag_coefficient": "Disputed: 0.30 per Wikipedia, 0.31 per Nissan USA's heritage release",
  "turbocharger_1988": "Low-inertia T25 turbocharger with 8.3:1 compression for 1988-1989",
  "suspension_turbo": "In-cabin adjustable shocks on Turbo cars; electronically controlled sport suspension on the 50th Anniversary Edition; stiffened suspension and limited-slip differential on the Shiro Special",
  "us_model_years": "1984 through 1989; on sale in the US from October 1983",
  "us_price_1984": "$15,800 base and $18,200 Turbo; 50th Anniversary Edition $26,000 (Eighties Cars, single source)",
  "us_price_turbo_later": "Turbo base $19,699 (undated review of a car described as virtually the same as the 1984), $21,099 (1986) and $22,699 (1987) per The Morning Call; about $21,399 for 1988 and $25,349 for the Shiro Special per Sports Car Market",
  "designer": "Kazumasu Takagi and his team, per Wikipedia"
 },
 "summary": "The Z31 300ZX was the third-generation Z car, sold in the US for the 1984 through 1989 model years after going on sale in October 1983. It sat on a chassis based on the 280ZX's but introduced Nissan's VG30 V6, as the naturally aspirated VG30E at 160 hp and as the turbocharged VG30ET at 200 hp and 227 lb-ft, with both engines gaining 5 hp for 1988. Two limited editions bracket the run: the 1984 50th Anniversary Edition, of which Nissan says 5,148 were built for the US, and the pearl white 1988 Shiro Special, 1,002 for the US. The body was updated for 1986 with flared fenders and side skirts and restyled again for 1987 with new bumpers and fog lamps in the front air dam. Undated Morning Call reviews put a Turbo's base price at $19,699 for a car described as virtually the same as the 1984 model and $22,699 for 1987. As of December 2026 classic.com's market benchmark is $15,805 for the Turbo and $12,838 for the naturally aspirated car, with $27,094 for the 50th Anniversary Edition and $22,579 for the Shiro Special. The 280ZX before it and the Z32 after it have their own pages.",
 "history": "## A new engine on a familiar frame\n\nThe Z31 was the third-generation Z, launched in September 1983, the same year the Fairlady line passed one million units. Curbside Classic's Paul Niedermeyer describes it as based on the chassis of the 280ZX but introducing the VG30 series engine, and that engine is the car's reason for being. Nissan's heritage release says the 3.0-liter turbocharged version was the first V6 turbo in Japan. Wikipedia credits the design to Kazumasu Takagi and his team. Wikipedia gives a drag coefficient of 0.30, while Nissan USA's heritage release gives 0.31, and no source consulted here settles which applies to the US car. Nissan put it on sale in the US in October 1983 as part of its 1984 model-year lineup, with the naturally aspirated VG30E at 160 hp and the turbocharged VG30ET at 200 hp and 227 lb-ft. A five-speed manual was standard and a four-speed automatic optional.\n\n## 1984 and the anniversary car\n\nEighties Cars lists the 1984 base car at $15,800 and the Turbo, which added three-way adjustable shock absorbers, at $18,200. Above both sat the 50th Anniversary Edition, which Nissan USA says celebrated the five-decade anniversary of the company's founding in December 1933. It was a Turbo with fender flares and skirts, black and gray paint with gold trim, turbine-style alloy wheels with gold accents on the fins, embroidered badging on the leather seats and floor mats, an electronically controlled sport suspension and a digital dash with mpg and compass readouts. Nissan says 5,148 were built for the US and 300 for Canada; Eighties Cars gives a list price of $26,000 and counts the 5,148 within 75,351 cars produced for the US in 1984. How the 1984 US cars were badged, Datsun or Nissan, is not settled by the sources found here.\n\n## The Turbo in the papers\n\nAn undated Morning Call review called its test Turbo virtually the same as the '84 model, at a base price of $19,699 and a bottom line of $22,194 after a $195 delivery charge, returning 15 mpg in town and 23 mpg on the highway in the paper's driving. Car and Driver recorded 0-60 mph in 7.3 seconds in a Turbo with the automatic, per Eighties Cars, and Wikipedia says over 70,000 were sold in North America in 1985. For 1986 Nissan gave the car a wider and more aggressive look with flared fenders and side skirts, most of the anniversary car's cosmetic items; the paper's 1986 Turbo listed at $21,099 and weighed 3,267 lb. The 1987 restyle went further, with more aerodynamic bumpers and fog lamps in the front air dam. The 1987 Turbo listed at $22,699 and $24,239 as tested.\n\n## 1988: five more horsepower and the Shiro\n\nFor 1988 both engines gained 5 hp, to 165 hp and 205 hp, and the Turbo moved to a low-inertia T25 turbocharger with an 8.3:1 compression ratio. Sports Car Market gives the 1988 Turbo's retail price as about $21,399. The same year Nissan built the Shiro Special: a pearl white Turbo with Recaro seats, traditional gauges, a stiffened suspension and a limited-slip differential, stickered at $25,349. Wikipedia counts 1,002 for the US, built between January and March 1988, and Sports Car Market and RM Sotheby's give the same 1,002.\n\n## The end of the run\n\nWikipedia notes that the Z31 continued selling until 1989, longer than any other Z car at the time. Curbside Classic puts production at almost 330,000 between late 1983 and 1989, a figure no second source here confirms. The Z32 that followed has its own page.",
 "marketNotes": "As of December 2026 classic.com tracks the Z31 across the 1984 to 1989 model years with an average price of $14,692 from 202 recorded sales, a lowest sale of $3,135 and a top sale of $102,200; the retrieved page does not show which cars those two extremes were. classic.com splits the market by engine. Its market benchmark for the Turbo is $15,805 and for the naturally aspirated car $12,838. Within the Turbo market it lists separate benchmarks of $27,094 for the 1984 50th Anniversary Edition and $22,579 for the 1988 Shiro Special. Two recorded Turbo sales shown on classic.com's Turbo page, both on Bring a Trailer according to classic.com, show the spread: a 1986 car at $34,000 on March 31, 2026 and a 1987 car at $8,250 on August 16, 2026. classic.com gives no condition for either and does not say whether the figures include buyer's premium. The one auction house lot page fetched is from RM Sotheby's Fort Lauderdale 2019 sale, where a Shiro Special described as car 598 of 1,002 for the US market, with less than 30,000 miles on the odometer, sold for $26,400; the lot page does not give the month and does not say whether the figure includes buyer's premium. Sports Car Market wrote in May 2019 that a 300ZX from this era usually traded well below $10,000 and cited a Pocket Price Guide median of $12,000 for the Turbo.",
 "whatToLookFor": "Classic Motorsports reports that some dealers put 50th Anniversary badges onto regular-specification cars, so the badge alone does not separate a genuine anniversary car from a dressed one. Nissan's description of the genuine car lists turbine-style alloy wheels with gold accents on the fins, embroidered badging on the leather seats and floor mats and an electronically controlled sport suspension, and Classic Motorsports adds the fender flares, skirts and black and gray paint with gold trim. Every anniversary car was a Turbo, and Nissan counts 5,148 for the US. The Shiro Special is defined by pearl white paint, Recaro seats, traditional gauges, a stiffened suspension and a limited-slip differential; RM Sotheby's described its 2019 lot by its number in the 1,002-car US run. Year identification follows the body: the 1986 cars carry flared fenders and side skirts, and the 1987 to 1989 cars the more aerodynamic bumpers and fog lamps in the front air dam. Mechanically, the VG30's timing belt has a specified service life of 60,000 miles, per Grassroots Motorsports. Turbo cars with the in-cabin adjustable shock option carry struts whose special fluid the EPA deemed toxic, per Classic Motorsports. Water entry through failed exterior mirror gaskets, which Nissan has not supplied for years, is the body condition described by Classic Motorsports in its June 2016 issue and Grassroots Motorsports in 2019.",
 "commonProblems": "The problems the current US sources describe are mostly age and maintenance rather than design faults. Grassroots Motorsports gives the specified service life of the VG30's timing belt in the Z31 as 60,000 miles. Common running issues, in Grassroots' words, include sputtering, stalling and generally poor running condition; the article does not tie them to a single component. A noise from the rear end is described by the same article as a common occurrence in Z31s. The Turbo's in-cabin adjustable shock option used specially built struts, and Classic Motorsports reports that the fluid inside them was deemed toxic by the EPA. The mounting gaskets for the exterior mirrors have been unavailable from Nissan for years, per Grassroots, and Classic Motorsports describes the failed gaskets as leak points for water into the car. No NHTSA recall or complaint record for these model years was retrieved for this page, and no US shop's repair price for any of these items was found, so no repair cost is stated here.",
 "valueTrajectory": "The Turbo's price rose through the run. Eighties Cars lists the 1984 base car at $15,800 and the Turbo at $18,200, and The Morning Call's reviews give Turbo base prices of $19,699 in an undated review of a car it calls virtually the same as the 1984 model, $21,099 for 1986 and $22,699 for 1987. In May 2019 Sports Car Market described the 300ZX of this era as usually trading well below $10,000, with turbos barely above that level, while the same year RM Sotheby's sold a low-mileage Shiro Special for $26,400. As of December 2026 classic.com's benchmarks are $15,805 for the Turbo and $12,838 for the naturally aspirated car. classic.com's benchmarks are $27,094 for the 50th Anniversary Edition and $22,579 for the Shiro Special as of December 2026, against a 1984 list price of $26,000 for the anniversary car per Eighties Cars and a 1988 sticker of $25,349 for the Shiro per Sports Car Market. Recorded Turbo sales on classic.com's page in 2026 include $8,250 and $34,000.",
 "overallConfidence": "medium",
 "sources": [
  {
   "ref": "classic-z31",
   "title": "Nissan Z-car - Z31 Market",
   "url": "https://www.classic.com/m/nissan/z-car/z31",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Retrieved December 2026: Z31 model years 1984 to 1989; average $14,692; lowest sale $3,135 and top sale $102,200 with the cars not shown; sales count 202; submarkets for the Turbo 50th Anniversary and Turbo Shiro Special; some 1984 cars titled as Datsun in its listings."
  },
  {
   "ref": "classic-z31-turbo",
   "title": "Nissan 300ZX Turbo - Z31 Market",
   "url": "https://www.classic.com/m/nissan/z-car/z31/300zx-turbo",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Retrieved December 2026: Turbo CMB $15,805; 50th Anniversary submarket CMB $27,094; Shiro Special submarket CMB $22,579; recorded Bring a Trailer sales of a 1986 at $34,000 on March 31, 2026 and a 1987 at $8,250 on August 16, 2026; turbo output 197 hp to 230 hp depending on market; five-speed manual or optional four-speed automatic. Buyer's premium not stated."
  },
  {
   "ref": "classic-z31-na",
   "title": "Nissan 300ZX - Naturally Aspirated - Z31 Market",
   "url": "https://www.classic.com/m/nissan/z-car/z31/300zx",
   "publisher": "classic.com",
   "sourceType": "market-data",
   "reliability": "high",
   "notes": "Retrieved December 2026: naturally aspirated Z31 CMB $12,838; model years 1984 to 1989; 2+2 cars among the recorded sales. No average or sales count rendered."
  },
  {
   "ref": "nissan-usa-anniversary",
   "title": "Z special edition anniversary models: a look back",
   "url": "https://usa.nissannews.com/en-US/releases/z-special-edition-anniversary-models-a-look-back",
   "publisher": "Nissan North America (Nissan USA Newsroom)",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "April 16, 2019 release: 1984 300ZX Turbo 50th Anniversary Edition, 5,148 built for the US market and 300 for Canada; 3.0-liter V6 at 200 hp and 227 lb-ft; turbine-style alloy wheels with gold accents; embroidered leather seats and floor mats; electronically controlled sport suspension; celebrated Nissan's founding in December 1933. No price."
  },
  {
   "ref": "nissan-usa-heritage",
   "title": "Datsun and Nissan Fairlady Z heritage",
   "url": "https://usa.nissannews.com/en-US/releases/datsun-and-nissan-fairlady-z-heritage",
   "publisher": "Nissan North America (Nissan USA Newsroom)",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "October 12, 2014 release: Z31 launched in September 1983, the year the Fairlady total passed one million; drag coefficient 0.31; 3.0-liter model the first in Japan with a V6 turbo; Japanese-specification outputs not used for the US car."
  },
  {
   "ref": "nissan-global-50th",
   "title": "NISSAN 300ZX 50th (Heritage Collection)",
   "url": "https://www.nissan-global.com/EN/HERITAGE/nissan_300ZX_50th.html",
   "publisher": "Nissan Motor Co. (global heritage site)",
   "sourceType": "manufacturer",
   "reliability": "high",
   "notes": "Heritage Collection entry for a Canadian-specification 300ZX Turbo T-top 50th Anniversary, labeled 1983 HZ31: VG30ET V6 OHC turbo of 2,960 cc; special edition for Nissan Motor's 50th anniversary in 1983. Its metric output and dimensions are home-office figures and are not used for US specification."
  },
  {
   "ref": "wikiwand-300zx",
   "title": "Nissan 300ZX (Wikipedia, via Wikiwand)",
   "url": "https://www.wikiwand.com/en/articles/300ZX",
   "publisher": "Wikipedia (Wikiwand mirror)",
   "sourceType": "encyclopedia",
   "reliability": "medium",
   "notes": "US introduction October 1983 for the 1984 model year; 160 and 200 hp; 1988-1989 T25 turbo, 8.3:1 compression, 165 and 205 hp; 5,148 US and 300 Canadian anniversary cars; 1,002 US Shiro Specials January-March 1988; over 70,000 sold in North America in 1985; Cd 0.30; designer Kazumasu Takagi; 1986 and 1987 restyles; Datsun nameplate retired in North America."
  },
  {
   "ref": "classicmotorsports-sleeper",
   "title": "1984-'89 Nissan 300ZX: Buy one now? | Buyer's Guide",
   "url": "https://classicmotorsports.com/articles/sleeper-z-1984-89-nissan-300zx",
   "publisher": "Classic Motorsports",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "David S. Wallens, from the June 2016 issue: 1984 specification block of 160 hp, 173 lb-ft and 2,921 lb; roughly 5,000 anniversary cars; dealers adding anniversary badges to regular cars; anniversary flares, skirts and black and gray paint with gold trim; Shiro as a stripped-down 1988 Turbo with stiffened suspension, limited-slip differential and traditional gauges; adjustable strut fluid deemed toxic by the EPA; mirror gasket water leaks."
  },
  {
   "ref": "grassroots-vintage-views",
   "title": "Vintage Views: 1984-'89 Nissan 300ZX",
   "url": "https://grassrootsmotorsports.com/articles/vintage-views-1984-89-nissan-300zx",
   "publisher": "Grassroots Motorsports",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "David S. Wallens, February 22, 2019: VG30 timing belt service life 60,000 miles; common rear-end noise; sputtering, stalling and poor running; exterior mirror mounting gaskets no longer available from Nissan; in-cabin adjustable shock option on Turbos; roughly 5,000 anniversary cars. Its undated value remarks are not used."
  },
  {
   "ref": "hagerty-z-values",
   "title": "Nissan Z values through the generations",
   "url": "https://www.hagerty.com/media/?p=86200",
   "publisher": "Hagerty",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Editorial (date not shown in the fetch): both Z31 engines gained 5 hp for 1988 and 1989; 205 hp for the 1988-1989 Turbo against 200 hp before. Its condition-based values carry no date and are not used."
  },
  {
   "ref": "ttac-curbside-1984",
   "title": "Curbside Classic: 1984 Nissan 300ZX Turbo",
   "url": "https://www.thetruthaboutcars.com/2010/03/curbside-classic-1984-nissan-300zx-turbo/?print=1",
   "publisher": "The Truth About Cars",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Paul Niedermeyer, March 24, 2010: Z31 based on the 280ZX chassis and introducing the VG30 engine; 160-165 hp naturally aspirated and 200-205 hp turbo; about 3,000 lb."
  },
  {
   "ref": "curbside-1988",
   "title": "Curbside Classic: 1988 Nissan 300ZX - The Z Tosses Its Leisure Suit",
   "url": "https://curbsideclassic.com/curbside-classics-asian/curbside-classic-1988-nissan-300zx-the-z-tosses-its-leisure-suit",
   "publisher": "Curbside Classic",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Tom Klockau, first posted 2013, updated June 14, 2024: 160 hp VG30E and 200 hp VG30ET; 1986 cars carried most of the anniversary car's cosmetic items; more drastic restyle for 1987; 0-60 mph 7.3 seconds for an '85 Turbo and 8.7 seconds for an '87 2+2; almost 330,000 built late 1983 to 1989."
  },
  {
   "ref": "eightiescars-1984",
   "title": "1984 Nissan/Datsun 300 ZX hatchback coupe",
   "url": "https://eightiescars.com/2013/11/10/1984-nissandatsun-300zx/",
   "publisher": "Eighties Cars",
   "sourceType": "specialist",
   "reliability": "medium",
   "notes": "Model-year reference page: 1984 US prices of $15,800 base, $18,200 Turbo with three-way adjustable shocks, $26,000 for the 50th Anniversary Edition; 5,148 anniversary cars out of 75,351 produced for the US in 1984; digital dash with mpg and compass readouts; Car and Driver 0-60 mph 7.3 seconds in an automatic Turbo, cited not reproduced."
  },
  {
   "ref": "morningcall-1985",
   "title": "The Morning Call and mcall.com's view (undated, 300ZX Turbo described as virtually the same as the 1984)",
   "url": "https://www.cars.com/reviews/the-morning-call-and-mcall-coms-view-1420689107069",
   "publisher": "The Morning Call, via Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Undated period newspaper review of a Turbo described as virtually the same as the '84 model: base $19,699, $195 delivery, $22,194 total; 227 lb-ft at 3,600 rpm with peak power at 5,200 rpm; 15 mpg city and 23 mpg highway observed."
  },
  {
   "ref": "morningcall-1986",
   "title": "The Morning Call and mcall.com's view (1986 300ZX Turbo)",
   "url": "https://www.cars.com/reviews/the-morning-call-and-mcall-coms-view-1420689108467",
   "publisher": "The Morning Call, via Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Undated period review of the 1986 Turbo: restyled wider and more aggressive; base $21,099, $210 delivery, $23,659 total; 200 hp at 5,200 rpm and 227 lb-ft at 3,600 rpm; curb weight 3,267 lb; 16 mpg city and 24 mpg highway observed."
  },
  {
   "ref": "morningcall-1987",
   "title": "The Morning Call and mcall.com's view (1987 300ZX Turbo)",
   "url": "https://www.cars.com/reviews/the-morning-call-and-mcall-coms-view-1420689101527",
   "publisher": "The Morning Call, via Cars.com",
   "sourceType": "journalism",
   "reliability": "medium",
   "notes": "Undated period review of the 1987 Turbo: base $22,699, $24,239 as tested; 200 hp at 5,200 rpm; 227 lb-ft at 3,600 rpm; curb weight 3,265 lb; 16 mpg city and 25 mpg highway observed."
  },
  {
   "ref": "rm-shiro-fl19",
   "title": "1988 Nissan 300ZX Turbo 'Shiro Z' (Fort Lauderdale 2019, lot r0065)",
   "url": "https://rmsothebys.com/auctions/fl19/lots/r0065-1988-nissan-300zx-turbo-shiro-z/",
   "publisher": "RM Sotheby's",
   "sourceType": "auction-house",
   "reliability": "high",
   "notes": "Fort Lauderdale 2019 lot page: sold for $26,400 (buyer's premium treatment not stated, sale month not stated on the page); car 598 of 1,002 for the US market; under 30,000 miles; White Pearl with lift-off glass T-tops; Recaro seats."
  },
  {
   "ref": "scm-rick-astley",
   "title": "The Rick Astley of Z Cars",
   "url": "https://www.sportscarmarket.com/columns/profiles/affordable-classics/the-rick-astley-of-z-cars",
   "publisher": "Sports Car Market",
   "sourceType": "journalism",
   "reliability": "high",
   "notes": "Jeff Zurschmeide, May 15, 2019: 1988 Turbo about $21,399 and Shiro $25,349; Shiro created for the 1988 model year, 1,002 built, with Recaro seats, old-fashioned gauges and uprated suspension; 205 hp and 227 lb-ft; 300ZX of this era usually well below $10,000; SCM Pocket Price Guide Turbo median $12,000; RM Shiro sale at $26,400."
  }
 ],
 "claims": [
  {
   "section": "history",
   "claimText": "According to Wikipedia the Z31 continued selling until 1989, longer than any other Z car at the time.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["wikiwand-300zx", "classic-z31"],
   "evidence": [
    { "ref": "wikiwand-300zx", "quote": "The Z31 continued selling until 1989, longer than any other Z-Car at the time." },
    { "ref": "classic-z31", "quote": "Model years for Nissan Z-car - Z31 (1984 to 1989)" }
   ]
  },
  {
   "section": "history",
   "claimText": "The Z31 was launched in September 1983 and went on sale in the US in October 1983 as part of Nissan's 1984 model-year lineup; its US model years run 1984 through 1989.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["nissan-usa-heritage", "wikiwand-300zx", "classic-z31"],
   "evidence": [
    { "ref": "nissan-usa-heritage", "quote": "The third-generation Z (Z31) was launched in September 1983." },
    { "ref": "wikiwand-300zx", "quote": "in October 1983, along with the remainder of Nissan's 1984 model year lineup" },
    { "ref": "classic-z31", "quote": "Model years for Nissan Z-car - Z31 (1984 to 1989)" }
   ]
  },
  {
   "section": "history",
   "claimText": "The Z31 was based on the chassis of the 280ZX but introduced the VG30 series engine, and Wikipedia credits its design to Kazumasu Takagi and his team.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["ttac-curbside-1984", "wikiwand-300zx"],
   "evidence": [
    { "ref": "ttac-curbside-1984", "quote": "This Z31 generation of Z cars was based on the chassis of its 280 ZX predecessor, but it introduced the VG 30 series engine" },
    { "ref": "wikiwand-300zx", "quote": "Designed by Kazumasu Takagi and his team of developers." }
   ]
  },
  {
   "section": "history",
   "claimText": "Nissan's heritage release says the 3.0-liter turbocharged model was the first in Japan with a V6 turbo, and that the Z31 arrived in the year the Fairlady line passed one million units.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["nissan-usa-heritage", "nissan-global-50th"],
   "evidence": [
    { "ref": "nissan-usa-heritage", "quote": "Unlike the 2.8-liter, the 3.0-liter model was the first in Japan to use a V6 turbo engine and attracted much interest." },
    { "ref": "nissan-usa-heritage", "quote": "The third-generation Z (Z31) was launched in 1983, the same year as the Fairlady production total passed 1 million units." },
    { "ref": "nissan-global-50th", "quote": "reached one million in 1983 when the third generation Fairlady Z (Z31) was rolled out" }
   ]
  },
  {
   "section": "specs",
   "claimText": "In US specification for 1984 through 1987 the naturally aspirated VG30E made 160 hp and the turbocharged VG30ET 200 hp; Classic Motorsports' 1984 specification block gives 173 lb-ft of torque for the 160 hp car, a single-source torque figure.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["curbside-1988", "wikiwand-300zx", "ttac-curbside-1984", "classicmotorsports-sleeper"],
   "evidence": [
    { "ref": "curbside-1988", "quote": "normally-aspirated 160-hp VG30E and 200-horse turbocharged VG30ET versions" },
    { "ref": "wikiwand-300zx", "quote": "naturally aspirated VG30E or a turbocharged VG30ET producing 160 and 200 hp (119 and 149 kW), respectively" },
    { "ref": "ttac-curbside-1984", "quote": "160-165 hp for the normally aspirated version, and 200-205 for the turbo, as installed here." },
    { "ref": "classicmotorsports-sleeper", "quote": "horsepower: 160" },
    { "ref": "classicmotorsports-sleeper", "quote": "torque: 173 ft.-lbs." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The VG30ET Turbo was rated at 200 hp at 5,200 rpm and 227 lb-ft at 3,600 rpm, and Nissan's heritage entry gives the VG30ET as a 2,960 cc overhead-cam turbocharged V6.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["nissan-usa-anniversary", "morningcall-1986", "morningcall-1987", "nissan-global-50th"],
   "evidence": [
    { "ref": "nissan-usa-anniversary", "quote": "The 1984 300ZX Turbo came equipped with a 3.0-liter V-6 that produced 200 hp and 227 lb-ft of torque." },
    { "ref": "morningcall-1986", "quote": "rated at 200 horsepower at 5,200 rpm and 227 foot pounds torque at 3,600 rpms." },
    { "ref": "morningcall-1987", "quote": "rated at 200 horsepower at 5,200 rpm" },
    { "ref": "nissan-global-50th", "quote": "VG30ET (V6, OHC with turbo), 2,960cc" }
   ]
  },
  {
   "section": "specs",
   "claimText": "For 1988 and 1989 both engines gained 5 hp, to 165 hp naturally aspirated and 205 hp turbocharged, with a low-inertia T25 turbocharger and an 8.3:1 compression ratio on the Turbo.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["hagerty-z-values", "wikiwand-300zx", "scm-rick-astley"],
   "evidence": [
    { "ref": "hagerty-z-values", "quote": "Most notably, both engines gained an additional 5 horses for 1988 and 1989" },
    { "ref": "wikiwand-300zx", "quote": "1988 to 1989 models featured a low inertia T25 turbocharger with an increased 8.3:1 compression ratio" },
    { "ref": "wikiwand-300zx", "quote": "165 hp (123 kW) naturally aspirated and 205 hp (153 kW) turbocharged" },
    { "ref": "scm-rick-astley", "quote": "working the engine up to 205 horsepower and 227 ft-lb of torque." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Turbo output varied by market, which classic.com describes as a range of 197 hp to 230 hp; Nissan's heritage pages describe Japanese and Canadian-specification cars, and the 200 hp figure is the US rating.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-z31-turbo", "nissan-global-50th", "nissan-usa-anniversary"],
   "evidence": [
    { "ref": "classic-z31-turbo", "quote": "which depending on the market, ranged from 197hp to 230hp in output." },
    { "ref": "nissan-global-50th", "quote": "of Canadian spec." },
    { "ref": "nissan-usa-anniversary", "quote": "The 1984 300ZX Turbo came equipped with a 3.0-liter V-6 that produced 200 hp and 227 lb-ft of torque." }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Z31's drag coefficient is given as 0.30 by Wikipedia and 0.31 by Nissan USA's heritage release.",
   "confidence": "medium",
   "status": "disputed",
   "sourceRefs": ["wikiwand-300zx", "nissan-usa-heritage"],
   "conflictNote": "Wikipedia states a drag coefficient of 0.30. Nissan USA's 2014 heritage release states 0.31 in a passage that describes the Japanese-market car. Neither says which body or market the figure was measured on, and the difference is not resolved by any source consulted here.",
   "evidence": [
    { "ref": "wikiwand-300zx", "quote": "The newer Z-car had a drag coefficient of 0.30" },
    { "ref": "nissan-usa-heritage", "quote": "Its beautiful silhouette, boasting a drag coefficient (Cd) of 0.31, and its unique parallel-rising headlights" }
   ]
  },
  {
   "section": "specs",
   "claimText": "A five-speed manual was offered with an optional four-speed automatic, and Car and Driver recorded 0-60 mph in 7.3 seconds in a Turbo with the automatic; Curbside Classic also gives 7.3 seconds for an '85 Turbo and 8.7 seconds for an '87 2+2.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-z31-turbo", "eightiescars-1984", "curbside-1988"],
   "evidence": [
    { "ref": "classic-z31-turbo", "quote": "Both a 5 speed manual or optional 4 speed automatic were available as transmissions." },
    { "ref": "eightiescars-1984", "quote": "Car and Driver recorded a 0-60 time of 7.3 seconds in a Turbo with the four-speed automatic." },
    { "ref": "curbside-1988", "quote": "Zero-to-sixty for an '85 Turbo was 7.3 seconds, while the portlier '87 2+2 was a bit slower, at 8.7 seconds." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Published weights run from 2,921 lb in a 1984 specification block and about 3,000 lb in a 2010 retrospective to 3,267 lb for a 1986 Turbo and 3,265 lb for a 1987 Turbo in period newspaper tests.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classicmotorsports-sleeper", "ttac-curbside-1984", "morningcall-1986", "morningcall-1987"],
   "evidence": [
    { "ref": "classicmotorsports-sleeper", "quote": "weight: 2921 lbs." },
    { "ref": "ttac-curbside-1984", "quote": "Given its 3,000 lb weight, the 300ZX was an adequate but hardly sparkling performer in un-turbo form." },
    { "ref": "morningcall-1986", "quote": "curb weight of 3,267 pounds" },
    { "ref": "morningcall-1987", "quote": "curb weight of 3,265 pounds" }
   ]
  },
  {
   "section": "specs",
   "claimText": "Eighties Cars lists 1984 US prices of $15,800 for the base 300ZX, $18,200 for the Turbo with three-way adjustable shocks and $26,000 for the 50th Anniversary Edition; this is a single source for 1984 pricing.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["eightiescars-1984"],
   "evidence": [
    { "ref": "eightiescars-1984", "quote": "Standard exterior and mechanical equipment on the well-equipped $15,800 300 ZX" },
    { "ref": "eightiescars-1984", "quote": "At $18,200, the 300 ZX Turbo added three-way adjustable shock absorbers" },
    { "ref": "eightiescars-1984", "quote": "at a non-trivial list price of $26,000" }
   ]
  },
  {
   "section": "specs",
   "claimText": "The Morning Call's period reviews give Turbo base prices of $19,699 for a car described as virtually the same as the '84 model ($22,194 with a $195 delivery charge), $21,099 for 1986 ($23,659 total) and $22,699 for 1987 ($24,239 as tested).",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["morningcall-1985", "morningcall-1986", "morningcall-1987"],
   "evidence": [
    { "ref": "morningcall-1985", "quote": "Base price on the Turbo is $19,699 and includes all kinds of power equipment and gadgets." },
    { "ref": "morningcall-1985", "quote": "Add to this a delivery charge of $195 and the bottom line came to $22,194." },
    { "ref": "morningcall-1985", "quote": "This year's model is virtually the same as the '84 model (which was a complete change from the previous 280ZX)." },
    { "ref": "morningcall-1986", "quote": "Base price for the 300ZX Turbo is $21,099." },
    { "ref": "morningcall-1986", "quote": "Add to this a delivery of $210 and the final line is $23,659." },
    { "ref": "morningcall-1987", "quote": "Base price for the car is $22,699" },
    { "ref": "morningcall-1987", "quote": "had a full price of $24,239." }
   ]
  },
  {
   "section": "history",
   "claimText": "The Morning Call's test Turbos returned 15 mpg city and 23 mpg highway, then 16 and 24 mpg for 1986 and 16 and 25 mpg for 1987, in the paper's own driving rather than EPA ratings.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["morningcall-1985", "morningcall-1986", "morningcall-1987"],
   "evidence": [
    { "ref": "morningcall-1985", "quote": "City driving averaged 15 mpg, while highway driving came to 23 mpg (on premium unleaded)." },
    { "ref": "morningcall-1986", "quote": "The test car averaged 16 miles per gallon for city driving and 24 mpg over the highway." },
    { "ref": "morningcall-1987", "quote": "averaged 25 miles per gallon for highway driving and 16 mpg for city driving." }
   ]
  },
  {
   "section": "specs",
   "claimText": "Sports Car Market gives the 1988 Turbo's retail price as about $21,399 and the Shiro Special's sticker as $25,349; this is a single source for 1988 pricing.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["scm-rick-astley"],
   "evidence": [
    { "ref": "scm-rick-astley", "quote": "The 1988 300ZX Turbo retailed for about $21,399, while a Shiro stickered at $25,349." }
   ]
  },
  {
   "section": "production",
   "claimText": "Nissan built 5,148 50th Anniversary Editions for the US market and 300 for Canada; Eighties Cars places the 5,148 within 75,351 cars produced for the US in 1984, and Classic Motorsports and Grassroots Motorsports round the count to roughly 5,000.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["nissan-usa-anniversary", "wikiwand-300zx", "eightiescars-1984", "classicmotorsports-sleeper", "grassroots-vintage-views"],
   "evidence": [
    { "ref": "nissan-usa-anniversary", "quote": "Only 5,148 of these cars were manufactured for the U.S. market; an additional 300 were built for Canada." },
    { "ref": "wikiwand-300zx", "quote": "5,148 AE models were produced for the U.S. market and 300 for the Canadian market." },
    { "ref": "eightiescars-1984", "quote": "5,148 out of the 75,351 (!) 1984 300ZXs produced for the US market were Anniversary Editions" },
    { "ref": "classicmotorsports-sleeper", "quote": "Roughly 5000 were made, they add" },
    { "ref": "grassroots-vintage-views", "quote": "Roughly 5000 Anniversary Edition cars were made, they add" }
   ]
  },
  {
   "section": "production",
   "claimText": "Classic Motorsports reports that some dealers put the anniversary badges onto regular-specification cars, so a badged car is not by itself a 50th Anniversary Edition.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classicmotorsports-sleeper"],
   "evidence": [
    { "ref": "classicmotorsports-sleeper", "quote": "some dealers slapped the same badges onto regularspec cars" }
   ]
  },
  {
   "section": "history",
   "claimText": "The 50th Anniversary Edition marked Nissan's founding in December 1933 and was a Turbo with fender flares and skirts, black and gray paint with gold trim, gold-accented turbine-style wheels, embroidered leather, an electronically controlled sport suspension and a digital dash with mpg and compass readouts.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["nissan-usa-anniversary", "classicmotorsports-sleeper", "eightiescars-1984", "nissan-global-50th"],
   "evidence": [
    { "ref": "nissan-usa-anniversary", "quote": "celebrated the five-decade anniversary of Nissan's founding in December 1933." },
    { "ref": "nissan-usa-anniversary", "quote": "turbine-style alloy wheels with gold accents on the fins" },
    { "ref": "nissan-usa-anniversary", "quote": "embroidered badging on the leather seats and floor mats" },
    { "ref": "classicmotorsports-sleeper", "quote": "fender flares and skirts, awesome black and gray paint scheme with gold trim" },
    { "ref": "eightiescars-1984", "quote": "a digital dash with MPG and compass readouts" },
    { "ref": "nissan-global-50th", "quote": "special edition on Nissan Motor's 50th anniversary in 1983" }
   ]
  },
  {
   "section": "production",
   "claimText": "Over 70,000 Z31s were sold in North America in 1985 according to Wikipedia, and Curbside Classic gives almost 330,000 built in all markets between late 1983 and 1989; neither figure has a second source here, so no production total is stated.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["wikiwand-300zx", "curbside-1988"],
   "evidence": [
    { "ref": "wikiwand-300zx", "quote": "Over 70,000 units were sold in North America in 1985 alone." },
    { "ref": "curbside-1988", "quote": "almost 330,000 built between late 1983 and 1989, its last year on the market." }
   ]
  },
  {
   "section": "history",
   "claimText": "For 1986 the body gained flared fenders and side skirts, a wider and more aggressive look that carried most of the anniversary car's cosmetic items, and for 1987 a larger restyle added more aerodynamic bumpers and fog lamps in the front air dam.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["wikiwand-300zx", "morningcall-1986", "curbside-1988"],
   "evidence": [
    { "ref": "wikiwand-300zx", "quote": "The Z31 body was slightly restyled in 1986 with the addition of side skirts, flared fenders" },
    { "ref": "morningcall-1986", "quote": "Nissan has restyled it for the 1986 model year to give it a wider and more aggressive look." },
    { "ref": "curbside-1988", "quote": "The 1986 Zs were slightly updated with most of the cosmetic items of the 50th Anniversary Z." },
    { "ref": "wikiwand-300zx", "quote": "The car was given a final makeover in 1987 that included more aerodynamic bumpers, fog lamps within the front air dam" },
    { "ref": "curbside-1988", "quote": "A more drastic restyle occurred for 1987, as you can see from our featured car." }
   ]
  },
  {
   "section": "production",
   "claimText": "Nissan built 1,002 Shiro Specials for the US market, between January and March 1988 according to Wikipedia.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["wikiwand-300zx", "scm-rick-astley", "rm-shiro-fl19"],
   "evidence": [
    { "ref": "wikiwand-300zx", "quote": "A total of 1,002 Shiro Special Z31s were produced for the U.S. market between January and March 1988" },
    { "ref": "scm-rick-astley", "quote": "They built 1,002 of them" },
    { "ref": "rm-shiro-fl19", "quote": "Desirable Shiro Z Limited Edition; this is car 598 of 1,002 for U.S. market" }
   ]
  },
  {
   "section": "history",
   "claimText": "The 1988 Shiro Special was a pearl white Turbo with Recaro seats, traditional gauges, a stiffened suspension and a limited-slip differential.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classicmotorsports-sleeper", "scm-rick-astley", "wikiwand-300zx", "rm-shiro-fl19"],
   "evidence": [
    { "ref": "classicmotorsports-sleeper", "quote": "a stripped-down 1988 Turbo model with a stiffened suspension, limited-slip diff and traditional gauges" },
    { "ref": "scm-rick-astley", "quote": "replaced it all with lightweight Recaro seats, old-fashioned gauges and an uprated performance suspension." },
    { "ref": "wikiwand-300zx", "quote": "In 1988, the turbocharged Shiro Special debuted with pearl white paint, stiffer springs and matched shocks" },
    { "ref": "rm-shiro-fl19", "quote": "Interior features multi-adjustable Recaro seats and an AM-FM radio with cassette" }
   ]
  },
  {
   "section": "history",
   "claimText": "How 1984 US cars were badged is not settled by the sources found: Wikipedia states the Datsun nameplate had been retired in North America by the Z31's launch, while some 1984 cars appear in classic.com's records titled as Datsun.",
   "confidence": "low",
   "status": "unverified",
   "sourceRefs": ["wikiwand-300zx", "classic-z31"],
   "evidence": [
    { "ref": "wikiwand-300zx", "quote": "By now the \"Datsun\" nameplate had been completely retired in North America." },
    { "ref": "classic-z31", "quote": "1984 Datsun 300ZX 50th Anniversary Coupe" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Grassroots Motorsports gives a 60,000 mile service life for the Z31's VG30 timing belt and names sputtering, stalling and poor running, a common rear-end noise and exterior mirror gaskets no longer available from Nissan; Classic Motorsports describes failed mirror gaskets as water leak points.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["grassroots-vintage-views", "classicmotorsports-sleeper"],
   "evidence": [
    { "ref": "grassroots-vintage-views", "quote": "The specified service life on the timing belts for the VG30 found in the Z31 300ZX is 60,000 miles." },
    { "ref": "grassroots-vintage-views", "quote": "Common running issues include sputtering, stalling and generally poor running condition." },
    { "ref": "grassroots-vintage-views", "quote": "A rear-end cluck is also a common occurrence in Z31s" },
    { "ref": "grassroots-vintage-views", "quote": "the mounting gaskets for the external sideview mirrors are NLA from Nissan and have been for years." },
    { "ref": "classicmotorsports-sleeper", "quote": "causing massive leak points for water to enter the car" }
   ]
  },
  {
   "section": "problems",
   "claimText": "Turbo cars offered in-cabin adjustable shocks, and Classic Motorsports reports that the special fluid in those purpose-built struts was deemed toxic by the EPA.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["grassroots-vintage-views", "classicmotorsports-sleeper", "eightiescars-1984"],
   "evidence": [
    { "ref": "grassroots-vintage-views", "quote": "Turbo cars had an in-cabin adjustable shock option" },
    { "ref": "classicmotorsports-sleeper", "quote": "the special fluid inside these specially built struts was deemed toxic by the EPA" },
    { "ref": "eightiescars-1984", "quote": "At $18,200, the 300 ZX Turbo added three-way adjustable shock absorbers" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com records an average Z31 price of $14,692 across 202 sales, with a lowest sale of $3,135 and a top sale of $102,200, without identifying those two cars on the retrieved page.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-z31"],
   "evidence": [
    { "ref": "classic-z31", "quote": "Avg $14,692" },
    { "ref": "classic-z31", "quote": "Sales Count 202" },
    { "ref": "classic-z31", "quote": "Lowest Sale $3,135" },
    { "ref": "classic-z31", "quote": "Top Sale $102,200" }
   ]
  },
  {
   "section": "market",
   "claimText": "As of December 2026 classic.com's market benchmark is $15,805 for the Z31 Turbo and $12,838 for the naturally aspirated car, with submarket benchmarks of $27,094 for the 50th Anniversary Edition and $22,579 for the Shiro Special.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["classic-z31-turbo", "classic-z31-na"],
   "evidence": [
    { "ref": "classic-z31-turbo", "quote": "CMB (CLASSIC.COM Market Benchmark) $15,805" },
    { "ref": "classic-z31-na", "quote": "CMB $12,838" },
    { "ref": "classic-z31-turbo", "quote": "Nissan 300ZX Turbo 50th Anniversary - Z31 1984 to 1984" },
    { "ref": "classic-z31-turbo", "quote": "$27,094" },
    { "ref": "classic-z31-turbo", "quote": "Nissan 300ZX Turbo Shiro Special - Z31 1988 to 1988" },
    { "ref": "classic-z31-turbo", "quote": "$22,579" }
   ]
  },
  {
   "section": "market",
   "claimText": "classic.com's Turbo page shows a 1986 car sold on Bring a Trailer for $34,000 on March 31, 2026 and a 1987 car for $8,250 on August 16, 2026, with no condition given and no statement on buyer's premium.",
   "confidence": "medium",
   "status": "verified",
   "sourceRefs": ["classic-z31-turbo"],
   "evidence": [
    { "ref": "classic-z31-turbo", "quote": "$34,000" },
    { "ref": "classic-z31-turbo", "quote": "Mar 31, 2026" },
    { "ref": "classic-z31-turbo", "quote": "$8,250" },
    { "ref": "classic-z31-turbo", "quote": "Aug 16, 2026" }
   ]
  },
  {
   "section": "market",
   "claimText": "At RM Sotheby's Fort Lauderdale 2019 sale a Shiro Special numbered 598 of 1,002 with under 30,000 miles sold for $26,400, the page not stating the month or whether that includes buyer's premium; Sports Car Market wrote in May 2019 that this era of 300ZX usually traded well below $10,000 and cited a $12,000 Turbo median.",
   "confidence": "high",
   "status": "verified",
   "sourceRefs": ["rm-shiro-fl19", "scm-rick-astley"],
   "evidence": [
    { "ref": "rm-shiro-fl19", "quote": "$26,400 USD | Sold" },
    { "ref": "rm-shiro-fl19", "quote": "Desirable Shiro Z Limited Edition; this is car 598 of 1,002 for U.S. market" },
    { "ref": "rm-shiro-fl19", "quote": "Odometer displays less than 30,000 miles" },
    { "ref": "scm-rick-astley", "quote": "A 300ZX from this era usually trades well below $10,000, and the turbos barely peak above that level." },
    { "ref": "scm-rick-astley", "quote": "the SCM Pocket Price Guide median of $12,000 for this generation of 300ZX Turbo" }
   ]
  }
 ]
};
