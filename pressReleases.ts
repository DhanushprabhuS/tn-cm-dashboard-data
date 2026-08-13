/**
 * pressReleases.ts — Official Government Press Releases from tn.gov.in / cms.tn.gov.in
 * Agent Last Updated: May 27, 2026
 *
 * THIS IS THE PRIMARY FILE THE AI AGENT UPDATES — check daily.
 *
 * HOW TO UPDATE:
 *   - Append new entries at the BOTTOM of the array.
 *   - id format: YYYYMMDD### (e.g. 20260517001 for first release on May 17)
 *   - date: "Month DD, YYYY" (e.g. "May 17, 2026") — used for sorting
 *   - url: direct link to image (jpg/png) or PDF on cms.tn.gov.in
 *     If no specific URL: use "https://www.tn.gov.in/press_release.php"
 *   - Image URLs ending in .jpg/.png will show a thumbnail + lightbox in the app.
 *   - PDF URLs will show a "View on tn.gov.in" link.
 */

export interface PressRelease {
  id: number;       // YYYYMMDD### — sort key
  dept: string[];
  date: string;     // "May 16, 2026"
  title: string;
  summary: string;
  imageUrls?: string[];
  pdfUrls?: string[];
  dateValue: string; // "YYYY-MM-DD"
  highlight?: boolean; // true for major company / foreign investor meetings with CM
}

export const pressReleases: PressRelease[] = [
  {
    id: 20260510001,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Establishment of Singa Pen Sirappu Athiradi Padai",
    summary: "All-women special task force established statewide for enhanced women's security. Special facilities and dedicated officers covering all districts and commissionerates.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260510002,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Free Electricity — 200 Units for Eligible Households",
    summary: "Households consuming ≤500 units/bimonthly eligible for 200 free units. Above 500 units: 100 units free. Auto-adjusted in TNPDCL bills, effective immediately.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260510003,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "65 Anti-Narcotic Task Force Stations — District-wise Rollout",
    summary: "37 stations at district HQs (one per district) + 28 across 9 police commissionerates. Goal: drug-free Tamil Nadu with focus on synthetic narcotics.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260510004,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Governor of Tamil Nadu administered the Oath of Office and Oath of Secrecy to Thiru C. Joseph Vijay as the Honble Chief Minister of Tamil Nadu",
    summary: "Swearing-in Ceremony of Thiru C. Joseph Vijay as Chief Minister, held at Nehru Indoor Stadium, Chennai, with the Governor administering the oath.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510005,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "The Chief Secretary extended warm welcome to Thiru C. Joseph Vijay, Honble Chief Minister designate",
    summary: "The Chief Secretary welcomed the new Chief Minister designate upon his arrival for the Swearing-in Ceremony.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510006,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Chief Minister received an enthusiastic welcome from the general public upon his arrival to the Secretariat",
    summary: "The newly sworn-in Chief Minister was greeted by members of the public upon his first arrival at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526r.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510007,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Thiru Rahul Gandhi was extended warm welcome by the Honble Chief Minister designate",
    summary: "Leader of the Opposition in Lok Sabha, Thiru Rahul Gandhi, was welcomed by the Chief Minister designate at the swearing-in ceremony.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510008,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Governor took group photo with the Honble Chief Minister and newly inducted Ministers",
    summary: "A group photograph of the Governor, Chief Minister, and the new Council of Ministers with Thiru Rahul Gandhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526u.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510009,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Governor administered Oath of Office to Thiru Karuppaiah as Pro-tem Speaker",
    summary: "The Governor administered the oath of office to the Pro-tem Speaker of the Tamil Nadu Legislative Assembly in the presence of the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526_za.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510010,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Chief Minister called on the Dravidar Kazhagam President Thiru K. Veeramani",
    summary: "The new Chief Minister paid a visit to the Dravidar Kazhagam President at Periyar Thidal, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526_zd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510011,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Chief Minister paid floral tributes at Thanthai Periyar Memorial",
    summary: "The Chief Minister paid respects at the Thanthai Periyar Memorial.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526_ze.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510012,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Chief Minister signed Government Orders for free electricity scheme and other initiatives",
    summary: "Upon assuming office, the CM signed G.O.s for a free electricity scheme, the formation of 'Singa Pen' special force, and anti-narcotics units.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526_cs.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510013,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Chief Minister chaired a meeting on the status of Law and Order",
    summary: "The Chief Minister reviewed the prevailing law and order situation in the state.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526x.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510014,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Honble Chief Minister signed three significant Government orders to fulfill election manifesto promises",
    summary: "The Chief Minister's first official actions included signing G.O.s for key electoral promises.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526o.jpg"],
    pdfUrls: []
  },
  {
    id: 20260510015,
    dept: ["CMO"],
    date: "May 10, 2026",
    dateValue: "2026-05-10",
    title: "Inaugural address of Thiru. C. Joseph Vijay after being sworn in as the Honble Chief Minister",
    summary: "The text and summary of the new Chief Minister's first address after taking the oath of office.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100526j.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511001,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "The Pro-tem Speaker administered oath to the Honble Chief Minister as Member of the Legislative Assembly",
    summary: "The Chief Minister took oath as an MLA from the Pro-tem Speaker.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511002,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "Nominations for Assembly Speaker and Deputy Speaker posts were filed in the presence of Honble Chief Minister",
    summary: "Nominations for the key legislative positions were filed in the Chief Minister's presence.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511003,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "Honble Chief Minister called on former Chief Minister Thiru M.K. Stalin",
    summary: "The new Chief Minister called on and exchanged greetings with the former Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511004,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "Honble Chief Minister called on Thiru Vaiko, General Secretary, MDMK",
    summary: "The Chief Minister met with the MDMK general secretary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511005,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "Honble Chief Minister called on Dr. Anbumani Ramadoss, President, PMK",
    summary: "The Chief Minister met with the PMK president.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511006,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "Honble Chief Minister called on Thiru Seeman, Chief Coordinator, Naam Tamilar Katchi",
    summary: "The Chief Minister met with the Naam Tamilar Katchi chief coordinator.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_j.jpg"],
    pdfUrls: []
  },
  {
    id: 20260511007,
    dept: ["CMO"],
    date: "May 11, 2026",
    dateValue: "2026-05-11",
    title: "Honble Chief Minister received a petition from Thiru P. Ayyakannu regarding pending dues",
    summary: "The Chief Minister met with a farmers' association president who submitted a petition on pending dues.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110526_k.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512001,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister delivered felicitation address on the assumption of Office by the Speaker and Deputy Speaker",
    summary: "The Chief Minister spoke at the ceremony where the new Speaker and Deputy Speaker of the Assembly assumed office.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512002,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Thiru J.C.D. Prabhakar assumed office as Speaker of the Tamil Nadu Legislative Assembly",
    summary: "The newly elected Speaker took office in the presence of the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512003,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister called on Professor Kader Mohideen, National President, IUML",
    summary: "The Chief Minister met with the national president of the Indian Union Muslim League.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512004,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister felicitated Thiru M. Ravishankar on his assumption as Deputy Speaker",
    summary: "The Chief Minister congratulated the new Deputy Speaker of the Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512005,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister felicitated Thiru J.C.D. Prabhakar on his assumption as Speaker",
    summary: "The Chief Minister congratulated the new Speaker of the Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526_j.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512006,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister called on Thiru Thol. Thirumavalavan, President, VCK",
    summary: "The Chief Minister met with the Viduthalai Chiruthaigal Katchi president.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526k.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512007,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister called on Thiru K. Selvaperunthagai, President, TNCC",
    summary: "The Chief Minister met with the Tamil Nadu Congress Committee president.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526l.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512008,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister called on AIADMK legislators",
    summary: "The Chief Minister met with several AIADMK legislators.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526m.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512009,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister chaired a review meeting on Municipal and Rural Development Departments",
    summary: "The Chief Minister reviewed the functioning of key infrastructure and rural development departments.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260512010,
    dept: ["CMO"],
    date: "May 12, 2026",
    dateValue: "2026-05-12",
    title: "Honble Chief Minister ordered closure of 717 liquor retail shops located near sensitive places",
    summary: "A major policy decision to close liquor shops located near places of worship, educational institutions, and bus stands within two weeks.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120526_007.PDF"]
  },
  {
    id: 20260513001,
    dept: ["CMO"],
    date: "May 13, 2026",
    dateValue: "2026-05-13",
    title: "Honble Chief Minister delivered felicitation address after winning the vote of confidence",
    summary: "The Chief Minister's address to the Legislative Assembly after successfully proving his majority.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260513002,
    dept: ["CMO"],
    date: "May 13, 2026",
    dateValue: "2026-05-13",
    title: "Statement by the Honble Chief Minister urging the Union Government to cancel NEET",
    summary: "The Chief Minister released a formal statement requesting the central government to abolish NEET and base medical admissions on Class 12 marks.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130526_e_016.pdf"]
  },
  {
    id: 20260514001,
    dept: ["CMO"],
    date: "May 14, 2026",
    dateValue: "2026-05-14",
    title: "Honble Chief Minister chaired a review meeting on the financial position of the State",
    summary: "The Chief Minister met with Finance Department officials to review the state's financial health.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260514002,
    dept: ["CMO"],
    date: "May 14, 2026",
    dateValue: "2026-05-14",
    title: "Honble Chief Minister chaired review meeting on the functioning of the Industries Department",
    summary: "A review meeting on the performance and functioning of the Industries, Investment Promotion and Commerce Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140526b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260514003,
    dept: ["CMO"],
    date: "May 14, 2026",
    dateValue: "2026-05-14",
    title: "Text of the D.O. Letter of the Hon'ble Chief Minister regarding import duty on cotton",
    summary: "The text of a letter from the Chief Minister to the Prime Minister urging the withdrawal of import duty on cotton.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140526_020.pdf"]
  },
  {
    id: 20260514004,
    dept: ["CMO"],
    date: "May 14, 2026",
    dateValue: "2026-05-14",
    title: "Honble Chief Minister announced increase in dearness allowance for Government Employees",
    summary: "The Chief Minister announced a hike in dearness allowance for state government employees and teachers from 58% to 60%.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140526_019.pdf"]
  },
  {
    id: 20260514005,
    dept: ["CMO"],
    date: "May 14, 2026",
    dateValue: "2026-05-14",
    title: "Honble Chief Minister facilitated early credit of Kalaignar Magalir Urimai Thogai for May 2026",
    summary: "The Chief Minister announced the early disbursement of a monthly financial assistance scheme to beneficiaries' bank accounts.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140526_018.pdf"]
  },
  {
    id: 20260515001,
    dept: ["Chief Electoral Officer"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "TN Legislative Assembly General Election 2026 — Completion of Counting of Votes (English)",
    summary: "Official release from the Chief Electoral Officer and Principal Secretary to Government on the completion of vote counting for the General Election to Tamil Nadu Legislative Assembly, 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526_e_033_CEO.pdf"]
  },
  {
    id: 20260515002,
    dept: ["Chief Electoral Officer"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "TN Legislative Assembly General Election 2026 — Completion of Counting of Votes (Tamil)",
    summary: "Tamil version of the official release from the Chief Electoral Officer on completion of vote counting for the General Election to Tamil Nadu Legislative Assembly, 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526_t_033_CEO.pdf"]
  },
  {
    id: 20260515003,
    dept: ["CMO"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "Chairperson & MD of TAFE and Vice Chairperson called on the Hon'ble Chief Minister",
    summary: "The Chairperson and Managing Director of TAFE along with the Vice Chairperson held a meeting with Chief Minister Vijay at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526b.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260515004,
    dept: ["CMO"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "Chairman, CII Southern Region and Team called on the Hon'ble Chief Minister",
    summary: "The Chairman of the Confederation of Indian Industry (CII) Southern Region and team met with Chief Minister Vijay to discuss investment and industry collaboration.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260515005,
    dept: ["CMO"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "Managing Director of BMW Group called on the Hon'ble Chief Minister",
    summary: "The Managing Director of BMW Group held discussions with Chief Minister Vijay, exploring potential automotive investment and expansion opportunities in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526c.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260515006,
    dept: ["CMO"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "Mr. Jim Aota, Chairman of Yamaha Motor India and Team, called on the Hon'ble Chief Minister",
    summary: "Mr. Jim Aota, Chairman of Yamaha Motor India, and his team called on Chief Minister Vijay to discuss manufacturing expansion and investment plans in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526d.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260515007,
    dept: ["CMO / Agriculture"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "CM chaired Review Meeting on Kuruvai Paddy Cultivation and Water Storage Levels in Major Dams",
    summary: "Chief Minister Vijay presided over a high-level review meeting focused on Kuruvai paddy cultivation prospects and current water storage levels across major dams in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260515008,
    dept: ["CMO"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "IAS officers called on CM with LEADS 2025 'Exemplar State' Award conferred on Tamil Nadu",
    summary: "IAS officers of the concerned departments called on Chief Minister Vijay to present the LEADS 2025 'Exemplar State' Award conferred on Tamil Nadu by the Union Government.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260515009,
    dept: ["Finance Dept"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "From Finance Department (English)",
    summary: "Official press release from the Finance Department of Tamil Nadu Government — English version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526_e_027.pdf"]
  },
  {
    id: 20260515010,
    dept: ["Finance Dept"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "From Finance Department (Tamil)",
    summary: "Official press release from the Finance Department of Tamil Nadu Government — Tamil version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526_t_027.pdf"]
  },
  {
    id: 20260515011,
    dept: ["SDAT"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "From Sports Development Authority of Tamil Nadu (English)",
    summary: "Official press release from the Sports Development Authority of Tamil Nadu — English version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526_e_026.pdf"]
  },
  {
    id: 20260515012,
    dept: ["EDII-TN"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "EDII-TN — Admissions for One-Year Certificate Course in Entrepreneurship and Innovation (CPEI-2026)",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) announces admissions for the one-year certificate course in Entrepreneurship and Innovation (CPEI-2026).",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150526_e_025.pdf"]
  },
  {
    id: 20260515013,
    dept: ["Social Welfare / Higher Education"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "CM's Statement on Kalaignar Magalir Urimai Thittam — Restructuring Underway, ₹1,000 for May to be Credited Soon",
    summary: "CM Vijay stated the government requires time to restructure the Kalaignar Magalir Urimai Thittam (KMUT). May 2026 assistance of ₹1,000 will be credited directly to beneficiaries' bank accounts shortly. TVK has promised to raise the monthly amount to ₹2,500. Separately, ₹1,000 each was deposited to ~6 lakh students under Tamil Pudhalvan and Pudhumai Penn schemes.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260515014,
    dept: ["CMO"],
    date: "May 15, 2026",
    dateValue: "2026-05-15",
    title: "CM's Statement on Petroleum Product Price Hike by Public Sector Oil Companies",
    summary: "Statement of Hon'ble Chief Minister Vijay regarding the price hike of petroleum products by Public Sector Oil Companies, urging the Union Government to roll back the hike to ease the burden on common people.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pn150526_001.pdf"]
  },
  {
    id: 20260516001,
    dept: ["Lok Bhavan"],
    date: "May 16, 2026",
    dateValue: "2026-05-16",
    title: "Governor Approves Cabinet Portfolio Allocation",
    summary: "Governor Rajendra Arlekar approved all portfolios recommended by CM Vijay. Finance → KA Sengottaiyan. Health → KG Arunraj. Industries → S. Keerthana. Energy/Law → R. Nirmalkumar.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260516002,
    dept: ["Dept of Information"],
    date: "May 16, 2026",
    dateValue: "2026-05-16",
    title: "Dr A. Arun Thamburaj IAS joined duty as Director of Information and Public Relations",
    summary: "Dr A. Arun Thamburaj IAS officially assumed charge as the new Director of Information and Public Relations, Tamil Nadu Government.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260516003,
    dept: ["Tamil Development & Info Dept"],
    date: "May 16, 2026",
    dateValue: "2026-05-16",
    title: "Minister for School Education chaired review meeting of Tamil Development and Information Department",
    summary: "Hon'ble Minister for School Education, Tamil Development, Information and Publicity presided over a comprehensive review meeting of the Tamil Development and Information Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160526d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260516004,
    dept: ["TN Legislative Assembly"],
    date: "May 16, 2026",
    dateValue: "2026-05-16",
    title: "Speaker conducted public grievance inspection in Thousand Lights Legislative Assembly Constituency",
    summary: "Hon'ble Speaker of the Tamil Nadu Legislative Assembly conducted an on-ground inspection for public grievances redressal in the Thousand Lights Legislative Assembly Constituency.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160526_sp1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260516005,
    dept: ["Municipal Admin"],
    date: "May 16, 2026",
    dateValue: "2026-05-16",
    title: "Minister Thiru P. Venkataramanan inspected renovation works at Nageswara Rao Park, Mylapore",
    summary: "Hon'ble Minister Thiru P. Venkataramanan conducted an inspection of the ongoing renovation and infrastructure development works at Nageswara Rao Park, Mylapore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160526a1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260516006,
    dept: ["Energy & Law Dept"],
    date: "May 16, 2026",
    dateValue: "2026-05-16",
    title: "Press meeting of the Hon'ble Minister for Energy Resources and Law",
    summary: "Hon'ble Minister for Energy Resources and Law addressed a press conference covering key departmental updates and policy announcements.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pn160526_002.pdf"]
  },
  {
    id: 20260518001,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "The Chairman of Federation of Indian Chambers of Commerce and Industry (FICCI) Tamil Nadu State Council called on the Honble Chief Minister",
    summary: "The Chairman of Federation of Indian Chambers of Commerce and Industry (FICCI) Tamil Nadu State Council met with Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526a.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260518002,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Representatives of Students' Federation of India, Tamil Nadu called on the Honble Chief Minister",
    summary: "Representatives of the Students' Federation of India, Tamil Nadu called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260518003,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Representatives of Tamil film active producers association called on the Honble Chief Minister and contributed Rs.10 Lakh to the Chief Minister's Public Relief Fund",
    summary: "Representatives of the Tamil film active producers association called on Chief Minister Vijay and contributed Rs.10 Lakh to the Chief Minister's Public Relief Fund.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260518004,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Honble Chief Minister announced renovation and modernisation of Amma Unavagams",
    summary: "Chief Minister Vijay announced the renovation and modernisation of Amma Unavagams across Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526_040.pdf"]
  },
  {
    id: 20260518005,
    dept: ["CMO / Energy Dept"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Honble Chief Minister chaired a review meeting of Energy Department",
    summary: "Chief Minister Vijay chaired a high-level review meeting of the Energy Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260518006,
    dept: ["Labour Dept"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Tamil Nadu Institute of Labour Studies announced last date for submission of applications for UG, PG and Diploma Courses in Labour Management (English)",
    summary: "Tamil Nadu Institute of Labour Studies announced the last date for submission of applications for UG, PG and Diploma Courses in Labour Management — English version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526_e_038.pdf"]
  },
  {
    id: 20260518007,
    dept: ["Labour Dept"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Tamil Nadu Institute of Labour Studies announced last date for submission of applications for UG, PG and Diploma Courses in Labour Management (Tamil)",
    summary: "Tamil Nadu Institute of Labour Studies announced the last date for submission of applications for UG, PG and Diploma Courses in Labour Management — Tamil version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526_t_038.pdf"]
  },
  {
    id: 20260518008,
    dept: ["Public Works & Sports Dept"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "Honble Minister for Public Works and Sports Development stated that initiatives would be taken to prepare olympic medal winners from Tamil Nadu and promote a healthy society through sports",
    summary: "The Hon'ble Minister for Public Works and Sports Development stated that initiatives would be taken to prepare Olympic medal winners from Tamil Nadu and promote a healthy society through sports.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526_pwsd1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260518009,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "The Chief Executive Officer and Senior Officials of Renault Group, India called on the Honble Chief Minister",
    summary: "The Chief Executive Officer and Senior Officials of Renault Group, India called on Chief Minister Vijay to discuss investment and expansion opportunities in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526d.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260518010,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "The Chairman of Ramco Group called on the Honble Chief Minister",
    summary: "The Chairman of Ramco Group called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526c.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260518011,
    dept: ["CMO"],
    date: "May 18, 2026",
    dateValue: "2026-05-18",
    title: "The President, Vice President and General Secretary of Madras Chamber of Commerce and Industry (MCCI) called on the Honble Chief Minister",
    summary: "The President, Vice President and General Secretary of Madras Chamber of Commerce and Industry (MCCI) called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180526b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260519001,
    dept: ["CMO"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "IAS Officer Trainees allotted to Tamil Nadu for the year 2025 called on the Honble Chief Minister",
    summary: "IAS Officer Trainees allotted to Tamil Nadu for the year 2025 called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260519002,
    dept: ["CMO"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "Representatives of associations for Differently Abled Persons called on the Honble Chief Minister",
    summary: "Representatives of associations for Differently Abled Persons called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260519003,
    dept: ["CMO"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "Executive Vice Chairperson, Managing Director and Officials of Apollo Hospitals called on the Honble Chief Minister",
    summary: "Executive Vice Chairperson, Managing Director and Officials of Apollo Hospitals called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526c.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260519004,
    dept: ["School Education"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity launched State-Level Orientation Training for new textbooks and released teachers’ handbook for classes I to III",
    summary: "Honble Minister for School Education, Tamil Development, Information and Publicity launched State-Level Orientation Training for new textbooks and released teachers' handbook for classes I to III.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260519005,
    dept: ["CMO"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "Rights activists from the transgender community and social workers called on the Honble Chief Minister",
    summary: "Rights activists from the transgender community and social workers called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260519006,
    dept: ["CMO / Relief"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "Condolence message and relief assistance to the families of the deceased and injured in the accident at a private restaurant in Thanjavur District",
    summary: "Chief Minister Vijay issued a condolence message and announced relief assistance to the families of the deceased and injured in the accident at a private restaurant in Thanjavur District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526_045.pdf"]
  },
  {
    id: 20260519007,
    dept: ["Public Works & Sports Dept"],
    date: "May 19, 2026",
    dateValue: "2026-05-19",
    title: "Honble Minister for Public Works and Sports Development chaired review meeting with sports department officials and inspected sports facilities at Jawaharlal Nehru Stadium",
    summary: "Honble Minister for Public Works and Sports Development chaired a review meeting with sports department officials and inspected sports facilities at Jawaharlal Nehru Stadium.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190526_pwsd1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520001,
    dept: ["School Education"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity released SSLC Public Examination Results for March 2026",
    summary: "Honble Minister for School Education, Tamil Development, Information and Publicity released SSLC Public Examination Results for March 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520002,
    dept: ["School Education"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity inaugurated the newly renovated 450-seat auditorium at Anna Centenary Library",
    summary: "Honble Minister for School Education, Tamil Development, Information and Publicity inaugurated the newly renovated 450-seat auditorium at Anna Centenary Library.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_sedu1.JPG"],
    pdfUrls: []
  },
  {
    id: 20260520003,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Chief Minister flagged Off 40 new vehicles for the use of the Directorate of Medical and Rural Health Services",
    summary: "Honble Chief Minister Vijay flagged off 40 new vehicles for the use of the Directorate of Medical and Rural Health Services.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520004,
    dept: ["Public Works & Sports Dept"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Minister for Public Works and Sports Development stated that sportspersons must complete higher education and extended wishes to Tamil Nadu Junior Basketball Teams",
    summary: "Honble Minister for Public Works and Sports Development stated that sportspersons must complete higher education and extended wishes to Tamil Nadu Junior Basketball Teams.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_pwsd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520005,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Chief Minister paid floral tribute to the portrait of Dravidian Luminary Pandithar Ayothidasar on his 181st birth anniversary",
    summary: "Honble Chief Minister Vijay paid floral tribute to the portrait of Dravidian Luminary Pandithar Ayothidasar on his 181st birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520006,
    dept: ["Public Works & Sports Dept"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Minister for Public Works and Sports Development facilitated direct interaction with sportspersons and sports associations",
    summary: "Honble Minister for Public Works and Sports Development facilitated direct interaction with sportspersons and sports associations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_049.pdf"]
  },
  {
    id: 20260520007,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Representatives of Tamil Nadu Small and Tiny Industries Association (TANSTIA) called on the Honble Chief Minister",
    summary: "Representatives of Tamil Nadu Small and Tiny Industries Association (TANSTIA) called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm4.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520008,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Representatives of Tamil Nadu Cauvery Farmers Association called on the Honble Chief Minister",
    summary: "Representatives of Tamil Nadu Cauvery Farmers Association called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm6.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520009,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Representatives of Textile Industry Associations called on the Honble Chief Minister and discussed Textile Sector Development",
    summary: "Representatives of Textile Industry Associations called on Chief Minister Vijay and discussed Textile Sector Development.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm8.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520010,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Tamil Nadu State Election Commissioner called on the Honble Chief Minister",
    summary: "Tamil Nadu State Election Commissioner called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm9.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520011,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Representatives of ACMA Southern Region called on the Honble Chief Minister and discussed Auto Components Sector Development",
    summary: "Representatives of ACMA Southern Region called on Chief Minister Vijay and discussed Auto Components Sector Development.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_cm10.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520012,
    dept: ["CMO"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Chief Minister chaired a review meeting on granting permission to extract alluvial soil from water bodies for the benefit of farmers",
    summary: "Chief Minister Vijay chaired a review meeting on granting permission to extract alluvial soil from water bodies for the benefit of farmers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526r.jpg"],
    pdfUrls: []
  },
  {
    id: 20260520013,
    dept: ["School Education"],
    date: "May 20, 2026",
    dateValue: "2026-05-20",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity inspected facilities at Anna Centenary Library Complex",
    summary: "Honble Minister for School Education, Tamil Development, Information and Publicity inspected facilities at Anna Centenary Library Complex.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200526_sedu2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260521001,
    dept: ["Energy Dept / TNEB"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Tamil Nadu Electricity Board initiated action over alleged irregularities in Green Energy Approvals (Release No. 056)",
    summary: "TNEB initiated formal action over alleged irregularities in the approval process for Green Energy projects in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_056.pdf"]
  },
  {
    id: 20260521002,
    dept: ["CMO"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "State General Secretary and National Secretary of Indian Union Muslim League called on the Honble Chief Minister",
    summary: "The State General Secretary and National Secretary of the Indian Union Muslim League (IUML) called on Chief Minister Vijay.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526c.JPG"],
    pdfUrls: []
  },
  {
    id: 20260521003,
    dept: ["CMO"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Honble Chief Minister with the Honble Governor and members of the new Council of Ministers – Group Photograph",
    summary: "Official group photograph of Chief Minister Vijay with Governor Rajendra Vishwanath Arlekar and all members of the newly expanded Council of Ministers following the May 21 cabinet swearing-in.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526cm.JPG"],
    pdfUrls: []
  },
  {
    id: 20260522001,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Governor administered Oath of Office and Secrecy to Ministers in the presence of the Honble Chief Minister",
    summary: "The Governor administered the oath of office and secrecy to newly appointed ministers — VCK's Vanni Arasu and IUML's A.M. Shahjahan — in the presence of Chief Minister Vijay, completing the coalition cabinet expansion.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522002,
    dept: ["Public Works and Sports Development"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Public Works and Sports Development chaired consultative meeting with sports association representatives at Nehru Indoor Stadium",
    summary: "The Minister for Public Works and Sports Development held a consultative meeting with sports association representatives to discuss development initiatives.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_pwsd1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522003,
    dept: ["Human Resources Management"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Human Resources Management chaired review meeting on department schemes",
    summary: "The Minister for Human Resources Management reviewed the schemes and functioning of the department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_hr1.JPG"],
    pdfUrls: []
  },
  {
    id: 20260522004,
    dept: ["School Education, Tamil Development, Information and Publicity"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Representatives of Tamil Nadu Theatre and Multiplex Owners Association called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "The Minister met with representatives from the theatre and multiplex owners association to discuss relevant matters.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522005,
    dept: ["Health and Family Welfare"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Representatives of Tamil Nadu Government Doctors Association and Chennai Medical College Alumni Welfare Association called on the Honble Minister for Health and Family Welfare",
    summary: "The Health Minister met with doctors' association representatives to discuss healthcare issues.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_hfw1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522006,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Chairman of Kothari Industrial Corporation called on the Honble Chief Minister",
    summary: "The Chairman of Kothari Industrial Corporation met with the Chief Minister for discussions.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526f.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260522007,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "The Chairman and Managing Director of MRF Limited called on the Honble Chief Minister",
    summary: "The CMD of MRF Limited met with the Chief Minister for discussions.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526e.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260522008,
    dept: ["Forests"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Forests chaired review meeting on schemes implemented by the Forest Department",
    summary: "The Forest Minister reviewed the implementation of various schemes by the Forest Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_fst1.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260522009,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Ministers newly inducted into the Council called on the Honble Chief Minister",
    summary: "Newly inducted ministers — VCK's Vanni Arasu (Social Justice) and IUML's A.M. Shahjahan (Minorities Welfare) — met with Chief Minister Vijay after joining the Council, completing the TVK-led coalition cabinet.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522010,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "President of Viduthalai Chiruthaigal Katchi and Member of Parliament called on Honble Chief Minister",
    summary: "The VCK President and MP met with the Chief Minister for discussions.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522011,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Congress joins Tamil Nadu Government after 59 years — S. Rajesh Kumar and P. Viswanathan inducted as Ministers",
    summary: "For the first time since 1967, the Indian National Congress is part of the Tamil Nadu government. S. Rajesh Kumar (Killiyoor) takes charge as Tourism Minister and P. Viswanathan (Melur) as Higher Education Minister, marking a historic return of Congress to power in TN after 59 years.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260522012,
    dept: ["CMO / VCK"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "VCK's Vanni Arasu sworn in as Minister for Social Justice, Adi Dravidar Welfare and Hill Tribes",
    summary: "Vanni Arasu, Deputy General Secretary of Viduthalai Chiruthaigal Katchi (VCK) and MLA from Tindivanam, was sworn in as Minister for Social Justice, Adi Dravidar Welfare and Hill Tribes, marking VCK's entry into the Vijay-led coalition cabinet.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260522013,
    dept: ["CMO / IUML"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "IUML's A.M. Shahjahan sworn in as Minister for Minorities Welfare and Wakf Board",
    summary: "A.M. Shahjahan, Indian Union Muslim League MLA from Papanasam (Thanjavur district), was sworn in as Minister for Minorities Welfare and Wakf Board, completing the coalition power-sharing arrangement with TVK, Congress, VCK, and IUML all represented in the cabinet.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260522014,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Malaysian Prime Minister Anwar Ibrahim holds telephone conversation with Hon'ble Chief Minister Vijay",
    summary: "Prime Minister Anwar Ibrahim called Chief Minister Vijay to congratulate him on assuming office. The two leaders discussed strengthening cultural and economic ties between Malaysia and Tamil Nadu. PM Anwar also expressed hope to visit Tamil Nadu during his visit to India in September 2026.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260523001,
    dept: ["CMO"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Hon'ble Chief Minister Vijay departs on first official visit to New Delhi",
    summary: "Chief Minister Vijay is scheduled to embark on his first official trip to the national capital since taking office to meet with Prime Minister Narendra Modi, President Droupadi Murmu, and other Union ministers.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260523002,
    dept: ["CMO"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Chief Minister Vijay tables comprehensive memorandum to Prime Minister Modi seeking pending central funds",
    summary: "During his first official visit to New Delhi, Chief Minister Vijay submitted a comprehensive memorandum to Prime Minister Narendra Modi, requesting the release of pending central funds for Tamil Nadu and support for key state developmental projects.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260523003,
    dept: ["PWD"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Minister Aadhav Arjuna guarantees job security and redeployment for closed TASMAC shop workers",
    summary: "Hon'ble Minister for Public Works and Sports Development Aadhav Arjuna assured that no TASMAC employee will lose their livelihood due to the closure of 717 liquor outlets, stating the government is working on redeploying affected staff to vacant positions in other state departments.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260523004,
    dept: ["Transport"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Honble Minister for Transport travelled in a Government Bus from Saidapet to the Guindy Race Course Bus Stop and interacted with the public",
    summary: "The Minister for Transport personally travelled in a government bus from Saidapet to Guindy Race Course Bus Stop to experience public transport conditions first-hand and interact directly with commuters, reinforcing the government's commitment to improving state bus services.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230526g.JPG"],
    pdfUrls: []
  },
  {
    id: 20260523005,
    dept: ["Prohibition & Excise"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Honble Minister for Prohibition and Excise chaired a meeting to review the activities of the Department",
    summary: "The Minister for Prohibition and Excise chaired a comprehensive review meeting on the activities and ongoing functions of the Prohibition and Excise department.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230526_072.pdf"]
  },
  {
    id: 20260523006,
    dept: ["Prohibition & Excise"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Honble Minister for Prohibition and Excise chaired a meeting in connection with the closing of 717 TASMAC Liquor Shops",
    summary: "The Minister for Prohibition and Excise chaired a dedicated meeting to review the implementation progress for closing 717 TASMAC liquor outlets across Tamil Nadu, in line with the Vijay government's election pledge on partial prohibition.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230526_071.pdf"]
  },
  {
    id: 20260523007,
    dept: ["CMO"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Social Media Post of the Honble Chief Minister regarding the tragedy that befell a 10-year-old girl in Coimbatore",
    summary: "Chief Minister Vijay took to social media to express grief and outrage over the brutal sexual assault and killing of a 10-year-old girl in Coimbatore, demanding swift justice and directing the police to take the strictest action against the accused.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230526_070.pdf"]
  },
  {
    id: 20260523008,
    dept: ["Health"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Sports Development Authority of Tamil Nadu invites online applications from meritorious sportspersons to fill 3 vacancies for the post of Ophthalmic Assistant in the Tamil Nadu Medical Subordinate Service under the 3 percent sports reservation quota",
    summary: "Sports Development Authority of Tamil Nadu (SDTA) has invited online applications from meritorious sportspersons to fill 3 vacancies for the post of Ophthalmic Assistant in the Tamil Nadu Medical Subordinate Service under the 3 percent sports reservation quota.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230526_068.pdf"]
  },
  {
    id: 20260523009,
    dept: ["Electricity"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "Honble Minister for Energy Resources and Law inaugurated the 80th Annual Day celebrations of the Tamil Nadu Electricity Board Engineers Association",
    summary: "The Minister for Energy Resources and Law inaugurated the 80th Annual Day celebrations of the Tamil Nadu Electricity Board (TNEB) Engineers Association, marking a significant milestone in the history of TNEB's workforce.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230526e.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260523010,
    dept: ["Home / Police"],
    date: "May 23, 2026",
    dateValue: "2026-05-23",
    title: "TN Police arrest 844 rowdies in 3-day state-wide crackdown; drugs worth ₹1.43 crore seized",
    summary: "Acting on CM Vijay's directives, Tamil Nadu Police conducted a state-wide anti-rowdy operation over 3 days — 15,349 rowdies identified and examined; 3,246 apprehended; 844 (488 history-sheeters + 356 non-history-sheeters) remanded to judicial custody. Additionally, 294 NDPS cases registered, 419 drug offenders arrested, and 267.756 kg ganja + 2,476 narcotic tablets worth ₹1.43 crore seized.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260522015,
    dept: ["General"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Fisheries and Fishermen Welfare chaired review meeting of the Department",
    summary: "Honble Minister for Fisheries and Fishermen Welfare chaired review meeting of the Department",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522016,
    dept: ["Information and Publicity"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister forArtificial Intelligence, Information Technology and Digital Services chaired a review meeting of the Department",
    summary: "Honble Minister forArtificial Intelligence, Information Technology and Digital Services chaired a review meeting of the Department",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522017,
    dept: ["Revenue"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Revenue and Disaster Management chaired a review meeting of the department and inspected the State Emergency Operations Centre, Ezhilagam, Chennai",
    summary: "Honble Minister for Revenue and Disaster Management chaired a review meeting of the department and inspected the State Emergency Operations Centre, Ezhilagam, Chennai",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526l.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526k.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522018,
    dept: ["Food and Civil Supplies"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Food and Civil Supplies chaired a meeting at Tamil Nadu Civil Supplies Corporation",
    summary: "Honble Minister for Food and Civil Supplies chaired a meeting at Tamil Nadu Civil Supplies Corporation",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526m.jpg"],
    pdfUrls: []
  },
  {
    id: 20260522019,
    dept: ["General"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Agriculture - Farmers Welfare chaired a review meeting of the department",
    summary: "Honble Minister for Agriculture - Farmers Welfare chaired a review meeting of the department",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526n.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_067.pdf"]
  },
  {
    id: 20260522020,
    dept: ["General"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Natural Resources has ordered inspections of all stone quarries operating across the State",
    summary: "Honble Minister for Natural Resources has ordered inspections of all stone quarries operating across the State",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_066.pdf"]
  },
  {
    id: 20260522021,
    dept: ["General"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Transport chaired an advisory meeting at the Secretariat to discuss the implementation of AIS-140 VLTD with GPS capabilities in passenger and public service vehicles in Tamil Nadu",
    summary: "Honble Minister for Transport chaired an advisory meeting at the Secretariat to discuss the implementation of AIS-140 VLTD with GPS capabilities in passenger and public service vehicles in Tamil Nadu",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_065.pdf"]
  },
  {
    id: 20260522022,
    dept: ["CMO"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Chief Minister has issued an official order appointing Thiru K. P. Krishnan as the Chairman of the Tamil Nadu Urban Habitat Development Board (TNUHDB)",
    summary: "Honble Chief Minister has issued an official order appointing Thiru K. P. Krishnan as the Chairman of the Tamil Nadu Urban Habitat Development Board (TNUHDB)",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_064.pdf"]
  },
  {
    id: 20260522023,
    dept: ["General"],
    date: "May 22, 2026",
    dateValue: "2026-05-22",
    title: "Honble Minister for Social Justice assumed office at the Secretariat and signed files approving the release of funds for the important departmental initiatives",
    summary: "Honble Minister for Social Justice assumed office at the Secretariat and signed files approving the release of funds for the important departmental initiatives",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220526_063.pdf"]
  },
  {
    id: 20260524001,
    dept: ["Electricity"],
    date: "May 24, 2026",
    dateValue: "2026-05-24",
    title: "Honble Minister for Energy Resources and Law conducted a comprehensive inspection of the Puzhal Central Prison to review the operations and infrastructure of the Prisons Department",
    summary: "Honble Minister for Energy Resources and Law conducted a comprehensive inspection of the Puzhal Central Prison to review the operations and infrastructure of the Prisons Department",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_077.pdf"]
  },
  {
    id: 20260524002,
    dept: ["General"],
    date: "May 24, 2026",
    dateValue: "2026-05-24",
    title: "Honble Minister for Hindu Religious and Charitable Endowments conducted inspection at various temples in Tiruchirappalli district",
    summary: "Honble Minister for Hindu Religious and Charitable Endowments conducted inspection at various temples in Tiruchirappalli district",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_hrce1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_hrce2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_hrce3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_hrce4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_hrce5.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_076.pdf"]
  },
  {
    id: 20260524003,
    dept: ["Public Works"],
    date: "May 24, 2026",
    dateValue: "2026-05-24",
    title: "The Tamil Nadu players who won the Squash World Cup called on the Honble Minister for Public Works and Sports at the Secretariat",
    summary: "The Tamil Nadu players who won the Squash World Cup called on the Honble Minister for Public Works and Sports at the Secretariat",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_sd1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_sd2.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240526_075.pdf"]
  },
  {
    id: 20260521004,
    dept: ["Revenue"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Honble Minister for Revenue and Disaster Management chaired review meeting on department schemes and activities",
    summary: "Honble Minister for Revenue and Disaster Management chaired review meeting on department schemes and activities",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_rd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260521005,
    dept: ["Food and Civil Supplies"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Senior Officials of the Cooperation, Food and Consumer Protection Department called on the Honble Minister for Co-operation",
    summary: "Senior Officials of the Cooperation, Food and Consumer Protection Department called on the Honble Minister for Co-operation",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_co.jpg"],
    pdfUrls: []
  },
  {
    id: 20260521006,
    dept: ["Labour"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Honble Minister for Labour Welfare and Skill Development reviewed the functioning of the labour department at the Labour Commissionerate, Anna Nagar",
    summary: "Honble Minister for Labour Welfare and Skill Development reviewed the functioning of the labour department at the Labour Commissionerate, Anna Nagar",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_lwsd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260521007,
    dept: ["Education"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Adi Dravidar and Tribal Welfare Schools - High pass percentage in SSLC public examination 2025–26",
    summary: "Adi Dravidar and Tribal Welfare Schools - High pass percentage in SSLC public examination 2025–26",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_060.pdf"]
  },
  {
    id: 20260521008,
    dept: ["Health"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Honble Minister for Health, Medical Education and Family Welfare chaired State-Level review meeting of Joint Directors of Health Services",
    summary: "Honble Minister for Health, Medical Education and Family Welfare chaired State-Level review meeting of Joint Directors of Health Services",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_059.pdf"]
  },
  {
    id: 20260521009,
    dept: ["Housing"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Honble Minister for Housing and Urban Development inspected TNHB commercial complex construction works at Royapettah",
    summary: "Honble Minister for Housing and Urban Development inspected TNHB commercial complex construction works at Royapettah",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_hud.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_058.pdf"]
  },
  {
    id: 20260521010,
    dept: ["Education"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Government School Students and Teacher selec ted for the Sakura Science High School Exchange Programme called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "Government School Students and Teacher selec ted for the Sakura Science High School Exchange Programme called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_sedu.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_057.pdf"]
  },
  {
    id: 20260521011,
    dept: ["Electricity"],
    date: "May 21, 2026",
    dateValue: "2026-05-21",
    title: "Tamil Nadu Electricity Board initiated action over alleged irregularities in Green Energy Approvals",
    summary: "Tamil Nadu Electricity Board initiated action over alleged irregularities in Green Energy Approvals",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210526_056.pdf"]
  },
  {
    id: 20260525001,
    dept: ["Education"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity issued appointment orders to six tailoring teachers selec ted through the Teachers Recruitment Board",
    summary: "Honble Minister for School Education, Tamil Development, Information and Publicity issued appointment orders to six tailoring teachers selec ted through the Teachers Recruitment Board",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525002,
    dept: ["Public Works"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Minister for Public Works and Sports Development presented financial assistance to aspiring olympians and interacted with young athletes at Nehru Indoor Stadium",
    summary: "Honble Minister for Public Works and Sports Development presented financial assistance to aspiring olympians and interacted with young athletes at Nehru Indoor Stadium",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_pwsd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_pwsd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_pwsd3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_pwsd4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_pwsd5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_080.pdf"]
  },
  {
    id: 20260525003,
    dept: ["CMO"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Chief Minister directed immediate legal action and strict punishment against heinous crimes",
    summary: "Honble Chief Minister directed immediate legal action and strict punishment against heinous crimes",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_079.pdf"]
  },
  {
    id: 20260526001,
    dept: ["CMO"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Prince of Arcot called on the Honble Chief Minister with Family Members",
    summary: "Prince of Arcot called on the Honble Chief Minister with Family Members",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526002,
    dept: ["CMO"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Chairman of Ashok Leyland called on the Honble Chief Minister",
    summary: "Chairman of Ashok Leyland called on the Honble Chief Minister",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526b.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260526003,
    dept: ["Housing"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Housing and Urban Development chaired review meeting on development works of various departments and agencies",
    summary: "Honble Minister for Housing and Urban Development chaired review meeting on development works of various departments and agencies",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_hud.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526004,
    dept: ["General"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Social Justice chaired review meeting on TAHDCO schemes and projects",
    summary: "Honble Minister for Social Justice chaired review meeting on TAHDCO schemes and projects",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_sj.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526005,
    dept: ["Co-operation"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Cooperative Election Commissioner called on the Honble Minister for Cooperation",
    summary: "Cooperative Election Commissioner called on the Honble Minister for Cooperation",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_co.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526006,
    dept: ["Food and Civil Supplies"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Food and Civil Supplies inspected public distribution scheme warehouses and amudham fair price shops in Chennai",
    summary: "Honble Minister for Food and Civil Supplies inspected public distribution scheme warehouses and amudham fair price shops in Chennai",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_fcs.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526007,
    dept: ["Information and Publicity"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services chaired review meeting on TANFINET operations and future plans",
    summary: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services chaired review meeting on TANFINET operations and future plans",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_it.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526008,
    dept: ["HR & CE"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Hindu Religious and Charitable Endowments chaired review meeting on department schemes, activities and ongoing works",
    summary: "The HR&CE Minister chaired a review of departmental schemes, temple administration activities, and ongoing infrastructure works under the Hindu Religious and Charitable Endowments department.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_093.pdf"]
  },
  {
    id: 20260526009,
    dept: ["CMO"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Text of the D.O. Letter of the Honble Chief Minister to the Honble Prime Minister regarding the proposed Mekedatu Dam bhoomi pooja and safeguarding Tamil Nadu's rights",
    summary: "CM Vijay wrote to PM Modi opposing the proposed bhoomi pooja for the Mekedatu dam project, urging the Centre to reject Karnataka's DPR and protect Tamil Nadu's Cauvery water rights as guaranteed by the Supreme Court.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_092.pdf"]
  },
  {
    id: 20260525004,
    dept: ["CMO"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Chairman and Managing Director of TVS Motor Company called on the Honble Chief Minister",
    summary: "The CMD of TVS Motor Company met with the Chief Minister, likely to discuss investment and industrial cooperation in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526d.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260525005,
    dept: ["CMO"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Chairperson and representatives of M.S. Swaminathan Research Foundation called on the Honble Chief Minister",
    summary: "The Chairperson and representatives of M.S. Swaminathan Research Foundation met with the Chief Minister, likely to discuss agricultural research and rural development initiatives.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525006,
    dept: ["CMO"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Representatives of Tamil Nadu Hotels Association and Chennai Hotels Association called on the Honble Chief Minister",
    summary: "Leaders of the Tamil Nadu Hotels Association and Chennai Hotels Association met with the Chief Minister to discuss issues and opportunities in the hospitality sector.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525007,
    dept: ["Information and Publicity"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services chaired review meeting on ELCOT operations and future plans",
    summary: "The Minister for AI, IT and Digital Services chaired a comprehensive review of ELCOT's current operations and future roadmap to strengthen Tamil Nadu's digital infrastructure.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_it.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525008,
    dept: ["Education"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Singapore consulate officials held discussions with Honble Minister for School Education, Tamil Development, Information and Publicity on new initiatives and innovative schemes in Tamil Nadu School Education Department",
    summary: "Officials from the Singapore Consulate met with the School Education Minister to explore collaboration on innovative educational initiatives and schemes being implemented in Tamil Nadu schools.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_sedu1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525009,
    dept: ["Electricity"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Minister for Energy Resources and Law held discussions with power distribution companies and contractors at Kalaivanar Arangam, Chennai",
    summary: "The Energy Resources and Law Minister convened a meeting with power distribution companies and contractors at Kalaivanar Arangam to review operations and address sector challenges.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_engy.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525010,
    dept: ["General"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Minister for Commercial Taxes and Registration chaired a review meeting with senior officials of the Commercial Taxes and Registration Department",
    summary: "The Commercial Taxes and Registration Minister held a review meeting with senior departmental officials to assess revenue performance and streamline registration processes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_ctax.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525011,
    dept: ["CMO"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Chairman of Tamil Nadu Urban Habitat Development Board called on the Honble Chief Minister",
    summary: "The Chairman of the Tamil Nadu Urban Habitat Development Board called on the Chief Minister, likely to discuss urban housing and habitat development projects across the state.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260525012,
    dept: ["General"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Minister for Natural Resources ordered temporary closure of 18 stone quarries operating in violation of rules in Tenkasi District",
    summary: "The Natural Resources Minister ordered the immediate temporary closure of 18 stone quarries in Tenkasi District found to be operating in violation of regulatory norms.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_082.pdf"]
  },
  {
    id: 20260525013,
    dept: ["CMO"],
    date: "May 25, 2026",
    dateValue: "2026-05-25",
    title: "Honble Chief Minister reviewed legal measures on the proposed Mekedatu dam project",
    summary: "Chief Minister reviewed the legal strategy and measures being pursued by Tamil Nadu regarding the proposed Mekedatu dam project on the Cauvery river, reaffirming the state's opposition.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526c.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250526_081.pdf"]
  },
  {
    id: 20260526010,
    dept: ["Co-operation"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Cooperation chaired review meeting on Cooperation Department activities and schemes",
    summary: "The Cooperation Minister chaired a review meeting assessing the department's activities, cooperative society performance, and ongoing welfare schemes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_co1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260526011,
    dept: ["Backward Classes Welfare"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Backward Classes Welfare inspected social justice women's college hostels and the newly constructed hostel building",
    summary: "The Backward Classes Welfare Minister inspected hostels at social justice women's colleges, including a newly constructed hostel building, to review student facilities and accommodation standards.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_bw1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_bw2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260526012,
    dept: ["Transport"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Transport held review meeting on vehicle registration auctions, women and child safety, real-time vehicle monitoring and road safety measures",
    summary: "The Transport Minister reviewed vehicle registration auctions, women and child safety initiatives in public transport, real-time vehicle monitoring systems, and road safety measures.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_transport.png"],
    pdfUrls: []
  },
  {
    id: 20260526013,
    dept: ["Water Resources"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "From Water Resources department - Flood warning issued for residents along the south pennaiyar river following increased inflow into Krishnagiri dam",
    summary: "The Water Resources Department issued a flood warning for residents living along the South Pennaiyar river following a significant increase in inflow into the Krishnagiri dam.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_104.pdf"]
  },
  {
    id: 20260526014,
    dept: ["Prohibition & Excise"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Prohibition and Excise requested TASMAC employees to resume duty",
    summary: "The Prohibition and Excise Minister formally requested TASMAC employees to return to duty, following disruptions related to the closure of 717 liquor shops near sensitive locations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_103.pdf"]
  },
  {
    id: 20260526015,
    dept: ["Minorities Welfare"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Minorities Welfare and Waqf Board chaired review meeting on department activities and schemes",
    summary: "The Minorities Welfare and Waqf Board Minister chaired a review of departmental activities and welfare schemes benefiting minority communities across Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_mwwb.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_102.pdf"]
  },
  {
    id: 20260526016,
    dept: ["Natural Resources"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Natural Resources ordered temporary closure of 23 stone quarries for violations in Virudhunagar district",
    summary: "The Natural Resources Minister ordered the immediate temporary closure of 23 stone quarries in Virudhunagar district found to be operating in violation of regulatory norms, as part of the government's crackdown on illegal mining.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_101.pdf"]
  },
  {
    id: 20260526017,
    dept: ["Natural Resources"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Natural Resources inaugurated anganwadi centre constructed under district mineral foundation fund in Virudhunagar district",
    summary: "The Natural Resources Minister inaugurated a new anganwadi centre built using district mineral foundation funds in Virudhunagar district, supporting early childhood care and nutrition in the region.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_100.pdf"]
  },
  {
    id: 20260526018,
    dept: ["Industries"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Industries, Investment Promotion and Commerce inspected Manapparai SIPCOT Industrial Park and Mega Food Park in Tiruchirappalli District",
    summary: "The Industries Minister inspected the Manapparai SIPCOT Industrial Park and Mega Food Park in Tiruchirappalli to assess infrastructure, ongoing projects, and investment prospects.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_indu1.jpeg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_indu2.jpeg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_indu3.jpeg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_indu4.jpeg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_indu5.jpeg"
    ],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_099.pdf"]
  },
  {
    id: 20260526019,
    dept: ["Water Resources"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "From Water Resources Department - 51st meeting of the Cauvery Water Management Authority",
    summary: "Tamil Nadu representatives attended the 51st meeting of the Cauvery Water Management Authority (CWMA), reviewing inter-state water sharing compliance and reservoir levels.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_wrd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_098.pdf"]
  },
  {
    id: 20260526020,
    dept: ["Animal Husbandry"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Animal Husbandry chaired review meeting with Senior Officials on department activities, schemes and public services",
    summary: "The Animal Husbandry Minister chaired a review meeting with senior officials to assess the department's activities, veterinary services, and welfare schemes for livestock farmers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_an.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_097.pdf"]
  },
  {
    id: 20260526021,
    dept: ["Education"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "From School Education Department - All Schools in Tamil Nadu to reopen uniformly for classes I to XII on 4th June 2026",
    summary: "The School Education Department announced that all schools across Tamil Nadu will uniformly reopen for classes I to XII on June 4, 2026, for the new academic year.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_096.pdf"]
  },
  {
    id: 20260526022,
    dept: ["CMO"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Chief Minister chaired review meeting on safeguarding 69 percent reservation in student admissions and Government employment in Tamil Nadu",
    summary: "Chief Minister Vijay chaired a high-level review meeting on strategies to safeguard and implement the 69% reservation policy in student admissions and state government employment.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526c.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_095.pdf"]
  },
  {
    id: 20260526023,
    dept: ["Rural Development"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Rural Development and Water Resources held review meeting on development works and schemes in T. Nagar Constituency",
    summary: "The Rural Development and Water Resources Minister held a review meeting on development works and welfare schemes being implemented in the T. Nagar constituency.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_094.pdf"]
  },
  {
    id: 20260526024,
    dept: ["Labour"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Labour Welfare and Skill Development inspected Government Industrial Training Institute at Ambattur, Chennai",
    summary: "The Labour Welfare and Skill Development Minister inspected the Government ITI at Ambattur, Chennai, reviewing training infrastructure, courses offered, and student facilities.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_lwsd1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_lwsd2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260526025,
    dept: ["Agriculture"],
    date: "May 26, 2026",
    dateValue: "2026-05-26",
    title: "Honble Minister for Agriculture and Farmers Welfare chaired review meeting on the functioning of Agricultural Engineering Department, TNAU and Seed Certification Directorate",
    summary: "The Agriculture Minister reviewed the functioning of the Agricultural Engineering Department, Tamil Nadu Agricultural University (TNAU), and the Seed Certification Directorate to assess farm support services.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260526_agri.jpg"],
    pdfUrls: []
  },
  {
    id: 20260527001,
    dept: ["CMO"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Chief Minister received at Tamil Nadu House in New Delhi by Senior Officials and accorded ceremonial guard of honour",
    summary: "Chief Minister Vijay was received at Tamil Nadu House in New Delhi by senior state officials and accorded a ceremonial guard of honour, ahead of his official meetings with PM Modi, President Murmu, and Union Ministers.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526c.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526a.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526b.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260527002,
    dept: ["AI & IT"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services inspected operations of TACTV head control room in Chennai",
    summary: "The AI, IT and Digital Services Minister inspected the operations of the Tamil Arasu Cable TV (TACTV) head control room in Chennai, reviewing broadcast quality and operational systems.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_it.jpg"],
    pdfUrls: []
  },
  {
    id: 20260527003,
    dept: ["Rural Development"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Rural Development and Water Resources chaired review meeting on key schemes implemented by the Rural Development and Panchayat Raj Department",
    summary: "The Rural Development and Water Resources Minister chaired a review of key schemes under the Rural Development and Panchayat Raj Department, assessing implementation progress and fund utilisation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_rd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_112.pdf"]
  },
  {
    id: 20260527004,
    dept: ["Energy Dept"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Energy Resources and Law chaired review meeting on Law department activities",
    summary: "The Energy Resources and Law Minister chaired a review meeting on Law department activities, covering pending cases, departmental performance, and legal reforms.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_enrgy.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_111.pdf"]
  },
  {
    id: 20260527005,
    dept: ["Tourism"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Tourism chaired review meeting on Tourism Department and Tamil Nadu Tourism Development Corporation Activities",
    summary: "The Tourism Minister chaired a review of the Tourism Department and Tamil Nadu Tourism Development Corporation (TTDC), covering destination promotion, revenue, and infrastructure.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_tour.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_110.pdf"]
  },
  {
    id: 20260527006,
    dept: ["Education"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity inspected construction works of the Bharat Scouts and Guides Headquarters building in Chennai and appreciated the talents of students in Cuddalore district",
    summary: "The School Education Minister inspected construction of the Bharat Scouts and Guides Headquarters in Chennai and visited Cuddalore district to appreciate student talent and educational achievements.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_sedu.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_sedu1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_sedu2.jpg"
    ],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_109.pdf"]
  },
  {
    id: 20260527007,
    dept: ["Milk & Dairy"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Milk and Dairy Development chaired review meeting on department activities and schemes",
    summary: "The Milk and Dairy Development Minister chaired a review of departmental activities and schemes, including milk procurement, farmer support, and Aavin cooperative operations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_md.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_108.pdf"]
  },
  {
    id: 20260527008,
    dept: ["CMO"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Greetings message from Honble Chief Minister on the occasion of Bakrid",
    summary: "Chief Minister Vijay extended warm greetings to the people of Tamil Nadu, particularly the Muslim community, on the occasion of Bakrid (Eid al-Adha).",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_107.pdf"]
  },
  {
    id: 20260527009,
    dept: ["Public Works"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Public Works and Sports Development provided financial assistance to chess player Vaishali for International Chess Tournaments",
    summary: "The Public Works and Sports Development Minister sanctioned financial assistance to Indian chess player Vaishali to participate in upcoming International Chess Tournaments, supporting Tamil Nadu's sporting excellence.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_pwsd1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_106.pdf"]
  },
  {
    id: 20260527010,
    dept: ["Natural Resources"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Natural Resources inspected quarry sites at Puliyooran village in Aruppukottai taluk, Virudhunagar district",
    summary: "The Natural Resources Minister T.K. Prabhu personally inspected quarry sites at Puliyooran village in Aruppukottai taluk, Virudhunagar district, as part of the government's ongoing crackdown on illegal and violating quarry operations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_105.pdf"]
  },
  {
    id: 20260527011,
    dept: ["Agriculture"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Agriculture and Farmers Welfare inspected Semmozhi Poonga and Kalaignar Centenary Park in Chennai",
    summary: "The Agriculture and Farmers Welfare Minister inspected Semmozhi Poonga and Kalaignar Centenary Park in Chennai, reviewing horticulture maintenance and public green space upkeep.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_agri1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_agri2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260527012,
    dept: ["Public Works & Sports Dept", "Education"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Ministers for Public Works and Sports Development and School Education, Tamil Development, Information and Publicity chaired review meeting on joint scientific training initiatives for student well-being and drug abuse prevention",
    summary: "The Ministers for Public Works and Sports Development and for School Education, Tamil Development, Information and Publicity jointly chaired a review meeting on scientific training initiatives aimed at student well-being and drug abuse prevention.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_pwsd2.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_114.pdf"]
  },
  {
    id: 20260527013,
    dept: ["Industries Dept"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Industries, Investment Promotion and Commerce chaired review meeting on the activities of Tamil Nadu Cements Corporation and Guidance of Tamil Nadu",
    summary: "The Industries, Investment Promotion and Commerce Minister chaired a review meeting on the activities of Tamil Nadu Cements Corporation and the Guidance of Tamil Nadu investment facilitation body, assessing operational performance and investor outreach.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_indu.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_113.pdf"]
  },
  {
    id: 20260527014,
    dept: ["CMO"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Chief Minister called on and held discussions with the Honble Prime Minister of India in New Delhi",
    summary: "Chief Minister Vijay called on Prime Minister Narendra Modi at Seva Teerth in New Delhi and held discussions on key Tamil Nadu priorities including the Mekedatu dam, Tamil fishermen, Tamil Thai Vazhthu, pending central funds, and DRDO project allocations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_115.pdf"]
  },
  {
    id: 20260527015,
    dept: ["CMO", "Finance Dept"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Chief Minister called on and held discussions with the Honble Union Minister of Finance in New Delhi",
    summary: "Chief Minister Vijay met Union Finance Minister Nirmala Sitharaman in New Delhi and discussed pending central funds for Tamil Nadu's welfare schemes, state infrastructure projects, and fiscal support requests.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_116.pdf"]
  },
  {
    id: 20260527016,
    dept: ["Energy Dept"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Energy Resources and Law visited the families of lightning strike victims and presented them with relief cheques under the State Disaster Response Fund",
    summary: "The Minister for Energy Resources and Law visited the families of lightning strike victims and distributed relief cheques under the State Disaster Response Fund (SDRF), offering condolences and financial assistance to the affected families.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_117.pdf"]
  },
  {
    id: 20260527017,
    dept: ["Housing"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Housing and Urban Development chaired review meeting on various ongoing development works undertaken by the Housing and Urban Development Department",
    summary: "The Housing and Urban Development Minister chaired a review of ongoing development works by the department, covering TNHB projects, urban housing scheme progress, and infrastructure development across Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_118.pdf"]
  },
  {
    id: 20260527018,
    dept: ["CMO"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Text of the letter of the Honble Chief Minister addressed to the Honble Prime Minister of India regarding Tamil Thai Vazhthu",
    summary: "Chief Minister Vijay&apos;s formal letter to PM Modi requesting Central Government clarification that Tamil Thai Vazhthu may be rendered before Vande Mataram at all Tamil Nadu state government events, resolving a longstanding protocol dispute.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_119.pdf"]
  },
  {
    id: 20260527019,
    dept: ["Transport"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "As per the orders of the Honble Chief Minister, the Honble Minister for Transport conducted a review meeting at the Secretariat on the functioning of the Tamil Nadu State Transport Corporations",
    summary: "The Transport Minister conducted a Secretariat review meeting on the functioning of Tamil Nadu State Transport Corporations (TNSTC), covering operational performance, route rationalisation, revenue generation, and passenger safety improvements.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_120.pdf"]
  },
  {
    id: 20260527020,
    dept: ["Forests"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "A regional level review meeting of the Forest Department was held under the chairmanship of the Honble Minister for Forests",
    summary: "The Forests Minister chaired a regional-level review meeting of the Forest Department, assessing forest conservation programmes, wildlife protection, anti-encroachment drives, and departmental scheme implementation across regions.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_121.pdf"]
  },
  {
    id: 20260527021,
    dept: ["Finance Dept"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "From Finance (Ways and Means-II) Department",
    summary: "Official press release from the Finance (Ways and Means-II) Department on state treasury and fiscal management matters.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270526_122.pdf"]
  },
  {
    id: 20260527022,
    dept: ["AI & IT"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services chaired a meeting on the functioning and the future plans of iTNT Hub",
    summary: "The AI, IT and Digital Services Minister R. Kumar chaired a review meeting on the functioning and future plans of iTNT Hub — Tamil Nadu&apos;s IT and innovation startup ecosystem, covering incubatee performance, funding, and expansion goals.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260527023,
    dept: ["Education"],
    date: "May 27, 2026",
    dateValue: "2026-05-27",
    title: "Thiru S. Karthigaichelvan, Chief News Editor, News18 Tamil Nadu Television called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "Thiru S. Karthigaichelvan, Chief News Editor of News18 Tamil Nadu Television, paid a courtesy call on the School Education, Tamil Development, Information and Publicity Minister.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260528001,
    dept: ["CMO"],
    date: "May 28, 2026",
    dateValue: "2026-05-28",
    title: "Honble Chief Minister was extended warm send off at Tamil Nadu House, New Delhi with the ceremonial guard of honour",
    summary: "Chief Minister Vijay was accorded a warm send-off with a ceremonial guard of honour at Tamil Nadu House, New Delhi, as he concluded his maiden official Delhi visit and returned to Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280526a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260529001,
    dept: ["CMO"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "State Chief Information Commissioner and State Information Commissioners called on the Honble Chief Minister",
    summary: "The State Chief Information Commissioner and State Information Commissioners paid a courtesy call on Chief Minister Vijay at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_cm1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260529002,
    dept: ["CMO"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Chairman (Automotive Business) of Mahindra and Mahindra called on the Honble Chief Minister",
    summary: "The Chairman (Automotive Business) of Mahindra and Mahindra met Chief Minister Vijay to discuss automotive sector growth and potential investment opportunities in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_cm2.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260529003,
    dept: ["CMO"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "CEO, Managing Director and Head – Human Resources of Saint-Gobain India Private Limited called on the Honble Chief Minister",
    summary: "Top executives from Saint-Gobain India met Chief Minister Vijay at the Secretariat to discuss their ongoing projects and future expansion plans in the state.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_cm3.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260529004,
    dept: ["Education"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Managing Director of DCCL, Director of News Tamil, Associate Editor and Chief Reporter called on the Honble Minister for School Education",
    summary: "Senior media representatives from News Tamil and DCCL paid a courtesy call on the Minister for School Education, Tamil Development, Information and Publicity.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260529005,
    dept: ["Education"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for School Education inaugurated student admissions for the academic year 2026–2027 and distributed educational materials",
    summary: "Minister for School Education inaugurated the 2026-27 student admissions and distributed educational materials at Dhanakoti Middle School, Chintadripet, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260529006,
    dept: ["AI & IT"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for AI and IT chaired a review meeting on the activities and future plans of the ITNT Hub at Anna University",
    summary: "The Minister for Artificial Intelligence and Information Technology chaired a review of the ITNT Hub at Anna University, focusing on startup incubation and future innovation goals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260529007,
    dept: ["Public Works"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Public Works and Sports Development chaired meeting on sustainable value-capture financing models for highways",
    summary: "The PWD and Sports Development Minister chaired a meeting on developing world-class highways using sustainable value-capture financing models.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_pwsd_3.JPG"],
    pdfUrls: []
  },
  {
    id: 20260529008,
    dept: ["AI & IT"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for AI and IT chaired review meeting on Tamil Nadu Virtual Academy activities",
    summary: "The Minister for Artificial Intelligence and Information Technology reviewed the activities and future plans of the Tamil Nadu Virtual Academy.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_it.jpg"],
    pdfUrls: []
  },
  {
    id: 20260529009,
    dept: ["Transport"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Transport informed goods vehicle operators to use Tamil Nadu Suraksha Mitra Portal",
    summary: "The Transport Minister directed national permit goods vehicle operators to utilize the Tamil Nadu Suraksha Mitra Portal for tracking device approvals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_transport.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_133.pdf"]
  },
  {
    id: 20260529010,
    dept: ["Transport"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Transport announced free bus travel for students from school reopening day",
    summary: "The Transport Minister announced that free bus travel for students will be available starting from the day schools reopen for the new academic year.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_132.pdf"]
  },
  {
    id: 20260529011,
    dept: ["Education"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "World Tamil Research Institute – Applications invited for 2026 admissions to Postgraduate Tamil Programmes",
    summary: "The World Tamil Research Institute has invited applications for its 2026 postgraduate Tamil programmes.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_131.pdf"]
  },
  {
    id: 20260529012,
    dept: ["Agriculture"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Agriculture addressed the Kharif Campaign 2026 – National Agriculture Conference in New Delhi",
    summary: "The Agriculture Minister participated in and addressed the Kharif Campaign 2026 National Agriculture Conference held in New Delhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_agri1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_agri2.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_agri3.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_e_130.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_t_130.pdf"]
  },
  {
    id: 20260529013,
    dept: ["Natural Resources"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Natural Resources orders Statewide inspection of quarries and enforcement action",
    summary: "The Natural Resources Minister ordered a comprehensive statewide inspection of quarries to enforce mining regulations and take action against violators.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_129.pdf"]
  },
  {
    id: 20260529014,
    dept: ["Health"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "From the Commissioner for the Welfare of Persons with Disabilities",
    summary: "Official release regarding welfare initiatives for persons with disabilities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_128.pdf"]
  },
  {
    id: 20260529015,
    dept: ["Education"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Minister for Higher Education announced reopening of online portal for Government Arts and Science College admissions",
    summary: "The Higher Education Minister announced that the online application portal for Government Arts and Science College admissions will reopen on June 1st, 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_127.pdf"]
  },
  {
    id: 20260529016,
    dept: ["Health", "Water Resources"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Rural Development and Water Resources inspected construction of Urban Primary Health Centre in Kodambakkam",
    summary: "The Minister for Rural Development and Water Resources inspected the ongoing construction of an Urban Primary Health Centre in Kodambakkam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_rd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_126.pdf"]
  },
  {
    id: 20260529017,
    dept: ["Electricity"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Energy Resources and Law distributed appointment orders to 50 persons",
    summary: "The Energy Resources and Law Minister distributed appointment orders to 45 Assistant Pleaders and 5 Treasurers for Government Law Colleges.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_125.pdf"]
  },
  {
    id: 20260529018,
    dept: ["CMO", "Public Works"],
    date: "May 29, 2026",
    dateValue: "2026-05-29",
    title: "Honble Minister for Public Works and Sports Development distributed allotment orders to 495 SDAT hostel students",
    summary: "As directed by the Chief Minister, the PWD and Sports Development Minister distributed allotment orders to 495 students enrolled in SDAT hostels.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_pwsd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_pwsd2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290526_124.pdf"]
  },
  {
    id: 20260530001,
    dept: ["Water Resources"],
    date: "May 30, 2026",
    dateValue: "2026-05-30",
    title: "Release of water from Papanasam, Servalar and Manimuthar Reservoirs for irrigation",
    summary: "Water Resources Department announced the release of water from Papanasam, Servalar, and Manimuthar reservoirs to support irrigation needs.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300526_136.pdf"]
  },
  {
    id: 20260530002,
    dept: ["Water Resources"],
    date: "May 30, 2026",
    dateValue: "2026-05-30",
    title: "Release of water from Pechiparai, Perunchani and Chittar dams for irrigation in Kanniyakumari",
    summary: "Water from Pechiparai, Perunchani, and Chittar dams has been released for irrigation in the Kanniyakumari district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300526_135.pdf"]
  },
  {
    id: 20260530003,
    dept: ["CMO"],
    date: "May 30, 2026",
    dateValue: "2026-05-30",
    title: "Condolence message from the Honble Chief Minister on the demise of Tmt Mohini Ammaiyar",
    summary: "Chief Minister Vijay expressed his condolences on the passing of Tmt Mohini Ammaiyar, the mother of actor Ajith Kumar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300526_134.pdf"]
  },
  {
    id: 20260601001,
    dept: ["Energy Dept"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Newly appointed Senior Officials called on the Honble Minister for Energy Resources and Law",
    summary: "The newly appointed senior officials of the Energy and Law departments met with the Minister for Energy Resources and Law.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_enrgy1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_enrgy2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_enrgy3.jpg"],
    pdfUrls: []
  },
  {
    id: 20260601002,
    dept: ["Govt of TN"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Honble Minister for Social Justice chaired review meeting on Adi Dravidar Welfare Department schemes and projects",
    summary: "A review meeting was held to assess the progress of schemes and projects under the Adi Dravidar and Tribal Welfare Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_sj.jpg"],
    pdfUrls: []
  },
  {
    id: 20260601003,
    dept: ["Tamil Development & Info Dept"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services inspected IIT Madras Research Park",
    summary: "The Minister for AI, IT and Digital Services reviewed the role of IIT Madras Research Park in innovation and startup development.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_it1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_it2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260601004,
    dept: ["School Education Dept"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Honble Minister for Higher Education announced three new courses and 3,570 additional seats in Polytechnic Colleges",
    summary: "The Higher Education Minister announced the introduction of three new courses and an increase of 3,570 seats in Polytechnic Colleges for the academic year 2026-27.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_hedu.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_143.pdf"]
  },
  {
    id: 20260601005,
    dept: ["Govt of TN"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "EDII-TN training programme on You Too Can Be an Entrepreneur - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) announced a five-day training programme for aspiring entrepreneurs.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_e_142.pdf"]
  },
  {
    id: 20260601006,
    dept: ["Govt of TN"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "EDII-TN training programme on You Too Can Be an Entrepreneur - Tamil Version",
    summary: "The Tamil version of the five-day entrepreneurship training programme was announced by EDII-TN.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_t_142.pdf"]
  },
  {
    id: 20260601007,
    dept: ["CMO"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Honble Chief Minister paid floral tribute to freedom fighter Anjalai Ammal on her 137th birth anniversary",
    summary: "Chief Minister Vijay paid his respects to the late freedom fighter Anjalai Ammal on the occasion of her 137th birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_141.pdf"]
  },
  {
    id: 20260601008,
    dept: ["Govt of TN"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Thayumanavar Scheme - Doorstep delivery of PDS commodities on 2nd and 3rd June 2026",
    summary: "Announcement regarding the doorstep delivery of PDS commodities under the Thayumanavar Scheme for eligible beneficiaries on June 2nd and 3rd.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_140.pdf"]
  },
  {
    id: 20260601009,
    dept: ["CMO"],
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    title: "Social media post of the Honble Chief Minister congratulating Tmt. Venkita Subramani Mohana on her appointment as Supreme Court Judge",
    summary: "Chief Minister Vijay shared a social media message congratulating Tmt. Venkita Subramani Mohana on her elevation to the Supreme Court as a Judge.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010626_139.pdf"]
  },
  {
    id: 20260602001,
    dept: ["CMO", "Municipal Admin"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Hon'ble Chief Minister signed MoU with Union Government for Jal Jeevan Mission 2.0 (Uyir Neer Iyakkam)",
    summary: "CM Vijay signed a Memorandum of Understanding with the Union Government via video conferencing to implement Jal Jeevan Mission 2.0, securing ₹2,177.27 crore initial funding for state water infrastructure.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260602002,
    dept: ["CMO"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Member of Parliament P. Chidambaram called on the Honble Chief Minister",
    summary: "Former Union Minister and MP P. Chidambaram met with Chief Minister Vijay at the Secretariat to discuss state and national administrative matters.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260602003,
    dept: ["CMO"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "General Officer Commanding, Dakshin Bharat Area, called on the Honble Chief Minister",
    summary: "Major General rank officer commanding the Dakshin Bharat Area paid a courtesy call to the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260602004,
    dept: ["CMO"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Chairman and Managing Director of LMW, called on the Honble Chief Minister",
    summary: "The CMD of Lakshmi Machine Works (LMW) met with CM Vijay to discuss industrial development and manufacturing growth in the state.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260602005,
    dept: ["Transport"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Representatives of Tamil Nadu Omni Bus Owners Association called on the Honble Chief Minister",
    summary: "Representatives of the Omni Bus Owners Association met with the Chief Minister to discuss regulatory frameworks and sector challenges.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260602006,
    dept: ["Adi Dravidar and Tribal Welfare"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Honble Minister for Social Justice chaired review meeting on tribal welfare department schemes and projects",
    summary: "The Minister for Social Justice, Adi Dravidar and Tribal Welfare reviewed the progress of ongoing development schemes for tribal communities.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626_sj1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260602007,
    dept: ["AI & IT Dept"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services inspected ICT Academy",
    summary: "Minister R. Kumar inspected the ICT Academy and reviewed its skill development programs and employment generation initiatives for the youth.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626_ai1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260602008,
    dept: ["Public Works"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Honble Minister for Public Works and Sports Development presented Tamil Nadu’s road infrastructure proposals to the Union Minister for Road Transport and Highways",
    summary: "Minister Aadhav Arjuna met Union Minister Nitin Gadkari in New Delhi to present proposals for key road infrastructure projects in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626_pw1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626_156.pdf"]
  },
  {
    id: 20260602009,
    dept: ["Food and Civil Supplies"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Honble Minister for Food and Civil Supplies reviewed the functioning of the Tamil Nadu Food Commission",
    summary: "The Food and Civil Supplies Minister reviewed the performance of the State Food Commission and measures to ensure food security.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626_155.pdf"]
  },
  {
    id: 20260602010,
    dept: ["CMO"],
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    title: "Birthday greetings of the Honble Chief Minister to Isaignani Ilaiyaraaja on his 83rd birthday",
    summary: "Chief Minister Vijay extended warm birthday wishes to legendary music composer Isaignani Ilaiyaraaja, hailing his contribution to music and culture.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020626_144.pdf"]
  },
  {
    id: 20260603001,
    dept: ["Education Dept", "Information & Publicity"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Hon'ble Minister for School Education paid floral tribute to Muthamizh Arignar Kalaignar on his 103rd birth anniversary",
    summary: "On the occasion of the 103rd birth anniversary of Muthamizh Arignar Kalaignar, the Minister for School Education, Tamil Development, Information and Publicity paid floral tributes at his memorial.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626_sedu1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260603002,
    dept: ["CMO"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Managing Director and Chief Executive Officer of Hyundai Motor India called on the Honble Chief Minister",
    summary: "The MD and CEO of Hyundai Motor India met with CM Vijay at the Secretariat to discuss the company's continued operations and potential growth in the state's automotive sector.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626a.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260603003,
    dept: ["CMO"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Representatives of CODISSIA, COINTEC and CDIIC called on the Honble Chief Minister",
    summary: "Representatives from Coimbatore-based industrial associations met with the Chief Minister to discuss MSME development and upcoming industrial exhibitions.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260603004,
    dept: ["Education Dept", "Information & Publicity"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Representatives of Tamil News Readers Association called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "The Tamil News Readers Association met with the Minister to discuss welfare measures and professional development for media professionals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626_sedu3.jpg"],
    pdfUrls: []
  },
  {
    id: 20260603005,
    dept: ["CMO"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Representatives of Leap Green Energy and Brookfield called on the Honble Chief Minister",
    summary: "Major investors from Leap Green Energy and Brookfield Asset Management met CM Vijay to discuss renewable energy investments and sustainable infrastructure projects in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626c.JPG"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260603006,
    dept: ["CMO"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Representatives of CREDAI Chennai, CREDAI Tamil Nadu and CREDAI National called on the Honble Chief Minister",
    summary: "The Confederation of Real Estate Developers' Associations of India (CREDAI) representatives met with the CM to discuss urban planning, affordable housing, and real estate sector growth.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626d.JPG"],
    pdfUrls: []
  },
  {
    id: 20260603007,
    dept: ["CMO"],
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    title: "Social media post of Honble Chief Minister on the 103rd birth anniversary of Muthamizh Arignar Kalaignar, former Chief Minister",
    summary: "Chief Minister Vijay shared a poignant message on social media paying tribute to the legacy and contributions of former CM Kalaignar Karunanidhi on his birth anniversary.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030626_158.pdf"]
  },
  {
    id: 20260604001,
    dept: ["CMO"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Social media post of the Honble Chief Minister greeting students on the reopening of schools",
    summary: "Chief Minister Vijay posted a warm greeting on social media to students across Tamil Nadu as schools reopened for the 2026–27 academic year on June 4, urging them to nurture lofty dreams and work hard. Schools had been delayed from June 1 due to the extreme summer heat.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_166.pdf"]
  },
  {
    id: 20260604002,
    dept: ["CMO"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Chairman and Managing Director of Thiagarajar Mills called on the Honble Chief Minister",
    summary: "The Chairman and Managing Director of Thiagarajar Mills called on Chief Minister Vijay at the Secretariat to discuss the textile sector's growth and opportunities in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626b.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260604003,
    dept: ["CMO"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Director of Indian Institute of Technology and faculty members called on the Honble Chief Minister",
    summary: "The Director of IIT and faculty members called on Chief Minister Vijay to discuss academic collaboration, research partnerships, and the state's role in supporting higher technical education.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260604004,
    dept: ["Energy Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Director General of Prisons and Correctional Services called on the Honble Minister for Energy Resources and Law",
    summary: "The Director General of Prisons and Correctional Services met with the Minister for Energy Resources and Law to discuss matters concerning the correctional services and prison administration in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_enrgy.jpg"],
    pdfUrls: []
  },
  {
    id: 20260604005,
    dept: ["Labour Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Ministers for Labour Welfare and Skill Development and Non-Resident Tamils Welfare visited injured workers at Rajalakshmi Medical College Hospital",
    summary: "The Ministers for Labour Welfare and Skill Development and Non-Resident Tamils Welfare visited workers injured in a workplace accident at Rajalakshmi Medical College Hospital, expressing the government's concern and assuring all possible support.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_lwsd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260604006,
    dept: ["Labour Dept", "Industries Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Ministers for Labour Welfare and Skill Development and Non-Resident Tamils Welfare inspected Hyundai's Irungattukottai Facility in Kanchipuram District",
    summary: "The Ministers for Labour Welfare and Non-Resident Tamils Welfare inspected Hyundai's manufacturing facility at Irungattukottai in Kanchipuram District to review labour conditions, skill development initiatives, and employment practices at the plant.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_lwsd1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260604007,
    dept: ["School Education Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for School Education distributed educational kits, inaugurated digital smart boards and presented awards to students for the academic year 2026–2027",
    summary: "On the occasion of school reopening, the Minister for School Education, Tamil Development, Information and Publicity distributed educational kits, inaugurated digital smart boards, and presented awards to outstanding students to mark the start of the 2026–27 academic year.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_sedu2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_sedu3.JPG"],
    pdfUrls: []
  },
  {
    id: 20260604008,
    dept: ["CMO", "Social Welfare"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Social Welfare and Women Empowerment inspected the Chief Minister's Breakfast Scheme at Schools in Aminjikarai and Subbarayan Street, Chennai",
    summary: "The Minister for Social Welfare and Women Empowerment inspected the implementation of the Chief Minister's Breakfast Scheme at schools in Aminjikarai and Subbarayan Street, Chennai, to review quality and reach of the flagship nutritional programme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_168.pdf"]
  },
  {
    id: 20260604009,
    dept: ["CMO", "Industries Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Chief Minister witnessed the signing of MoU with Larsen and Toubro — ₹18,600 Crore Investment in Tamil Nadu",
    summary: "Chief Minister Vijay witnessed the signing of a landmark MoU between the Tamil Nadu Government and Larsen & Toubro (L&T) for a total investment of ₹18,600 crore across three mega projects: a ₹15,000 crore Hyperscale & Edge AI Data Centre in Kancheepuram, a ₹2,500 crore Electronics & Electrical Systems Manufacturing facility in Coimbatore, and a ₹1,100 crore Shipyard Expansion at Kattupalli, Tiruvallur. The deal is expected to generate approximately 8,200 jobs and is the first major industrial MoU signed by the Vijay government.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_167.pdf"],
    highlight: true
  },
  {
    id: 20260604010,
    dept: ["CMO"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Chief Minister witnessed the signing of MoU with Larsen and Toubro",
    summary: "Chief Minister Vijay witnessed the signing of a significant MoU with Larsen and Toubro for major investment in Tamil Nadu's industrial and technology sectors.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626a.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260604011,
    dept: ["Social Welfare"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Social Welfare and Women Empowerment inspected the Chief Minister's Breakfast Scheme at Schools in Aminjikarai and Subbarayan Street, Chennai",
    summary: "The Minister for Social Welfare and Women Empowerment inspected the implementation of the Chief Minister's Breakfast Scheme at schools in Aminjikarai and Subbarayan Street, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_swwe5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_168.pdf"]
  },
  {
    id: 20260604012,
    dept: ["CMO", "Natural Resources"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Chief Minister chaired a review meeting on the activities of Natural Resources department",
    summary: "Chief Minister Vijay chaired a comprehensive review meeting on the activities and performance of the Natural Resources department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_169.pdf"]
  },
  {
    id: 20260604013,
    dept: ["Finance Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "From Finance (Ways and Means-II) Department - English Version",
    summary: "Finance Department (Ways and Means-II) official release in English language.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_e_170.pdf"]
  },
  {
    id: 20260604014,
    dept: ["Finance Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "From Finance (Ways and Means-II) Department - Tamil Version",
    summary: "Finance Department (Ways and Means-II) official release in Tamil language.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_t_170.pdf"]
  },
  {
    id: 20260604015,
    dept: ["Commercial Taxes and Registration"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Commercial Taxes and Registration inspected Sub-Registrar offices in Madurai district",
    summary: "The Minister for Commercial Taxes and Registration conducted an inspection of Sub-Registrar offices across Madurai district to review administrative functioning and citizen services.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_ctax1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_ctax2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_ctax3.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_171.pdf"]
  },
  {
    id: 20260604016,
    dept: ["Food and Civil Supplies"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Food and Civil Supplies inspected Government direct paddy procurement centres in Kanchipuram district",
    summary: "The Minister for Food and Civil Supplies inspected Government direct paddy procurement centres across Kanchipuram district to ensure efficient procurement and farmer support.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_fcs1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_172.pdf"]
  },
  {
    id: 20260604017,
    dept: ["Food and Civil Supplies"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Food and Civil Supplies chaired a review meeting on the activities of the department",
    summary: "The Minister for Food and Civil Supplies chaired a comprehensive review meeting to assess departmental activities, food security initiatives, and procurement operations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_fcs.jpg"],
    pdfUrls: []
  },
  {
    id: 20260604018,
    dept: ["Fisheries"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Fisheries and Fishermen Welfare provided relief assistance to the family of a deceased fisherman in Chennai",
    summary: "The Minister for Fisheries and Fishermen Welfare visited a family in Chennai to provide relief assistance following the death of a fisherman.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_ffw.jpg"],
    pdfUrls: []
  },
  {
    id: 20260604019,
    dept: ["School Education Dept"],
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    title: "Honble Minister for Human Resources Management distributed free textbooks and uniforms to school students at East Tambaram",
    summary: "The Minister for Human Resources Management distributed free textbooks and school uniforms to students at East Tambaram as part of the government's education support initiatives.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_hrm1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_hrm2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr040626_hrm3.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260605001,
    dept: ["Electricity"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Tamil Nadu Legislative Assembly Secretary called on the Honble Minister for Energy Resources and Law",
    summary: "The Tamil Nadu Legislative Assembly Secretary met with the Minister for Energy Resources and Law to discuss administrative coordination between the assembly and energy ministry.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_enrgy.jpg"],
    pdfUrls: []
  },
  {
    id: 20260605002,
    dept: ["Housing"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Minister for Housing and Urban Development chaired a review meeting on CMDA development works",
    summary: "The Minister for Housing and Urban Development conducted a comprehensive review meeting on the progress and performance of CMDA (Chennai Metropolitan Development Authority) development projects.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_hud.JPG"],
    pdfUrls: []
  },
  {
    id: 20260605003,
    dept: ["CMO"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Hon'ble Chief Minister chaired the 1st Cabinet meeting at the Secretariat",
    summary: "Chief Minister Vijay chaired the first formal cabinet meeting at the Secretariat to address key government business and policy matters.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_cm1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260605004,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change participated in World Environment Day celebrations at Guindy",
    summary: "The Ministers for Forests, Environment and Climate Change participated in World Environment Day celebrations held at Guindy to promote environmental awareness and conservation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_fst1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260605005,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the book \"Coral Reef Restoration in Tamil Nadu\" at the World Environment Day celebration",
    summary: "The Ministers for Forests, Environment and Climate Change released the book \"Coral Reef Restoration in Tamil Nadu\" during the World Environment Day celebration to highlight marine conservation efforts.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_fst2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260605006,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "From the Department of Environment, Climate Change and Forests - Tamil Nadu Launches India's First State-Level Standard Operating Procedure (SOP) for Cool Roof Coating - English Version",
    summary: "Tamil Nadu Environment, Climate Change and Forests Department released the English version of SOP for Cool Roof Coating, a first in India at the state level for environmental sustainability.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_e_183.pdf"]
  },
  {
    id: 20260605007,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "From the Department of Environment, Climate Change and Forests - Tamil Nadu Launches India's First State-Level Standard Operating Procedure (SOP) for Cool Roof Coating - Tamil Version",
    summary: "Tamil Nadu Environment, Climate Change and Forests Department released the Tamil version of SOP for Cool Roof Coating as India's first state-level initiative for eco-friendly cooling solutions.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_t_183.pdf"]
  },
  {
    id: 20260605008,
    dept: ["Agriculture"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Minister for Agriculture and Farmers Welfare chaired a review meeting on the activities of the department",
    summary: "The Minister for Agriculture and Farmers Welfare chaired a comprehensive review meeting to assess departmental performance, farmer welfare schemes, and agricultural development initiatives.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_agri.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_182.pdf"]
  },
  {
    id: 20260605009,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the report of the Third Synchronised Survey for Population Estimation of Nilgiri Tahr - English Version",
    summary: "The Ministers for Forests, Environment and Climate Change released the English version of the Third Synchronised Survey report on Nilgiri Tahr population estimation for wildlife conservation.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_e_181.pdf"]
  },
  {
    id: 20260605010,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the report of the Third Synchronised Survey for Population Estimation of Nilgiri Tahr - Tamil Version",
    summary: "The Ministers for Forests, Environment and Climate Change released the Tamil version of the Third Synchronised Survey report on Nilgiri Tahr population for wildlife biodiversity assessment.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_t_181.pdf"]
  },
  {
    id: 20260605011,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the First Comprehensive State-Wide Raptor Assessment report on World Environment Day - English Version",
    summary: "The Ministers released the English version of the First Comprehensive State-Wide Raptor Assessment report, documenting bird of prey populations across Tamil Nadu on World Environment Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_e_180.pdf"]
  },
  {
    id: 20260605012,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the First Comprehensive State-Wide Raptor Assessment report on World Environment Day - Tamil Version",
    summary: "The Ministers released the Tamil version of the First Comprehensive State-Wide Raptor Assessment report documenting raptor populations for environmental conservation awareness.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_t_180.pdf"]
  },
  {
    id: 20260605013,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the Tamil Nadu Synchronised Bird Survey 2025–2026 reports on World Environment Day - English Version",
    summary: "The Ministers released the English version of the Tamil Nadu Synchronised Bird Survey 2025–2026 reports documenting avian biodiversity across the state.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_e_179.pdf"]
  },
  {
    id: 20260605014,
    dept: ["Forests"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Ministers for Forests, Environment and Climate Change released the Tamil Nadu Synchronised Bird Survey 2025–2026 reports on World Environment Day - Tamil Version",
    summary: "The Ministers released the Tamil version of the Tamil Nadu Synchronised Bird Survey 2025–2026 reports for comprehensive bird population assessment.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_t_179.pdf"]
  },
  {
    id: 20260605015,
    dept: ["CMO"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Condolence Message of the Honble Chief Minister on the death of a worker in borewell collapse incident in Thiruvidaimarudur, Thanjavur District",
    summary: "Chief Minister Vijay expressed his condolences to the family of a worker who died in a borewell collapse incident in Thiruvidaimarudur, Thanjavur District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_178.pdf"]
  },
  {
    id: 20260605016,
    dept: ["Tamil Development"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "World Tamil Research Institute - Summer training programme on Epigraphy and Manuscriptology",
    summary: "The World Tamil Research Institute announced a summer training programme focusing on Epigraphy and Manuscriptology for scholars and researchers interested in Tamil cultural studies.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_177.pdf"]
  },
  {
    id: 20260605017,
    dept: ["CMO"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Chief Minister chaired the meeting of the Tamil Nadu Disaster Management Authority",
    summary: "Chief Minister Vijay chaired a meeting of the Tamil Nadu Disaster Management Authority to review disaster preparedness and emergency response protocols.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_176.pdf"]
  },
  {
    id: 20260605018,
    dept: ["Fire and Rescue Services"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Tamil Nadu Fire and Rescue Services Department to conduct Come and Learn fire safety awareness programme across the state - English Version",
    summary: "The Tamil Nadu Fire and Rescue Services Department announced a statewide \"Come and Learn\" fire safety awareness programme in English to promote public safety education.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_e_175.pdf"]
  },
  {
    id: 20260605019,
    dept: ["Fire and Rescue Services"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Tamil Nadu Fire and Rescue Services Department to conduct Come and Learn fire safety awareness programme across the state - Tamil Version",
    summary: "The Tamil Nadu Fire and Rescue Services Department announced a statewide \"Come and Learn\" fire safety awareness programme in Tamil to enhance public safety awareness.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_t_175.pdf"]
  },
  {
    id: 20260605020,
    dept: ["CMO"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Social media post of Honble Chief Minister on the occasion of World Environment Day",
    summary: "Chief Minister Vijay shared a social media message on World Environment Day emphasizing the importance of environmental conservation and sustainable development.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_174.pdf"]
  },
  {
    id: 20260605021,
    dept: ["CMO"],
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    title: "Honble Chief Minister paid floral tributes at the memorial of Quaid-e-Millath on the occasion of his 131st birth anniversary",
    summary: "Chief Minister Vijay paid floral tributes at the memorial of Quaid-e-Millath to commemorate the 131st birth anniversary of the historic leader.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050626_173.pdf"]
  },
  {
    id: 20260606001,
    dept: ["Agriculture"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "District Collector of Thanjavur called on the Honble Minister for Agriculture and Farmers Welfare at Kumbakonam",
    summary: "The District Collector of Thanjavur met with the Minister for Agriculture and Farmers Welfare at Kumbakonam to discuss agricultural development and farmer welfare initiatives.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_agri1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_agri2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260606002,
    dept: ["CMO"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "Under the directions of the Honble Chief Minister, promotion orders issued to 300 Power Utility Engineers for the first time",
    summary: "Chief Minister Vijay directed the issuance of promotion orders to 300 Power Utility Engineers, marking a historic first-time promotion initiative for this cadre.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_189.pdf"]
  },
  {
    id: 20260606003,
    dept: ["CMO"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "Social media post of Honble Chief Minister congratulating Savitha Shri Bhaskar on winning gold at the Asian Women's Chess Championship",
    summary: "Chief Minister Vijay congratulated Savitha Shri Bhaskar on her gold medal victory at the Asian Women's Chess Championship through a social media message.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_188.pdf"]
  },
  {
    id: 20260606004,
    dept: ["Electricity"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "Honble Minister for Energy Resources and Law chaired a meeting with Officials of all departments on development works in the district",
    summary: "The Minister for Energy Resources and Law chaired an inter-departmental meeting with officials from all departments to review and coordinate development works across the district.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_enrgy.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_187.pdf"]
  },
  {
    id: 20260606005,
    dept: ["Agriculture"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "Honble Minister for Agriculture and Farmers Welfare inspected aquatic weed removal and canal desilting works in Kumbakonam",
    summary: "The Minister for Agriculture and Farmers Welfare inspected ongoing aquatic weed removal and canal desilting operations in Kumbakonam to ensure improved water management for irrigation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_agri3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_agri4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_agri5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_agri6.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_186.pdf"]
  },
  {
    id: 20260606006,
    dept: ["Natural Resources", "Forests"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "Honble Minister for Natural Resources launched a mega tree plantation drive, distributed safety equipment and inaugurated district mineral foundation fund projects on World Environment Day",
    summary: "The Minister for Natural Resources launched a large-scale tree plantation drive, distributed safety equipment to workers, and inaugurated district mineral foundation projects to mark World Environment Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_nr1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_nr2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_nr3.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_185.pdf"]
  },
  {
    id: 20260606007,
    dept: ["CMO"],
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    title: "Social media post of the Honble Chief Minister congratulating Chess Grandmaster Praggnanandhaa on winning Norway Chess 2026",
    summary: "Chief Minister Vijay congratulated Chess Grandmaster Praggnanandhaa on his victory at the Norway Chess 2026 tournament through a social media post.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060626_184.pdf"]
  },
  {
    id: 20260608001,
    dept: ["Minorities Welfare"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Honble Minister for Minorities Welfare welcomed Hajj Pilgrims returning to Chennai on their holy pilgrimage",
    summary: "The Minister for Minorities Welfare extended a warm welcome to Hajj pilgrims returning to Chennai after completing their holy pilgrimage to Mecca.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626d_mw1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626d_mw2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260608002,
    dept: ["CMO"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Chairperson of the Tamil Nadu State Human Rights Commission called on the Honble Chief Minister",
    summary: "The Chairperson of the Tamil Nadu State Human Rights Commission met with Chief Minister Vijay to discuss human rights protection and institutional initiatives.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626c.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260608003,
    dept: ["CMO"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Chairman of the Sanmar Group called on the Honble Chief Minister",
    summary: "The Chairman of the Sanmar Group, a major industrial conglomerate, met with Chief Minister Vijay to discuss business collaboration and economic growth initiatives.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626d.jpg"
    ],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260608004,
    dept: ["CMO"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Representatives of the South Indian Sugar Mills Association and Sugar Manufacturing Companies called on the Honble Chief Minister",
    summary: "Representatives of the South Indian Sugar Mills Association and major sugar manufacturing companies met with Chief Minister Vijay to discuss sugar industry support and welfare measures.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626e.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260608005,
    dept: ["CMO"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Chairman and Managing Director of NLC India Limited called on the Honble Chief Minister",
    summary: "The Chairman and Managing Director of NLC India Limited, a major public sector energy undertaking, met with Chief Minister Vijay to discuss energy security and industrial collaboration.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626f.jpg"
    ],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260608006,
    dept: ["CMO"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Honble Minister for Commercial Taxes and Registration called on the Honble Chief Minister on the occasion of his birthday",
    summary: "The Minister for Commercial Taxes and Registration met with Chief Minister Vijay on the occasion of his birthday to extend warm wishes.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626g.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260608007,
    dept: ["CMO"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Honble Chief Minister felicitated Grandmaster Praggnanandhaa for his historic Norway Chess 2026 achievement",
    summary: "Chief Minister Vijay felicitated Chess Grandmaster Praggnanandhaa for his historic victory at the Norway Chess 2026 tournament in recognition of his outstanding achievement.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626a.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626b.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080626_191.pdf"
    ]
  },
  {
    id: 20260609001,
    dept: ["CMO"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "President of the Pattali Makkal Katchi and Member of Parliament called on the Honble Chief Minister",
    summary: "The President of the Pattali Makkal Katchi (PMK) and Member of Parliament met with Chief Minister Vijay to discuss coalition matters and political coordination.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626a.jpg"
    ],
    pdfUrls: [],
  },
  {
    id: 20260609002,
    dept: ["CMO"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Representatives of the Centre of Indian Trade Unions called on the Honble Chief Minister",
    summary: "Representatives of the Centre of Indian Trade Unions (CITU) met with Chief Minister Vijay to discuss labor welfare policies and workers' rights initiatives.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_b.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609003,
    dept: ["Labour"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Labour Welfare and Skill Development chaired review meeting with department officials",
    summary: "The Minister for Labour Welfare and Skill Development held a review meeting with department officials to assess ongoing labor welfare programs and skill development initiatives.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_lwsd3.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609004,
    dept: ["Electricity"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Energy Resources and Law inaugurated the Green Power, Renewable Energy Conference and released a Technical Publication",
    summary: "The Minister for Energy Resources and Law inaugurated the Green Power and Renewable Energy Conference and released a technical publication on sustainable energy practices.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_enrgy.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609005,
    dept: ["Agriculture"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Agriculture and Farmers Welfare reviewed the activities of the horticulture and plantation crops department",
    summary: "The Minister for Agriculture and Farmers Welfare reviewed the performance and activities of the horticulture and plantation crops department to ensure effective farmer support.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_agri.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609006,
    dept: ["MSME"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Micro, Small and Medium Enterprises reviewed sericulture, handicrafts development activities and inspected handicraft products",
    summary: "The Minister for MSME reviewed sericulture and handicrafts development programs, and inspected handicraft products to promote artisan-based industries and livelihoods.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_msme1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_msme2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609007,
    dept: ["CMO"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Chief Minister at the Singappen Special Task Force Launch Ceremony – Set I",
    summary: "Chief Minister Vijay attended the launch ceremony of the Singappen Special Task Force, part of the government's commitment to enhanced law enforcement and public safety.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_cm1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_cm2.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_cm3.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609008,
    dept: ["CMO"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Chief Minister at the Singappen Special Task Force Launch Ceremony – Set III",
    summary: "Chief Minister Vijay attended the second session of the Singappen Special Task Force launch ceremony, continuing the government's focus on law enforcement modernization.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_cm4.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_cm5.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260609009,
    dept: ["General"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-days training programme on Laptop Hardware and Chip-Level Servicing - English Version",
    summary: "EDII-TN announced a five-day training programme on laptop hardware and chip-level servicing in English to equip participants with technical repair and maintenance skills.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_e_199.pdf"
    ]
  },
  {
    id: 20260609010,
    dept: ["General"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-days training programme on Laptop Hardware and Chip-Level Servicing - Tamil Version",
    summary: "EDII-TN announced a five-day training programme on laptop hardware and chip-level servicing in Tamil to make technical skills accessible to Tamil-speaking participants.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_t_199.pdf"
    ]
  },
  {
    id: 20260609011,
    dept: ["General"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-days training programme on E-Commerce - English Version",
    summary: "EDII-TN launched a three-day e-commerce training programme in English to develop entrepreneurship skills and digital business competency among aspiring entrepreneurs.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_e_198.pdf"
    ]
  },
  {
    id: 20260609012,
    dept: ["General"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-days training programme on E-Commerce - Tamil Version",
    summary: "EDII-TN launched a three-day e-commerce training programme in Tamil to promote digital entrepreneurship and online business skills among Tamil-speaking communities.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_t_198.pdf"
    ]
  },
  {
    id: 20260609013,
    dept: ["Labour"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Labour Welfare and Skill Development inaugurated Industrial Training Institute admission counselling and issued admission orders",
    summary: "The Minister for Labour Welfare and Skill Development inaugurated the ITI admission counselling process and issued admission orders to qualified candidates for vocational training.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_lwsd1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_lwsd2.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_197.pdf"
    ]
  },
  {
    id: 20260609014,
    dept: ["General"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Commercial Taxes and Registration chaired the first performance review meeting of registration department officials",
    summary: "The Minister for Commercial Taxes and Registration chaired the inaugural performance review meeting with registration department officials to assess departmental efficiency and service delivery.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_ctax.JPG"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_196.pdf"
    ]
  },
  {
    id: 20260609015,
    dept: ["Public Works"],
    date: "Jun 09, 2026",
    dateValue: "2026-06-09",
    title: "Honble Minister for Public Works and Sports Development presented financial assistance and sports equipment to Para Athletes and Sportspersons",
    summary: "The Minister for Public Works and Sports Development distributed financial assistance and sports equipment to para athletes and sportspersons to support their training and competition efforts.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_pwsd1.JPG",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_pwsd2.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090626_195.pdf"
    ]
  },
  {
    id: 20260610001,
    dept: ["Electricity"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Energy Resources and Law chaired a review meeting on the prisons and correctional services department",
    summary: "The Minister for Energy Resources and Law chaired a comprehensive review meeting on the functioning and operations of the prisons and correctional services department.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_enrgy.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260610002,
    dept: ["Agriculture"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Agriculture and Farmers Welfare inspected research facilities and crop varieties at Tamil Nadu Agricultural University",
    summary: "The Minister for Agriculture and Farmers Welfare conducted an inspection of research facilities and reviewed crop varieties being developed at Tamil Nadu Agricultural University.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_agri1.jpeg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_agri2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260610003,
    dept: ["General"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Human Resources Management chaired a review meeting on the activities of the Ex-Servicemen Welfare Department and Ex-Servicemen Corporation",
    summary: "The Minister for Human Resources Management chaired a review meeting to assess the activities and performance of the Ex-Servicemen Welfare Department and Ex-Servicemen Corporation.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_hrm.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260610004,
    dept: ["CMO"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Chief Minister called on the Honble President of India",
    summary: "The Chief Minister paid an official visit to meet with the President of India to discuss matters of state importance.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626c.jpg"
    ],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260610005,
    dept: ["CMO"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Chief Minister called on the Honble Vice President of India",
    summary: "The Chief Minister met with the Vice President of India to discuss state-level policies and development initiatives.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626i.JPG",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626g.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626h.JPG",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626j.jpg"
    ],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260610006,
    dept: ["Electricity"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Energy Resources and Law paid floral tributes to Director Bharathiraja",
    summary: "The Minister for Energy Resources and Law paid floral tributes to renowned film director Bharathiraja as a mark of respect and honor.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_enrgy2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260610007,
    dept: ["Education"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Actor and Public Speaker Thiru Erode Mahesh called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "Actor and public speaker Thiru Erode Mahesh met with the Minister for School Education, Tamil Development, Information and Publicity to discuss cultural and educational initiatives.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu1.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260610008,
    dept: ["Education"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Music artist and lyricist Vedan called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "Music artist and lyricist Vedan met with the Minister for School Education, Tamil Development, Information and Publicity to discuss cultural and artistic promotion.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu2.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260610009,
    dept: ["CMO"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Chief Minister called on Thiru Rahul Gandhi, leader of opposition in the Lok Sabha",
    summary: "The Chief Minister met with Thiru Rahul Gandhi, the opposition leader in the Lok Sabha, to discuss national and state-level matters.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626k.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626l.JPG"
    ],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260610010,
    dept: ["Education"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity distributed educational assistance to meritorious students, headmasters and teachers",
    summary: "The Minister for School Education distributed educational assistance to meritorious students as well as financial support to headmasters and teachers under government welfare schemes.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu3.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu4.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu5.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu6.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_sedu7.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_209.pdf"
    ]
  },
  {
    id: 20260610011,
    dept: ["Electricity"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Energy Resources and Law flagged Off monitoring teams and special power restoration patrol vehicles for rapid rectification of power disruptions in chennai and suburban areas",
    summary: "The Minister for Energy Resources and Law flagged off specialized monitoring teams and power restoration patrol vehicles to rapidly address and rectify power disruptions in Chennai and suburban areas.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_enrgy1.jpeg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_208.pdf"
    ]
  },
  {
    id: 20260610012,
    dept: ["General"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Prohibition and Excise Department – Instructions issued to FL2 and FL3 licensed premises for ensuring regulatory compliance - English Version",
    summary: "The Prohibition and Excise Department issued comprehensive instructions to FL2 and FL3 licensed premises to ensure regulatory compliance and proper operational standards.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_e_207.pdf"
    ]
  },
  {
    id: 20260610013,
    dept: ["General"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Prohibition and Excise Department – Instructions issued to FL2 and FL3 licensed premises for ensuring regulatory compliance - Tamil Version",
    summary: "The Prohibition and Excise Department issued comprehensive instructions to FL2 and FL3 licensed premises to ensure regulatory compliance and proper operational standards (Tamil version).",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_t_207.pdf"
    ]
  },
  {
    id: 20260610014,
    dept: ["General"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Public Distribution System - Public grievance redressal camp to be held in 19 zones of Chennai on 13th June 2026",
    summary: "The Public Distribution System announced the organization of a public grievance redressal camp to be held across 19 zones of Chennai on 13th June 2026 to address citizen concerns.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_206.pdf"
    ]
  },
  {
    id: 20260610015,
    dept: ["MSME"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Micro, Small and Medium Enterprises reviewed the preparatory works for Government schemes in the Department",
    summary: "The Minister for MSME reviewed the preparatory works and implementation status of various government schemes designed to support micro, small, and medium enterprises.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_msme.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_205.pdf"
    ]
  },
  {
    id: 20260610016,
    dept: ["Housing"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Honble Minister for Housing and Urban Development reviewed the activities of the Directorate of Town and Country Planning and issued appointment orders to assistant directors",
    summary: "The Minister for Housing and Urban Development reviewed the activities of the Directorate of Town and Country Planning and issued appointment orders to newly appointed assistant directors.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_hud1.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_hud2.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_204.pdf"
    ]
  },
  {
    id: 20260610017,
    dept: ["CMO"],
    date: "Jun 10, 2026",
    dateValue: "2026-06-10",
    title: "Condolence message of Honble Chief Minister on the sad demise of Director, Thiru Bharathiraja",
    summary: "The Chief Minister released a condolence message expressing grief over the passing of renowned film director Thiru Bharathiraja, acknowledging his significant contributions to cinema.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626a.JPG",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626b.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100626_203.pdf"
    ]
  },
  {
    id: 20260607001,
    dept: ["General"],
    date: "Jun 07, 2026",
    dateValue: "2026-06-07",
    title: "Anywhere Registration System - 24/7 Online Document Registration Service Launched",
    summary: "The Tamil Nadu government launched the Anywhere Registration system enabling 24/7 online document registration without visiting sub-registrar offices. Citizens can create accounts on the Registration Department website to digitally register eligible documents. This service covers first sale deeds, Tamil Nadu Housing Board documents, and bank-related deeds with digitally signed documents delivered via email and WhatsApp.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260608001,
    dept: ["Water Resources"],
    date: "Jun 08, 2026",
    dateValue: "2026-06-08",
    title: "Chief Minister Directs Implementation of 24x7 Drinking Water Supply Across 25 Municipal Corporations",
    summary: "Chief Minister C. Joseph Vijay directed officials to implement a comprehensive five-year plan for uninterrupted 24x7 drinking water supply across all 25 municipal corporations in Tamil Nadu. The plan also mandates a minimum of three hours of daily water supply to 146 municipalities and 479 town panchayats. This is part of the Chief Minister's Integrated Urban Transformation Mission (CMIUTM) targeting infrastructure upgrades by 2031.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260611001,
    dept: ["CMO"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Honble Chief Minister attends the 11th NITI Aayog Governing Council meeting in New Delhi",
    summary: "Chief Minister C. Joseph Vijay attended the 11th NITI Aayog Governing Council meeting in New Delhi to press for Tamil Nadu's infrastructure and financial demands before the Union Government.",
    imageUrls: [],
    pdfUrls: []
  },
  {
    id: 20260611002,
    dept: ["CMO"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Chief Minister Discusses State Development with Union Ministers and Coalition Partners in New Delhi",
    summary: "During his three-day New Delhi visit, Chief Minister C. Joseph Vijay held meetings with coalition partners, including meetings with Sonia Gandhi and Rahul Gandhi to discuss state governance and political coordination.",
    imageUrls: [],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260611003,
    dept: ["Forests"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Honble Minister for Environment and Climate Change chaired a meeting on the 2026–2027 budget plans",
    summary: "The Minister for Environment and Climate Change chaired a meeting to discuss budget plans for 2026–2027.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_ec.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260611004,
    dept: ["CMO"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Honble Chief Minister attended the 11th Governing Council Meeting of NITI Aayog chaired by the Honble Prime Minister of India",
    summary: "The Chief Minister attended the 11th Governing Council Meeting of NITI Aayog, chaired by the Prime Minister of India.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_a.jpg",
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626b.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260611005,
    dept: ["CMO"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Honble Chief Minister called on the Honble Prime Minister of India after the 11th NITI Aayog Governing Council Meeting",
    summary: "The Chief Minister called on the Prime Minister of India following the conclusion of the 11th NITI Aayog Governing Council Meeting.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626d.jpg"
    ],
    pdfUrls: []
  },
  {
    id: 20260611006,
    dept: ["General"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "From Finance Department - Repayment of 7.84 percentage Tamil Nadu State Development Loan, 2026 - English Version",
    summary: "Official document from the Finance Department regarding the repayment of 7.84 percent Tamil Nadu State Development Loan, 2026, in English.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_e_214.pdf"
    ]
  },
  {
    id: 20260611007,
    dept: ["General"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "From Finance Department - Repayment of 7.84 percentage Tamil Nadu State Development Loan, 2026 - Tamil Version",
    summary: "Official document from the Finance Department regarding the repayment of 7.84 percent Tamil Nadu State Development Loan, 2026, in Tamil.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_t_214.pdf"
    ]
  },
  {
    id: 20260611008,
    dept: ["CMO"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Speech delivered by the Honble Chief Minister at the 11th Governing Council Meeting of NITI Aayog",
    summary: "The text of the speech delivered by the Chief Minister at the 11th Governing Council Meeting of NITI Aayog.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_213.pdf"
    ]
  },
  {
    id: 20260611009,
    dept: ["Public Works"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "On the occasion of International Day Against Drug Abuse, the Tamil Nadu Sports Development Authority invites participants to register for Anti-Drug awareness run",
    summary: "The Tamil Nadu Sports Development Authority invites participants to register for an anti-drug awareness run organized on the occasion of International Day Against Drug Abuse.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_212.pdf"
    ]
  },
  {
    id: 20260611010,
    dept: ["Housing"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "Honble Minister for Housing and Urban Development announced construction of 28,551 tenements in 60 project areas",
    summary: "The Minister for Housing and Urban Development announced a major construction initiative covering 28,551 tenements across 60 project areas in Tamil Nadu.",
    imageUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_hud.jpg"
    ],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_211.pdf"
    ]
  },
  {
    id: 20260611011,
    dept: ["CMO"],
    date: "Jun 11, 2026",
    dateValue: "2026-06-11",
    title: "World Day Against Child Labour – Message of the Honble Chief Minister",
    summary: "The Chief Minister released a message on the occasion of World Day Against Child Labour, reaffirming the government's commitment to eliminating child labor in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: [
      "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110626_210.pdf"
    ]
  },
  {
    id: 20260714001,
    dept: ["Labour"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Minister for Agriculture and Farmers Welfare called on the Director of IIT Madras and held discussions on Agricultural Technology, Skill Development and Employment Opportunities",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Minister for Agriculture and Farmers Welfare called on the Director of IIT Madras and held discussions on Agricultural Technology, Skill Development and Employment Opportunities.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_agri1.JPG"],
    pdfUrls: []
  },
  {
    id: 20260714002,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Ministers held pre-budget discussion with Representatives of various sectors for the 2026–27 Tamil Nadu budget",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Ministers held pre-budget discussion with Representatives of various sectors for the 2026–27 Tamil Nadu budget.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_m.JPG"],
    pdfUrls: []
  },
  {
    id: 20260714003,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Minister for Agriculture and Farmers Welfare chaired review meeting of the Sugar Department for 2026–27 budget",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Minister for Agriculture and Farmers Welfare chaired review meeting of the Sugar Department for 2026–27 budget.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_agri.jpg"],
    pdfUrls: []
  },
  {
    id: 20260714004,
    dept: ["Education"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity issued no objection certificates and school opening permissions to private schools",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Minister for School Education, Tamil Development, Information and Publicity issued no objection certificates and school opening permissions to private schools.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_sedu1.JPG"],
    pdfUrls: []
  },
  {
    id: 20260714005,
    dept: ["CMO"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Fisheries and Fishermen Welfare Department",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Chief Minister chaired review meeting on the schemes and activities of the Fisheries and Fishermen Welfare Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726p.jpg"],
    pdfUrls: []
  },
  {
    id: 20260714006,
    dept: ["CMO"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Animal Husbandry and Dairy Development Department",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Chief Minister chaired review meeting on the schemes and activities of the Animal Husbandry and Dairy Development Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726o.jpg"],
    pdfUrls: []
  },
  {
    id: 20260714007,
    dept: ["CMO"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Ambassador of the Republic of Kazakhstan to India called on the Honble Chief Minister",
    summary: "Official press release from the Tamil Nadu government regarding: Ambassador of the Republic of Kazakhstan to India called on the Honble Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726m.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726n.jpg"],
    pdfUrls: []
  },
  {
    id: 20260714008,
    dept: ["Education"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Ministers for Public Works, Sports Development, School Education, Tamil Development, Information and Publicity distributed benches and desks to 18 schools under Hyundai Mobis CSR Initiative",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Ministers for Public Works, Sports Development, School Education, Tamil Development, Information and Publicity distributed benches and desks to 18 schools under Hyundai Mobis CSR Initiative.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_sedu.JPG"],
    pdfUrls: []
  },
  {
    id: 20260714009,
    dept: ["Water Resources"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Representatives of the Tamil Nadu Rural Development workers association called on the Honble Minister for Rural Development and Water Resources",
    summary: "Official press release from the Tamil Nadu government regarding: Representatives of the Tamil Nadu Rural Development workers association called on the Honble Minister for Rural Development and Water Resources.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_rd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260714010,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Minister for Commercial Taxes and Registration inaugurated the new administrative wing at the integrated commercial taxes and registration department complex, Nandanam, Chennai",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Minister for Commercial Taxes and Registration inaugurated the new administrative wing at the integrated commercial taxes and registration department complex, Nandanam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_ctax.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260714011,
    dept: ["Food and Civil Supplies"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Minister for Food and Civil Supplies met the Honble Union Minister for Consumer Affairs, Food and Public Distribution and presented key proposals",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Minister for Food and Civil Supplies met the Honble Union Minister for Consumer Affairs, Food and Public Distribution and presented key proposals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_fcs.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_398.pdf"]
  },
  {
    id: 20260714012,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Release of water from Amaravathi Dam through the River Sluice for drinking water supply in Tiruppur district",
    summary: "Official press release from the Tamil Nadu government regarding: Release of water from Amaravathi Dam through the River Sluice for drinking water supply in Tiruppur district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_397.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_397.pdf"]
  },
  {
    id: 20260714013,
    dept: ["CMO"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Solatium from the Chief Minister’s Public Relief Fund to the families of the victim and the injured in the boiler explosion at a private factory in SIPCOT Industrial Estate, Gummidipoondi, Tiruvallur District",
    summary: "Official press release from the Tamil Nadu government regarding: Solatium from the Chief Minister’s Public Relief Fund to the families of the victim and the injured in the boiler explosion at a private factory in SIPCOT Industrial Estate, Gummidipoondi, Tiruvallur District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_396.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_396.pdf"]
  },
  {
    id: 20260714014,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Presenceless Registration – Daily online consultation and process demonstration for the public",
    summary: "Official press release from the Tamil Nadu government regarding: Presenceless Registration – Daily online consultation and process demonstration for the public.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_395.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_395.pdf"]
  },
  {
    id: 20260714015,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Additional advance registration slots allocated at all Sub-Registrar offices on 16th July 2026 for public convenience",
    summary: "Official press release from the Tamil Nadu government regarding: Additional advance registration slots allocated at all Sub-Registrar offices on 16th July 2026 for public convenience.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_394.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_394.pdf"]
  },
  {
    id: 20260714016,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Ministers to pay floral tributes to the statue of Thanithamizh Iyakkam Leader Maraimalai Adigal on 15th July 2026",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Ministers to pay floral tributes to the statue of Thanithamizh Iyakkam Leader Maraimalai Adigal on 15th July 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_393.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_393.pdf"]
  },
  {
    id: 20260714017,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Ministers for Handlooms, Textiles, Khadi and Industries, Investment Promotion and Commerce visited and reviewed the modernised Co-optex Puduppaavu showroom in New Delhi",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Ministers for Handlooms, Textiles, Khadi and Industries, Investment Promotion and Commerce visited and reviewed the modernised Co-optex Puduppaavu showroom in New Delhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_m1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_392.pdf"]
  },
  {
    id: 20260714018,
    dept: ["General"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Minister for Handlooms, Textiles and Khadi presented Memorandum to the Honble Union Minister for Textiles",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Minister for Handlooms, Textiles and Khadi presented Memorandum to the Honble Union Minister for Textiles.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_hhtk.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_391.pdf"]
  },
  {
    id: 20260714019,
    dept: ["Education"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Directorate of Collegiate Education – Applications invited for general transfer counselling for non-teaching staff in Government Arts, Science and Education Colleges",
    summary: "Official press release from the Tamil Nadu government regarding: Directorate of Collegiate Education – Applications invited for general transfer counselling for non-teaching staff in Government Arts, Science and Education Colleges.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_390.pdf", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_390.pdf"]
  },
  {
    id: 20260714020,
    dept: ["CMO"],
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    title: "Honble Chief Minister distributed appointment orders to Assistant Medical Officers and Health Inspectors (Grade II)",
    summary: "Official press release from the Tamil Nadu government regarding: Honble Chief Minister distributed appointment orders to Assistant Medical Officers and Health Inspectors (Grade II).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726h.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726i.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726k.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726l.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726j.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140726_389.pdf"]
  },
  {
    id: 20260715001,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Minister for Home Affairs, Kerala held discussions with the Honble Chief Minister on preventing drug trafficking between Tamil Nadu and Kerala",
    summary: "The Minister for Home Affairs, Kerala held discussions with the The Chief Minister on preventing drug trafficking between Tamil Nadu and Kerala.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260715002,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Youth Welfare and Sports Development Department",
    summary: "The Chief Minister chaired review meeting on the schemes and activities of the Youth Welfare and Sports Development Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260715003,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Minister for Home Affairs, Kerala, called on the Honble Chief Minister",
    summary: "The Minister for Home Affairs, Kerala, called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726e.JPG"],
    pdfUrls: []
  },
  {
    id: 20260715004,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "State Secretary of the Communist Party of India called on the Honble Chief Minister",
    summary: "State Secretary of the Communist Party of India called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260715005,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "President, Managing Trustee and Representatives of Siruthuli Voluntary Organisation called on the Honble Chief Minister",
    summary: "President, Managing Trustee and Representatives of Siruthuli Voluntary Organisation called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726c.JPG"],
    pdfUrls: []
  },
  {
    id: 20260715006,
    dept: ["Govt of TN"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Ministers for Handlooms, Textiles, Khadi and Industries, Investment Promotion and Commerce inaugurated Bharat Tex 2026 International Textile Exhibition and Conference along with the Honble Union Minister for Textiles",
    summary: "The Ministers for Handlooms, Textiles, Khadi and Industries, Investment Promotion and Commerce inaugurated Bharat Tex 2026 International Textile Exhibition and Conference along with the The Union Minister for Textiles.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_hhtk.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_403.pdf"]
  },
  {
    id: 20260715007,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Social media post of the Honble Chief Minister on the occasion of the birth anniversary of the father of the Thanithamizh Movement, Maraimalai Adigal",
    summary: "Social media post of the The Chief Minister on the occasion of the birth anniversary of the father of the Thanithamizh Movement, Maraimalai Adigal.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_401.pdf"]
  },
  {
    id: 20260715008,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Chief Minister paid floral tributes to the statue of Perunthalaivar Kamarajar on his 124th birth anniversary",
    summary: "The Chief Minister paid floral tributes to the statue of Perunthalaivar Kamarajar on his 124th birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_400.pdf"]
  },
  {
    id: 20260715009,
    dept: ["CMO"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Social media post of the Honble Chief Minister on the occasion of the birth anniversary of Perunthalaivar Kamarajar",
    summary: "Social media post of the The Chief Minister on the occasion of the birth anniversary of Perunthalaivar Kamarajar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_399.pdf"]
  },
  {
    id: 20260715010,
    dept: ["Govt of TN"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Ministers held pre-budget discussion with Officials and Representatives of various departments for the 2026–27 budget",
    summary: "The Ministers held pre-budget discussion with Officials and Representatives of various departments for the 2026–27 budget.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_m.jpg"],
    pdfUrls: []
  },
  {
    id: 20260715011,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Minister for Food and Civil Supplies distributed new electronic family cards to 608 beneficiaries in Chennai North Zone",
    summary: "The Minister for Food and Civil Supplies distributed new electronic family cards to 608 beneficiaries in Chennai North Zone.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_fcs1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_fcs2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_409.pdf"]
  },
  {
    id: 20260715012,
    dept: ["School Education Dept"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Department of Information and Public Relations to organise Celebrating Education competitions for students and the public on the birth anniversary of Perunthalaivar Kamarajar",
    summary: "Department of Information and Public Relations to organise Celebrating Education competitions for students and the public on the birth anniversary of Perunthalaivar Kamarajar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_408.pdf"]
  },
  {
    id: 20260715013,
    dept: ["Water Resources Dept"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Release of water from Barur Periya Eri for irrigation in Pochampalli taluk, Krishnagiri district",
    summary: "Release of water from Barur Periya Eri for irrigation in Pochampalli taluk, Krishnagiri district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_407.pdf"]
  },
  {
    id: 20260715014,
    dept: ["Water Resources Dept"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Release of water from Krishnagiri reservoir for irrigation in Krishnagiri district",
    summary: "Release of water from Krishnagiri reservoir for irrigation in Krishnagiri district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_406.pdf"]
  },
  {
    id: 20260715015,
    dept: ["Water Resources Dept"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Release of water from Kodumudiyar reservoir for irrigation in Tirunelveli district",
    summary: "Release of water from Kodumudiyar reservoir for irrigation in Tirunelveli district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_405.pdf"]
  },
  {
    id: 20260715016,
    dept: ["Govt of TN"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Minister for Animal Husbandry inaugurated Girls’ Hostel buildings at Tirunelveli and Orathanadu, reviewed TANUVAS activities and paid floral tributes to Perunthalaivar Kamarajar - Tamil Version",
    summary: "The Minister for Animal Husbandry inaugurated Girls’ Hostel buildings at Tirunelveli and Orathanadu, reviewed TANUVAS activities and paid floral tributes to Perunthalaivar Kamarajar - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_t_404.pdf"]
  },
  {
    id: 20260715017,
    dept: ["Govt of TN"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Honble Minister for Animal Husbandry inaugurated Girls’ Hostel buildings at Tirunelveli and Orathanadu, reviewed TANUVAS activities and paid floral tributes to Perunthalaivar Kamarajar - English Version",
    summary: "The Minister for Animal Husbandry inaugurated Girls’ Hostel buildings at Tirunelveli and Orathanadu, reviewed TANUVAS activities and paid floral tributes to Perunthalaivar Kamarajar - English Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_ah.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_e_404.pdf"]
  },
  {
    id: 20260715018,
    dept: ["Govt of TN"],
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    title: "Overseas Manpower Corporation Limited (OMCL) offers HRD attestation and Apostille services for students and overseas job seekers",
    summary: "Overseas Manpower Corporation Limited (OMCL) offers HRD attestation and Apostille services for students and overseas job seekers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150726_402.pdf"]
  },
  {
    id: 20260716001,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Honble Minister for Food and Civil Supplies distributed new electronic family cards to 967 beneficiaries in Chennai North Zone",
    summary: "The Minister for Food and Civil Supplies distributed new electronic family cards to 967 beneficiaries in Chennai North Zone.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_fcs.jpg"],
    pdfUrls: []
  },
  {
    id: 20260716002,
    dept: ["School Education Dept"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity chaired a review meeting on the functioning of Tamil Development, Information and Publicity, Stationery and Printing Departments",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity chaired a review meeting on the functioning of Tamil Development, Information and Publicity, Stationery and Printing Departments.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_sedu1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260716003,
    dept: ["School Education Dept"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Director of Art and Culture called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "Director of Art and Culture called on the The Minister for School Education, Tamil Development, Information and Publicity.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_sedu.JPG"],
    pdfUrls: []
  },
  {
    id: 20260716004,
    dept: ["CMO"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Honble Chief Minister chaired review meeting of the Agriculture and Farmers Welfare Department",
    summary: "The Chief Minister chaired review meeting of the Agriculture and Farmers Welfare Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260716005,
    dept: ["CMO"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Honble Chief Minister chaired the second Cabinet Meeting at the Secretariat",
    summary: "The Chief Minister chaired the second Cabinet Meeting at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260716006,
    dept: ["PWD"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Honble Minister for Public Works and Sports Development chaired review meeting on northeast monsoon preparedness in chennai and surrounding areas",
    summary: "The Minister for Public Works and Sports Development chaired review meeting on northeast monsoon preparedness in chennai and surrounding areas.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_pwsd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_412.pdf"]
  },
  {
    id: 20260716007,
    dept: ["Govt of TN"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 21st July  2026 - English Version",
    summary: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 21st July 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_e_411.pdf"]
  },
  {
    id: 20260716008,
    dept: ["Govt of TN"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 21st July 2026 - Tamil Version",
    summary: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 21st July 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_t_411.pdf"]
  },
  {
    id: 20260716009,
    dept: ["Govt of TN"],
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    title: "Tamil Nadu Government initiated measures to resolve fishing issues between Chennai and Andhra Pradesh fishermen",
    summary: "Tamil Nadu Government initiated measures to resolve fishing issues between Chennai and Andhra Pradesh fishermen.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160726_410.pdf"]
  },
  {
    id: 20260717001,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Minister for Food and Civil Supplies distributed new electronic family cards to beneficiaries in Teynampet and Velachery, Chennai",
    summary: "The Minister for Food and Civil Supplies distributed new electronic family cards to beneficiaries in Teynampet and Velachery, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_fcs1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_fcs2.JPG"],
    pdfUrls: []
  },
  {
    id: 20260717002,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Chief Minister conducted inspection at Social Justice Hostels in M.C. Raja and Thadandar Nagar, Chennai",
    summary: "The Chief Minister conducted inspection at Social Justice Hostels in M.C. Raja and Thadandar Nagar, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726h.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717003,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity presented a book to the Honble Chief Minister",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity presented a book to the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717004,
    dept: ["PWD"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Minister for Public Works and Sports Development received CSR contribution from Larsen and Toubro for Tamil Nadu Champions Foundation",
    summary: "The Minister for Public Works and Sports Development received CSR contribution from Larsen and Toubro for Tamil Nadu Champions Foundation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_pwsd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717005,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Union Minister of State for Social Justice and Empowerment called on the Honble Chief Minister",
    summary: "The Union Minister of State for Social Justice and Empowerment called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717006,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Chief Minister chaired review meeting of the Tamil Development and Information Department",
    summary: "The Chief Minister chaired review meeting of the Tamil Development and Information Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717007,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "MDMK General Secretary called on the Honble Chief Minister",
    summary: "MDMK General Secretary called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717008,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Chief Minister chaired review meeting of the Housing and Urban Development Department",
    summary: "The Chief Minister chaired review meeting of the Housing and Urban Development Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726bc.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717009,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Chairman and Regional Head of Delta Electronics India Private Limited called on the Honble Chief Minister",
    summary: "Chairman and Regional Head of Delta Electronics India Private Limited called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717010,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "UNICEF India Representative called on the Honble Chief Minister",
    summary: "UNICEF India Representative called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260717011,
    dept: ["Govt of TN"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Public Grievance Portal launched for audit departments to enable prompt resolution of public grievances",
    summary: "Public Grievance Portal launched for audit departments to enable prompt resolution of public grievances.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_418.pdf"]
  },
  {
    id: 20260717012,
    dept: ["Govt of TN"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Government of Tamil Nadu announced the 2026 evaluation test for the UPSC preliminary examination incentive scheme",
    summary: "Government of Tamil Nadu announced the 2026 evaluation test for the UPSC preliminary examination incentive scheme.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_417.pdf"]
  },
  {
    id: 20260717013,
    dept: ["School Education Dept"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Minister for Higher Education announced faster processing of collateral-free education loans through district-level facilitation officers",
    summary: "The Minister for Higher Education announced faster processing of collateral-free education loans through district-level facilitation officers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_416.pdf"]
  },
  {
    id: 20260717014,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Social media post of the Honble Chief Minister on online self-enumeration for the population census",
    summary: "Social media post of the The Chief Minister on online self-enumeration for the population census.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_415.pdf"]
  },
  {
    id: 20260717015,
    dept: ["Govt of TN"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Honble Ministers paid floral tributes to Martyrs Sankaralinganar, Arya (Bhashyam) and Senbagaraman on Martyrs’ Day",
    summary: "The Ministers paid floral tributes to Martyrs Sankaralinganar, Arya (Bhashyam) and Senbagaraman on Martyrs’ Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_m.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_414.pdf"]
  },
  {
    id: 20260717016,
    dept: ["CMO"],
    date: "July 17, 2026",
    dateValue: "2026-07-17",
    title: "Social media post of the Honble Chief Minister on Martyrs’ Day",
    summary: "Social media post of the The Chief Minister on Martyrs’ Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170726_413.pdf"]
  },
  {
    id: 20260718001,
    dept: ["Govt of TN"],
    date: "July 18, 2026",
    dateValue: "2026-07-18",
    title: "Statement of the Tamil Nadu Transport Department regarding the invitation of tenders for the procurement of paper rolls for printing tickets issued through electronic ticketing machines (ETMs) in Tamil Nadu State Transport Corporations",
    summary: "Statement of the Tamil Nadu Transport Department regarding the invitation of tenders for the procurement of paper rolls for printing tickets issued through electronic ticketing machines (ETMs) in Tamil Nadu State Transport Corporations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_423.pdf"]
  },
  {
    id: 20260718002,
    dept: ["School Education Dept"],
    date: "July 18, 2026",
    dateValue: "2026-07-18",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity inaugurated special film screening for children with autism and their parents",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity inaugurated special film screening for children with autism and their parents.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_sedu3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_sedu4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_sedu5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_sedu6.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_422.pdf"]
  },
  {
    id: 20260718003,
    dept: ["School Education Dept"],
    date: "July 18, 2026",
    dateValue: "2026-07-18",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity presided over Tamil Nadu Day celebrations and presented State-Level competition awards",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity presided over Tamil Nadu Day celebrations and presented State-Level competition awards.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_sedu2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_421.pdf"]
  },
  {
    id: 20260718004,
    dept: ["Govt of TN"],
    date: "July 18, 2026",
    dateValue: "2026-07-18",
    title: "General note on affiliation norms for private Law Colleges affiliated to the Tamil Nadu Dr. Ambedkar Law University",
    summary: "General note on affiliation norms for private Law Colleges affiliated to the Tamil Nadu Dr. Ambedkar Law University.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_420.pdf"]
  },
  {
    id: 20260718005,
    dept: ["CMO"],
    date: "July 18, 2026",
    dateValue: "2026-07-18",
    title: "Social media post of the Honble Chief Minister on Tamil Nadu Day",
    summary: "Social media post of the The Chief Minister on Tamil Nadu Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180726_419.pdf"]
  },
  {
    id: 20260719001,
    dept: ["CMO"],
    date: "July 19, 2026",
    dateValue: "2026-07-19",
    title: "Honble Chief Minister congratulated National Film Award-winning Tamil cinema artists",
    summary: "The Chief Minister congratulated National Film Award-winning Tamil cinema artists.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190726_424.pdf"]
  },
  {
    id: 20260720001,
    dept: ["Co-operation Dept"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Additional Secretary, Ministry of Cooperation and Managing Director of National Cooperative Development Corporation called on the Honble Minister for Cooperation",
    summary: "Additional Secretary, Ministry of Cooperation and Managing Director of National Cooperative Development Corporation called on the The Minister for Cooperation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_coop.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720002,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Honble Chief Minister chaired review meeting on Mettur Reservoir water inflow and the Mekedatu Dam project",
    summary: "The Chief Minister chaired review meeting on Mettur Reservoir water inflow and the Mekedatu Dam project.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720003,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Water Resources Department",
    summary: "The Chief Minister chaired review meeting on the schemes and activities of the Water Resources Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720004,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Additional Secretary, Ministry of Cooperation and Managing Director of National Cooperative Development Corporation called on the Honble Minister for Food and Civil Supplies",
    summary: "Additional Secretary, Ministry of Cooperation and Managing Director of National Cooperative Development Corporation called on the The Minister for Food and Civil Supplies.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_fcs3.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720005,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Chairman of the National Curriculum Framework Committee and Tamil Nadu Curriculum Framework Committee called on the Honble Chief Minister",
    summary: "Chairman of the National Curriculum Framework Committee and Tamil Nadu Curriculum Framework Committee called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720006,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Managing Director of the Tamil Nadu Civil Supplies Corporation called on the Honble Minister for Food and Civil Supplies and reviewed Public Distribution System Operations",
    summary: "Managing Director of the Tamil Nadu Civil Supplies Corporation called on the The Minister for Food and Civil Supplies and reviewed Public Distribution System Operations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_fcs1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_fcs2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720007,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Tourism, Culture and Special Initiatives Department",
    summary: "The Chief Minister chaired review meeting on the schemes and activities of the Tourism, Culture and Special Initiatives Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720008,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Representatives of Titagarh Rail Systems Limited called on the Honble Chief Minister",
    summary: "Representatives of Titagarh Rail Systems Limited called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720009,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Representatives of Kumudam Publications Private Limited called on the Honble Chief Minister",
    summary: "Representatives of Kumudam Publications Private Limited called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260720010,
    dept: ["Water Resources Dept"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from the Contour Canal for drinking water supply in Tiruppur and Coimbatore districts",
    summary: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from the Contour Canal for drinking water supply in Tiruppur and Coimbatore districts.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_430.pdf"]
  },
  {
    id: 20260720011,
    dept: ["Water Resources Dept"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Amaravathi Dam for first crop irrigation in the old Raj canals of Tiruppur district",
    summary: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Amaravathi Dam for first crop irrigation in the old Raj canals of Tiruppur district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_429.pdf"]
  },
  {
    id: 20260720012,
    dept: ["Water Resources Dept"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Amaravathi Dam for special irrigation and drinking water supply in Tiruppur district",
    summary: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Amaravathi Dam for special irrigation and drinking water supply in Tiruppur district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_428.pdf"]
  },
  {
    id: 20260720013,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Honble Chief Minister inspected the Bio-CNG Plant and directed the Scientific Processing of Municipal Waste across Tamil Nadu",
    summary: "The Chief Minister inspected the Bio-CNG Plant and directed the Scientific Processing of Municipal Waste across Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_427.pdf"]
  },
  {
    id: 20260720014,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Representatives of Ford Motor Company called on the Honble Chief Minister",
    summary: "Representatives of Ford Motor Company called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_426.pdf"],
    highlight: true
  },
  {
    id: 20260720015,
    dept: ["CMO"],
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    title: "Social media post of the Honble Chief Minister on World Chess Day",
    summary: "Social media post of the The Chief Minister on World Chess Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_425.pdf"]
  },
  {
    id: 20260721001,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Honble Minister for Backward Classes Welfare chaired review meeting on the Department’s Welfare Schemes with District Welfare Officers",
    summary: "The Minister for Backward Classes Welfare chaired review meeting on the Department’s Welfare Schemes with District Welfare Officers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_bcw.jpg"],
    pdfUrls: []
  },
  {
    id: 20260721002,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Honble Minister for Agriculture and Farmers Welfare addressed in NABARD’s 45th Foundation Day celebrations",
    summary: "The Minister for Agriculture and Farmers Welfare addressed in NABARD’s 45th Foundation Day celebrations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_agri.jpg"],
    pdfUrls: []
  },
  {
    id: 20260721003,
    dept: ["School Education Dept"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity chaired Curriculum Expert Committee meeting",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity chaired Curriculum Expert Committee meeting.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260721004,
    dept: ["CMO"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Human Resources Management Department",
    summary: "The Chief Minister chaired review meeting on the schemes and activities of the Human Resources Management Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260721005,
    dept: ["CMO"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Representatives of Times Network Group called on the Honble Chief Minister",
    summary: "Representatives of Times Network Group called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260721006,
    dept: ["CMO"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Representatives of Bennett Coleman and Company Limited (Times of India Group) called on the Honble Chief Minister",
    summary: "Representatives of Bennett Coleman and Company Limited (Times of India Group) called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260721007,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Meeting and demonstration session on presenceless registration under the chairmanship of the Honble Minister for Commercial Taxes and Registration - Tamil Version",
    summary: "Meeting and demonstration session on presenceless registration under the chairmanship of the The Minister for Commercial Taxes and Registration - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_t_434.pdf"]
  },
  {
    id: 20260721008,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Meeting and demonstration session on presenceless registration under the chairmanship of the Honble Minister for Commercial Taxes and Registration - English Version",
    summary: "Meeting and demonstration session on presenceless registration under the chairmanship of the The Minister for Commercial Taxes and Registration - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_e_434.pdf"]
  },
  {
    id: 20260721009,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Tamil Nadu State Haj Committee extended the last date for submission of online applications for Haj 2027 to 24th July 2026",
    summary: "Tamil Nadu State Haj Committee extended the last date for submission of online applications for Haj 2027 to 24th July 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_433.pdf"]
  },
  {
    id: 20260721010,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Media Drone Operations  - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Media Drone Operations - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_e_432.pdf"]
  },
  {
    id: 20260721011,
    dept: ["Govt of TN"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Media Drone Operations - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Media Drone Operations - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_t_432.pdf"]
  },
  {
    id: 20260721012,
    dept: ["CMO"],
    date: "July 21, 2026",
    dateValue: "2026-07-21",
    title: "Birthday wishes of the Honble Chief Minister to Thiru Mallikarjun Kharge, President of the Indian National Congress",
    summary: "Birthday wishes of the The Chief Minister to Thiru Mallikarjun Kharge, President of the Indian National Congress.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210726_431.pdf"]
  },
  {
    id: 20260722001,
    dept: ["CMO"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Hon’ble Chief Minister Chaired Review Meeting on the Schemes and Activities of the Planning and Development Department",
    summary: "Hon’ble Chief Minister Chaired Review Meeting on the Schemes and Activities of the Planning and Development Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260722002,
    dept: ["Govt of TN"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Honble Minister for Minorities Welfare chaired review meeting on the activities of the minorities welfare department and TAMCO",
    summary: "The Minister for Minorities Welfare chaired review meeting on the activities of the minorities welfare department and TAMCO.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_mw.jpg"],
    pdfUrls: []
  },
  {
    id: 20260722003,
    dept: ["CMO"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Representatives of the Tamil Nadu Private Bus Owners Federation called on the Honble Chief Minister",
    summary: "Representatives of the Tamil Nadu Private Bus Owners Federation called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260722004,
    dept: ["School Education Dept"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity launched the Neer Ezhil Palli scheme for water management in Government Schools",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity launched the Neer Ezhil Palli scheme for water management in Government Schools.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_sedu2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_sedu3.jpg"],
    pdfUrls: []
  },
  {
    id: 20260722005,
    dept: ["CMO"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Representatives of News18 Network called on the Honble Chief Minister",
    summary: "Representatives of News18 Network called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260722006,
    dept: ["Health Dept"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Honble Minister for Labour Welfare and Skill Development inspected safety facilities and chaired performance review meeting at the Directorate of Industrial Safety and Health",
    summary: "The Minister for Labour Welfare and Skill Development inspected safety facilities and chaired performance review meeting at the Directorate of Industrial Safety and Health.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_lwsd1.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_lwsd2.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_436.pdf"]
  },
  {
    id: 20260722007,
    dept: ["Govt of TN"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Registrations opened for India Skills Competition 2027 - Tamil Version",
    summary: "Registrations opened for India Skills Competition 2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_t_435.pdf"]
  },
  {
    id: 20260722008,
    dept: ["Govt of TN"],
    date: "July 22, 2026",
    dateValue: "2026-07-22",
    title: "Registrations opened for India Skills Competition 2027 - English Version",
    summary: "Registrations opened for India Skills Competition 2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220726_e_435.pdf"]
  },
  {
    id: 20260723001,
    dept: ["Govt of TN"],
    date: "July 23, 2026",
    dateValue: "2026-07-23",
    title: "Honble Minister for Commercial Taxes and Registration chaired meeting and demo session on presenceless registration",
    summary: "The Minister for Commercial Taxes and Registration chaired meeting and demo session on presenceless registration.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726c_ctax.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260723002,
    dept: ["PWD"],
    date: "July 23, 2026",
    dateValue: "2026-07-23",
    title: "Honble Minister for Public Works and Sports Development inaugurated the renovated Arignar Anna Swimming Pool",
    summary: "The Minister for Public Works and Sports Development inaugurated the renovated Arignar Anna Swimming Pool.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_pwsd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_pwsd2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_439.pdf"]
  },
  {
    id: 20260723003,
    dept: ["Govt of TN"],
    date: "July 23, 2026",
    dateValue: "2026-07-23",
    title: "From Finance (Ways and Means-II) Department - Tamil Version",
    summary: "From Finance (Ways and Means-II) Department - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_t_438.pdf"]
  },
  {
    id: 20260723004,
    dept: ["Govt of TN"],
    date: "July 23, 2026",
    dateValue: "2026-07-23",
    title: "From Finance (Ways and Means-II) Department - English Version",
    summary: "From Finance (Ways and Means-II) Department - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_e_438.pdf"]
  },
  {
    id: 20260723005,
    dept: ["Govt of TN"],
    date: "July 23, 2026",
    dateValue: "2026-07-23",
    title: "Finance Department – Government of Tamil Nadu announced redemption of 7.58 percent Tamil Nadu SDL, 2026 on 24th August 2026 – English Version",
    summary: "Finance Department – Government of Tamil Nadu announced redemption of 7.58 percent Tamil Nadu SDL, 2026 on 24th August 2026 – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_e_437.pdf"]
  },
  {
    id: 20260723006,
    dept: ["Govt of TN"],
    date: "July 23, 2026",
    dateValue: "2026-07-23",
    title: "Finance Department – Government of Tamil Nadu Announced Redemption of 7.58 percent Tamil Nadu SDL, 2026 on 24th August 2026 - Tamil Version",
    summary: "Finance Department – Government of Tamil Nadu Announced Redemption of 7.58 percent Tamil Nadu SDL, 2026 on 24th August 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230726_t_437.pdf"]
  },
  {
    id: 20260724001,
    dept: ["School Education Dept"],
    date: "July 24, 2026",
    dateValue: "2026-07-24",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity issued promotion orders to faculty members of the State Council of Educational Research and Training (SCERT)",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity issued promotion orders to faculty members of the State Council of Educational Research and Training (SCERT).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240726_sedu1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr240726_sedu2.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260724002,
    dept: ["Govt of TN"],
    date: "July 24, 2026",
    dateValue: "2026-07-24",
    title: "From the Director of Indian Medicine and Homoeopathy – Notification for admission to undergraduate AYUSH courses (BAMS, BSMS, BUMS, BHMS, BNYS) for the academic year 2026–2027 - Tamil Version",
    summary: "From the Director of Indian Medicine and Homoeopathy – Notification for admission to undergraduate AYUSH courses (BAMS, BSMS, BUMS, BHMS, BNYS) for the academic year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240726_t_441.pdf"]
  },
  {
    id: 20260724003,
    dept: ["Govt of TN"],
    date: "July 24, 2026",
    dateValue: "2026-07-24",
    title: "From the Director of Indian Medicine and Homoeopathy – Notification for admission to undergraduate AYUSH courses (BAMS, BSMS, BUMS, BHMS, BNYS) for the academic year 2026–2027 - English Version",
    summary: "From the Director of Indian Medicine and Homoeopathy – Notification for admission to undergraduate AYUSH courses (BAMS, BSMS, BUMS, BHMS, BNYS) for the academic year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240726_e_441.pdf"]
  },
  {
    id: 20260724004,
    dept: ["Water Resources Dept"],
    date: "July 24, 2026",
    dateValue: "2026-07-24",
    title: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Kelavarapalli Reservoir for irrigation in Hosur and Shoolagiri Taluks, Krishnagiri District",
    summary: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Kelavarapalli Reservoir for irrigation in Hosur and Shoolagiri Taluks, Krishnagiri District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240726_440.pdf"]
  },
  {
    id: 20260725001,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 25, 2026",
    dateValue: "2026-07-25",
    title: "Honble Minister for Food and Civil Supplies distributed allotment orders for Tamil Nadu Urban Habitat Development Board Tenements",
    summary: "The Minister for Food and Civil Supplies distributed allotment orders for Tamil Nadu Urban Habitat Development Board Tenements.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250726_fcs.jpg"],
    pdfUrls: []
  },
  {
    id: 20260725002,
    dept: ["CMO"],
    date: "July 25, 2026",
    dateValue: "2026-07-25",
    title: "As per the instructions of the Honble Chief Minister, the Honble Minister for Rural Development and Water Resources will inaugurate the desilting and maintenance works of waterbodies in Chennai and its suburban areas after conducting a field inspection",
    summary: "As per the instructions of the The Chief Minister, the The Minister for Rural Development and Water Resources will inaugurate the desilting and maintenance works of waterbodies in Chennai and its suburban areas after conducting a field inspection.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250726_444.pdf"]
  },
  {
    id: 20260725003,
    dept: ["Govt of TN"],
    date: "July 25, 2026",
    dateValue: "2026-07-25",
    title: "Tamil Nadu Government M.G.R. Film and Television Training Institute invites applications for admission to Bachelor of Visual Arts degree courses for the academic year 2026–2027",
    summary: "Tamil Nadu Government M.G.R. Film and Television Training Institute invites applications for admission to Bachelor of Visual Arts degree courses for the academic year 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250726_443.pdf"]
  },
  {
    id: 20260725004,
    dept: ["CMO"],
    date: "July 25, 2026",
    dateValue: "2026-07-25",
    title: "Birthday Greetings message of the Honble Chief Minister to Dr. S. Ramadoss, founder of the Pattali Makkal Katchi",
    summary: "Birthday Greetings message of the The Chief Minister to Dr. S. Ramadoss, founder of the Pattali Makkal Katchi.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250726_442.pdf"]
  },
  {
    id: 20260727001,
    dept: ["Govt of TN"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Honble Minister for Micro, Small and Medium Enterprises chaired departmental review meeting",
    summary: "The Minister for Micro, Small and Medium Enterprises chaired departmental review meeting.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_msme.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727002,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "A review meeting on the schemes and activities of the Home, Prohibition and Excise Department was held at the Secretariat under the chairmanship of the Honble Chief Minister",
    summary: "A review meeting on the schemes and activities of the Home, Prohibition and Excise Department was held at the Secretariat under the chairmanship of the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727003,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "A review meeting on the schemes and activities of the Department of Natural Resources was held at the Secretariat under the chairmanship of the Honble Chief Minister",
    summary: "A review meeting on the schemes and activities of the Department of Natural Resources was held at the Secretariat under the chairmanship of the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727004,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Representatives of Kauvery Group of Hospitals called on the Honble Chief Minister and presented a cheque for the “Nalam Tamil Nadu” scheme",
    summary: "Representatives of Kauvery Group of Hospitals called on the The Chief Minister and presented a cheque for the “Nalam Tamil Nadu” scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727005,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Representatives of Panimalar Engineering College called on the Honble Chief Minister and presented a contribution to the “Nalam Tamil Nadu” scheme",
    summary: "Representatives of Panimalar Engineering College called on the The Chief Minister and presented a contribution to the “Nalam Tamil Nadu” scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727006,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Representatives of the South Indian Organic Farmers Federation and the Tamil Nadu Banana Growers Federation called on the Honble Chief Minister",
    summary: "Representatives of the South Indian Organic Farmers Federation and the Tamil Nadu Banana Growers Federation called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727007,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Representatives of Dixon Technologies Limited called on the Honble Chief Minister",
    summary: "Representatives of Dixon Technologies Limited called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260727008,
    dept: ["Govt of TN"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Workshop on Checking and Verification of EVMs and VVPATs Conducted for Election Officials in Tamil Nadu - Tamil Version",
    summary: "Workshop on Checking and Verification of EVMs and VVPATs Conducted for Election Officials in Tamil Nadu - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_t_451.pdf"]
  },
  {
    id: 20260727009,
    dept: ["Govt of TN"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Workshop on Checking and Verification of EVMs and VVPATs Conducted for Election Officials in Tamil Nadu - English Version",
    summary: "Workshop on Checking and Verification of EVMs and VVPATs Conducted for Election Officials in Tamil Nadu - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_e_451.pdf"]
  },
  {
    id: 20260727010,
    dept: ["School Education Dept"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "State-Level consultation on the agriculture budget 2026–2027 held at Anna Centenary Library, Chennai",
    summary: "State-Level consultation on the agriculture budget 2026–2027 held at Anna Centenary Library, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_agri.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_450.pdf"]
  },
  {
    id: 20260727011,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Solatium from the Chief Minister’s Public Relief Fund to the families of the deceased in the fireworks factory explosion in Sivakasi Taluk, Virudhunagar District",
    summary: "Solatium from the Chief Minister’s Public Relief Fund to the families of the deceased in the fireworks factory explosion in Sivakasi Taluk, Virudhunagar District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_449.pdf"]
  },
  {
    id: 20260727012,
    dept: ["School Education Dept"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "From the Directorate of Technical Education, Chennai – Tamil Nadu Engineering Admissions (TNEA) 2026",
    summary: "From the Directorate of Technical Education, Chennai – Tamil Nadu Engineering Admissions (TNEA) 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_448.pdf"]
  },
  {
    id: 20260727013,
    dept: ["Labour Dept"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Honble Minister for Labour Welfare and Skill Development inaugurated the one-day training workshop on social dialogue, workplace cooperation and grievance handling procedures",
    summary: "The Minister for Labour Welfare and Skill Development inaugurated the one-day training workshop on social dialogue, workplace cooperation and grievance handling procedures.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_lwsd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_447.pdf"]
  },
  {
    id: 20260727014,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "As per the instructions of the Honble Chief Minister, the Honble Minister for Rural Development and Water Resources inaugurated and inspected the desilting and restoration works of the Cooum River near Padikuppam in Aminjikarai and Okkiyam Maduvu at Okkiyam Thoraipakkam, Chennai",
    summary: "As per the instructions of the The Chief Minister, the The Minister for Rural Development and Water Resources inaugurated and inspected the desilting and restoration works of the Cooum River near Padikuppam in Aminjikarai and Okkiyam Maduvu at Okkiyam Thoraipakkam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_rd.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_rd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_rd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_rd3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_446.pdf"]
  },
  {
    id: 20260727015,
    dept: ["CMO"],
    date: "July 27, 2026",
    dateValue: "2026-07-27",
    title: "Social media post of the Honble Chief Minister congratulating Thiru Raja Muthupandi on winning the silver medal in the weightlifting event at the Commonwealth Games",
    summary: "Social media post of the The Chief Minister congratulating Thiru Raja Muthupandi on winning the silver medal in the weightlifting event at the Commonwealth Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270726_445.pdf"]
  },
  {
    id: 20260728001,
    dept: ["School Education Dept"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity chaired meeting with Teachers’ and Non-Teaching Staff Associations",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity chaired meeting with Teachers’ and Non-Teaching Staff Associations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260728002,
    dept: ["CMO"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Representatives of VIT University called on the Honble Chief Minister",
    summary: "Representatives of VIT University called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260728003,
    dept: ["CMO"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Representatives of Christian Medical College (CMC), Vellore called on the Honble Chief Minister",
    summary: "Representatives of Christian Medical College (CMC), Vellore called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260728004,
    dept: ["CMO"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Representatives of NDTV called on the Honble Chief Minister",
    summary: "Representatives of NDTV called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260728005,
    dept: ["CMO"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Representatives of Hindustan Times called on the Honble Chief Minister",
    summary: "Representatives of Hindustan Times called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260728006,
    dept: ["CMO"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Text of the D.O. Letter of the Honble Chief Minister to the Honble Prime Minister urging the Union Government not to grant approval to the proposed Mekedatu Dam Project until compliance with the Cauvery Tribunal Award and Supreme Court judgment",
    summary: "Text of the D.O. Letter of the The Chief Minister to the The Prime Minister urging the Union Government not to grant approval to the proposed Mekedatu Dam Project until compliance with the Cauvery Tribunal Award and Supreme Court judgment.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_456.pdf"]
  },
  {
    id: 20260728007,
    dept: ["Water Resources Dept"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Adavinainarkoil reservoir for irrigation in Sengottai and Kadayanallur Taluks, Tenkasi District",
    summary: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Adavinainarkoil reservoir for irrigation in Sengottai and Kadayanallur Taluks, Tenkasi District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_455.pdf"]
  },
  {
    id: 20260728008,
    dept: ["Revenue Dept"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Honble Minister for Revenue and Disaster Management inaugurated the heat risk management workshop and announced measures to strengthen disaster preparedness",
    summary: "The Minister for Revenue and Disaster Management inaugurated the heat risk management workshop and announced measures to strengthen disaster preparedness.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_rev.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_454.pdf"]
  },
  {
    id: 20260728009,
    dept: ["Water Resources Dept"],
    date: "July 28, 2026",
    dateValue: "2026-07-28",
    title: "Honble Minister for Rural Development and Water Resources flagged Off desilting and restoration works on the Adyar River and Buckingham Canal in Chennai",
    summary: "The Minister for Rural Development and Water Resources flagged Off desilting and restoration works on the Adyar River and Buckingham Canal in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_rd1.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_rd2.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280726_453.pdf"]
  },
  {
    id: 20260729001,
    dept: ["Govt of TN"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Deputy Consul General of the United States Consulate General, Chennai called on the Honble Minister for Minorities Welfare",
    summary: "Deputy Consul General of the United States Consulate General, Chennai called on the The Minister for Minorities Welfare.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_mw.jpg"],
    pdfUrls: []
  },
  {
    id: 20260729002,
    dept: ["Govt of TN"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Deputy Consul General of the United States Consulate General, Chennai called on the Honble Minister for Agriculture and Farmers’ Welfare",
    summary: "Deputy Consul General of the United States Consulate General, Chennai called on the The Minister for Agriculture and Farmers’ Welfare.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_agri.jpg"],
    pdfUrls: []
  },
  {
    id: 20260729003,
    dept: ["CMO"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Representatives of the All Women’s Federation called on the Honble Chief Minister",
    summary: "Representatives of the All Women’s Federation called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260729004,
    dept: ["CMO"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Representatives of the Federation of Coimbatore Industrial Associations called on the Honble Chief Minister",
    summary: "Representatives of the Federation of Coimbatore Industrial Associations called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260729005,
    dept: ["CMO"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Honble Chief Minister chaired review meeting on the schemes and activities of the Law, Prisons and Correctional Services Departments",
    summary: "The Chief Minister chaired review meeting on the schemes and activities of the Law, Prisons and Correctional Services Departments.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260729006,
    dept: ["School Education Dept"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity chaired the second phase of discussions with Teachers’ and Non-Teaching Staff Associations",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity chaired the second phase of discussions with Teachers’ and Non-Teaching Staff Associations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260729007,
    dept: ["Water Resources Dept"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Honble Minister for Rural Development and Water Resources chaired review meeting on the Water Resources Department 2026–2027 Policy Note and Legislative Assembly grant demand announcements",
    summary: "The Minister for Rural Development and Water Resources chaired review meeting on the Water Resources Department 2026–2027 Policy Note and Legislative Assembly grant demand announcements.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_rd5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_463.pdf"]
  },
  {
    id: 20260729008,
    dept: ["CMO"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Honble Chief Minister inspected Chennai Metro Rail Project Works",
    summary: "The Chief Minister inspected Chennai Metro Rail Project Works.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_462.pdf"]
  },
  {
    id: 20260729009,
    dept: ["Govt of TN"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Overseas Manpower Corporation Limited (OMCL) offers HRD attestation and Apostille services for students and overseas job seekers",
    summary: "Overseas Manpower Corporation Limited (OMCL) offers HRD attestation and Apostille services for students and overseas job seekers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_461.pdf"]
  },
  {
    id: 20260729010,
    dept: ["Govt of TN"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Transport Department fixed the charges for vehicle location tracking devices (VLTDs) for public transport and other applicable vehicles",
    summary: "Transport Department fixed the charges for vehicle location tracking devices (VLTDs) for public transport and other applicable vehicles.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_trpt.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_460.pdf"]
  },
  {
    id: 20260729011,
    dept: ["Housing Dept"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Housing and Urban Development Department extended the last date for online regularisation of unapproved layouts in plain areas to 30th June 2027 - Tamil Version",
    summary: "Housing and Urban Development Department extended the last date for online regularisation of unapproved layouts in plain areas to 30th June 2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_t_459.pdf"]
  },
  {
    id: 20260729012,
    dept: ["Housing Dept"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Housing and Urban Development Department extended the last date for online regularisation of unapproved layouts in plain areas to 30th June 2027 - English Version",
    summary: "Housing and Urban Development Department extended the last date for online regularisation of unapproved layouts in plain areas to 30th June 2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_e_459.pdf"]
  },
  {
    id: 20260729013,
    dept: ["Water Resources Dept"],
    date: "July 29, 2026",
    dateValue: "2026-07-29",
    title: "Honble Minister for Rural Development and Water Resources flagged Off desilting and restoration works at Narayanapuram and Velachery Lakes in Chennai",
    summary: "The Minister for Rural Development and Water Resources flagged Off desilting and restoration works at Narayanapuram and Velachery Lakes in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_rd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_rd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_rd3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_rd4.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290726_458.pdf"]
  },
  {
    id: 20260730001,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Minister for Tourism inaugurated Quick Bites fast food outlet of Tamil Nadu Tourism Development Corporation (TTDC) at Secretariat",
    summary: "The Minister for Tourism inaugurated Quick Bites fast food outlet of Tamil Nadu Tourism Development Corporation (TTDC) at Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_tour.JPG"],
    pdfUrls: []
  },
  {
    id: 20260730002,
    dept: ["CMO"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Vice-Chancellor of Tamil Nadu Dr. J. Jayalalithaa Music and Fine Arts University called on the Honble Chief Minister",
    summary: "Vice-Chancellor of Tamil Nadu Dr. J. Jayalalithaa Music and Fine Arts University called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260730003,
    dept: ["CMO"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Consul General-Designate of India to Dubai called on the Honble Chief Minister",
    summary: "Consul General-Designate of India to Dubai called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260730004,
    dept: ["Water Resources Dept"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Minister for Rural Development and Water Resources chaired State-Level review meeting of the Rural Development and Panchayat Raj Department",
    summary: "The Minister for Rural Development and Water Resources chaired State-Level review meeting of the Rural Development and Panchayat Raj Department.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_474.pdf"]
  },
  {
    id: 20260730005,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "From Finance (Ways and Means-II) Department - Tamil Version",
    summary: "From Finance (Ways and Means-II) Department - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_t_473.pdf"]
  },
  {
    id: 20260730006,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "From Finance (Ways and Means-II) Department - English Version",
    summary: "From Finance (Ways and Means-II) Department - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_e_473.pdf"]
  },
  {
    id: 20260730007,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Directorate of Indian Medicine and Homoeopathy extended last date for online applications to undergraduate AYUSH courses for the academic year 2026–2027 - English Version",
    summary: "Directorate of Indian Medicine and Homoeopathy extended last date for online applications to undergraduate AYUSH courses for the academic year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_e_472.pdf"]
  },
  {
    id: 20260730008,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Directorate of Indian Medicine and Homoeopathy extended last date for online applications to undergraduate AYUSH courses for the academic year 2026–2027 - Tamil Version",
    summary: "Directorate of Indian Medicine and Homoeopathy extended last date for online applications to undergraduate AYUSH courses for the academic year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_t_472.pdf"]
  },
  {
    id: 20260730009,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) invited online applications for the certificate course on Entrepreneurship and Innovation - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) invited online applications for the certificate course on Entrepreneurship and Innovation - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_t_471.pdf"]
  },
  {
    id: 20260730010,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) invited online applications for the certificate course on Entrepreneurship and Innovation - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) invited online applications for the certificate course on Entrepreneurship and Innovation - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_e_471.pdf"]
  },
  {
    id: 20260730011,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Foundations of AI and Digital Marketing - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Foundations of AI and Digital Marketing - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_t_470.pdf"]
  },
  {
    id: 20260730012,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Foundations of AI and Digital Marketing - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Foundations of AI and Digital Marketing - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_e_470.pdf"]
  },
  {
    id: 20260730013,
    dept: ["CMO"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Chief Minister formed an Expert Advisory Committee on El Nino for Disaster Management",
    summary: "The Chief Minister formed an Expert Advisory Committee on El Nino for Disaster Management.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_469.pdf"]
  },
  {
    id: 20260730014,
    dept: ["Labour Dept"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Minister for Labour Welfare and Skill Development presented promotion orders to Government Industrial Training Institute (ITI) Instructors",
    summary: "The Minister for Labour Welfare and Skill Development presented promotion orders to Government Industrial Training Institute (ITI) Instructors.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_lwsd.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_468.pdf"]
  },
  {
    id: 20260730015,
    dept: ["PWD"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Minister for Public Works and Sports Development presented pension orders to former sportspersons and family pension beneficiaries",
    summary: "The Minister for Public Works and Sports Development presented pension orders to former sportspersons and family pension beneficiaries.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_pwsd1.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_pwsd2.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_467.pdf"]
  },
  {
    id: 20260730016,
    dept: ["Govt of TN"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Minister for Animal Husbandry released the Provisional Rank List for TANUVAS Undergraduate Admissions 2026–2027 - English Version",
    summary: "The Minister for Animal Husbandry released the Provisional Rank List for TANUVAS Undergraduate Admissions 2026–2027 - English Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_ah.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_e_466.pdf"]
  },
  {
    id: 20260730017,
    dept: ["CMO"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Honble Chief Minister witnessed the signing of MoUs with leading Global Companies for Global Capability Centres, R and D Centres, Manufacturing Projects and Tamil Nadu’s First International University Campus",
    summary: "The Chief Minister witnessed the signing of MoUs with leading Global Companies for Global Capability Centres, R and D Centres, Manufacturing Projects and Tamil Nadu’s First International University Campus.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_465.pdf"],
    highlight: true
  },
  {
    id: 20260730018,
    dept: ["CMO"],
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    title: "Social media post of the Honble Chief Minister on the birth anniversary of Dr. Muthulakshmi Reddy",
    summary: "Social media post of the The Chief Minister on the birth anniversary of Dr. Muthulakshmi Reddy.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_464.pdf"]
  },
  {
    id: 20260731001,
    dept: ["CMO"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Representatives of Mathrubhumi Printing and Publishing Company called on the Honble Chief Minister",
    summary: "Representatives of Mathrubhumi Printing and Publishing Company called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260731002,
    dept: ["CMO"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Representatives of the Malayala Manorama Group called on the Honble Chief Minister",
    summary: "Representatives of the Malayala Manorama Group called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260731003,
    dept: ["Revenue Dept"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Finance Department – Revenue Augmentation Committee held Its first meeting - Tamil Version",
    summary: "Finance Department – Revenue Augmentation Committee held Its first meeting - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_t_479.pdf"]
  },
  {
    id: 20260731004,
    dept: ["Revenue Dept"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Finance Department – Revenue Augmentation Committee held Its first meeting - English Version",
    summary: "Finance Department – Revenue Augmentation Committee held Its first meeting - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_e_479.pdf"]
  },
  {
    id: 20260731005,
    dept: ["Labour Dept"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Department of Employment and Training Extended the Last Date for Direct Admissions to Industrial Training Institutes (ITIs) up to 14th August 2026",
    summary: "Department of Employment and Training Extended the Last Date for Direct Admissions to Industrial Training Institutes (ITIs) up to 14th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_478.pdf"]
  },
  {
    id: 20260731006,
    dept: ["Food and Civil Supplies Dept"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Honble Minister for Food and Civil Supplies issued appointment orders to computer managers in the Food and Consumer Protection Department",
    summary: "The Minister for Food and Civil Supplies issued appointment orders to computer managers in the Food and Consumer Protection Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_fcs.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_477.pdf"]
  },
  {
    id: 20260731007,
    dept: ["CMO"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Honble Chief Minister presented President’s, Union Home Minister’s and Chief Minister’s medals and flagged off new patrol vehicles for the Coastal Security Group",
    summary: "The Chief Minister presented President’s, Union Home Minister’s and Chief Minister’s medals and flagged off new patrol vehicles for the Coastal Security Group.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726g.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_476.pdf"]
  },
  {
    id: 20260731008,
    dept: ["CMO"],
    date: "July 31, 2026",
    dateValue: "2026-07-31",
    title: "Honble Chief Minister reviewed southwest monsoon rainfall, drinking water supply and agricultural crop cultivation and ordered allocation of funds for essential works",
    summary: "The Chief Minister reviewed southwest monsoon rainfall, drinking water supply and agricultural crop cultivation and ordered allocation of funds for essential works.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310726_475.pdf"]
  },
  {
    id: 20260801001,
    dept: ["Govt of TN"],
    date: "August 1, 2026",
    dateValue: "2026-08-01",
    title: "Honble Speaker inaugurated upgraded Gymnasium and Pharmacy at the legislators’ residential quarters",
    summary: "The Speaker inaugurated upgraded Gymnasium and Pharmacy at the legislators’ residential quarters.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_spkr1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_spkr2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_spkr3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_spkr4.jpg"],
    pdfUrls: []
  },
  {
    id: 20260801002,
    dept: ["School Education Dept"],
    date: "August 1, 2026",
    dateValue: "2026-08-01",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity chaired review meeting of District Public Relations Officers",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity chaired review meeting of District Public Relations Officers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_sedu2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_sedu3.jpg"],
    pdfUrls: []
  },
  {
    id: 20260801003,
    dept: ["CMO"],
    date: "August 1, 2026",
    dateValue: "2026-08-01",
    title: "Honble Chief Minister congratulated Thiru Praveen Chithravel and Thiru Selva Prabhu on winning medals in the triple jump event at the Commonwealth Games",
    summary: "The Chief Minister congratulated Thiru Praveen Chithravel and Thiru Selva Prabhu on winning medals in the triple jump event at the Commonwealth Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_481.pdf"]
  },
  {
    id: 20260801004,
    dept: ["Govt of TN"],
    date: "August 1, 2026",
    dateValue: "2026-08-01",
    title: "Special e-KYC fingerprint registration camp to be conducted at fair price shops in Chennai District",
    summary: "Special e-KYC fingerprint registration camp to be conducted at fair price shops in Chennai District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010826_480.pdf"]
  },
  {
    id: 20260802001,
    dept: ["Co-operation Dept"],
    date: "August 2, 2026",
    dateValue: "2026-08-02",
    title: "Cooperation Department – Public distribution system commodities to be distributed at homes for senior citizens and persons with disabilities on 4th, 5th and 6th August",
    summary: "Cooperation Department – Public distribution system commodities to be distributed at homes for senior citizens and persons with disabilities on 4th, 5th and 6th August.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020826_483.pdf"]
  },
  {
    id: 20260802002,
    dept: ["CMO"],
    date: "August 2, 2026",
    dateValue: "2026-08-02",
    title: "Condolence message of the Honble Chief Minister on the sad demise of Dr. K.M.K. Khalilur Rahman",
    summary: "Condolence message of the The Chief Minister on the sad demise of Dr. K.M.K. Khalilur Rahman.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020826_482.pdf"]
  },
  {
    id: 20260803001,
    dept: ["Health Dept"],
    date: "August 3, 2026",
    dateValue: "2026-08-03",
    title: "Honble Union Minister of State for Health and Family Welfare, Chemicals and Fertilizers presented the Best State Award for organ donation to Honble Minister for Health, Medical Education and Family Welfare",
    summary: "The Union Minister of State for Health and Family Welfare, Chemicals and Fertilizers presented the Best State Award for organ donation to The Minister for Health, Medical Education and Family Welfare.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_hfw.JPG"],
    pdfUrls: []
  },
  {
    id: 20260803002,
    dept: ["CMO"],
    date: "August 3, 2026",
    dateValue: "2026-08-03",
    title: "Honble Chief Minister inspected the SIPCOT Industrial Park project office and visited the Renault car manufacturing plant at Oragadam, Kanchipuram District",
    summary: "The Chief Minister inspected the SIPCOT Industrial Park project office and visited the Renault car manufacturing plant at Oragadam, Kanchipuram District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_488.pdf"]
  },
  {
    id: 20260803003,
    dept: ["CMO"],
    date: "August 3, 2026",
    dateValue: "2026-08-03",
    title: "Solatium from the Chief Minister’s Public Relief Fund to the families of the deceased and the injured in the LPG cylinder explosion in Thiruvonam, Thanjavur District",
    summary: "Solatium from the Chief Minister’s Public Relief Fund to the families of the deceased and the injured in the LPG cylinder explosion in Thiruvonam, Thanjavur District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_487.pdf"]
  },
  {
    id: 20260803004,
    dept: ["CMO"],
    date: "August 3, 2026",
    dateValue: "2026-08-03",
    title: "Press Release of the Honble Chief Minister on Cauvery Water Distribution",
    summary: "Press Release of the The Chief Minister on Cauvery Water Distribution.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_486.pdf"]
  },
  {
    id: 20260803005,
    dept: ["Govt of TN"],
    date: "August 3, 2026",
    dateValue: "2026-08-03",
    title: "Honble Ministers paid floral tributes to freedom fighter Dheeran Chinnamalai on his memorial day",
    summary: "The Ministers paid floral tributes to freedom fighter Dheeran Chinnamalai on his memorial day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_rd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_485.pdf"]
  },
  {
    id: 20260803006,
    dept: ["CMO"],
    date: "August 3, 2026",
    dateValue: "2026-08-03",
    title: "Social media post of the Honble Chief Minister on the memorial day of freedom fighter Dheeran Chinnamalai",
    summary: "Social media post of the The Chief Minister on the memorial day of freedom fighter Dheeran Chinnamalai.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030826_484.pdf"]
  },
  {
    id: 20260804001,
    dept: ["Govt of TN"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Secretary to Government, Transport Department chaired a meeting with bus manufacturers at the Metropolitan Transport Corporation Headquarters",
    summary: "Secretary to Government, Transport Department chaired a meeting with bus manufacturers at the Metropolitan Transport Corporation Headquarters.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_trpt.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_499.pdf"]
  },
  {
    id: 20260804002,
    dept: ["Govt of TN"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Special eKYC camp to be conducted at all fair price shops in Tamil Nadu on 8th and 9th August 2026",
    summary: "Special eKYC camp to be conducted at all fair price shops in Tamil Nadu on 8th and 9th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_498.pdf"]
  },
  {
    id: 20260804003,
    dept: ["Revenue Dept"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Minister for Revenue and Disaster Management chaired the first meeting of the expert committee on El Nino preparedness",
    summary: "The Minister for Revenue and Disaster Management chaired the first meeting of the expert committee on El Nino preparedness.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_rev.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_497.pdf"]
  },
  {
    id: 20260804004,
    dept: ["Govt of TN"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Create Your Own YouTube Channel - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Create Your Own YouTube Channel - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_t_496.pdf"]
  },
  {
    id: 20260804005,
    dept: ["Govt of TN"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Create Your Own YouTube Channel - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Create Your Own YouTube Channel - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_e_496.pdf"]
  },
  {
    id: 20260804006,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Chief Minister chaired the State Council Meeting on the development action plan for scheduled castes and scheduled tribes",
    summary: "The Chief Minister chaired the State Council Meeting on the development action plan for scheduled castes and scheduled tribes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826f.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_495.pdf"]
  },
  {
    id: 20260804007,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Chief Minister announced financial assistance for hosting the 2026 Chennai Open International Women’s Tennis Championship (WTA 250)",
    summary: "The Chief Minister announced financial assistance for hosting the 2026 Chennai Open International Women’s Tennis Championship (WTA 250).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826e.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_494.pdf"]
  },
  {
    id: 20260804008,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Birthday greetings from the Honble Chief Minister to the Honble Chief Minister of Puducherry",
    summary: "Birthday greetings from the The Chief Minister to the The Chief Minister of Puducherry.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_493.pdf"]
  },
  {
    id: 20260804009,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Chief Minister inaugurated academic buildings of the Higher Education Department",
    summary: "The Chief Minister inaugurated academic buildings of the Higher Education Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826c.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_492.pdf"]
  },
  {
    id: 20260804010,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Chief Minister inaugurated completed projects and laid the foundation stone for new projects of the Municipal Administration and Water Supply Department",
    summary: "The Chief Minister inaugurated completed projects and laid the foundation stone for new projects of the Municipal Administration and Water Supply Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_491.pdf"]
  },
  {
    id: 20260804011,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Chief Minister inaugurated tenements of the Tamil Nadu Urban Habitat Development Board and an air-conditioned bus terminus at Dr. Ambedkar College, Perambur",
    summary: "The Chief Minister inaugurated tenements of the Tamil Nadu Urban Habitat Development Board and an air-conditioned bus terminus at Dr. Ambedkar College, Perambur.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_490.pdf"]
  },
  {
    id: 20260804012,
    dept: ["CMO"],
    date: "August 4, 2026",
    dateValue: "2026-08-04",
    title: "Honble Chief Minister inaugurated medical buildings and healthcare facilities across Tamil Nadu and launched modern medical equipment",
    summary: "The Chief Minister inaugurated medical buildings and healthcare facilities across Tamil Nadu and launched modern medical equipment.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040826_489.pdf"]
  },
  {
    id: 20260805001,
    dept: ["CMO"],
    date: "August 5, 2026",
    dateValue: "2026-08-05",
    title: "Honble Minister for Finance, Planning and Development called on the Honble Chief Minister before presenting the revised budget estimates for the year 2026–2027",
    summary: "The Minister for Finance, Planning and Development called on the The Chief Minister before presenting the revised budget estimates for the year 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826a.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260805002,
    dept: ["Govt of TN"],
    date: "August 5, 2026",
    dateValue: "2026-08-05",
    title: "Honble Minister for Finance, Planning and Development presented the revised budget estimates for the year 2026–2027 in the Tamil Nadu Legislative Assembly",
    summary: "The Minister for Finance, Planning and Development presented the revised budget estimates for the year 2026–2027 in the Tamil Nadu Legislative Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826c.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260805003,
    dept: ["Govt of TN"],
    date: "August 5, 2026",
    dateValue: "2026-08-05",
    title: "Public Distribution System grievance redressal camp to be held in 19 zones of Chennai on 8th August 2026",
    summary: "Public Distribution System grievance redressal camp to be held in 19 zones of Chennai on 8th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826_501.pdf"]
  },
  {
    id: 20260805004,
    dept: ["CMO"],
    date: "August 5, 2026",
    dateValue: "2026-08-05",
    title: "Honble Chief Minister presented incentive cheques to Tamil Nadu Medal Winners of the Commonwealth Games 2026",
    summary: "The Chief Minister presented incentive cheques to Tamil Nadu Medal Winners of the Commonwealth Games 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826f.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826_500.pdf"]
  },
  {
    id: 20260806001,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Newly appointed chairman of the Tamil Nadu State Minorities Commission called on the Honble Chief Minister",
    summary: "Newly appointed chairman of the Tamil Nadu State Minorities Commission called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260806002,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Newly appointed chairman of the Tamil Nadu Minorities Economic Development Corporation called on the Honble Chief Minister",
    summary: "Newly appointed chairman of the Tamil Nadu Minorities Economic Development Corporation called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260806003,
    dept: ["Food and Civil Supplies Dept"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Honble Minister for Food and Civil Supplies chaired a review meeting on policy notes and budget demand announcements",
    summary: "The Minister for Food and Civil Supplies chaired a review meeting on policy notes and budget demand announcements.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_fcs.JPG"],
    pdfUrls: []
  },
  {
    id: 20260806004,
    dept: ["Govt of TN"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Honble Minister for Agriculture and Farmers’ Welfare presented the Agriculture Budget for the year 2026–2027 in the Tamil Nadu Legislative Assembly",
    summary: "The Minister for Agriculture and Farmers’ Welfare presented the Agriculture Budget for the year 2026–2027 in the Tamil Nadu Legislative Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826c.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260806005,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Honble Minister for Agriculture and Farmers’ Welfare called on the Honble Chief Minister before presenting the Agriculture Budget for the year 2026–2027",
    summary: "The Minister for Agriculture and Farmers’ Welfare called on the The Chief Minister before presenting the Agriculture Budget for the year 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260806006,
    dept: ["School Education Dept"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Honble Minister for Higher Education chaired a review meeting on the Higher Education Department budget demand for the year 2026–2027",
    summary: "The Minister for Higher Education chaired a review meeting on the Higher Education Department budget demand for the year 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_509.pdf"]
  },
  {
    id: 20260806007,
    dept: ["Revenue Dept"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Statement of the Additional Chief Secretary to Government, Finance Department – Revenue Augmentation Committee invites public views and suggestions to enhance the State’s Revenue - Tamil Version",
    summary: "Statement of the Additional Chief Secretary to Government, Finance Department – Revenue Augmentation Committee invites public views and suggestions to enhance the State’s Revenue - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_t_508.pdf"]
  },
  {
    id: 20260806008,
    dept: ["Revenue Dept"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Statement of the Additional Chief Secretary to Government, Finance Department – Revenue Augmentation Committee invites public views and suggestions to enhance the State’s Revenue - English Version",
    summary: "Statement of the Additional Chief Secretary to Government, Finance Department – Revenue Augmentation Committee invites public views and suggestions to enhance the State’s Revenue - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_e_508.pdf"]
  },
  {
    id: 20260806009,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Honble Chief Minister’s message on the 12th National Handloom Day",
    summary: "The Chief Minister’s message on the 12th National Handloom Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_507.pdf"]
  },
  {
    id: 20260806010,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Text of the D.O. Letter of the Honble Chief Minister to the Honble Union Minister of External Affairs urging the release of 11 Indian Fishermen arrested by the Sri Lankan Navy",
    summary: "Text of the D.O. Letter of the The Chief Minister to the The Union Minister of External Affairs urging the release of 11 Indian Fishermen arrested by the Sri Lankan Navy.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_506.pdf"]
  },
  {
    id: 20260806011,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Honble Chief Minister to chair a meeting of Members of Parliament on the proposed Delimitation Exercise by the Union Government on 8th August 2026",
    summary: "The Chief Minister to chair a meeting of Members of Parliament on the proposed Delimitation Exercise by the Union Government on 8th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_505.pdf"]
  },
  {
    id: 20260806012,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Text of the D.O. Letter of the Honble Chief Minister to the Honble Prime Minister urging expeditious implementation of the Godavari–Cauvery–Gundar River linking project",
    summary: "Text of the D.O. Letter of the The Chief Minister to the The Prime Minister urging expeditious implementation of the Godavari–Cauvery–Gundar River linking project.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_504.pdf"]
  },
  {
    id: 20260806013,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Chief Minister’s Trophy 2026 Sports Competitions – Online registration invited from 6th August 2026",
    summary: "Chief Minister’s Trophy 2026 Sports Competitions – Online registration invited from 6th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_503.pdf"]
  },
  {
    id: 20260806014,
    dept: ["CMO"],
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    title: "Social media post of Honble Chief Minister congratulating the Honble Minister for Finance, Planning and Development and the Honble Minister for Agriculture and Farmers’ Welfare on presenting the 2026–2027 Budgets",
    summary: "Social media post of The Chief Minister congratulating the The Minister for Finance, Planning and Development and the The Minister for Agriculture and Farmers’ Welfare on presenting the 2026–2027 Budgets.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826_502.pdf"]
  },
  {
    id: 20260807001,
    dept: ["Govt of TN"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Honble Ministers held a discussion meeting with representatives of Farmers’ Associations on various demands, including agricultural loan waiver",
    summary: "The Ministers held a discussion meeting with representatives of Farmers’ Associations on various demands, including agricultural loan waiver.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_m.jpg"],
    pdfUrls: []
  },
  {
    id: 20260807002,
    dept: ["CMO"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Honble Chief Minister addressed the special calling attention motion in the Tamil Nadu Legislative Assembly on the Mekedatu Dam Project and Kuruvai Cultivation in the Cauvery Delta",
    summary: "The Chief Minister addressed the special calling attention motion in the Tamil Nadu Legislative Assembly on the Mekedatu Dam Project and Kuruvai Cultivation in the Cauvery Delta.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260807003,
    dept: ["Govt of TN"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Obituary reference, condolence resolutions and silent tribute in the Tamil Nadu Legislative Assembly for Former MLA Thiru M. Surulivel and Eminent Personalities",
    summary: "Obituary reference, condolence resolutions and silent tribute in the Tamil Nadu Legislative Assembly for Former MLA Thiru M. Surulivel and Eminent Personalities.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260807004,
    dept: ["CMO"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Social media post of the Honble Chief Minister congratulating Thiru R. Praggnanandhaa on winning the St. Louis Rapid and Blitz Chess Championship",
    summary: "Social media post of the The Chief Minister congratulating Thiru R. Praggnanandhaa on winning the St. Louis Rapid and Blitz Chess Championship.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_515.pdf"]
  },
  {
    id: 20260807005,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "TAHDCO to facilitate entrepreneurship opportunities for Adi Dravidar and Tribal Communities in Erode and Tiruppur Districts",
    summary: "TAHDCO to facilitate entrepreneurship opportunities for Adi Dravidar and Tribal Communities in Erode and Tiruppur Districts.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_514.pdf"]
  },
  {
    id: 20260807006,
    dept: ["CMO"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Honble Chief Minister inaugurated the Handtex 2026 Handloom Exhibition,  Vetri Thari outlet and E-Commerce portal and presented best weaver and designer awards at the 12th National Handloom Day celebration",
    summary: "The Chief Minister inaugurated the Handtex 2026 Handloom Exhibition, Vetri Thari outlet and E-Commerce portal and presented best weaver and designer awards at the 12th National Handloom Day celebration.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_513.pdf"]
  },
  {
    id: 20260807007,
    dept: ["Water Resources Dept"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Statement of the Secretary to Government, Water Resources Department on the release of water from the Periyar dam for irrigation and drinking water needs in Theni district and Madurai corporation",
    summary: "Statement of the Secretary to Government, Water Resources Department on the release of water from the Periyar dam for irrigation and drinking water needs in Theni district and Madurai corporation.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_512.pdf"]
  },
  {
    id: 20260807008,
    dept: ["Labour Dept"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Honble Minister for Labour Welfare and Skill Development witnessed the signing of a tripartite MoU to facilitate the employment of skilled graduates in Japan",
    summary: "The Minister for Labour Welfare and Skill Development witnessed the signing of a tripartite MoU to facilitate the employment of skilled graduates in Japan.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_lwsd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_511.pdf"]
  },
  {
    id: 20260807009,
    dept: ["CMO"],
    date: "August 7, 2026",
    dateValue: "2026-08-07",
    title: "Text of the D.O. Letter of the Honble Chief Minister to the Honble Prime Minister on admission criteria for the BVSc and AH degree programme",
    summary: "Text of the D.O. Letter of the The Chief Minister to the The Prime Minister on admission criteria for the BVSc and AH degree programme.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070826_510.pdf"]
  },
  {
    id: 20260808001,
    dept: ["CMO"],
    date: "August 8, 2026",
    dateValue: "2026-08-08",
    title: "Honble Chief Minister chaired a meeting of Tamil Nadu Members of Parliament on Constituency Reorganisation",
    summary: "The Chief Minister chaired a meeting of Tamil Nadu Members of Parliament on Constituency Reorganisation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080826b.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080826_517.pdf"]
  },
  {
    id: 20260808002,
    dept: ["CMO"],
    date: "August 8, 2026",
    dateValue: "2026-08-08",
    title: "Social media post of the Honble Chief Minister congratulating the newly appointed Judges and Additional Judges of the Madras High Court",
    summary: "Social media post of the The Chief Minister congratulating the newly appointed Judges and Additional Judges of the Madras High Court.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080826_516.pdf"]
  },
  {
    id: 20260809001,
    dept: ["Govt of TN"],
    date: "August 9, 2026",
    dateValue: "2026-08-09",
    title: "Tamil Nadu Engineering Admissions 2026 - Provisional and permanent allotment orders issued in the second round",
    summary: "Tamil Nadu Engineering Admissions 2026 - Provisional and permanent allotment orders issued in the second round.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090826_518.pdf"]
  },
  {
    id: 20260810001,
    dept: ["Govt of TN"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Minister for Social Welfare and Women Empowerment chaired a meeting on policy notes and legislative announcements for the  budget demand for the year 2026–2027",
    summary: "The Minister for Social Welfare and Women Empowerment chaired a meeting on policy notes and legislative announcements for the budget demand for the year 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_swwe.JPG"],
    pdfUrls: []
  },
  {
    id: 20260810002,
    dept: ["Govt of TN"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Minister for Handlooms, Textiles and Khadi visited the Handloom Apparel Showcase organised by Co-optex on the occasion of the 12th National Handloom Day",
    summary: "The Minister for Handlooms, Textiles and Khadi visited the Handloom Apparel Showcase organised by Co-optex on the occasion of the 12th National Handloom Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_hhtk.jpg"],
    pdfUrls: []
  },
  {
    id: 20260810003,
    dept: ["CMO"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Representatives of Christian and Muslim Organisations called on the Honble Chief Minister in the presence of the Chairman of the Tamil Nadu State Minorities Commission",
    summary: "Representatives of Christian and Muslim Organisations called on the The Chief Minister in the presence of the Chairman of the Tamil Nadu State Minorities Commission.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260810004,
    dept: ["CMO"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Indian Economist and Former Chief Economic Adviser to the Government of India called on the Honble Chief Minister",
    summary: "Indian Economist and Former Chief Economic Adviser to the Government of India called on the The Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260810005,
    dept: ["Health Dept"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Minister for Health, Medical Education and Family Welfare inaugurated the National Deworming Day special camp and distributed deworming tablets to students in Chennai",
    summary: "The Minister for Health, Medical Education and Family Welfare inaugurated the National Deworming Day special camp and distributed deworming tablets to students in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_hfw1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_hfw2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260810006,
    dept: ["Govt of TN"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Obituary reference and silent tribute in the Tamil Nadu Legislative Assembly to Thiru M. Subramanian, Former MLA",
    summary: "Obituary reference and silent tribute in the Tamil Nadu Legislative Assembly to Thiru M. Subramanian, Former MLA.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260810007,
    dept: ["CMO"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Chief Minister proposed a Government Resolution in the Tamil Nadu Legislative Assembly to mandatorily sing “Tamil Thai Vazhthu” at the beginning of all public events in Tamil Nadu",
    summary: "The Chief Minister proposed a Government Resolution in the Tamil Nadu Legislative Assembly to mandatorily sing “Tamil Thai Vazhthu” at the beginning of all public events in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826a.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260810008,
    dept: ["CMO"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "As per the directions of the Honble Chief Minister, free Wi-Fi service restored at 32 locations along Marina and Besant Nagar Beaches in Chennai from 10th August 2026",
    summary: "As per the directions of the The Chief Minister, free Wi-Fi service restored at 32 locations along Marina and Besant Nagar Beaches in Chennai from 10th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_522.pdf"]
  },
  {
    id: 20260810009,
    dept: ["School Education Dept"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Minister for Higher Education announced the commencement of online applications for M.Ed. admissions in Government Colleges of Education from 11th August 2026",
    summary: "The Minister for Higher Education announced the commencement of online applications for M.Ed. admissions in Government Colleges of Education from 11th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_521.pdf"]
  },
  {
    id: 20260810010,
    dept: ["Health Dept"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Minister for Health, Medical Education and Family Welfare released the rank list for undergraduate Medical, Dental and Allied Health Science Courses for 2026–2027",
    summary: "The Minister for Health, Medical Education and Family Welfare released the rank list for undergraduate Medical, Dental and Allied Health Science Courses for 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_hfw3.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_520.pdf"]
  },
  {
    id: 20260810011,
    dept: ["CMO"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Social media post of the Honble Chief Minister thanking all parties for unanimously adopting the resolution on singing Tamil Thai Vazhthu before all events in Tamil Nadu",
    summary: "Social media post of the The Chief Minister thanking all parties for unanimously adopting the resolution on singing Tamil Thai Vazhthu before all events in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_519.pdf"]
  },
  {
    id: 20260810012,
    dept: ["CMO"],
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    title: "Honble Chief Minister announced state incentives for paddy and sugarcane under rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced state incentives for paddy and sugarcane under rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826c.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826_TNLA_07.pdf"]
  },
  {
    id: 20260811001,
    dept: ["Water Resources Dept"],
    date: "August 11, 2026",
    dateValue: "2026-08-11",
    title: "Honble Minister for Rural Development and Water Resources chaired a review meeting on precautionary and preventive measures for the Northeast Monsoon",
    summary: "The Minister for Rural Development and Water Resources chaired a review meeting on precautionary and preventive measures for the Northeast Monsoon.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826_rd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260811002,
    dept: ["CMO"],
    date: "August 11, 2026",
    dateValue: "2026-08-11",
    title: "Honble Chief Minister presented cash prizes, certificates of appreciation and trophies to the Best Anti-Drug Initiatives and Volunteer Teams of Schools and Colleges at the Drug-Free Tamil Nadu Event",
    summary: "The Chief Minister presented cash prizes, certificates of appreciation and trophies to the Best Anti-Drug Initiatives and Volunteer Teams of Schools and Colleges at the Drug-Free Tamil Nadu Event.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826h.jpg"],
    pdfUrls: []
  },
  {
    id: 20260811003,
    dept: ["Govt of TN"],
    date: "August 11, 2026",
    dateValue: "2026-08-11",
    title: "TNPCB to organise webinar on Advancing End-of-Life Vehicle (ELV) Recycling and Resource Recovery on 13th August 2026",
    summary: "TNPCB to organise webinar on Advancing End-of-Life Vehicle (ELV) Recycling and Resource Recovery on 13th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826_524.pdf"]
  },
  {
    id: 20260811004,
    dept: ["CMO"],
    date: "August 11, 2026",
    dateValue: "2026-08-11",
    title: "Honble Chief Minister led the State-Level mass pledge under Drug-Free Tamil Nadu, launched the Drug- and Tobacco-Free Campus awareness campaign and presented awards to Police Personnel for outstanding work in preventing drug production and illegal trafficking",
    summary: "The Chief Minister led the State-Level mass pledge under Drug-Free Tamil Nadu, launched the Drug- and Tobacco-Free Campus awareness campaign and presented awards to Police Personnel for outstanding work in preventing drug production and illegal trafficking.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110826_523.pdf"]
  },
  {
    id: 20260812001,
    dept: ["Tamil Development & Info Dept"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Honble Minister for Artificial Intelligence, Information Technology and Digital Services chaired a meeting on the preparation of the department’s budget demand",
    summary: "The Minister for Artificial Intelligence, Information Technology and Digital Services chaired a meeting on the preparation of the department’s budget demand.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_it.jpg"],
    pdfUrls: []
  },
  {
    id: 20260812002,
    dept: ["Health Dept"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Australian Consul-General called on the Honble Minister for Health, Medical Education and Family Welfare",
    summary: "Australian Consul-General called on the The Minister for Health, Medical Education and Family Welfare.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_hfw.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260812003,
    dept: ["Food and Civil Supplies Dept"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Honble Speaker of the Tamil Nadu Legislative Assembly distributed allotment orders for houses to beneficiaries of Dr. Thomas road project area in the presence of the Honble Minister for Food and Civil Supplies",
    summary: "The Speaker of the Tamil Nadu Legislative Assembly distributed allotment orders for houses to beneficiaries of Dr. Thomas road project area in the presence of the The Minister for Food and Civil Supplies.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_fcs.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260812004,
    dept: ["CMO"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Honble Chief Minister proposed a Government Resolution in the Tamil Nadu Legislative Assembly urging the Union Government to retain 543 Lok Sabha seats, existing State-Wise Representation and One-Third Reservation for Women",
    summary: "The Chief Minister proposed a Government Resolution in the Tamil Nadu Legislative Assembly urging the Union Government to retain 543 Lok Sabha seats, existing State-Wise Representation and One-Third Reservation for Women.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260812005,
    dept: ["Housing Dept"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Honble Minister for Housing and Urban Development launched the online allotment portal for the sale of Tamil Nadu housing board houses and plots",
    summary: "The Minister for Housing and Urban Development launched the online allotment portal for the sale of Tamil Nadu housing board houses and plots.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_hud.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_527.pdf"]
  },
  {
    id: 20260812006,
    dept: ["CMO"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Social media post of the Honble Chief Minister on the occasion of International Youth Day",
    summary: "Social media post of the The Chief Minister on the occasion of International Youth Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_526.pdf"]
  },
  {
    id: 20260812007,
    dept: ["Forests Dept"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Statement of the Honble Minister for Forests on World Elephant Day - Tamil Version",
    summary: "Statement of the The Minister for Forests on World Elephant Day - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_t_525.pdf"]
  },
  {
    id: 20260812008,
    dept: ["Forests Dept"],
    date: "August 12, 2026",
    dateValue: "2026-08-12",
    title: "Statement of the Honble Minister for Forests on World Elephant Day - English Version",
    summary: "Statement of the The Minister for Forests on World Elephant Day - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120826_e_525.pdf"]
  },
  {
    id: 20260813001,
    dept: ["CMO"],
    date: "August 13, 2026",
    dateValue: "2026-08-13",
    title: "Honble Chief Minister distributed appointment orders to candidates selec ted for various positions in companies at the Vetri Tamil Nadu Investors Conclave in Chennai",
    summary: "The Chief Minister distributed appointment orders to candidates selec ted for various positions in companies at the Vetri Tamil Nadu Investors Conclave in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826i.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260813002,
    dept: ["CMO"],
    date: "August 13, 2026",
    dateValue: "2026-08-13",
    title: "Honble Chief Minister inaugurated completed projects and laid foundation stones for new projects at the Vetri Tamil Nadu Investors Conclave in Chennai",
    summary: "The Chief Minister inaugurated completed projects and laid foundation stones for new projects at the Vetri Tamil Nadu Investors Conclave in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826j.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826h.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20260813003,
    dept: ["CMO"],
    date: "August 13, 2026",
    dateValue: "2026-08-13",
    title: "Honble Chief Minister facilitated investments worth ₹1 Lakh Crore in the first 100 days of the Government",
    summary: "The Chief Minister facilitated investments worth ₹1 Lakh Crore in the first 100 days of the Government.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260813004,
    dept: ["CMO"],
    date: "August 13, 2026",
    dateValue: "2026-08-13",
    title: "Solatium and Financial Assistance from the Chief Minister’s Public Relief Fund to the family of a boy from Periyakulam, Theni District, who passed away despite treatment",
    summary: "Solatium and Financial Assistance from the Chief Minister’s Public Relief Fund to the family of a boy from Periyakulam, Theni District, who passed away despite treatment.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826_530.pdf"]
  },
  {
    id: 20260813005,
    dept: ["PWD"],
    date: "August 13, 2026",
    dateValue: "2026-08-13",
    title: "Honble Minister for Public Works and Sports Development inaugurated the renovated synthetic athletic track at the Jawaharlal Nehru Indoor Stadium Sports Complex in Chennai",
    summary: "The Minister for Public Works and Sports Development inaugurated the renovated synthetic athletic track at the Jawaharlal Nehru Indoor Stadium Sports Complex in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826_pwsd.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826_528.pdf"]
  },
];
