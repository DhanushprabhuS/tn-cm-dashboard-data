/**
 * ticker.ts — Breaking-news ticker items scrolling at the top of the dashboard.
 * Agent Last Updated: June 01, 2026
 *
 * HOW TO UPDATE:
 *   - Append new entries at the bottom with a new id (YYYYMMDD###).
 *   - Keep text concise — it scrolls in a single line.
 *   - tag: short label e.g. "DAY 1", "LIVE", "SCHEME", "ORDER", "ASSEMBLY", "MANIFESTO", "UPCOMING"
 */

export interface TickerItem {
  id: number;       // YYYYMMDD### — sort key
  tag: string;
  tagIcon: string;
  text: string;
}

export const tickerItems: TickerItem[] = [
  { id: 20260510001, tag: "LIVE",      tagIcon: "⚡",  text: "CM Vijay sworn in as 22nd Chief Minister of Tamil Nadu on May 10, 2026" },
  { id: 20260510002, tag: "SCHEME",    tagIcon: "📋",  text: "200 units free electricity for households consuming ≤500 units/bimonthly" },
  { id: 20260510003, tag: "ORDER",     tagIcon: "👮‍♀️", text: "Singa Pen Sirappu Athiradi Padai — All-women safety task force established" },
  { id: 20260510004, tag: "ORDER",     tagIcon: "💊",  text: "65 Anti-Narcotic Task Force units across all TN districts" },
  { id: 20260511001, tag: "DAY 1",     tagIcon: "🏛️", text: "May 11: 17th TN Assembly inaugurated — all MLAs administered oath by Pro Tem Speaker MV Karuppaiah" },
  { id: 20260512001, tag: "DAY 2",     tagIcon: "🪑",  text: "May 12: JCD Prabhakar (TVK) elected Speaker unopposed — announces digital, paperless Assembly" },
  { id: 20260513001, tag: "DAY 3",     tagIcon: "✅",  text: "May 13: Trust Vote passed — 144 Ayes vs 22 Noes. DMK + DMDK walked out. 25 AIADMK rebels backed Vijay" },
  { id: 20260513002, tag: "ASSEMBLY",  tagIcon: "🗳️", text: "TVK won 108 seats — First non-Dravidian party govt since 1967" },
  { id: 20260513003, tag: "MANIFESTO", tagIcon: "📊",  text: "₹2,500/month for women below 60 years — Implementation pending" },
  { id: 20260700001, tag: "BUDGET",    tagIcon: "📋",  text: "Budget 2026-27 presented Aug 5 by FM N Marie Wilson — ₹4.72L cr disbursements, fiscal deficit ₹1.22L cr" },
  { id: 20260522001, tag: "CABINET",   tagIcon: "👥",  text: "Cabinet expansion complete with 35 ministers from TVK, INC, VCK, and IUML coalition" },
  { id: 20260523001, tag: "DELHI VISIT", tagIcon: "✈️", text: "CM Vijay visits New Delhi for the first time since taking office to meet PM Modi and President Murmu" },
  { id: 20260523002, tag: "WELFARE",     tagIcon: "💼", text: "PWD Minister Aadhav Arjuna guarantees job security and alternative government positions for closed TASMAC shop workers" },
  { id: 20260525004, tag: "POLICY",      tagIcon: "🎬", text: "5 shows/day now allowed for new Tamil films in first 7 days — CM Vijay amends Tamil Nadu Cinemas (Regulation) Rules, 1957" },
  { id: 20260527001, tag: "DELHI",       tagIcon: "✈️", text: "May 27: CM Vijay in New Delhi — meets PM Modi at 4:30 PM; presents state memorandum on funds, welfare schemes, Cauvery & Mekedatu" },
  { id: 20260527002, tag: "ASSEMBLY",    tagIcon: "🗳️", text: "4 AIADMK MLAs (Maragatham, Jayakumar, Sathyabama, Esakki Subaya) join TVK — AIADMK strength falls to 43 seats" },
  { id: 20260527003, tag: "FARMERS",     tagIcon: "🌾", text: "Crop loan waiver up to ₹50,000 — 14.22 lakh small & marginal farmers to benefit; TN govt absorbs ₹2,044 crore" },
  { id: 20260528001, tag: "DELHI",       tagIcon: "✈️", text: "CM Vijay returns to Chennai after maiden Delhi visit — met PM Modi & FM Sitharaman; raised Mekedatu, fishermen, Tamil Thai Vazhthu" },
  { id: 20260601001, tag: "ORDER",     tagIcon: "📋", text: "Higher Education Dept announces 3,570 new seats in Polytechnic Colleges for 2026-27" },
  { id: 20260601002, tag: "SCHEME",    tagIcon: "🚚", text: "Thayumanavar Scheme: Doorstep delivery of PDS commodities on June 2nd and 3rd" },
  { id: 20260602001, tag: "ORDER",     tagIcon: "📋", text: "Jal Jeevan Mission 2.0 MoU signed — ₹2,177 crore secured for TN water projects" },
  { id: 20260602002, tag: "INFRA",     tagIcon: "🛣️", text: "Minister Aadhav Arjuna presents TN's road infra proposals to Union Minister Nitin Gadkari" },
  { id: 20260602003, tag: "GREETING",  tagIcon: "🎂", text: "CM Vijay extends 83rd birthday wishes to Isaignani Ilaiyaraaja" },
  { id: 20260603001, tag: "EVENT",     tagIcon: "💐", text: "103rd Birth Anniversary of Kalaignar M. Karunanidhi celebrated across Tamil Nadu" },
  { id: 20260603002, tag: "INDUSTRY",  tagIcon: "🚗", text: "CM Vijay meets Hyundai India MD & CEO to discuss automotive sector expansion" },
  { id: 20260603003, tag: "ENERGY",    tagIcon: "🔋", text: "Brookfield and Leap Green Energy representatives meet CM Vijay for green energy talks" },
  { id: 20260604001, tag: "SCHOOLS",   tagIcon: "📚", text: "Jun 4: Schools reopen for 2026–27 academic year — CM Vijay greets students across Tamil Nadu" },
  { id: 20260604002, tag: "INDUSTRY",  tagIcon: "🏭", text: "Thiagarajar Mills CMD calls on CM Vijay at Secretariat — textile sector growth discussed" },
  { id: 20260604003, tag: "INVESTMENT",tagIcon: "💰", text: "L&T MoU: ₹18,600 cr investment in TN — AI Data Centre (₹15,000 cr), Electronics (₹2,500 cr), Shipyard Kattupalli (₹1,100 cr) — 8,200 jobs" },
  { id: 20260605001, tag: "CABINET",   tagIcon: "🏛️", text: "CM Joseph Vijay chairs first cabinet meeting, releasing 'Vetri Tamizhagam Vision Document' with 436 projects across 35 departments" },
  { id: 20260605002, tag: "ORDER",     tagIcon: "💊", text: "Drug-Free TN: Prohibition & Excise Minister K. Vignesh seals over 700 shops selling illegal substances" },
  { id: 20260606001, tag: "POLITICS",  tagIcon: "🤝", text: "Political Shift: 300+ AIADMK members officially join Chief Minister Vijay's party, the TVK" },
  { id: 20260607001, tag: "ORDER",     tagIcon: "📄", text: "Anywhere Registration: Online 24/7 document registration system launched for public convenience" },
  { id: 20260607002, tag: "SCHOOLS",   tagIcon: "⚽", text: "Physical education classes made compulsory for classes 6 to 12 across all schools in the state" },
  { id: 20260607003, tag: "TASMAC",    tagIcon: "🍺", text: "Additional tax levy imposed on liquor and beer manufacturers to increase state revenue and plug leaks" },
  { id: 20260616001, tag: "WHITE PAPER", tagIcon: "📄", text: "Jun 16: Financial White Paper — TN debt ₹10L cr, revenue deficit ₹78,324 cr; Finance Min. Marie Wilson exposes DMK-era fiscal damage" },
  { id: 20260618001, tag: "ASSEMBLY",  tagIcon: "🏛️", text: "Jun 18: 2nd Session opens — Governor Arlekar reaffirms two-language policy, announces Social Justice Survey; DMK protests with black badges" },
  { id: 20260622001, tag: "SCHEME",    tagIcon: "💍", text: "Thaimaaman Gold Ring Scheme: every newborn in TN govt hospitals gets 1g gold ring — GO issued Jun 22, ₹755 cr annual budget" },
  { id: 20260624001, tag: "JOBS",      tagIcon: "⚡", text: "TNEB Mega Recruitment: 20,449 vacancies announced in Assembly — 15,058 new posts + 5,391 pending Gangman appointments" },
  { id: 20260625001, tag: "ENERGY",    tagIcon: "⚡", text: "TNEB White Paper: power sector debt ₹2.47L cr — No tariff hike for 2026, free electricity for farmers continues" },
  { id: 20260707001, tag: "INVESTMENT",tagIcon: "⚡", text: "Hitachi Energy signs ₹1,000 cr MoU — HVDC tech and manufacturing expansion in Chennai and Chengalpattu, 1,000 high-tech jobs" },
  { id: 20260709001, tag: "INVESTMENT",tagIcon: "🔋", text: "Vikram Solar to build ₹15,037 cr BESS plant at SIPCOT Gangaikondan, Tirunelveli — 2,670 jobs, TN's largest energy-storage investment" },
  { id: 20260710001, tag: "KARUR",     tagIcon: "🏭", text: "CM Vijay in Karur: ₹850 cr Adidas footwear plant phase II foundation laid — job orders handed to 31 families of crush victims" },
  { id: 20260714001, tag: "HEALTH",    tagIcon: "🩺", text: "Nalam TN digital health platform launched — NalamAI WhatsApp chatbot for OP booking; ₹139 cr projects, 2,144 health staff appointed" },
  { id: 20260720001, tag: "INVESTMENT",tagIcon: "🚗", text: "Ford Motor to restart Maraimalainagar engine plant — ₹3,250 cr investment, ~600 jobs" },
  { id: 20260730001, tag: "INVESTMENT",tagIcon: "🌐", text: "4 global MoUs signed: Chubb & Nordex GCCs, MotiveLink ₹300 cr plant, Univ. of Western Australia's first India campus in Chennai" },
  { id: 20260805002, tag: "BUDGET",    tagIcon: "💰", text: "Budget 2026-27: ₹2,500/mo women's aid, free LPG & senior pension NOT funded — 'Annanin Seer' gold/saree scheme (₹812 cr) instead" },
  { id: 20260806001, tag: "FARMERS",   tagIcon: "🌾", text: "Agriculture Budget: ₹5,932 cr cooperative crop loan waiver for 14.43 lakh farmers" },
  { id: 20260810001, tag: "ASSEMBLY",  tagIcon: "🏛️", text: "Assembly unanimously mandates 'Tamil Thai Vazhthu' at the start of all govt functions, schools and PSUs statewide" },
  { id: 20260813001, tag: "INVESTMENT",tagIcon: "🏆", text: "100 Days: Vetri TN Investors Conclave nets ₹1,02,514 cr across 104 MoUs, ~1.21 lakh jobs projected — govt-claimed figure, disputed by opposition" },
  { id: 20260817001, tag: "FARMERS",   tagIcon: "🌾", text: "Day 100: crop-loan waiver enhanced — cooperative loans up to ₹75,000 fully waived, total ~₹6,220 cr" },
  { id: 20260819001, tag: "HEALTH",    tagIcon: "🏥", text: "CM health insurance cover to rise from ₹5 lakh to ₹25 lakh a year — announced in Assembly" },
  { id: 20260824001, tag: "SCHEME",    tagIcon: "🍳", text: "Annapoorani Super Six: 3 free LPG cylinders a year for ~1.3 crore families from Pongal 2027" },
  { id: 20260824002, tag: "ORDER",     tagIcon: "✈️", text: "Parandur airport project withdrawn; Terminal-5 planned at Chennai airport" },
  { id: 20260908001, tag: "ASSEMBLY",  tagIcon: "🏛️", text: "Budget Session ends Sep 8 after 21 sittings — 13 Bills, 17 Rule 110 statements by the CM; DMK MLAs evicted on final day" },
  { id: 20260914001, tag: "INVESTMENT", tagIcon: "🇬🇧", text: "UK visit: ₹15,300 cr MoUs/LoI, 10,000+ jobs — Samvardhana Motherson, Wilson Power, GCCs" },
  { id: 20260922001, tag: "SCHEME",    tagIcon: "🍽️", text: "Breakfast scheme extended to classes 6–8 — now ~34.6 lakh students in 44,984 schools" },
  { id: 20260928001, tag: "SCHEME",    tagIcon: "💍", text: "Thaimaman Thanga Mothiram launched in Madurai — 1g gold ring for every govt-hospital newborn" },
  { id: 20261002001, tag: "SCHEME",    tagIcon: "🚌", text: "Vettri Payanam launched — free travel for women on ~12,690 govt buses incl. Express & Deluxe" },
  { id: 20261009001, tag: "BYPOLL",    tagIcon: "🗳️", text: "TVK wins Dharapuram & Madurantakam by-elections — strength rises to 110" },
  { id: 20261031001, tag: "EMPLOYEES", tagIcon: "💼", text: "DA raised from 60% to 63% from Jul 1 for ~16 lakh employees, teachers & pensioners" },
  { id: 20261107001, tag: "SCHEME",    tagIcon: "💻", text: "₹2,000 cr Vetri Laptop Scheme ordered for govt & aided college students" },
  { id: 20261125001, tag: "INVESTMENT", tagIcon: "🏆", text: "200 days: ~₹1.73 lakh cr across 190 MoUs, ~1.99 lakh jobs projected — govt figures" },
  { id: 20261130001, tag: "INVESTMENT", tagIcon: "🤖", text: "Intuitive to make da Vinci 5 surgical robots at Oragadam — ₹820 cr, first India plant" },
  { id: 20261201001, tag: "HEALTH",    tagIcon: "👴", text: "CM Elderly Health Insurance launched — cashless care for ~38 lakh people aged 70+" },
  { id: 20261208001, tag: "GLOBAL",    tagIcon: "🕊️", text: "CM Vijay in Oslo as special guest at Nobel Peace Prize ceremony for Navi Pillay" },
  { id: 20261212002, tag: "ASSEMBLY",  tagIcon: "🏛️", text: "Speaker rejects AIADMK plea to disqualify 4 ex-AIADMK MLAs who joined TVK" },
  { id: 20261215001, tag: "COURT",     tagIcon: "⚖️", text: "Thiruparankundram contempt: SC orders Chief Secretary & DGP to appear in person on Jan 11" },
  { id: 20261219001, tag: "METRO",     tagIcon: "🚇", text: "Chennai Metro Phase II: TBM 'Peacock' breaks through at Boat Club — 31st tunnel breakthrough" },
  { id: 20261221001, tag: "CAUVERY",   tagIcon: "💧", text: "Mekedatu: CM asks PM to cancel wildlife-board clearance for Karnataka survey; all-party meet Dec 28" },
  { id: 20261223001, tag: "DROUGHT",   tagIcon: "🌾", text: "24 districts declared drought-affected — ₹1,000 cr first-phase relief released" },
  { id: 20261224001, tag: "INVESTMENT", tagIcon: "🏭", text: "Cabinet clears 17 industrial projects worth ₹97,060 cr, 40,335 jobs" },
];
