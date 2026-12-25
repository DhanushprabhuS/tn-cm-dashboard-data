/**
 * schemes.ts — Government Orders (GOs) and Active Schemes.
 * Agent Last Updated: June 10, 2026
 *
 * HOW TO UPDATE:
 *   - Append new entries at the bottom with a new id (YYYYMMDD###).
 *   - status: "ACTIVE" | "PENDING" — statusClass: "" | "pending"
 *   - date: descriptive string like "Signed: May 10, 2026 · Dept Name"
 *   - dateValue: "YYYY-MM-DD" proper date value for UI filtering.
 *     The app extracts the date portion for Latest/Historic sorting.
 *   - color: hex color for the card's left accent border.
 */

export interface Scheme {
  id: number;         // YYYYMMDD### — date the GO was signed / announced
  tag: string;        // e.g. "GO · DAY 1" | "UPCOMING"
  name: string;
  status: 'ACTIVE' | 'PENDING';
  statusClass: '' | 'pending';
  desc: string;
  date: string;       // "Signed: May 10, 2026 · Dept" — used for sorting
  dateValue: string;  // "YYYY-MM-DD" Proper date value
  color: string;      // CSS hex
}

export const schemes: Scheme[] = [
  {
    id: 20260510001,
    tag: "GO · DAY 1",
    name: "⚡ Free Electricity Expansion Scheme",
    status: "ACTIVE", statusClass: "",
    desc: "Households consuming up to 500 units/bimonthly get 200 units free. Households consuming above 500 units continue to get 100 units free. Auto-adjusted in TNPDCL bills — no application required. Effective from May 10, 2026 via Energy (D3) Dept order.",
    date: "Signed: May 10, 2026 · Energy Department (D3)",
    dateValue: "2026-05-10",
    color: "#FF6B00"
  },
  {
    id: 20260510002,
    tag: "GO · DAY 1",
    name: "👮‍♀️ Singa Pen Sirappu Athiradi Padai",
    status: "ACTIVE", statusClass: "",
    desc: "Elite all-women special task force established statewide to address women's security concerns with faster complaint resolution. Equipped with modern facilities and dedicated officers. Covers all districts and commissionerates.",
    date: "Signed: May 10, 2026 · Home Department",
    dateValue: "2026-05-10",
    color: "#FF4757"
  },
  {
    id: 20260510003,
    tag: "GO · DAY 1",
    name: "💊 Anti-Narcotic Task Force Expansion",
    status: "ACTIVE", statusClass: "",
    desc: "65 dedicated Anti-Narcotic Task Force police stations established — 37 in district HQs (one per district) + 28 across 9 police commissionerates. Goal: Drug-free Tamil Nadu. Focus on synthetic narcotics and pharmaceutical abuse.",
    date: "Signed: May 10, 2026 · Home Department",
    dateValue: "2026-05-10",
    color: "#00C9A7"
  },
  {
    id: 20260512001,
    tag: "GO · DAY 3",
    name: "🍺 717 TASMAC Shops Ordered Shut",
    status: "ACTIVE", statusClass: "",
    desc: "CM Vijay ordered the closure of 717 retail liquor shops within two weeks for public welfare. This comprises 276 shops near places of worship, 186 near educational institutions, and 255 near bus stands.",
    date: "Signed: May 12, 2026 · Prohibition & Excise Department",
    dateValue: "2026-05-12",
    color: "#1A73E8"
  },
  {
    id: 20260518001,
    tag: "GO · DAY 9",
    name: "🍽️ Amma Unavagam Renovation & Modernisation",
    status: "ACTIVE", statusClass: "",
    desc: "CM Vijay announced the renovation and modernisation of Amma Unavagams across Tamil Nadu, which had fallen into disrepair under the previous DMK government. The initiative aims to restore and upgrade the subsidised canteens to ensure quality, hygienic affordable meals continue to reach the common people.",
    date: "Signed: May 18, 2026 · CMO",
    dateValue: "2026-05-18",
    color: "#E91E63"
  },
  {
    id: 20260515001,
    tag: "GO · DAY 6",
    name: "🎓 Tamil Pudhalvan & Pudhumai Penn — Continued",
    status: "ACTIVE", statusClass: "",
    desc: "Vijay government continued the DMK-era Tamil Pudhalvan and Pudhumai Penn scholarship schemes without disruption. ₹1,000 each deposited directly into the bank accounts of approximately 6 lakh student beneficiaries on May 15, 2026, signalling welfare continuity across administrations.",
    date: "Signed: May 15, 2026 · Higher Education Department",
    dateValue: "2026-05-15",
    color: "#7C3AED"
  },
  {
    id: 20260515002,
    tag: "UPCOMING",
    name: "👩 Magalir Urimai Thittam — Restructured at ₹2,500/month",
    status: "PENDING", statusClass: "pending",
    desc: "CM Vijay committed to continuing the Kalaignar Magalir Urimai Thittam (KMUT) monthly women's assistance scheme while requesting time to restructure it. May 2026 payment of ₹1,000 to be credited shortly. TVK's manifesto promise: raise the monthly assistance to ₹2,500 per eligible woman household head. Restructuring and eligibility finalisation underway.",
    date: "Announced: May 15, 2026 · Social Welfare Department",
    dateValue: "2026-05-15",
    color: "#D63384"
  },
  {
    id: 20260510004,
    tag: "PUBLISHED",
    name: "📄 State Financial White Paper",
    status: "ACTIVE", statusClass: "",
    desc: "Finance Minister N Marie Wilson released Tamil Nadu's Financial White Paper on June 16, 2026, exposing the state's fiscal position inherited from the previous DMK administration. Key findings: direct debt nearly ₹10 lakh crore (doubled in 5 years from ₹4.8L cr); revenue deficit at a record ₹78,324 crore; total liabilities including off-budget borrowings at ₹13.18 lakh crore; debt-to-GSDP ratio of 28.2%; 22.8 paise per rupee earned goes to interest payments alone; per-capita debt burden of ₹1.28 lakh. The white paper fulfils CM Vijay's campaign promise to expose the inherited debt burden.",
    date: "Published: June 16, 2026 · Finance Department",
    dateValue: "2026-06-16",
    color: "#FFB800"
  },
  {
    id: 20260520003,
    tag: "GO · DAY 11",
    name: "🚑 40 New Vehicles for Medical and Rural Health Services",
    status: "ACTIVE", statusClass: "",
    desc: "Honble Chief Minister Vijay flagged off 40 new vehicles for the use of the Directorate of Medical and Rural Health Services.",
    date: "Signed: May 20, 2026 · CMO",
    dateValue: "2026-05-20",
    color: "#00C9A7"
  },
  {
    id: 20260521002,
    tag: "GO · DAY 12",
    name: "🤖 Dedicated AI & IT Department Established",
    status: "ACTIVE", statusClass: "",
    desc: "Tamil Nadu became one of the first Indian states to create a dedicated Artificial Intelligence department at the cabinet level. Minister R. Kumar (Velachery) appointed to oversee AI, Information Technology & Digital Services. TN joins Kerala as a trailblazer among Indian states granting AI a standalone ministry. The move signals Tamil Nadu's ambition to lead India's AI-driven governance and digital economy.",
    date: "Signed: May 21, 2026 · IT & AI Department",
    dateValue: "2026-05-21",
    color: "#7C3AED"
  },
  {
    id: 20260521001,
    tag: "GO · DAY 12",
    name: "⚡ TNEB Green Energy Corruption Crackdown",
    status: "ACTIVE", statusClass: "",
    desc: "Within 12 days of taking office, CM Vijay's government initiated decisive action against entrenched irregularities at the Tamil Nadu Green Energy Corporation Limited (TNGECL). Energy Minister C.T.R. Nirmalkumar chaired a maiden review meeting at TNEB HQ, uncovering that senior officials had cleared solar and wind energy project approvals — including Letters of Award under the PM-KUSUM scheme — without knowledge of top management and in violation of the Model Code of Conduct during the election period. Action taken: (1) V. Kasi, Chief Finance Controller (Revenue), placed under suspension; (2) P. Chandrasekaran, Chief Engineer (Non-Conventional Energy) and TNGECL Director in-charge, placed under suspension; (3) All pension benefits of retired Director (Technical) S. Mangalanathan withheld pending departmental inquiry. A full audit of green energy approvals and tender processes is underway across TNEB and TNGECL.",
    date: "Signed: May 21, 2026 · Energy Department / TNEB",
    dateValue: "2026-05-21",
    color: "#FF4757"
  },
  {
    id: 20260522001,
    tag: "GO · DAY 13",
    name: "🤝 Coalition Power-Sharing — Congress, VCK & IUML Join Cabinet",
    status: "ACTIVE", statusClass: "",
    desc: "CM Vijay completed the TVK-led coalition power-sharing arrangement on May 22, 2026, with three alliance parties inducted into the Council of Ministers. Congress joins the Tamil Nadu government after 59 years (since 1967): S. Rajesh Kumar (Tourism) and P. Viswanathan (Higher Education). VCK's Vanni Arasu takes charge of Social Justice, Adi Dravidar Welfare & Hill Tribes. IUML's A.M. Shahjahan takes charge of Minorities Welfare & Wakf Board. The expanded 35-member cabinet represents TVK's commitment to an inclusive coalition governance model.",
    date: "Signed: May 22, 2026 · CMO",
    dateValue: "2026-05-22",
    color: "#1A73E8"
  },
{
  id: 20260525001,
  tag: "GO · DAY 13",
  name: "🌾 Cooperative Bank Crop Loan Waiver Scheme — Structured Relief for Farmers",
  status: "ACTIVE",
  statusClass: "",
  desc: "CM Vijay announced a tiered cooperative bank crop loan waiver benefiting 14.22 lakh farmers at ₹2,044 crore total expenditure. Marginal farmers: full waiver up to ₹50,000; loans ₹50k–₹1L get graded relief (₹40k→₹10k). Small farmers: 50% waiver up to ₹50k; graded relief above. Large farmers: flat ₹5,000 relief. Announced at Secretariat review chaired by CM with Agriculture, Cooperation, and Finance Ministers.",
  date: "Signed: May 25, 2026 · CMO · Agriculture & Cooperation Dept",
  dateValue: "2026-05-25",
  color: "#16a34a"
},
{
  id: 20260601001,
  tag: "GO · JUNE 1",
  name: "🚚 Thayumanavar Scheme — Doorstep PDS Delivery",
  status: "ACTIVE",
  statusClass: "",
  desc: "A flagship welfare scheme ensuring doorstep delivery of essential PDS commodities to eligible beneficiaries. The scheme aims to improve accessibility and convenience for senior citizens and differently-abled persons. Doorstep delivery for the month of June scheduled for June 2nd and 3rd.",
  date: "Announced: June 01, 2026 · Civil Supplies & Consumer Protection Dept",
  dateValue: "2026-06-01",
  color: "#00C9A7"
},
{
  id: 20260602001,
  tag: "GO · JUNE 2",
  name: "🚰 Jal Jeevan Mission 2.0 (Uyir Neer Iyakkam)",
  status: "ACTIVE",
  statusClass: "",
  desc: "Implementation of the second phase of Jal Jeevan Mission to strengthen rural and urban water infrastructure. The mission is extended until December 2028 with an initial central allocation of ₹2,177.27 crore to ensure sustainable access to safe drinking water across Tamil Nadu.",
  date: "Signed: June 02, 2026 · Municipal Administration & Water Supply Dept",
  dateValue: "2026-06-02",
  color: "#1A73E8"
},
{
  id: 20260607001,
  tag: "GO · JUNE 7",
  name: "📄 Anywhere Registration System (24/7 Online Document Registration)",
  status: "ACTIVE",
  statusClass: "",
  desc: "The Registration Department launched the 'Anywhere Registration' system enabling 24/7 online document registration. Citizens can register property sale deeds, Housing Board documents, and mortgage receipts online from anywhere without physical sub-registrar office visits. Approved documents are digitally signed and delivered via email/WhatsApp.",
  date: "Signed: June 07, 2026 · Commercial Taxes & Registration Dept",
  dateValue: "2026-06-07",
  color: "#E91E63"
},
{
  id: 20260609001,
  tag: "GO · JUNE 9",
  name: "🚔 Singappen Special Task Force Launch Ceremony",
  status: "ACTIVE",
  statusClass: "",
  desc: "Chief Minister Vijay launched the Singappen Special Task Force, a dedicated law enforcement initiative aimed at enhancing public safety and maintaining law and order across the state. The task force represents the government's commitment to modernized policing and swift action against crime.",
  date: "Launched: June 09, 2026 · Home Department",
  dateValue: "2026-06-09",
  color: "#FF4757"
},
{
  id: 20260622001,
  tag: "GO · JUN 22",
  name: "💍 Thaimaaman Thanga Mothira Thittam (Gold Ring Scheme)",
  status: "ACTIVE",
  statusClass: "",
  desc: "Every child born in a Tamil Nadu government hospital to a family permanently residing in the state receives a 1-gram gold ring (unique serial number, tamper-proof pack). The scheme is rooted in the Tamil tradition of 'Thaimaaman Seer', where the maternal uncle welcomes a newborn with gifts. Effective for births from June 22, 2026; formally launched by CM Vijay at Government Rajaji Hospital, Madurai on September 28, 2026, when rings began reaching the ~1.07 lakh babies born since June 22 through 102 distribution hubs. ₹755.83 crore allocated; ~4.41 lakh babies a year.",
  date: "GO Issued: June 22, 2026 · Health & Family Welfare Department",
  dateValue: "2026-06-22",
  color: "#FFB800"
},
{
  id: 20260624001,
  tag: "GO · JUN 24",
  name: "⚡ TNEB Mega Recruitment — 20,449 Posts",
  status: "ACTIVE",
  statusClass: "",
  desc: "Energy Minister CTR Nirmal Kumar announced in the Assembly on June 24, 2026 that 20,449 vacancies will be filled in Tamil Nadu's electricity utilities in FY 2026-27. Breakdown: 15,058 new posts (Assistant Engineers, Technical Assistants, Junior Assistants, Multi-Purpose Field Assistants across TANTRANSCO: 7,851 posts; TANGEDCO: 3,075 posts; TNGECL: 1,420 posts and others) + 5,391 Gangman posts from the 2021 selection whose appointments were pending due to delayed Finance Department approval. Official cadre recruitment notification expected in July 2026. Marking one of the largest power-sector recruitment drives in TN's history.",
  date: "Announced: June 24, 2026 · Assembly · Energy Department",
  dateValue: "2026-06-24",
  color: "#FF6B00"
},
{
  id: 20260625001,
  tag: "GO · JUN 25",
  name: "⚡ TNEB White Paper — Debt Exposed, No Tariff Hike",
  status: "ACTIVE",
  statusClass: "",
  desc: "Energy Minister CTR Nirmal Kumar released a comprehensive white paper on June 25, 2026 covering the infrastructure, finances, human resources, logistics, ongoing projects, revenue, and expenditure of Tamil Nadu Electricity Board (TNEB) and its subsidiaries. Key disclosures: power sector total debt of ₹2,47,130 crore — constituting 77.6% of Tamil Nadu's entire public sector undertaking debt. Commitments: (1) No electricity tariff hike for 2026; (2) Free electricity for farmers will continue; (3) Smart meters to be installed in all government buildings; (4) 20,449 TNEB vacancies to be filled in FY 2026-27.",
  date: "Released: June 25, 2026 · Energy Department / TNEB",
  dateValue: "2026-06-25",
  color: "#FF6B00"
},
{
  id: 20260714001,
  tag: "LAUNCH · JUL 14",
  name: "🩺 Nalam TN — Digital Health Platform",
  status: "ACTIVE", statusClass: "",
  desc: "CM Vijay launched the Nalam TN digital health platform on July 14, 2026, alongside healthcare projects worth ₹139 crore and appointment orders for 2,144 healthcare personnel (Assistant Medical Officers and Health Inspectors Grade II). Its core component, the NalamAI conversational WhatsApp chatbot (launched July 8 at Rajiv Gandhi Government General Hospital; save 96192 22999 and send 'Hi'), offers outpatient appointment booking, self-registration, doctors' prescriptions, laboratory test reports, and a locator for nearby government hospitals and health centres — in Tamil and English. First phase covers 22 districts, strengthening digital healthcare delivery across Tamil Nadu.",
  date: "Launched: July 14, 2026 · Health & Family Welfare Department",
  dateValue: "2026-07-14",
  color: "#00C9A7"
},
{
  id: 20260805001,
  tag: "BUDGET · AUG 5",
  name: "🎀 Annanin Seer — Women's Welfare Scheme",
  status: "ACTIVE", statusClass: "",
  desc: "Announced in Budget 2026-27 (₹812 crore) as the funded alternative to the manifesto's ₹2,500/month cash aid for women. Guidelines issued November 17, 2026: the bride must be of legal marriage age, from a family with annual income up to ₹2.5 lakh, and named on a PDS ration card. Apply through e-Sevai centres or tnesevai.tn.gov.in from 60 days before the wedding up to the wedding day (for weddings between October 5, 2026 and January 15, 2027, by January 15, 2027).",
  date: "Announced: August 5, 2026 · Guidelines: November 17, 2026 · Social Welfare Department",
  dateValue: "2026-08-05",
  color: "#FFB800"
},
{
  id: 20260805002,
  tag: "BUDGET · AUG 5",
  name: "🐄 Free Milch Cow Revival Scheme",
  status: "PENDING", statusClass: "pending",
  desc: "Budget 2026-27 scheme to revive free milch-cow distribution for rural women, targeting about 10,000 women per year. Budget allocation: ₹57 crore. Implementation GO yet to be issued as of August 13, 2026.",
  date: "Announced: August 5, 2026 · Budget 2026-27",
  dateValue: "2026-08-05",
  color: "#FFB800"
},
{
  id: 20260805003,
  tag: "BUDGET · AUG 5",
  name: "🏭 New SIPCOT Industrial Parks",
  status: "PENDING", statusClass: "pending",
  desc: "Budget 2026-27 commitment to develop new SIPCOT industrial parks over five years to expand manufacturing capacity and attract investment across districts. Budget allocation: ₹3,200 crore over 5 years.",
  date: "Announced: August 5, 2026 · Budget 2026-27",
  dateValue: "2026-08-05",
  color: "#1A73E8"
},
{
  id: 20260817001,
  tag: "LAUNCH · AUG 17",
  name: "📝 Mandatory Presenceless Registration — First-Sale Documents",
  status: "ACTIVE", statusClass: "",
  desc: "From August 17, 2026, first-sale documents for plots in approved layouts and flats in apartments must be registered online without visiting a Sub-Registrar office. Parties and witnesses authenticate via Aadhaar fingerprint or iris; Sub-Registrars must act within 24 hours; registered documents can be downloaded for 60 days and carry QR codes, digital signatures and anti-forgery endorsements.",
  date: "Launched: August 17, 2026 · Registration Department",
  dateValue: "2026-08-17",
  color: "#1A73E8"
},
{
  id: 20260819001,
  tag: "RULE 110 · AUG 19",
  name: "🏥 CM's Comprehensive Health Insurance — ₹25 Lakh Cover",
  status: "PENDING", statusClass: "pending",
  desc: "Announced by CM Vijay under Rule 110 on August 19, 2026: annual cover under the Chief Minister's Comprehensive Health Insurance Scheme raised from ₹5 lakh to ₹25 lakh per family, fulfilling the manifesto's ₹25 lakh health-insurance promise. Per the insurer tender (October 2026), the insurer covers up to ₹5 lakh and a state corpus fund pays the rest, and the income ceiling rises from ₹1.2 lakh to ₹2.5 lakh. Rollout date not yet announced as of December 12, 2026.",
  date: "Announced: August 19, 2026 · Health & Family Welfare Department",
  dateValue: "2026-08-19",
  color: "#00C9A7"
},
{
  id: 20260824001,
  tag: "RULE 110 · AUG 24",
  name: "🍳 Annapoorani Super Six — 3 Free LPG Cylinders a Year",
  status: "PENDING", statusClass: "pending",
  desc: "First phase of the free-LPG promise, announced under Rule 110 on August 24, 2026: the cost of three LPG cylinders a year is reimbursed to the bank account of the woman head of family after delivery. About 1,30,16,104 families are eligible — annual income up to ₹2.5 lakh, economically backward, small/marginal farmer and differently-abled families. Starts Pongal 2027; about ₹4,000 crore a year. The manifesto pledged six cylinders a year.",
  date: "Announced: August 24, 2026 · Food & Civil Supplies Department",
  dateValue: "2026-08-24",
  color: "#FFB800"
},
{
  id: 20260824002,
  tag: "LAUNCH · OCT 2",
  name: "🚌 Vettri Payanam — Expanded Free Bus Travel for Women",
  status: "ACTIVE", statusClass: "",
  desc: "Announced under Rule 110 on August 24, 2026 and launched on October 2, 2026 (Gandhi Jayanti): women's free travel, previously limited to ordinary town buses, is extended to Express, LSS and Deluxe government buses in cities and towns and to ordinary-fare mofussil and hill buses for inter-district travel — about 12,690 buses. No income or trip limits; transgender persons included. About ₹6,000 crore a year.",
  date: "Announced: August 24, 2026 · Launched: October 2, 2026 · Transport Department",
  dateValue: "2026-08-24",
  color: "#FF6B00"
},
{
  id: 20260922001,
  tag: "LAUNCH · SEP 22",
  name: "🍽️ Kamarajar Breakfast Scheme — Extended to Classes 6–8",
  status: "ACTIVE", statusClass: "",
  desc: "CM Vijay extended the Perunthalaivar Kamarajar Breakfast Scheme to classes 6–8 on September 22, 2026 at Thiruvanmiyur, Chennai — about 15.30 lakh more students in 7,537 government and aided schools at an extra ₹217.63 crore this year. The scheme now covers about 34.64 lakh students of classes 1–8 in 44,984 schools, with ₹724 crore allocated overall.",
  date: "Launched: September 22, 2026 · School Education Department",
  dateValue: "2026-09-22",
  color: "#FF6B00"
},
{
  id: 20261029001,
  tag: "LAUNCH · OCT 29",
  name: "🏅 Sports Persons Development Scholarship",
  status: "ACTIVE", statusClass: "",
  desc: "Launched by CM Vijay at the Chief Minister's Trophy 2026 closing ceremony on October 29, 2026: annual financial assistance totalling ₹1.77 crore for 2,600 athletes.",
  date: "Launched: October 29, 2026 · Sports Development Authority of Tamil Nadu",
  dateValue: "2026-10-29",
  color: "#00C9A7"
},
{
  id: 20261107001,
  tag: "GO · NOV 7",
  name: "💻 Vetri Laptop Scheme",
  status: "ACTIVE", statusClass: "",
  desc: "₹2,000 crore scheme from Budget 2026-27; GO and guidelines issued November 7, 2026. Laptops for 1st- and 2nd-year UG and diploma students in government and aided arts & science, engineering, polytechnic, ITI, medical, veterinary, fisheries, agriculture and law colleges in 2026-27, plus 3rd/4th-year professional students missed in 2025-26. Engineering students get Core i5-class laptops; procurement by ELCOT.",
  date: "GO Issued: November 7, 2026 · Higher Education Department",
  dateValue: "2026-11-07",
  color: "#1A73E8"
},
{
  id: 20261126001,
  tag: "GO · NOV 26",
  name: "👶 Paternity Leave for Male Government Employees",
  status: "ACTIVE", statusClass: "",
  desc: "For the first time, married male Tamil Nadu government employees get 15 days' paternity leave, usable from 15 days before childbirth or within six months after. GO issued November 26, 2026. Women employees already receive 365 days' maternity leave.",
  date: "GO Issued: November 26, 2026 · Human Resources Management Department",
  dateValue: "2026-11-26",
  color: "#FF6B00"
},
{
  id: 20261201001,
  tag: "LAUNCH · DEC 1",
  name: "👴 CM's Elderly Health Insurance Scheme (70+)",
  status: "ACTIVE", statusClass: "",
  desc: "Launched by CM Vijay at Mahatma Gandhi Memorial Government Hospital, Tiruchirappalli on December 1, 2026 (GO dated November 16, 2026): cashless treatment for about 38 lakh people aged 70 and above with no income ceiling, covering 2,054 procedures at 2,168 empanelled hospitals. Enrol at www.cmchistn.com or Collectorate enrolment centres; helpline 1800 425 3993. State pensioners (NHIS) to be covered from 2027-28.",
  date: "Launched: December 1, 2026 · Health & Family Welfare Department",
  dateValue: "2026-12-01",
  color: "#00C9A7"
},
{
  id: 20261212001,
  tag: "ORDER · DEC 12",
  name: "🏠 Vetri Veedu — ₹5 Lakh Rural Housing",
  status: "ACTIVE", statusClass: "",
  desc: "Unit cost under the Vetri Veedu housing scheme raised to ₹5 lakh per house on the Chief Minister's orders, with a target of 70,000 houses at ₹3,500 crore in 2026-27. A GO amending the scheme rules allows eligible families left out of earlier surveys to be included. Complaints of bribery can be lodged at police stations or Collectorates. House-construction work orders were handed out in the Nilgiris on December 18, 2026.",
  date: "Order: December 12, 2026 · Rural Development Department",
  dateValue: "2026-12-12",
  color: "#FF6B00"
},
];
