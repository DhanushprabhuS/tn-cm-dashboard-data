"""
update_dec12.py — Aug 14 - Dec 12, 2026 update for every non-press-release domain,
written to BOTH Firestore and the local .ts source files from one definition so the
two cannot drift (earlier update_*.py scripts wrote Firestore only and the .ts files
were edited separately).

Covers: newsFeed, ticker, schemes (new + updates), manifesto (status updates),
assemblyLog (new sittings), assemblyCalendar (updates / deletes / new).
cabinet.ts and stats.ts are unchanged: no cabinet change was found for this window.

Usage:
  python update_dec12.py --dry-run   # show what would change, write nothing
  python update_dec12.py             # write Firestore, then the .ts files

Re-runnable: new docs are set() by id (idempotent), and a .ts entry is only appended
when its id is not already in the file.

Sources: official tn.gov.in / cms.tn.gov.in press releases for Aug 14 - Dec 11, 2026
(see results_aug14_dec12.json and summaries_aug14_dec12.json) plus the news reports
named in each item's `source` field.
"""

import argparse
import json
import os
import re
import sys

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.join(SCRIPT_DIR, "..")
CRED_PATH = os.path.join(REPO, "cmotn-71d74-firebase-adminsdk-fbsvc-3819210b41.json")

CMO = "Source: CMO Press Release"

# ══════════════════════════════════════════════════════════════════════════════
# NEWS FEED
# ══════════════════════════════════════════════════════════════════════════════
NEWS = [
    (20260817001, "2026-08-17", "Day 100 of the government: CM Vijay enhances the cooperative crop-loan waiver under Rule 110 — loans up to ₹75,000 are now fully waived (₹953.06 crore additional cost), taking the total waiver to about ₹6,220 crore for ~13.34 lakh farmers. He also makes 'presenceless' online registration mandatory for first-sale documents of plots and flats, and releases the '100-Day Achievements' souvenir.", f"{CMO} / The News Minute", "#FFB800"),
    (20260819001, "2026-08-19", "Rule 110 in the Assembly: CM's Comprehensive Health Insurance cover raised from ₹5 lakh to ₹25 lakh a year (a manifesto promise); ₹300 crore, 400-bed super-speciality hospital at Perambur; ₹673.44 crore CM's Cancer Care Mission; milk procurement price raised from ₹38 to ₹41 per litre for 3.16 lakh+ producers; vehicles and allowances for MLAs.", f"{CMO} / DT Next", "#1A73E8"),
    (20260820001, "2026-08-20", "CM Vijay hosts the 31st Southern Zonal Council meeting at Mahabalipuram, chaired by Union Home Minister Amit Shah, with the Chief Ministers of Andhra Pradesh, Karnataka and Kerala, Telangana's Deputy CM and the Lt. Governors of Puducherry and Andaman & Nicobar.", CMO, "#FF6B00"),
    (20260824001, "2026-08-24", "Rule 110: 'Annapoorani Super Six' — cost of 3 LPG cylinders a year reimbursed to women family heads' bank accounts, for ~1.30 crore families with annual income up to ₹2.5 lakh, from Pongal 2027 (~₹4,000 crore/yr; the manifesto pledged 6). Also 'Vettri Payanam': women's free bus travel extended to Express, LSS, Deluxe and mofussil government buses from October 2 (~₹6,000 crore/yr).", f"{CMO} / DT Next", "#FF6B00"),
    (20260824002, "2026-08-24", "CM Vijay withdraws the Parandur greenfield airport project opposed by villagers of the 12 affected villages; alternative sites avoiding farmland and homes will be studied, and a new Terminal-5 (20 million passengers/yr) is planned at Chennai airport with AAI. Parandur protest committee members and farmers thank the CM the next day.", f"{CMO} / DT Next", "#00C9A7"),
    (20260831001, "2026-08-31", "Rule 110: ₹33,066 crore Transmission Improvement Scheme (196 new substations, 15,000 km of lines); ₹20,800 crore, 1,600 MW supercritical thermal plant at Thoothukudi under PPP; ₹175 crore SIPCOT Semiconductor & Electronics Park at Mathuramangalam, Kancheepuram (~₹2,000 crore investment and ~5,000 jobs expected); ₹400 crore Coimbatore FinTech Hub.", CMO, "#1A73E8"),
    (20260902001, "2026-09-02", "Rule 110: ₹4,800 crore drinking-water package including a 400 MLD desalination plant at Minjur and 24-hour supply in Avadi; cases against farmers and teachers over peaceful protests (May 2021 – April 2026) to be withdrawn; driving licences and vehicle RCs made digitally downloadable.", f"{CMO} / Open Magazine", "#1A73E8"),
    (20260903001, "2026-09-03", "CM Vijay moves a Government Resolution urging the Union Government to recognise Tamil as the primary court language of the Madras High Court. Under Rule 110 he also announces a world-class 'Tamil Nadu Olympic City' in Chennai, a 'Motor Sports City', and a new Legislative Assembly–Secretariat complex.", CMO, "#1A73E8"),
    (20260908001, "2026-09-08", "Budget Session adjourned sine die after 21 sittings (Aug 5 – Sep 8): 13 Bills taken up, including the Private Universities (Amendment) Bill passed on the final day despite objections from the CPI(M), CPI and PMK; CM Vijay made 17 Rule 110 statements. On the last day DMK MLAs were evicted by marshals after the Speaker refused to expunge the CM's remarks.", "Source: Deccan Chronicle / PTI / NewsToday", "#1A73E8"),
    (20260914001, "2026-09-14", "CM Vijay's UK investment visit: in London, MoUs and an LoI worth over ₹15,300 crore and 10,000+ jobs are signed via Guidance Tamil Nadu — Samvardhana Motherson (~₹11,000 crore, ~7,000 jobs), Wilson Power Solutions (₹300 crore, Tiruvallur), Sigma Technology and EY GCCs, and a ₹3,000 crore LoI from a European auto-components maker. Ashok Leyland's Dheeraj Hinduja and Finolex's Prakash Chhabria also call on the CM.", f"{CMO} / National Herald", "#00C9A7", True),
    (20260918001, "2026-09-18", "Walgreens India signs an MoU in CM Vijay's presence for its first Global Capability Centre in India, at DLF Downtown Taramani on Chennai's OMR GCC corridor — 250 high-value jobs in year one, with expansion planned.", CMO, "#00C9A7", True),
    (20260921001, "2026-09-21", "Starbucks signs an MoU with Guidance Tamil Nadu in CM Vijay's presence to set up its first Global Capability Centre in India, in Chennai, employing 800 tech professionals.", CMO, "#00C9A7", True),
    (20260922001, "2026-09-22", "CM Vijay extends the Perunthalaivar Kamarajar Breakfast Scheme to classes 6–8 at Thiruvanmiyur — adding ~15.30 lakh students in 7,537 government and aided schools (₹217.63 crore this year); the scheme now covers ~34.64 lakh students of classes 1–8 in 44,984 schools.", CMO, "#FF6B00"),
    (20260928001, "2026-09-28", "CM Vijay launches the Thaimaman Thanga Mothiram scheme at Government Rajaji Hospital, Madurai — a 1-gram gold ring for every baby born in a government hospital since June 22, 2026 (~1.07 lakh babies so far, ~4.41 lakh a year; ₹755.83 crore allocated).", CMO, "#FFB800"),
    (20260928002, "2026-09-28", "Madras High Court rejects DMK's K.R. Periakaruppan's election petition and upholds TVK MLA Seenivasa Sethupathi's one-vote win in Tiruppattur (83,375 vs 83,374). The Supreme Court admits his appeal on November 6 and orders the election records preserved.", "Source: The News Minute / LiveLaw", "#1A73E8"),
    (20261002001, "2026-10-02", "'Vettri Payanam' launched on Gandhi Jayanti — CM Vijay rides an MTC bus to kick off expanded free travel for women on about 12,690 government buses, including Express, Deluxe and mofussil services.", "Source: DT Next", "#FF6B00"),
    (20261009001, "2026-10-09", "TVK wins both Assembly by-elections held on October 6, with the DMK second in each: P. Sathyabama in Dharapuram (margin 9,471) and K. Maragatham Kumaravel in Madurantakam. Both had resigned as AIADMK MLAs in May to join TVK; TVK's strength rises to 110. The new MLAs call on the CM on October 12.", "Source: All India Radio / The News Minute", "#1A73E8"),
    (20261011001, "2026-10-11", "CM Vijay receives Prime Minister Narendra Modi at Chennai Airport and sees him off after his visit to Chennai.", CMO, "#FF6B00"),
    (20261012001, "2026-10-12", "Rajendra Vishwanath Arlekar — holding Tamil Nadu as additional charge since March 2026 — is appointed full-time Governor of Tamil Nadu; he formally assumes charge at Lok Bhavan, Chennai on October 15 and meets CM Vijay the same day.", "Source: DT Next / UNI", "#64a8ff"),
    (20261013001, "2026-10-13", "CM Vijay visits Vijayawada for talks with Andhra Pradesh CM N. Chandrababu Naidu on the Godavari–Cauvery link project and the release of additional Krishna water for Chennai. Separately, the Madras High Court upholds the Speaker's acceptance of six AIADMK MLAs' resignations and gives him two months to decide the related disqualification petitions.", f"{CMO} / DT Next", "#1A73E8"),
    (20261015001, "2026-10-15", "Investment day in Chennai: CM Vijay holds bilateral talks with a Singapore delegation led by Deputy PM Gan Kim Yong, inaugurates CapitaLand Data Centre Chennai 01 at Ambattur, releases the Tamil Nadu Semiconductor Ecosystem Plan (state incentives on top of India Semiconductor Mission support), and meets JSW Group chairman Sajjan Jindal.", CMO, "#00C9A7", True),
    (20261016001, "2026-10-16", "In Coimbatore, CM Vijay inaugurates the ₹301.71 crore 'Periyar Arivulagam' mega library and science centre and 89 completed projects worth ₹408.25 crore, and distributes ₹34.72 crore of welfare assistance to 9,343 beneficiaries.", CMO, "#FF6B00"),
    (20261026001, "2026-10-26", "Former DMK minister Anbil Mahesh is arrested by Chennai police after the Madras High Court denies him anticipatory bail, in a case over the alleged collection of more than ₹100 crore from private schools.", "Source: The News Minute", "#FF4757"),
    (20261027001, "2026-10-27", "Bonus and ex gratia of up to 20% ordered for Category C and D employees of state PSUs for 2025-26 — ₹367.20 crore for 2,60,497 workers (₹8,400–₹16,800 each).", CMO, "#FFB800"),
    (20261031001, "2026-10-31", "Dearness Allowance raised from 60% to 63% with effect from July 1, 2026 for ~16 lakh government employees, teachers and pensioners (₹1,858 crore a year). The government also orders withdrawal of 65 criminal cases against ~1,800 anti-NEET protesters.", CMO, "#FFB800"),
    (20261031002, "2026-10-31", "After 17 prisoners escaped Theni District Jail on October 26 (all recaptured), the deputy jailor is suspended and a superintendent transferred; on November 2 the CM constitutes a high-level committee under former DGP J.K. Tripathy to review prison security statewide.", CMO, "#FF4757"),
    (20261101001, "2026-11-01", "GOs issued for 26 new POCSO special courts (₹46.59 crore; 52 in total) and 4 new NDPS Act special courts under the Drug-Free Tamil Nadu drive.", CMO, "#FF6B00"),
    (20261107001, "2026-11-07", "CM Vijay orders implementation of the ₹2,000 crore Vetri Laptop Scheme for first- and second-year students of government and aided colleges, polytechnics and ITIs, and writes to the PM opposing any Union inspection or clearance for Karnataka's Mekedatu dam.", CMO, "#FF6B00"),
    (20261109001, "2026-11-09", "1,000 new air-conditioned electric buses ordered for Chennai MTC under the gross-cost-contract model, with ₹500 crore for depot infrastructure; ₹17.99 crore approved for vehicle tracking and panic buttons in state transport buses.", CMO, "#FF6B00"),
    (20261112001, "2026-11-12", "CM Vijay approves 6,157 apartments in 9 TNUHDB project areas across Chennai at ₹1,401.75 crore, replacing dilapidated tenements and adding EWS housing.", CMO, "#FF6B00"),
    (20261116001, "2026-11-16", "Following the CM's September 2 Rule 110 announcement, 600 cases filed between May 2021 and April 2026 over peaceful protests are withdrawn, discharging over 92,000 farmers and teachers.", CMO, "#00C9A7"),
    (20261117001, "2026-11-17", "Guidelines issued for the ₹812 crore 'Annan Seer' scheme for brides: bride's family income up to ₹2.5 lakh a year and name on a PDS ration card; applications via e-Sevai centres from 60 days before the wedding.", CMO, "#FFB800"),
    (20261119001, "2026-11-19", "Renault Group CEO François Provost and delegation call on CM Vijay at the Secretariat; the CM urges Renault to keep increasing its investment in Tamil Nadu.", CMO, "#00C9A7", True),
    (20261119002, "2026-11-19", "TVK MLA V.S. Babu of Kolathur — who defeated M.K. Stalin in May — passes away after illness; the Kolathur seat falls vacant.", "Source: The News Minute", "#FFB800"),
    (20261125001, "2026-11-25", "Second Vetri Tamil Nadu investment conclave: 78 MoUs worth ₹58,214 crore projected to create 65,786 jobs, plus foundation stones for 15 projects (₹7,925 crore) and 6 projects opened. Government's 200-day total: ~₹1.73 lakh crore across 190 MoUs, 1,98,557 jobs projected (MoU commitments, not jobs created).", f"{CMO} / DT Next", "#00C9A7", True),
    (20261126001, "2026-11-26", "For the first time, 15 days' paternity leave for male Tamil Nadu government employees — GO issued.", CMO, "#FF6B00"),
    (20261127001, "2026-11-27", "CM reviews a below-normal North East monsoon: rainfall 20% below normal, deficits in 22 districts, dam storage at 32.9%. Crop-loss enumeration (relief where loss exceeds 33%), minister teams to affected districts and a summer-2027 drinking-water plan ordered.", CMO, "#FF4757"),
    (20261128001, "2026-11-28", "Thiruparankundram row: after the Supreme Court issued contempt notices to the Chief Secretary, DGP and HR&CE officials on November 27, the Karthigai Deepam is lit at the hill's Deepathoon pillar under CRPF security; the state had sought a review of the court's order.", "Source: The Federal / Business Today", "#FF4757"),
    (20261130001, "2026-11-30", "Intuitive signs an MoU in CM Vijay's presence for its first India manufacturing facility at SIPCOT Medical Devices Park, Oragadam — over ₹820 crore over five years, initially making da Vinci 5 robotic surgical systems.", CMO, "#00C9A7", True),
    (20261201001, "2026-12-01", "CM Vijay launches the Chief Minister's Elderly Health Insurance Scheme at Tiruchirappalli — cashless treatment for ~38 lakh people aged 70+ with no income ceiling, covering 2,054 procedures at 2,168 hospitals. He also inaugurates 55 projects worth ₹224.65 crore in the city.", CMO, "#00C9A7"),
    (20261207001, "2026-12-07", "CM Vijay issues appointment orders to 1,061 people across departments, including 341 surveyors, 142 teachers, 358 compassionate appointees and 15 sportspersons under the 3% sports quota.", CMO, "#FF6B00"),
    (20261208001, "2026-12-08", "CM Vijay arrives in Norway as a special guest of the Norwegian Nobel Committee for the 2026 Nobel Peace Prize ceremony honouring Tamil Nadu-origin Navanethem Pillay; he visits the Norwegian Parliament (Storting) on December 9.", CMO, "#64a8ff"),
]

# ══════════════════════════════════════════════════════════════════════════════
# TICKER
# ══════════════════════════════════════════════════════════════════════════════
TICKER = [
    (20260817001, "FARMERS", "🌾", "Day 100: crop-loan waiver enhanced — cooperative loans up to ₹75,000 fully waived, total ~₹6,220 cr"),
    (20260819001, "HEALTH", "🏥", "CM health insurance cover to rise from ₹5 lakh to ₹25 lakh a year — announced in Assembly"),
    (20260824001, "SCHEME", "🍳", "Annapoorani Super Six: 3 free LPG cylinders a year for ~1.3 crore families from Pongal 2027"),
    (20260824002, "ORDER", "✈️", "Parandur airport project withdrawn; Terminal-5 planned at Chennai airport"),
    (20260908001, "ASSEMBLY", "🏛️", "Budget Session ends Sep 8 after 21 sittings — 13 Bills, 17 Rule 110 statements by the CM; DMK MLAs evicted on final day"),
    (20260914001, "INVESTMENT", "🇬🇧", "UK visit: ₹15,300 cr MoUs/LoI, 10,000+ jobs — Samvardhana Motherson, Wilson Power, GCCs"),
    (20260922001, "SCHEME", "🍽️", "Breakfast scheme extended to classes 6–8 — now ~34.6 lakh students in 44,984 schools"),
    (20260928001, "SCHEME", "💍", "Thaimaman Thanga Mothiram launched in Madurai — 1g gold ring for every govt-hospital newborn"),
    (20261002001, "SCHEME", "🚌", "Vettri Payanam launched — free travel for women on ~12,690 govt buses incl. Express & Deluxe"),
    (20261009001, "BYPOLL", "🗳️", "TVK wins Dharapuram & Madurantakam by-elections — strength rises to 110"),
    (20261031001, "EMPLOYEES", "💼", "DA raised from 60% to 63% from Jul 1 for ~16 lakh employees, teachers & pensioners"),
    (20261107001, "SCHEME", "💻", "₹2,000 cr Vetri Laptop Scheme ordered for govt & aided college students"),
    (20261125001, "INVESTMENT", "🏆", "200 days: ~₹1.73 lakh cr across 190 MoUs, ~1.99 lakh jobs projected — govt figures"),
    (20261130001, "INVESTMENT", "🤖", "Intuitive to make da Vinci 5 surgical robots at Oragadam — ₹820 cr, first India plant"),
    (20261201001, "HEALTH", "👴", "CM Elderly Health Insurance launched — cashless care for ~38 lakh people aged 70+"),
    (20261208001, "GLOBAL", "🕊️", "CM Vijay in Oslo as special guest at Nobel Peace Prize ceremony for Navi Pillay"),
]

# ══════════════════════════════════════════════════════════════════════════════
# SCHEMES — new entries
# ══════════════════════════════════════════════════════════════════════════════
SCHEMES_NEW = [
    dict(id=20260817001, tag="LAUNCH · AUG 17", name="📝 Mandatory Presenceless Registration — First-Sale Documents",
         status="ACTIVE", statusClass="",
         desc="From August 17, 2026, first-sale documents for plots in approved layouts and flats in apartments must be registered online without visiting a Sub-Registrar office. Parties and witnesses authenticate via Aadhaar fingerprint or iris; Sub-Registrars must act within 24 hours; registered documents can be downloaded for 60 days and carry QR codes, digital signatures and anti-forgery endorsements.",
         date="Launched: August 17, 2026 · Registration Department", dateValue="2026-08-17", color="#1A73E8"),
    dict(id=20260819001, tag="RULE 110 · AUG 19", name="🏥 CM's Comprehensive Health Insurance — ₹25 Lakh Cover",
         status="PENDING", statusClass="pending",
         desc="Announced by CM Vijay under Rule 110 on August 19, 2026: annual cover under the Chief Minister's Comprehensive Health Insurance Scheme raised from ₹5 lakh to ₹25 lakh per family, fulfilling the manifesto's ₹25 lakh health-insurance promise. Per the insurer tender (October 2026), the insurer covers up to ₹5 lakh and a state corpus fund pays the rest, and the income ceiling rises from ₹1.2 lakh to ₹2.5 lakh. Rollout date not yet announced as of December 12, 2026.",
         date="Announced: August 19, 2026 · Health & Family Welfare Department", dateValue="2026-08-19", color="#00C9A7"),
    dict(id=20260824001, tag="RULE 110 · AUG 24", name="🍳 Annapoorani Super Six — 3 Free LPG Cylinders a Year",
         status="PENDING", statusClass="pending",
         desc="First phase of the free-LPG promise, announced under Rule 110 on August 24, 2026: the cost of three LPG cylinders a year is reimbursed to the bank account of the woman head of family after delivery. About 1,30,16,104 families are eligible — annual income up to ₹2.5 lakh, economically backward, small/marginal farmer and differently-abled families. Starts Pongal 2027; about ₹4,000 crore a year. The manifesto pledged six cylinders a year.",
         date="Announced: August 24, 2026 · Food & Civil Supplies Department", dateValue="2026-08-24", color="#FFB800"),
    dict(id=20260824002, tag="LAUNCH · OCT 2", name="🚌 Vettri Payanam — Expanded Free Bus Travel for Women",
         status="ACTIVE", statusClass="",
         desc="Announced under Rule 110 on August 24, 2026 and launched on October 2, 2026 (Gandhi Jayanti): women's free travel, previously limited to ordinary town buses, is extended to Express, LSS and Deluxe government buses in cities and towns and to ordinary-fare mofussil and hill buses for inter-district travel — about 12,690 buses. No income or trip limits; transgender persons included. About ₹6,000 crore a year.",
         date="Announced: August 24, 2026 · Launched: October 2, 2026 · Transport Department", dateValue="2026-08-24", color="#FF6B00"),
    dict(id=20260922001, tag="LAUNCH · SEP 22", name="🍽️ Kamarajar Breakfast Scheme — Extended to Classes 6–8",
         status="ACTIVE", statusClass="",
         desc="CM Vijay extended the Perunthalaivar Kamarajar Breakfast Scheme to classes 6–8 on September 22, 2026 at Thiruvanmiyur, Chennai — about 15.30 lakh more students in 7,537 government and aided schools at an extra ₹217.63 crore this year. The scheme now covers about 34.64 lakh students of classes 1–8 in 44,984 schools, with ₹724 crore allocated overall.",
         date="Launched: September 22, 2026 · School Education Department", dateValue="2026-09-22", color="#FF6B00"),
    dict(id=20261029001, tag="LAUNCH · OCT 29", name="🏅 Sports Persons Development Scholarship",
         status="ACTIVE", statusClass="",
         desc="Launched by CM Vijay at the Chief Minister's Trophy 2026 closing ceremony on October 29, 2026: annual financial assistance totalling ₹1.77 crore for 2,600 athletes.",
         date="Launched: October 29, 2026 · Sports Development Authority of Tamil Nadu", dateValue="2026-10-29", color="#00C9A7"),
    dict(id=20261107001, tag="GO · NOV 7", name="💻 Vetri Laptop Scheme",
         status="ACTIVE", statusClass="",
         desc="₹2,000 crore scheme from Budget 2026-27; GO and guidelines issued November 7, 2026. Laptops for 1st- and 2nd-year UG and diploma students in government and aided arts & science, engineering, polytechnic, ITI, medical, veterinary, fisheries, agriculture and law colleges in 2026-27, plus 3rd/4th-year professional students missed in 2025-26. Engineering students get Core i5-class laptops; procurement by ELCOT.",
         date="GO Issued: November 7, 2026 · Higher Education Department", dateValue="2026-11-07", color="#1A73E8"),
    dict(id=20261126001, tag="GO · NOV 26", name="👶 Paternity Leave for Male Government Employees",
         status="ACTIVE", statusClass="",
         desc="For the first time, married male Tamil Nadu government employees get 15 days' paternity leave, usable from 15 days before childbirth or within six months after. GO issued November 26, 2026. Women employees already receive 365 days' maternity leave.",
         date="GO Issued: November 26, 2026 · Human Resources Management Department", dateValue="2026-11-26", color="#FF6B00"),
    dict(id=20261201001, tag="LAUNCH · DEC 1", name="👴 CM's Elderly Health Insurance Scheme (70+)",
         status="ACTIVE", statusClass="",
         desc="Launched by CM Vijay at Mahatma Gandhi Memorial Government Hospital, Tiruchirappalli on December 1, 2026 (GO dated November 16, 2026): cashless treatment for about 38 lakh people aged 70 and above with no income ceiling, covering 2,054 procedures at 2,168 empanelled hospitals. Enrol at www.cmchistn.com or Collectorate enrolment centres; helpline 1800 425 3993. State pensioners (NHIS) to be covered from 2027-28.",
         date="Launched: December 1, 2026 · Health & Family Welfare Department", dateValue="2026-12-01", color="#00C9A7"),
]

SCHEMES_UPDATE = {
    20260805001: dict(
        status="ACTIVE", statusClass="",
        desc="Announced in Budget 2026-27 (₹812 crore) as the funded alternative to the manifesto's ₹2,500/month cash aid for women. Guidelines issued November 17, 2026: the bride must be of legal marriage age, from a family with annual income up to ₹2.5 lakh, and named on a PDS ration card. Apply through e-Sevai centres or tnesevai.tn.gov.in from 60 days before the wedding up to the wedding day (for weddings between October 5, 2026 and January 15, 2027, by January 15, 2027).",
        date="Announced: August 5, 2026 · Guidelines: November 17, 2026 · Social Welfare Department",
    ),
    20260622001: dict(
        desc="Every child born in a Tamil Nadu government hospital to a family permanently residing in the state receives a 1-gram gold ring (unique serial number, tamper-proof pack). The scheme is rooted in the Tamil tradition of 'Thaimaaman Seer', where the maternal uncle welcomes a newborn with gifts. Effective for births from June 22, 2026; formally launched by CM Vijay at Government Rajaji Hospital, Madurai on September 28, 2026, when rings began reaching the ~1.07 lakh babies born since June 22 through 102 distribution hubs. ₹755.83 crore allocated; ~4.41 lakh babies a year.",
    ),
}

# ══════════════════════════════════════════════════════════════════════════════
# MANIFESTO — status updates (no new rows, per AGENT_SKILL.md)
# ══════════════════════════════════════════════════════════════════════════════
MANIFESTO_UPDATE = {
    20260510003: dict(status="⏳ Pending — women still receive ₹1,000/mo as of Dec 12; no GO or date for the ₹2,500 hike", progress="5%"),
    20260510004: dict(status="⏳ Announced Aug 24 — 'Annapoorani Super Six': 3 free cylinders/yr for ~1.3 cr families from Pongal 2027 (manifesto: 6)", progress="30%"),
    20260510005: dict(status="⏳ In Progress — TNPSC Group 4 (6,574 posts) notified Oct; 8,000 field-assistant posts approved; 1,061 appointments Dec 7; no cumulative total published", progress="12%"),
    20260510006: dict(status="⏳ Announced Aug 19 — CM health insurance cover ₹5L → ₹25L; insurer tender issued Oct, rollout pending", progress="40%"),
    20260510009: dict(status="⏳ Enhanced Aug 17 — loans up to ₹75,000 fully waived; total ~₹6,220 cr for ~13.34L farmers", progress="80%"),
    20260604001: dict(status="⏳ Proposal only — no Authority Act passed as of Dec 12 (separate TN Investment Promotion Commission set up Nov 3)"),
    20260604002: dict(status="⏳ In Progress — 200-day total (Nov 25): ~₹1.73L cr across 190 MoUs, 1.99L jobs projected (commitments, not jobs created)", progress="20%"),
    20260608001: dict(status="⏳ In Progress — Sep 2: ₹4,800 cr water package incl. 400 MLD Minjur desalination plant, 24-hr supply in Avadi", progress="20%"),
    20260622001: dict(status="✅ Launched — Sep 28"),
}

# ══════════════════════════════════════════════════════════════════════════════
# ASSEMBLY LOG — Budget Session sittings Aug 7 - Sep 8, 2026
# Sources: Assembly Lists of Business / proceedings on tnla.neva.gov.in, CMO Rule 110
# releases, and DT Next, Deccan Chronicle, IANS, PTI, The News Minute, The Federal,
# The Pioneer, Hans India, AIR (Aug 7 - Sep 10, 2026).
#
# Badge numbering is cumulative sittings of the 17th Assembly (First Session: Days 1-13).
# Aug 7 was the session's 3rd sitting but was never logged, so the existing Aug 10 / 11
# entries were labelled Day 16 / 17; they are corrected to Day 17 / 18 below (ids unchanged).
# ══════════════════════════════════════════════════════════════════════════════
def _sitting(dv, day, title, highlights):
    """highlights are HTML (&apos;/&amp; entities); titles are plain text like the
    hand-written entries ("Speaker & Deputy Speaker Election"), so unescape them."""
    import html
    from datetime import datetime
    title = html.unescape(title)
    d = datetime.strptime(dv, "%Y-%m-%d")
    return dict(id=int(d.strftime("%Y%m%d") + "001"), date=f"{d.strftime('%B')} {d.day}, {d.year}",
                dateValue=dv, dayNum=d.day, month=f"{d.strftime('%B')} {d.year}",
                badgeLabel=f"Day {day}", badgeClass="", title=title, highlights=highlights)


ASSEMBLY_LOG_NEW = [
    _sitting("2026-08-07", 16, "💬 General Debate on Budget 2026-27 Begins", [
        "General discussion on Budget 2026-27 opened — the debate ran over three sittings: <strong>August 7, 10 and 11</strong>.",
    ]),
    _sitting("2026-08-12", 19, "💰 Finance Minister Replies to Budget Debate", [
        "<strong>Finance Minister N. Marie Wilson</strong> replied to the general debate, saying poll promises would be implemented &apos;in due time&apos; and that tax reforms including a liquor cess would raise about <strong>₹15,000 crore</strong>; tender irregularities under the previous government were being reviewed.",
        "<strong>Agriculture Minister R. Vinoth</strong> replied to the debate on the Agriculture Budget.",
        "House adjourned for the Independence Day break; demands for grants to begin on August 17.",
    ]),
    _sitting("2026-08-17", 20, "🌾 Demands Begin — Crop-Loan Waiver Cap Raised to ₹75,000", [
        "On the government&apos;s 100th day, <strong>CM Vijay</strong> announced under Rule 110 that cooperative crop loans up to <strong>₹75,000</strong> will be fully waived — ₹953.06 crore additional, taking the total waiver to about <strong>₹6,220 crore for ~13.34 lakh farmers</strong>.",
        "Demands for grants began with <strong>Revenue</strong> (Minister K.A. Sengottaiyan: modernised multi-hazard early-warning system, Highways Act amendment, tablets for VAOs) and <strong>Health</strong> (Minister K.G. Arunraj: elderly insurance, a new Public Health Act, TN MediCity).",
        "<strong>DMK walked out</strong> after a row over drug abuse involving Minister D. Sarathkumar.",
    ]),
    _sitting("2026-08-18", 21, "🛢️ Hydrocarbon Well at Parangipettai Raised", [
        "Special attention motion by <strong>Thamimun Ansari (MJK)</strong> on HOEC&apos;s hydrocarbon well at Parangipettai; Minister <strong>V.K. Rajeev</strong> said the government will not allow projects that harm fisheries or the environment.",
    ]),
    _sitting("2026-08-19", 22, "🏥 ₹25 Lakh Health Cover Announced — &apos;Files&apos; Warning to DMK", [
        "<strong>CM Vijay</strong> (Rule 110): CM&apos;s Comprehensive Health Insurance cover raised from <strong>₹5 lakh to ₹25 lakh</strong> a year; ₹300 crore 400-bed super-speciality hospital at Perambur; ₹673.44 crore Cancer Care Mission; milk procurement price raised from ₹38 to ₹41 per litre; vehicles and allowances for MLAs.",
        "Demands for <strong>Water Resources, Rural Development &amp; Panchayat Raj and Tourism</strong> — Water Resources Minister <strong>N. Anand</strong> announced 10,000 new ponds at ₹650 crore.",
        "CM Vijay told the DMK that &apos;files&apos; on three departments were on his table.",
        "<strong>AIADMK walked out</strong> after the Speaker deferred its fishermen issue.",
    ]),
    _sitting("2026-08-20", 23, "🌾 Food &amp; Cooperation Demands", [
        "Demands for <strong>Food &amp; Consumer Protection</strong> (Minister P. Venkataramanan) and <strong>Cooperation</strong> (Minister V. Gandhiraj).",
        "Announced: 100 new direct paddy procurement centres and 150 new fair-price shops.",
    ]),
    _sitting("2026-08-21", 24, "⚖️ Justice, Energy &amp; HR&amp;CE Demands — &apos;Corruption Files&apos; Row", [
        "Demands for Administration of Justice, Prisons, Energy, Law, HR&amp;CE and Special Programme Implementation.",
        "Leader of Opposition <strong>Udhayanidhi Stalin</strong> dared the CM to open the &apos;corruption files&apos;; the Speaker warned that broadcasting expunged remarks could be a breach of privilege.",
    ]),
    _sitting("2026-08-24", 25, "🍳 Free LPG, Vettri Payanam &amp; Parandur Withdrawal", [
        "<strong>CM Vijay</strong> (Rule 110): &apos;Annapoorani Super Six&apos; — 3 free LPG cylinders a year for ~1.3 crore families from Pongal 2027; &apos;Vettri Payanam&apos; free bus travel for women extended to Express, Deluxe and mofussil buses from October 2; <strong>Parandur airport project withdrawn</strong>, with Terminal-5 planned at Chennai airport.",
        "<strong>DMK walked out</strong> over the Parandur withdrawal after the Speaker refused a debate under Rule 55.",
        "Demands for Municipal Administration &amp; Water Supply (moved by the CM), Information &amp; Publicity, Stationery &amp; Printing, School Education and Tamil Development, and Higher Education.",
        "Condolence resolution for actress Sowcar Janaki.",
    ]),
    _sitting("2026-08-25", 26, "🏭 Industries &amp; IT Demands", [
        "Demands for <strong>Natural Resources</strong> (Dr T.K. Prabhu), <strong>Industries</strong> (S. Keerthana) and <strong>IT &amp; Digital Services</strong> (Dr R. Kumar).",
        "Heated exchanges over the six vacant Assembly constituencies.",
    ]),
    _sitting("2026-08-27", 27, "🤝 Social Justice &amp; Minorities Demands — First Question Hour", [
        "Question Hour held for the first time in the session.",
        "Demands for <strong>Social Justice</strong> (Vanni Arasu) and <strong>BC/MBC &amp; Minorities Welfare</strong> (V. Sampathkumar, A.M. Shahjahan).",
        "Under a new protocol allowed by the Speaker, ministers announced schemes at the start of the debate; the opposition objected.",
    ]),
    _sitting("2026-08-28", 28, "🏠 Housing Demand — 12,648 Flats to be Rebuilt", [
        "Replies on the Social Justice and Minorities demands.",
        "Housing &amp; Urban Development demand: Minister <strong>B. Rajkumar</strong> announced rebuilding of <strong>12,648 flats</strong> and building-approval reforms.",
    ]),
    _sitting("2026-08-31", 29, "⚡ Power, Semiconductor &amp; FinTech Announcements", [
        "<strong>CM Vijay</strong> (Rule 110): ₹33,066 crore Transmission Improvement Scheme; ₹20,800 crore 1,600 MW supercritical plant at Thoothukudi (PPP); ₹175 crore SIPCOT Semiconductor Park at Mathuramangalam; ₹400 crore Coimbatore FinTech Hub.",
        "Demands for Welfare of the Differently Abled (moved by the CM), Prohibition &amp; Excise, Social Welfare and Agriculture — debates on 32 departments completed.",
        "Salary hike of up to 50% announced for TASMAC staff.",
    ]),
    _sitting("2026-09-01", 30, "🧵 Handlooms, Labour &amp; MSME Demands", [
        "Demands for Handlooms &amp; Textiles, Khadi &amp; Handicrafts, Labour Welfare &amp; Skill Development and MSME.",
        "Handlooms Minister <strong>M. Vijay Balaji</strong> announced wage increases for weavers.",
    ]),
    _sitting("2026-09-02", 31, "💧 ₹4,800 Cr Water Package — Protest Cases to be Withdrawn", [
        "<strong>CM Vijay</strong> (Rule 110): ₹4,800 crore drinking-water package incl. a 400 MLD desalination plant at Minjur and 24-hour supply in Avadi; withdrawal of cases against farmers and teachers over peaceful protests (May 2021 – April 2026); digital driving licences and RCs.",
        "DMK objected to the case-withdrawal announcement; the <strong>Speaker ruled it valid</strong> under Rule 110.",
        "Business Facilitation (Amendment) Bill introduced by Minister S. Keerthana; motions for elections to the Estimates, Public Accounts, Public Undertakings and Privileges committees.",
        "Demands for Dairy, Fisheries and Animal Husbandry.",
    ]),
    _sitting("2026-09-03", 32, "⚖️ Resolution Seeks Tamil as Madras HC Court Language", [
        "<strong>CM Vijay</strong> moved a Government Resolution urging the Union Government to recognise <strong>Tamil as the principal court language of the Madras High Court</strong>.",
        "Rule 110: a world-class &apos;Tamil Nadu Olympic City&apos; in Chennai, a &apos;Motor Sports City&apos;, and a new Legislative Assembly–Secretariat complex.",
        "Fire &amp; Rescue Services (Amendment) Bill introduced; the CM moved the Police and Fire demands.",
        "<strong>Udhayanidhi Stalin</strong> attacked the government on law and order; the CM said he would reply on Monday.",
    ]),
    _sitting("2026-09-07", 33, "👮 CM Replies on Police Demands — MLA Salaries Bill Passed", [
        "<strong>CM Vijay</strong> replied on the Police and Fire &amp; Rescue demands, citing ED papers and the Sarkaria Commission report against the DMK; cut motions were withdrawn and the grants passed.",
        "<strong>DMK staged a dharna and walked out</strong> during the CM&apos;s speech.",
        "Payment of Salaries (Amendment) Bill (MLA allowances) <strong>passed unanimously</strong> the same day; Panchayats and VAT (Second Amendment) Bills introduced.",
        "Forests, Commercial Taxes, Stamps &amp; Registration and Environment demands passed.",
    ]),
    _sitting("2026-09-08", 34, "🔚 Budget Session Ends — DMK MLAs Evicted", [
        "Final demands: Transport, PWD, Finance, Planning, State Legislature and Pensions.",
        "<strong>DMK MLAs were evicted by marshals</strong> after the Speaker refused to expunge the CM&apos;s remarks.",
        "Minister <strong>Aadhav Arjuna</strong> moved a privilege notice against former minister E.V. Velu over ₹2,000 crore of advance work orders.",
        "Private Universities (Amendment) Bill passed despite objections from the CPI(M), CPI and PMK.",
        "<strong>Speaker J.C.D. Prabhakar</strong> adjourned the House sine die after 21 sittings (Aug 5 – Sep 8); 13 Bills were taken up and the CM made 17 Rule 110 statements in the session.",
    ]),
]

ASSEMBLY_UPDATE = {
    20260810001: dict(badgeLabel="Day 17"),
    20260811001: dict(badgeLabel="Day 18"),
}

# ══════════════════════════════════════════════════════════════════════════════
# ASSEMBLY CALENDAR
# ══════════════════════════════════════════════════════════════════════════════
CALENDAR_NEW = [
    dict(id=20261119001, icon="🗳️", date="Due: by May 2027",
         title="Kolathur By-election",
         desc="Kolathur fell vacant when TVK MLA V.S. Babu — who defeated M.K. Stalin in May 2026 — died on November 19, 2026. A by-election must be held within six months of the vacancy."),
    dict(id=20270101001, icon="🏛️", date="Expected: January 2027",
         title="Next Assembly Session — Governor's Address",
         desc="No sitting since the Budget Session was adjourned sine die on September 8, 2026. A January 2027 session opening with the Governor's address is expected to take up ratification of the 132nd Constitutional Amendment (delimitation); dates not yet notified. The House must be convened by March 2027."),
]

CALENDAR_UPDATE = {
    20260800001: dict(
        date="Announced: Aug 19, 2026 · Rollout pending",
        title="₹25 Lakh Health Insurance — Rollout Pending",
        desc="CM Vijay announced under Rule 110 on August 19, 2026 that the CM's Comprehensive Health Insurance cover rises from ₹5 lakh to ₹25 lakh a year. Per the October 2026 insurer tender, the insurer covers up to ₹5 lakh and a state corpus fund pays the rest. Being implemented through the scheme — no separate bill introduced; rollout date not announced as of December 12, 2026.",
    ),
    20260513002: dict(
        date="Watch: Supreme Court appeal",
        desc="The Supreme Court stayed the Madras HC restraint on TVK MLA Seenivasa Sethupathi on May 13, 2026. On September 28 the High Court rejected DMK's K.R. Periakaruppan's election petition, upholding the one-vote win (83,375 vs 83,374); on November 6 the Supreme Court admitted his appeal and ordered the election records preserved. Pending.",
    ),
}

# Resolved: the expected Q3 2026 legislative session took place (Budget Session, Aug 5 - Sep 8).
CALENDAR_DELETE = [20260701001]


# ══════════════════════════════════════════════════════════════════════════════
# Writers
# ══════════════════════════════════════════════════════════════════════════════
def human_date(dv: str) -> str:
    from datetime import datetime
    d = datetime.strptime(dv, "%Y-%m-%d")
    return f"{d.strftime('%B')} {d.day}, {d.year}"


def js(v) -> str:
    return json.dumps(v, ensure_ascii=False)


def news_docs():
    out = []
    for row in NEWS:
        nid, dv, text, source, color = row[:5]
        hl = len(row) > 5 and row[5]
        assert str(nid)[:8] == dv.replace("-", ""), nid
        d = dict(id=nid, date=human_date(dv), dateValue=dv, text=text, source=source, color=color)
        if hl:
            d["highlight"] = True
        out.append(d)
    return out


def ticker_docs():
    return [dict(id=i, tag=t, tagIcon=ic, text=tx) for i, t, ic, tx in TICKER]


def assembly_docs():
    out = []
    for s in ASSEMBLY_LOG_NEW:
        assert str(s["id"])[:8] == s["dateValue"].replace("-", ""), s["id"]
        out.append(s)
    return out


# --- .ts helpers ------------------------------------------------------------
def ts_ids(content: str) -> set:
    return {int(x) for x in re.findall(r"\bid:\s*(\d+)", content)}


def append_ts(path: str, blocks: list, ids: list) -> int:
    with open(path, encoding="utf-8") as f:
        content = f.read()
    have = ts_ids(content)
    new = [b for b, i in zip(blocks, ids) if i not in have]
    if not new:
        return 0
    body = content.rstrip()
    assert body.endswith("];"), path
    body = body[:-2].rstrip()
    if not body.endswith(",") and not body.endswith("["):
        body += ","
    content = body + "\n" + "\n".join(new) + "\n];\n"
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    return len(new)


def _block_span(content: str, obj_id: int):
    m = re.search(rf"\bid:\s*{obj_id}\b", content)
    if not m:
        raise KeyError(obj_id)
    start = content.rfind("{", 0, m.start())
    depth, i, in_str, esc = 0, start, None, False
    while i < len(content):
        c = content[i]
        if in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == in_str:
                in_str = None
        elif c in "\"'":
            in_str = c
        elif c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return start, i + 1
        i += 1
    raise ValueError(f"unbalanced block for {obj_id}")


def update_ts(path: str, obj_id: int, fields: dict):
    with open(path, encoding="utf-8") as f:
        content = f.read()
    s, e = _block_span(content, obj_id)
    block = content[s:e]
    for k, v in fields.items():
        pat = rf'(\b{k}:\s*)("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')'
        block, n = re.subn(pat, lambda m: m.group(1) + js(v), block, count=1)
        if n != 1:
            raise KeyError(f"{path}: field {k} not found in {obj_id}")
    with open(path, "w", encoding="utf-8") as f:
        f.write(content[:s] + block + content[e:])


def delete_ts(path: str, obj_id: int):
    with open(path, encoding="utf-8") as f:
        content = f.read()
    if not re.search(rf"\bid:\s*{obj_id}\b", content):
        return
    s, e = _block_span(content, obj_id)
    line_start = content.rfind("\n", 0, s) + 1
    after = e
    while after < len(content) and content[after] in ", \t":
        after += 1
    if after < len(content) and content[after] == "\n":
        after += 1
    with open(path, "w", encoding="utf-8") as f:
        f.write(content[:line_start] + content[after:])


# --- formatters per file ----------------------------------------------------
def fmt_news(d):
    lines = ["  {", f"    id: {d['id']},", f"    date: {js(d['date'])},", f"    dateValue: {js(d['dateValue'])},",
             f"    text: {js(d['text'])},", f"    source: {js(d['source'])},"]
    lines.append(f"    color: {js(d['color'])}" + (",\n    highlight: true" if d.get("highlight") else ""))
    lines.append("  },")
    return "\n".join(lines)


def fmt_ticker(d):
    return f"  {{ id: {d['id']}, tag: {js(d['tag']) + ',':<12} tagIcon: {js(d['tagIcon'])}, text: {js(d['text'])} }},"


def fmt_scheme(d):
    return "\n".join([
        "{", f"  id: {d['id']},", f"  tag: {js(d['tag'])},", f"  name: {js(d['name'])},",
        f"  status: {js(d['status'])}, statusClass: {js(d['statusClass'])},",
        f"  desc: {js(d['desc'])},", f"  date: {js(d['date'])},", f"  dateValue: {js(d['dateValue'])},",
        f"  color: {js(d['color'])}", "},",
    ])


def fmt_assembly(d):
    lines = ["  {", f"    id: {d['id']},", f"    date: {js(d['date'])},", f"    dateValue: {js(d['dateValue'])},",
             f"    dayNum: {d['dayNum']},", f"    month: {js(d['month'])},", f"    badgeLabel: {js(d['badgeLabel'])},",
             f"    badgeClass: {js(d['badgeClass'])},", f"    title: {js(d['title'])},", "    highlights: ["]
    lines += [f"      {js(h)}," for h in d["highlights"]]
    lines.append("    ],")
    if d.get("voteResult"):
        v = d["voteResult"]
        lines.append(f"    voteResult: {{ ayes: {v['ayes']}, noes: {v['noes']}, ayesPercent: {js(v['ayesPercent'])} }},")
        lines.append("    postVoteHighlights: [")
        lines += [f"      {js(h)}," for h in d.get("postVoteHighlights", [])]
        lines.append("    ],")
    lines.append("  },")
    return "\n".join(lines)


def fmt_calendar(d):
    lines = ["  {", f"    id: {d['id']},", f"    icon: {js(d['icon'])},", f"    date: {js(d['date'])},",
             f"    title: {js(d['title'])},", f"    desc: {js(d['desc'])},"]
    if d.get("borderColor"):
        lines.append(f"    borderColor: {js(d['borderColor'])},")
    lines.append("  },")
    return "\n".join(lines)


# ══════════════════════════════════════════════════════════════════════════════
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    news, ticker, assembly = news_docs(), ticker_docs(), assembly_docs()
    for name, docs in [("newsFeed", news), ("ticker", ticker), ("schemes", SCHEMES_NEW),
                       ("assemblyLog", assembly), ("assemblyCalendar", CALENDAR_NEW)]:
        ids = [d["id"] for d in docs]
        assert len(ids) == len(set(ids)), f"duplicate ids in {name}"
    print(f"newsFeed +{len(news)} | ticker +{len(ticker)} | schemes +{len(SCHEMES_NEW)} ~{len(SCHEMES_UPDATE)} | "
          f"manifesto ~{len(MANIFESTO_UPDATE)} | assemblyLog +{len(assembly)} | "
          f"assemblyCalendar +{len(CALENDAR_NEW)} ~{len(CALENDAR_UPDATE)} -{len(CALENDAR_DELETE)}")

    import firebase_admin
    from firebase_admin import credentials, firestore
    with open(CRED_PATH, encoding="utf-8-sig") as f:
        cred = json.loads(f.read().replace("\xa0", " "))
    if not firebase_admin._apps:
        firebase_admin.initialize_app(credentials.Certificate(cred))
    db = firestore.client()

    # Pre-flight: new ids must not overwrite a different existing doc; updates must target existing docs.
    def existing(col, ids):
        refs = [db.collection(col).document(str(i)) for i in ids]
        return {int(s.id): s.to_dict() for s in db.get_all(refs) if s.exists}

    for col, docs, key in [("newsFeed", news, "text"), ("ticker", ticker, "text"), ("schemes", SCHEMES_NEW, "name"),
                           ("assemblyLog", assembly, "title"), ("assemblyCalendar", CALENDAR_NEW, "title")]:
        clash = {i: d for i, d in existing(col, [d["id"] for d in docs]).items()
                 if d.get(key) != next(x[key] for x in docs if x["id"] == i)}
        if clash:
            raise SystemExit(f"ABORT: {col} ids already used by different docs: {sorted(clash)}")
    for col, upd in [("schemes", SCHEMES_UPDATE), ("manifesto", MANIFESTO_UPDATE), ("assemblyCalendar", CALENDAR_UPDATE),
                     ("assemblyLog", ASSEMBLY_UPDATE)]:
        missing = set(upd) - set(existing(col, list(upd)))
        if missing:
            raise SystemExit(f"ABORT: {col} docs to update not found: {sorted(missing)}")
    print("Pre-flight OK (no id clashes, all update targets exist).")

    if args.dry_run:
        print("Dry run — nothing written.")
        return

    batch = db.batch()
    n = 0
    for col, docs in [("newsFeed", news), ("ticker", ticker), ("schemes", SCHEMES_NEW),
                      ("assemblyLog", assembly), ("assemblyCalendar", CALENDAR_NEW)]:
        for d in docs:
            batch.set(db.collection(col).document(str(d["id"])), d); n += 1
    for col, upd in [("schemes", SCHEMES_UPDATE), ("manifesto", MANIFESTO_UPDATE), ("assemblyCalendar", CALENDAR_UPDATE),
                     ("assemblyLog", ASSEMBLY_UPDATE)]:
        for i, fields in upd.items():
            batch.update(db.collection(col).document(str(i)), fields); n += 1
    for i in CALENDAR_DELETE:
        batch.delete(db.collection("assemblyCalendar").document(str(i))); n += 1
    assert n < 500
    batch.commit()
    print(f"Firestore: committed {n} writes in one batch.")
    write_ts(REPO, news, ticker, assembly)
    print("Done.")


def write_ts(base, news, ticker, assembly):
    p = lambda f: os.path.join(base, f)
    print("newsFeed.ts +", append_ts(p("newsFeed.ts"), [fmt_news(d) for d in news], [d["id"] for d in news]))
    print("ticker.ts +", append_ts(p("ticker.ts"), [fmt_ticker(d) for d in ticker], [d["id"] for d in ticker]))
    print("schemes.ts +", append_ts(p("schemes.ts"), [fmt_scheme(d) for d in SCHEMES_NEW], [d["id"] for d in SCHEMES_NEW]))
    print("assemblyLog.ts +", append_ts(p("assemblyLog.ts"), [fmt_assembly(d) for d in assembly], [d["id"] for d in assembly]))
    print("assemblyCalendar.ts +", append_ts(p("assemblyCalendar.ts"), [fmt_calendar(d) for d in CALENDAR_NEW], [d["id"] for d in CALENDAR_NEW]))
    for i, fields in SCHEMES_UPDATE.items():
        update_ts(p("schemes.ts"), i, fields)
    for i, fields in MANIFESTO_UPDATE.items():
        update_ts(p("manifesto.ts"), i, fields)
    for i, fields in CALENDAR_UPDATE.items():
        update_ts(p("assemblyCalendar.ts"), i, fields)
    for i, fields in ASSEMBLY_UPDATE.items():
        update_ts(p("assemblyLog.ts"), i, fields)
    for i in CALENDAR_DELETE:
        delete_ts(p("assemblyCalendar.ts"), i)


if __name__ == "__main__":
    main()
