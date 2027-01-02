import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminRequest } from '@/lib/session-token';
import { seed964 } from '@/lib/data/model-seed-964';
import { seed240z } from '@/lib/data/model-seed-240z';
import { seed993 } from '@/lib/data/model-seed-993';
import { seedE30M3 } from '@/lib/data/model-seed-e30-m3';
import { seed308 } from '@/lib/data/model-seed-308';
import { seedSupraA80 } from '@/lib/data/model-seed-supra-a80';
import { seedNsx } from '@/lib/data/model-seed-nsx';
import { seedCorvetteC2 } from '@/lib/data/model-seed-corvette-c2';
import { seedMustang1stGen } from '@/lib/data/model-seed-mustang-1st-gen';
import { seed930Turbo } from '@/lib/data/model-seed-930-turbo';
import { seedRx7Fd } from '@/lib/data/model-seed-rx7-fd';
import { seedETypeS1 } from '@/lib/data/model-seed-etype-s1';
import { seedBronco1stGen } from '@/lib/data/model-seed-bronco-1st-gen';
import { seedFj40 } from '@/lib/data/model-seed-fj40';
import { seedW113Pagoda } from '@/lib/data/model-seed-w113-pagoda';
import { seedBmw2002 } from '@/lib/data/model-seed-bmw-2002';
import { seedSkylineR34 } from '@/lib/data/model-seed-skyline-r34';
import { seedCountach } from '@/lib/data/model-seed-countach';
import { seedTestarossa } from '@/lib/data/model-seed-testarossa';
import { seedShelbyCobra } from '@/lib/data/model-seed-shelby-cobra';
import { seedDeLoreanDmc12 } from '@/lib/data/model-seed-delorean-dmc12';
import { seedBmwIsetta } from '@/lib/data/model-seed-bmw-isetta';
import { seedAmphicar770 } from '@/lib/data/model-seed-amphicar-770';
import { seed356 } from '@/lib/data/model-seed-porsche-356';
import { seedCitroenDs } from '@/lib/data/model-seed-citroen-ds';
// Second research wave (2026-08-22) — 12 further cited histories.
import { seedSkylineR32 } from '@/lib/data/model-seed-skyline-r32';
import { seedCarrera32 } from '@/lib/data/model-seed-carrera-3-2';
import { seed944Turbo } from '@/lib/data/model-seed-944-turbo';
import { seedDefender } from '@/lib/data/model-seed-defender';
import { seed300SL } from '@/lib/data/model-seed-300sl-w198';
import { seedType2Bus } from '@/lib/data/model-seed-type-2-bus';
import { seedCorvetteC3 } from '@/lib/data/model-seed-corvette-c3';
import { seedCharger2ndGen } from '@/lib/data/model-seed-charger-2nd-gen';
import { seedAlfaSpider } from '@/lib/data/model-seed-alfa-spider';
import { seedDeltaIntegrale } from '@/lib/data/model-seed-delta-integrale';
import { seedF40 } from '@/lib/data/model-seed-f40';
import { seedLandCruiser60 } from '@/lib/data/model-seed-land-cruiser-60';

// Third research wave (2026-08-28) — 36 further cited histories.
import { seedCamaro1stGen } from '@/lib/data/model-seed-camaro-1st-gen';
import { seedChevelleSs } from '@/lib/data/model-seed-chevelle-ss';
import { seedCorvetteC1 } from '@/lib/data/model-seed-corvette-c1';
import { seedCorvetteC4Zr1 } from '@/lib/data/model-seed-corvette-c4-zr1';
import { seedBarracudaEBody } from '@/lib/data/model-seed-barracuda-e-body';
import { seedChallenger1stGen } from '@/lib/data/model-seed-challenger-1st-gen';
import { seedSuperbird } from '@/lib/data/model-seed-superbird';
import { seedShelbyGt350 } from '@/lib/data/model-seed-shelby-gt350';
import { seedGt40 } from '@/lib/data/model-seed-gt40';
import { seedThunderbird1stGen } from '@/lib/data/model-seed-thunderbird-1st-gen';
import { seedF1005thGen } from '@/lib/data/model-seed-f-100-5th-gen';
import { seedNineElevenSc } from '@/lib/data/model-seed-911-sc';
import { seed928 } from '@/lib/data/model-seed-928';
import { seedM5E28 } from '@/lib/data/model-seed-m5-e28';
import { seedM3E36 } from '@/lib/data/model-seed-m3-e36';
import { seedSlR107 } from '@/lib/data/model-seed-sl-r107';
import { seed190ECosworth } from '@/lib/data/model-seed-190e-cosworth';
import { seedUrQuattro } from '@/lib/data/model-seed-ur-quattro';
import { seedGolfGtiMk1 } from '@/lib/data/model-seed-golf-gti-mk1';
import { seedDino246 } from '@/lib/data/model-seed-dino-246';
import { seed328 } from '@/lib/data/model-seed-328';
import { seedF355 } from '@/lib/data/model-seed-f355';
import { seedMiura } from '@/lib/data/model-seed-miura';
import { seedStratos } from '@/lib/data/model-seed-stratos';
import { seedPantera } from '@/lib/data/model-seed-pantera';
import { seedMgb } from '@/lib/data/model-seed-mgb';
import { seedTr6 } from '@/lib/data/model-seed-tr6';
import { seedAustinHealey3000 } from '@/lib/data/model-seed-austin-healey-3000';
import { seedClassicMini } from '@/lib/data/model-seed-classic-mini';
import { seedRangeRoverClassic } from '@/lib/data/model-seed-range-rover-classic';
import { seedMx5Na } from '@/lib/data/model-seed-mx-5-na';
import { seedRx7Fc } from '@/lib/data/model-seed-rx-7-fc';
import { seed510 } from '@/lib/data/model-seed-510';
import { seed300zxZ32 } from '@/lib/data/model-seed-300zx-z32';
import { seedS2000 } from '@/lib/data/model-seed-s2000';
import { seedLandCruiser80 } from '@/lib/data/model-seed-land-cruiser-80';
// Fourth research wave (2026-09-02) — Ferrari, 12 cited histories.
import { seed250GtLusso } from '@/lib/data/model-seed-250-gt-lusso';
import { seed275Gtb } from '@/lib/data/model-seed-275-gtb';
import { seed330Gtc } from '@/lib/data/model-seed-330-gtc';
import { seed365Gtb4Daytona } from '@/lib/data/model-seed-365-gtb4-daytona';
import { seed512Bb } from '@/lib/data/model-seed-512-bb';
import { seed288Gto } from '@/lib/data/model-seed-288-gto';
import { seed348 } from '@/lib/data/model-seed-348';
import { seed456 } from '@/lib/data/model-seed-456';
import { seed550Maranello } from '@/lib/data/model-seed-550-maranello';
import { seed360 } from '@/lib/data/model-seed-360';
import { seedF50 } from '@/lib/data/model-seed-f50';
import { seedEnzo } from '@/lib/data/model-seed-enzo';
import { seed911LongHood } from '@/lib/data/model-seed-911-long-hood';
import { seed912 } from '@/lib/data/model-seed-912';
import { seed914 } from '@/lib/data/model-seed-914';
import { seed924 } from '@/lib/data/model-seed-924';
import { seed944 } from '@/lib/data/model-seed-944';
import { seed968 } from '@/lib/data/model-seed-968';
import { seedF430 } from '@/lib/data/model-seed-f430';
import { seedDb9Manual } from '@/lib/data/model-seed-db9-manual';
import { seed911997Gt3 } from '@/lib/data/model-seed-911-997-gt3';
import { seed911996 } from '@/lib/data/model-seed-911-996';
import { seed911996Gt3 } from '@/lib/data/model-seed-911-996-gt3';
import { seed458 } from '@/lib/data/model-seed-458';
import { seed250TestaRossa } from '@/lib/data/model-seed-250-testa-rossa';
import { seed575mMaranello } from '@/lib/data/model-seed-575m-maranello';
import { seed599 } from '@/lib/data/model-seed-599';
import { seedLaFerrari } from '@/lib/data/model-seed-laferrari';
import { seedBoxster986 } from '@/lib/data/model-seed-boxster-986';
import { seed911997 } from '@/lib/data/model-seed-911-997';
import { seedM3E46 } from '@/lib/data/model-seed-m3-e46';
import { seedCorvetteC5 } from '@/lib/data/model-seed-corvette-c5';
import { seedC10ActionLine } from '@/lib/data/model-seed-c10-1967-72';
import { seedBeetleType1 } from '@/lib/data/model-seed-beetle-type-1';
import { seedMr2Sw20 } from '@/lib/data/model-seed-mr2-sw20';
import { seedEliseS2 } from '@/lib/data/model-seed-elise-s2';
import { seedCorvetteC6 } from '@/lib/data/model-seed-corvette-c6';
import { seedGto196474 } from '@/lib/data/model-seed-gto-1964-74';
import { seedSpitfire } from '@/lib/data/model-seed-spitfire';
import { seed350z } from '@/lib/data/model-seed-350z';
import { seedMustangFoxBody } from '@/lib/data/model-seed-mustang-fox-body';
import { seedM5E39 } from '@/lib/data/model-seed-m5-e39';
import { seedGrandNational } from '@/lib/data/model-seed-grand-national';
import { seedJeepCj } from '@/lib/data/model-seed-jeep-cj';
import { seedW123 } from '@/lib/data/model-seed-w123';
import { seedFlaminia } from '@/lib/data/model-seed-flaminia';
import { seedBelAir195557 } from '@/lib/data/model-seed-bel-air-1955-57';
import { seedGrandWagoneer } from '@/lib/data/model-seed-grand-wagoneer';
import { seedScout } from '@/lib/data/model-seed-scout';
import { seedDiablo } from '@/lib/data/model-seed-diablo';
import { seedC10SquareBody } from '@/lib/data/model-seed-c10-square-body';
import { seedTransAm197081 } from '@/lib/data/model-seed-trans-am-1970-81';
import { seedKarmannGhia } from '@/lib/data/model-seed-karmann-ghia';
import { seed280z } from '@/lib/data/model-seed-280z';
import { seedCorollaAe86 } from '@/lib/data/model-seed-corolla-ae86';
import { seedIntegraTypeRDc2 } from '@/lib/data/model-seed-integra-type-r-dc2';
import { seed190sl } from '@/lib/data/model-seed-190sl';
import { seedE930Cs } from '@/lib/data/model-seed-e9-3-0-cs';
import { seedModelA } from '@/lib/data/model-seed-model-a';
import { seed442196472 } from '@/lib/data/model-seed-442-1964-72';
import { seed124Spider } from '@/lib/data/model-seed-124-spider';
import { seedViperGen12 } from '@/lib/data/model-seed-viper-gen-1-2';
import { seedFordGt2005 } from '@/lib/data/model-seed-ford-gt-2005';
import { seedVolvo240 } from '@/lib/data/model-seed-volvo-240';
import { seedCrx } from '@/lib/data/model-seed-crx';
// Wave 2026-10-19: K5 Blazer and XJ-S. Seed with ?offset=138&limit=2.
import { seedK5BlazerSquareBody } from '@/lib/data/model-seed-k5-blazer-square-body';
import { seedXjs } from '@/lib/data/model-seed-xjs';
// Wave 2026-11-17: seven histories. Seed with the admin button (new only) or ?offset=140&limit=7.
import { seedCherokeeXj } from '@/lib/data/model-seed-cherokee-xj';
import { seedVanagon } from '@/lib/data/model-seed-vanagon';
import { seed3SeriesE30 } from '@/lib/data/model-seed-3-series-e30';
import { seedCorvetteC4 } from '@/lib/data/model-seed-corvette-c4';
import { seedSlR129 } from '@/lib/data/model-seed-sl-r129';
import { seedCayman987 } from '@/lib/data/model-seed-cayman-987';
import { seedContinental196169 } from '@/lib/data/model-seed-continental-1961-69';
import { seed3100AdvanceDesign } from '@/lib/data/model-seed-3100-advance-design';
import { seed4Runner1stGen } from '@/lib/data/model-seed-4runner-1st-gen';
import { seedCamaro2ndGen } from '@/lib/data/model-seed-camaro-2nd-gen';
import { seedP1800 } from '@/lib/data/model-seed-p1800';
import { seed900Classic } from '@/lib/data/model-seed-900-classic';
import { seedF100195356 } from '@/lib/data/model-seed-f-100-1953-56';
import { seedMx5Nb } from '@/lib/data/model-seed-mx-5-nb';
import { seedWranglerYj } from '@/lib/data/model-seed-wrangler-yj';
import { seedMCoupeZ3 } from '@/lib/data/model-seed-m-coupe-z3';
import { seed280zx } from '@/lib/data/model-seed-280zx';
import { seedImpala196164 } from '@/lib/data/model-seed-impala-1961-64';
import { seedGClassW463 } from '@/lib/data/model-seed-g-class-w463';
import { seedCivicSiEm1 } from '@/lib/data/model-seed-civic-si-em1';
import { seedMr2Aw11 } from '@/lib/data/model-seed-mr2-aw11';
import { seedXk120 } from '@/lib/data/model-seed-xk120';
import { seedCorvair } from '@/lib/data/model-seed-corvair';
import { seed3000gtVr4 } from '@/lib/data/model-seed-3000gt-vr-4';
import { seedFirebird1stGen } from '@/lib/data/model-seed-firebird-1st-gen';
import { seedV8Vantage200617 } from '@/lib/data/model-seed-v8-vantage-2006-17';
import { seedImprezaWrxStiGd } from '@/lib/data/model-seed-impreza-wrx-sti-gd';
import { seedMondial } from '@/lib/data/model-seed-mondial';
import { seedGallardo } from '@/lib/data/model-seed-gallardo';
import { seedSilverShadow } from '@/lib/data/model-seed-silver-shadow';
import { seedRoadRunner196870 } from '@/lib/data/model-seed-road-runner-1968-70';
import { seedGtv105 } from '@/lib/data/model-seed-gtv-105';
import { seedThingType181 } from '@/lib/data/model-seed-thing-type-181';
import { seedWranglerTj } from '@/lib/data/model-seed-wrangler-tj';
import { seedMga } from '@/lib/data/model-seed-mga';
import { seedLandCruiser100 } from '@/lib/data/model-seed-land-cruiser-100';
import { seedRiviera196365 } from '@/lib/data/model-seed-riviera-1963-65';
import { seedSkylineR33 } from '@/lib/data/model-seed-skyline-r33';
import { seedEClassW124 } from '@/lib/data/model-seed-e-class-w124';
import { seedPickup197995 } from '@/lib/data/model-seed-pickup-1979-95';
import { seedNova196872 } from '@/lib/data/model-seed-nova-1968-72';
import { seedMustangSn95 } from '@/lib/data/model-seed-mustang-sn95';
import { seedM5E34 } from '@/lib/data/model-seed-m5-e34';
import { seedLs400 } from '@/lib/data/model-seed-ls-400';
import { seedElCamino196872 } from '@/lib/data/model-seed-el-camino-1968-72';
import { seedETypeS2S3 } from '@/lib/data/model-seed-e-type-s2-s3';
import { seedBoxster987 } from '@/lib/data/model-seed-boxster-987';
import { seedFjCruiser } from '@/lib/data/model-seed-fj-cruiser';
import { seedRx7Fb } from '@/lib/data/model-seed-rx-7-fb';
import { seedCamaro3rdGen } from '@/lib/data/model-seed-camaro-3rd-gen';
import { seed300zxZ31 } from '@/lib/data/model-seed-300zx-z31';
import { seedSClassW126 } from '@/lib/data/model-seed-s-class-w126';
import { seedFSeries197379 } from '@/lib/data/model-seed-f-series-1973-79';
import { seed911197477 } from '@/lib/data/model-seed-911-1974-77';
import { seedSupraA70 } from '@/lib/data/model-seed-supra-a70';
import { seedFiero } from '@/lib/data/model-seed-fiero';
import { seed6SeriesE24 } from '@/lib/data/model-seed-6-series-e24';
import { seedXk8X100 } from '@/lib/data/model-seed-xk8-x100';
import { seedMustangS197 } from '@/lib/data/model-seed-mustang-s197';
import { seedZ3 } from '@/lib/data/model-seed-z3';
import { seedCougar196770 } from '@/lib/data/model-seed-cougar-1967-70';
import { seedTacoma1stGen } from '@/lib/data/model-seed-tacoma-1st-gen';
import { seed190eW201 } from '@/lib/data/model-seed-190e-w201';
import { seed240sxS13 } from '@/lib/data/model-seed-240sx-s13';
import { seedLancerEvolutionViiiIx } from '@/lib/data/model-seed-lancer-evolution-viii-ix';
import { seedBronco198096 } from '@/lib/data/model-seed-bronco-1980-96';
import { seedIntegra3rdGen } from '@/lib/data/model-seed-integra-3rd-gen';
import { seedMonteCarlo197072 } from '@/lib/data/model-seed-monte-carlo-1970-72';
import { seedCK198898 } from '@/lib/data/model-seed-c-k-1988-98';
import { seed4Runner3rdGen } from '@/lib/data/model-seed-4runner-3rd-gen';
import { seedFirebird3rdGen } from '@/lib/data/model-seed-firebird-3rd-gen';
import { seed3SeriesE36 } from '@/lib/data/model-seed-3-series-e36';
import { seedCorvetteC7 } from '@/lib/data/model-seed-corvette-c7';
import { seedRam198193 } from '@/lib/data/model-seed-ram-1981-93';
import { seedFSeries198796 } from '@/lib/data/model-seed-f-series-1987-96';
import { seedGolfGtiMk2 } from '@/lib/data/model-seed-golf-gti-mk2';
import { seedCamaro4thGen } from '@/lib/data/model-seed-camaro-4th-gen';
import { seedGs196572 } from '@/lib/data/model-seed-gs-1965-72';
import { seed4Runner2ndGen } from '@/lib/data/model-seed-4runner-2nd-gen';
import { seedFirebird4thGen } from '@/lib/data/model-seed-firebird-4th-gen';
import { seed3SeriesE46 } from '@/lib/data/model-seed-3-series-e46';
import { seedRam19942002 } from '@/lib/data/model-seed-ram-1994-2002';
// All researched model drafts to seed (status='draft' for human review).
// Ferrari wave (2026-09-02) sits at indices 73-84: seed with ?offset=73&limit=6 then ?offset=79&limit=6.
const SEEDS = [seed964, seed240z, seed993, seedE30M3, seed308, seedSupraA80, seedNsx, seedCorvetteC2, seedMustang1stGen, seed930Turbo, seedRx7Fd, seedETypeS1, seedBronco1stGen, seedFj40, seedW113Pagoda, seedBmw2002, seedSkylineR34, seedCountach, seedTestarossa, seedShelbyCobra, seedDeLoreanDmc12, seedBmwIsetta, seedAmphicar770, seed356, seedCitroenDs,
  seedSkylineR32, seedCarrera32, seed944Turbo, seedDefender, seed300SL, seedType2Bus, seedCorvetteC3, seedCharger2ndGen, seedAlfaSpider, seedDeltaIntegrale, seedF40, seedLandCruiser60,
  seedCamaro1stGen, seedChevelleSs, seedCorvetteC1, seedCorvetteC4Zr1, seedBarracudaEBody,
  seedChallenger1stGen, seedSuperbird, seedShelbyGt350, seedGt40, seedThunderbird1stGen,
  seedF1005thGen, seedNineElevenSc, seed928, seedM5E28, seedM3E36, seedSlR107,
  seed190ECosworth, seedUrQuattro, seedGolfGtiMk1, seedDino246, seed328, seedF355, seedMiura,
  seedStratos, seedPantera, seedMgb, seedTr6, seedAustinHealey3000, seedClassicMini,
  seedRangeRoverClassic, seedMx5Na, seedRx7Fc, seed510, seed300zxZ32, seedS2000,
  seedLandCruiser80,
  seed250GtLusso, seed275Gtb, seed330Gtc, seed365Gtb4Daytona, seed512Bb, seed288Gto,
  seed348, seed456, seed550Maranello, seed360, seedF50, seedEnzo,
  seed911LongHood, seed912, seed914, seed924, seed944, seed968, seedF430, seedDb9Manual, seed911997Gt3, seed911996, seed911996Gt3, seed458, seed250TestaRossa, seed575mMaranello, seed599, seedLaFerrari, seedBoxster986, seed911997, seedM3E46, seedCorvetteC5, seedC10ActionLine, seedBeetleType1, seedMr2Sw20, seedEliseS2, seedCorvetteC6, seedGto196474, seedSpitfire, seed350z, seedMustangFoxBody, seedM5E39, seedGrandNational, seedJeepCj, seedW123, seedViperGen12, seedFordGt2005, seedVolvo240, seedCrx, seedFlaminia, seedBelAir195557, seedGrandWagoneer, seedScout, seedDiablo, seedC10SquareBody, seedTransAm197081, seedKarmannGhia, seed280z, seedCorollaAe86, seedIntegraTypeRDc2, seed190sl, seedE930Cs, seedModelA, seed442196472, seed124Spider, seedK5BlazerSquareBody, seedXjs,
  seedCherokeeXj, seedVanagon, seed3SeriesE30, seedCorvetteC4, seedSlR129, seedCayman987, seedContinental196169,
  seed3100AdvanceDesign, seed4Runner1stGen,
  seedCamaro2ndGen, seedP1800,
  seed900Classic, seedF100195356,
  seedMx5Nb, seedWranglerYj,
  seedMCoupeZ3, seed280zx,
  seedImpala196164, seedGClassW463,
  seedCivicSiEm1, seedMr2Aw11,
  seedXk120, seedCorvair,
  seed3000gtVr4, seedFirebird1stGen,
  seedV8Vantage200617, seedImprezaWrxStiGd,
  seedMondial, seedGallardo,
  seedSilverShadow, seedRoadRunner196870,
  seedGtv105, seedThingType181,
  seedWranglerTj, seedMga,
  seedLandCruiser100, seedRiviera196365, seedSkylineR33,
  seedEClassW124, seedPickup197995,
  seedNova196872, seedMustangSn95,
  seedM5E34, seedLs400,
  seedElCamino196872, seedETypeS2S3,
  seedBoxster987, seedFjCruiser,
  seedRx7Fb, seedCamaro3rdGen,
  seed300zxZ31, seedSClassW126,
  seedFSeries197379, seed911197477,
  seedSupraA70, seedFiero,
  seed6SeriesE24, seedXk8X100,
  seedMustangS197, seedZ3,
  seedCougar196770, seedTacoma1stGen,
  seed190eW201, seed240sxS13,
  seedLancerEvolutionViiiIx, seedBronco198096,
  seedIntegra3rdGen, seedMonteCarlo197072,
  seedCK198898, seed4Runner3rdGen,
  seedFirebird3rdGen, seed3SeriesE36,
  seedCorvetteC7, seedRam198193,
  seedFSeries198796, seedGolfGtiMk2,
  seedCamaro4thGen, seedGs196572, seed4Runner2ndGen, seedFirebird4thGen,
  seed3SeriesE46, seedRam19942002,
];

// Auth: header x-admin-secret OR signed fs_admin session cookie (matches other admin routes).
const isAuthorized = isAdminRequest;

// Collectibles-first starter queue. The agent drains highest priority first;
// daily-driver future-classics (4Runner et al.) sit low until collectibles are done.
const STARTER_QUEUE: { make: string; model: string; generation: string | null; priority: number }[] = [
  { make: 'Porsche', model: '911', generation: '993', priority: 95 },
  { make: 'Porsche', model: '911', generation: '930 Turbo', priority: 90 },
  { make: 'BMW', model: 'M3', generation: 'E30', priority: 90 },
  { make: 'Ferrari', model: '308 GTB/GTS', generation: null, priority: 88 },
  { make: 'Nissan', model: '240Z', generation: 'S30', priority: 86 },
  { make: 'Toyota', model: 'Supra', generation: 'A80 (Mk4)', priority: 85 },
  { make: 'Acura', model: 'NSX', generation: 'NA1/NA2', priority: 84 },
  { make: 'Mazda', model: 'RX-7', generation: 'FD', priority: 82 },
  { make: 'Chevrolet', model: 'Corvette', generation: 'C2 Sting Ray', priority: 80 },
  { make: 'Ford', model: 'Mustang', generation: '1965–1968', priority: 78 },
  { make: 'Toyota', model: '4Runner', generation: 'N120/N130 (2nd gen)', priority: 20 },
];

// Seeding 73 models is ~3,300 sequential Neon round-trips, which overruns the
// default function budget. Raise the ceiling where the plan allows it, and let
// the caller page through with ?offset=&limit= on plans that cap lower.
export const maxDuration = 300;

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: 'No database configured' }, { status: 500 });
  }

  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(process.env.DATABASE_URL);

  // 1. Create tables if they don't exist (so no drizzle-kit CLI is required).
  await sql`CREATE TABLE IF NOT EXISTS vehicle_models (
    id SERIAL PRIMARY KEY,
    slug VARCHAR(300) NOT NULL UNIQUE,
    make VARCHAR(100) NOT NULL,
    model VARCHAR(200) NOT NULL,
    generation VARCHAR(100),
    generation_code VARCHAR(50),
    trim VARCHAR(200),
    year_start INTEGER,
    year_end INTEGER,
    body_styles JSONB DEFAULT '[]',
    engines JSONB DEFAULT '[]',
    production_total INTEGER,
    production_notes TEXT,
    notable_trims JSONB DEFAULT '[]',
    specs JSONB DEFAULT '{}',
    summary TEXT,
    history TEXT,
    market_notes TEXT,
    what_to_look_for TEXT,
    common_problems TEXT,
    value_trajectory TEXT,
    hero_photo TEXT,
    hero_photo_credit TEXT,
    overall_confidence VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(20) NOT NULL DEFAULT 'draft',
    reviewed_by VARCHAR(255),
    reviewer_notes TEXT,
    ai_model VARCHAR(100),
    generated_at TIMESTAMP,
    reviewed_at TIMESTAMP,
    published_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS model_sources (
    id SERIAL PRIMARY KEY,
    model_id INTEGER NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT,
    publisher VARCHAR(200),
    source_type VARCHAR(50),
    reliability VARCHAR(20) DEFAULT 'medium',
    accessed_at TIMESTAMP DEFAULT NOW(),
    notes TEXT
  )`;
  await sql`CREATE TABLE IF NOT EXISTS model_claims (
    id SERIAL PRIMARY KEY,
    model_id INTEGER NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    section VARCHAR(50),
    claim_text TEXT NOT NULL,
    confidence VARCHAR(20) DEFAULT 'medium',
    status VARCHAR(20) DEFAULT 'unverified',
    source_ids JSONB DEFAULT '[]',
    conflict_note TEXT,
    reviewer_note TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS model_media (
    id SERIAL PRIMARY KEY,
    model_id INTEGER NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    caption TEXT,
    credit VARCHAR(255),
    source_url TEXT,
    license VARCHAR(100),
    sort_order INTEGER DEFAULT 0
  )`;
  await sql`CREATE TABLE IF NOT EXISTS model_queue (
    id SERIAL PRIMARY KEY,
    make VARCHAR(100) NOT NULL,
    model VARCHAR(200) NOT NULL,
    generation VARCHAR(100),
    priority INTEGER DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'queued',
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
  )`;

  // 2. Upsert each researched draft (idempotent — re-running refreshes them).
  const results: { slug: string; sources: number; claims: number }[] = [];
  const sp = request.nextUrl.searchParams;
  const offset = Math.max(0, Number(sp.get('offset') ?? 0) || 0);
  const limitRaw = sp.get('limit');
  const limit = limitRaw === null ? SEEDS.length : Math.max(1, Number(limitRaw) || SEEDS.length);
  // ?new=1 seeds only the seeds whose slug is not in the database yet, six at a
  // time unless ?limit= says otherwise. It never rewrites a page that exists, so
  // it is the safe button to press from a phone after a deploy adds histories.
  const onlyNew = sp.get('new') === '1';
  let batch = SEEDS.slice(offset, offset + limit);
  let remainingNew = 0;
  if (onlyNew) {
    const have = new Set(((await sql`SELECT slug FROM vehicle_models`) as { slug: string }[]).map((r) => r.slug));
    const missing = SEEDS.filter((s) => !have.has(s.slug));
    const newLimit = limitRaw === null ? 6 : limit;
    batch = missing.slice(0, newLimit);
    remainingNew = missing.length - batch.length;
  }

  for (const s of batch) {
  // Optional per-seed hero photo; most seeds do not carry one yet.
  const hero = s as unknown as { heroPhoto?: string | null; heroPhotoCredit?: string | null };
  const heroPhoto = hero.heroPhoto ?? null;
  const heroPhotoCredit = hero.heroPhotoCredit ?? null;
  const existing = (await sql`SELECT id FROM vehicle_models WHERE slug = ${s.slug} LIMIT 1`) as { id: number }[];
  let modelId: number;

  if (existing[0]) {
    modelId = existing[0].id;
    await sql`
      UPDATE vehicle_models SET
        make=${s.make}, model=${s.model}, generation=${s.generation}, generation_code=${s.generationCode},
        year_start=${s.yearStart}, year_end=${s.yearEnd},
        body_styles=${JSON.stringify(s.bodyStyles)}, engines=${JSON.stringify(s.engines)},
        production_total=${s.productionTotal}, production_notes=${s.productionNotes},
        notable_trims=${JSON.stringify(s.notableTrims)}, specs=${JSON.stringify(s.specs)},
        summary=${s.summary}, history=${s.history}, market_notes=${s.marketNotes},
        what_to_look_for=${s.whatToLookFor}, common_problems=${s.commonProblems},
        value_trajectory=${s.valueTrajectory}, overall_confidence=${s.overallConfidence},
        hero_photo=COALESCE(${heroPhoto}, hero_photo), hero_photo_credit=COALESCE(${heroPhotoCredit}, hero_photo_credit),
        ai_model='human-researched (pilot)', generated_at=NOW(), updated_at=NOW()
      WHERE id=${modelId}
    `;
    // Replace children so the seed is the source of truth.
    await sql`DELETE FROM model_claims WHERE model_id=${modelId}`;
    await sql`DELETE FROM model_sources WHERE model_id=${modelId}`;
  } else {
    const inserted = (await sql`
      INSERT INTO vehicle_models
        (slug, make, model, generation, generation_code, year_start, year_end,
         body_styles, engines, production_total, production_notes, notable_trims, specs,
         summary, history, market_notes, what_to_look_for, common_problems, value_trajectory,
         overall_confidence, status, ai_model, generated_at, hero_photo, hero_photo_credit)
      VALUES
        (${s.slug}, ${s.make}, ${s.model}, ${s.generation}, ${s.generationCode}, ${s.yearStart}, ${s.yearEnd},
         ${JSON.stringify(s.bodyStyles)}, ${JSON.stringify(s.engines)}, ${s.productionTotal}, ${s.productionNotes},
         ${JSON.stringify(s.notableTrims)}, ${JSON.stringify(s.specs)},
         ${s.summary}, ${s.history}, ${s.marketNotes}, ${s.whatToLookFor}, ${s.commonProblems}, ${s.valueTrajectory},
         ${s.overallConfidence}, 'draft', 'human-researched (pilot)', NOW(), ${heroPhoto}, ${heroPhotoCredit})
      RETURNING id
    `) as { id: number }[];
    modelId = inserted[0].id;
  }

  // 3. Insert sources, capturing ref → id mapping.
  const refToId = new Map<string, number>();
  for (const src of s.sources) {
    const r = (await sql`
      INSERT INTO model_sources (model_id, title, url, publisher, source_type, reliability, notes)
      VALUES (${modelId}, ${src.title}, ${src.url}, ${src.publisher}, ${src.sourceType}, ${src.reliability}, ${src.notes ?? null})
      RETURNING id
    `) as { id: number }[];
    refToId.set(src.ref, r[0].id);
  }

  // 4. Insert claims, resolving sourceRefs → source ids.
  for (const c of s.claims) {
    const ids = c.sourceRefs.map((ref) => refToId.get(ref)).filter((x): x is number => typeof x === 'number');
    await sql`
      INSERT INTO model_claims (model_id, section, claim_text, confidence, status, source_ids, conflict_note)
      VALUES (${modelId}, ${c.section}, ${c.claimText}, ${c.confidence}, ${c.status}, ${JSON.stringify(ids)}, ${c.conflictNote ?? null})
    `;
  }

    results.push({ slug: s.slug, sources: s.sources.length, claims: s.claims.length });
  } // end for SEEDS

  // 5. Seed the starter queue (idempotent-ish: only add rows that aren't there).
  for (const q of STARTER_QUEUE) {
    const dupe = (await sql`
      SELECT id FROM model_queue WHERE make=${q.make} AND model=${q.model}
      AND COALESCE(generation,'')=COALESCE(${q.generation},'') LIMIT 1
    `) as { id: number }[];
    if (!dupe[0]) {
      await sql`INSERT INTO model_queue (make, model, generation, priority, status)
                VALUES (${q.make}, ${q.model}, ${q.generation}, ${q.priority}, 'queued')`;
    }
  }
  // Mark the 964 as already drafted in the queue (if listed) — it's done.
  await sql`INSERT INTO model_queue (make, model, generation, priority, status)
            SELECT 'Porsche', '911', '964', 100, 'drafted'
            WHERE NOT EXISTS (SELECT 1 FROM model_queue WHERE make='Porsche' AND model='911' AND generation='964')`;

  // Seeded rows feed ISR-cached pages; clear them so a seed shows at once.
  revalidatePath('/research/models');
  revalidatePath('/research/models', 'layout');
  revalidatePath('/');
  const nextOffset = offset + batch.length;
  return NextResponse.json({
    success: true,
    seeded: results,
    count: results.length,
    total: SEEDS.length,
    offset,
    nextOffset: nextOffset < SEEDS.length ? nextOffset : null,
    remaining: Math.max(0, SEEDS.length - nextOffset),
    status: 'draft',
    onlyNew,
    remainingNew,
    message: onlyNew
      ? (results.length === 0
        ? 'Nothing new to seed. Every history in the code is already in the database.'
        : `${results.length} new ${results.length === 1 ? 'draft' : 'drafts'} seeded: ${results.map((r) => r.slug).join(', ')}.`)
      : `Tables ready. ${results.length} model drafts seeded — review them in /admin/models before publishing.`,
  });
}
