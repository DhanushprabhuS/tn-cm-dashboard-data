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
  {
    id: 20260814001,
    dept: ["CMO"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Representatives of the Madras High Court Advocates’ Association called on the Honble Chief Minister",
    summary: "Representatives of the Madras High Court Advocates’ Association called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260814002,
    dept: ["CMO"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "RBI Tamil Nadu and Puducherry Regional Director and Officials called on the Honble Chief Minister",
    summary: "RBI Tamil Nadu and Puducherry Regional Director and Officials called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260814003,
    dept: ["CMO"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Representatives of Dinamalar Newspaper called on the Honble Chief Minister",
    summary: "Representatives of Dinamalar Newspaper called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260814004,
    dept: ["Labour Dept"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Honble Minister for Labour Welfare and Skill Development inaugurated training classes, distributed free training materials and presented appointment orders to ITI students",
    summary: "The Minister for Labour Welfare and Skill Development inaugurated training classes, distributed free training materials and presented appointment orders to ITI students.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_lwsd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_lwsd2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_543.pdf"]
  },
  {
    id: 20260814005,
    dept: ["Food and Civil Supplies Dept"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Honble Minister for Food and Civil Supplies conducted an inspection of an Amudham supermarket in Ramapuram–Manapakkam, Chennai",
    summary: "The Minister for Food and Civil Supplies conducted an inspection of an Amudham supermarket in Ramapuram–Manapakkam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_fcs.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_542.pdf"]
  },
  {
    id: 20260814006,
    dept: ["Govt of TN"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-Day Training Programme on Gold Appraisal - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-Day Training Programme on Gold Appraisal - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_t_541.pdf"]
  },
  {
    id: 20260814007,
    dept: ["Govt of TN"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-Day Training Programme on Gold Appraisal - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-Day Training Programme on Gold Appraisal - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_e_541.pdf"]
  },
  {
    id: 20260814008,
    dept: ["Govt of TN"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Media Drone Operations - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Media Drone Operations - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_t_540.pdf"]
  },
  {
    id: 20260814009,
    dept: ["Govt of TN"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Media Drone Operations - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Media Drone Operations - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_e_540.pdf"]
  },
  {
    id: 20260814010,
    dept: ["CMO"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Statement of the Additional Chief Secretary to Government on Tamil Nadu Chief Minister’s Police Medals for Excellence in Investigation to 10 Police Officers on the occasion of Independence Day 2026 - Tamil Version",
    summary: "Statement of the Additional Chief Secretary to Government on Tamil Nadu Chief Minister’s Police Medals for Excellence in Investigation to 10 Police Officers on the occasion of Independence Day 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_t_539.pdf"]
  },
  {
    id: 20260814011,
    dept: ["CMO"],
    date: "August 14, 2026",
    dateValue: "2026-08-14",
    title: "Statement of the Additional Chief Secretary to Government on Tamil Nadu Chief Minister’s Police Medals for Excellence in Investigation to 10 Police Officers on the occasion of Independence Day 2026 - English Version",
    summary: "Statement of the Additional Chief Secretary to Government on Tamil Nadu Chief Minister’s Police Medals for Excellence in Investigation to 10 Police Officers on the occasion of Independence Day 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140826_e_539.pdf"]
  },
  {
    id: 20260815001,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister took a group photograph with the recipients of various Tamil Nadu Government Awards and Medals",
    summary: "The Chief Minister took a group photograph with the recipients of various Tamil Nadu Government Awards and Medals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826r.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815002,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister presented the Chief Minister’s Awards for best local bodies to Senior Officials of the Municipal Administration and Water Supply Department",
    summary: "The Chief Minister presented the Chief Minister’s Awards for best local bodies to Senior Officials of the Municipal Administration and Water Supply Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826m.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815003,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister presented Thagaisal Thamizhar Award to Thiru. M. Krishnasamy, former Member of Parliament",
    summary: "The Chief Minister presented Thagaisal Thamizhar Award to Thiru. M. Krishnasamy, former Member of Parliament.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826j.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815004,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister presented the Dr. A.P.J. Abdul Kalam Award to Dr. V. Mohan, specialist in Diabetology",
    summary: "The Chief Minister presented the Dr. A.P.J. Abdul Kalam Award to Dr. V. Mohan, specialist in Diabetology.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826k.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815005,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister presented the Kalpana Chawla Award for courage and adventure to Selvi Nousheen Banu Chand of Coimbatore district",
    summary: "The Chief Minister presented the Kalpana Chawla Award for courage and adventure to Selvi Nousheen Banu Chand of Coimbatore district.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826l.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815006,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister hoisted the National Flag, delivered address and distributed sweets to the differently abled children on the occasion of Independence Day at Secretariat",
    summary: "The Chief Minister hoisted the National Flag, delivered address and distributed sweets to the differently abled children on the occasion of Independence Day at Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826i.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826p.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826o.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815007,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister received the Ceremonial Guard of Honour and viewed the Police Parade on Independence Day Flag Hoisting Ceremony",
    summary: "The Chief Minister received the Ceremonial Guard of Honour and viewed the Police Parade on Independence Day Flag Hoisting Ceremony.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815008,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Chief Secretary introduced Senior Officers of the Armed Forces and Tamil Nadu Police to the Honble Chief Minister at the Independence Day Flag hoisting ceremony",
    summary: "Chief Secretary introduced Senior Officers of the Armed Forces and Tamil Nadu Police to the Chief Minister at the Independence Day Flag hoisting ceremony.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815009,
    dept: ["School Education Dept"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity hoisted the National Flag and presented awards to Scouts and Guides",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity hoisted the National Flag and presented awards to Scouts and Guides.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_sedu1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_sedu2.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260815010,
    dept: ["Water Resources Dept"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Minister for Rural Development and Water Resources participated in the special pooja and community feast at Arulmigu Vadapalani Andavar Temple, Chennai",
    summary: "The Minister for Rural Development and Water Resources participated in the special pooja and community feast at Arulmigu Vadapalani Andavar Temple, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_rd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815011,
    dept: ["Govt of TN"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Minister for Commercial Taxes and Registration participated in the special pooja and community feast at Arulmigu Gangatheeswarar Temple in Purasawalkam, Chennai",
    summary: "The Minister for Commercial Taxes and Registration participated in the special pooja and community feast at Arulmigu Gangatheeswarar Temple in Purasawalkam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_ctax.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260815012,
    dept: ["Govt of TN"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Minister for Milk and Dairy Development participated in the special pooja and community feast at Arulmigu Balasubramania Swamy Temple in Teynampet, Chennai",
    summary: "The Minister for Milk and Dairy Development participated in the special pooja and community feast at Arulmigu Balasubramania Swamy Temple in Teynampet, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_md.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260815013,
    dept: ["Govt of TN"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Ministers for Social Justice and Hindu Religious and Charitable Endowments participated in the community feast at Arulmigu Mayuranathar Temple in Thiruvanmiyur",
    summary: "The Ministers for Social Justice and Hindu Religious and Charitable Endowments participated in the community feast at Arulmigu Mayuranathar Temple in Thiruvanmiyur.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_sj.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260815014,
    dept: ["School Education Dept"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Minister for Higher Education participated in the special pooja and community feast at Arulmigu Kurungaleeswarar and Vaikuntavasa Perumal Temple in Koyambedu, Chennai",
    summary: "The Minister for Higher Education participated in the special pooja and community feast at Arulmigu Kurungaleeswarar and Vaikuntavasa Perumal Temple in Koyambedu, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_hedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260815015,
    dept: ["Govt of TN"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Ministers for Finance, Planning and Development and Fisheries and Fishermen Welfare participated in the community feast at Arulmigu Adhipureeswarar and Adikesava Perumal Temple in Chintadripet",
    summary: "The Ministers for Finance, Planning and Development and Fisheries and Fishermen Welfare participated in the community feast at Arulmigu Adhipureeswarar and Adikesava Perumal Temple in Chintadripet.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_fin.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260815016,
    dept: ["Labour Dept"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Department of Employment and Training extended the last date for direct admissions to Industrial Training Institutes (ITIs) up to 31st August 2026",
    summary: "Department of Employment and Training extended the last date for direct admissions to Industrial Training Institutes (ITIs) up to 31st August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_545.pdf"]
  },
  {
    id: 20260815017,
    dept: ["CMO"],
    date: "August 15, 2026",
    dateValue: "2026-08-15",
    title: "Honble Chief Minister’s greetings on the occasion of Independence Day",
    summary: "The Chief Minister’s greetings on the occasion of Independence Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150826_544.pdf"]
  },
  {
    id: 20260816001,
    dept: ["School Education Dept"],
    date: "August 16, 2026",
    dateValue: "2026-08-16",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity received the Honble Vice-President of India at Chennai Airport",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity received the Vice-President of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160826_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260816002,
    dept: ["PWD"],
    date: "August 16, 2026",
    dateValue: "2026-08-16",
    title: "Honble Minister for Public Works and Sports Development inaugurated the TACS Cricket Tournament, presented the Winner’s Trophy to the Indian Administrative Service Team and felicitated the participating Officers",
    summary: "The Minister for Public Works and Sports Development inaugurated the TACS Cricket Tournament, presented the Winner’s Trophy to the Indian Administrative Service Team and felicitated the participating Officers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160826_pwsd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr160826_pwsd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr160826_pwsd3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr160826_pwsd4.jpg"],
    pdfUrls: []
  },
  {
    id: 20260816003,
    dept: ["CMO"],
    date: "August 16, 2026",
    dateValue: "2026-08-16",
    title: "Solatium and Financial Assistance from the Chief Minister’s Public Relief Fund to the family of a Police Personnel who succumbed after fainting during Independence Day parade duty",
    summary: "Solatium and Financial Assistance from the Chief Minister’s Public Relief Fund to the family of a Police Personnel who succumbed after fainting during Independence Day parade duty.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160826_546.pdf"]
  },
  {
    id: 20260817001,
    dept: ["CMO"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Chief Minister inaugurated the India Today – Roundtable Tamil Nadu Conference and launched the India Today Tamil Channel in Chennai",
    summary: "The Chief Minister inaugurated the India Today – Roundtable Tamil Nadu Conference and launched the India Today Tamil Channel in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260817002,
    dept: ["School Education Dept"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Minister for Higher Education received the Honble Vice-President of India at Tiruchirappalli Airport",
    summary: "The Minister for Higher Education received the Vice-President of India at Tiruchirappalli Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_hedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260817003,
    dept: ["School Education Dept"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity extends farewell to the Honble Vice-President of India at Chennai Airport",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity extends farewell to the Vice-President of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260817004,
    dept: ["Forests Dept"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Minister for Environment and Climate Change launched the MERRC website, White Category Portal and interacted with newly recruited TNPCB Officials - English Version",
    summary: "The Minister for Environment and Climate Change launched the MERRC website, White Category Portal and interacted with newly recruited TNPCB Officials - English Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_env.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_e_550.pdf"]
  },
  {
    id: 20260817005,
    dept: ["Forests Dept"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Minister for Environment and Climate Change launched the MERRC website, White Category Portal and interacted with newly recruited TNPCB Officials - Tamil Version",
    summary: "The Minister for Environment and Climate Change launched the MERRC website, White Category Portal and interacted with newly recruited TNPCB Officials - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_t_550.pdf"]
  },
  {
    id: 20260817006,
    dept: ["CMO"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Chief Minister released the “100-Day Achievements of the People-Centric Government” Souvenir and the “A New Beginning” Coffee Table Book",
    summary: "On 17 Aug 2026 at the Secretariat, CM C. Joseph Vijay released two DIPR publications marking 100 days of his government (sworn in 10 May 2026): the '100-Day Achievement Souvenir' by Tamil Arasu, compiling department-wise schemes, achievements, field inspections and speeches, and the 'A New Beginning' coffee table book of photos of the CM's events and welfare/development schemes. Minister Rajmohan attended.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826g.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_549.pdf"]
  },
  {
    id: 20260817007,
    dept: ["CMO"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Chief Minister launched mandatory Presenceless Registration of first sale documents for plots and flats in Tamil Nadu",
    summary: "On 17 Aug 2026 at the Secretariat, CM C. Joseph Vijay made Presenceless Registration (online, no Sub-Registrar office visit) mandatory for first-sale documents of plots in layouts and flats in apartments. Parties and witnesses need Aadhaar fingerprint/iris authentication; sub-registrars must act within 24 hours; registered documents downloadable for 60 days, with QR codes, digital signatures and random five-colour endorsements against forgery.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826e.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_548.pdf"]
  },
  {
    id: 20260817008,
    dept: ["CMO"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Birthday greetings from the Honble Chief Minister to Thiru. Thol. Thirumavalavan, President of the Viduthalai Chiruthaigal Katchi and Member of Parliament",
    summary: "Birthday greetings from the Chief Minister to Thiru. Thol. Thirumavalavan, President of the Viduthalai Chiruthaigal Katchi and Member of Parliament.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_547.pdf"]
  },
  {
    id: 20260817009,
    dept: ["CMO"],
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    title: "Honble Chief Minister announced additional waiver on crop loans extended to farmers through cooperative banks under rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (17 Aug 2026), CM C. Joseph Vijay enhanced the cooperative crop-loan waiver: loans up to ₹75,000 fully waived; ₹75,000–₹1 lakh waived up to ₹75,000; above ₹1 lakh up to ₹35,000. 2,38,264 farmers gain up to ₹40,000 extra at ~₹953.06 crore additional cost, taking the total waiver to ~₹6,220 crore for ~13.34 lakh farmers (19 Jun 2026 order was ₹5,932.23 crore).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826h.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826i.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170826_TNLA_08.pdf"]
  },
  {
    id: 20260818001,
    dept: ["CMO"],
    date: "August 18, 2026",
    dateValue: "2026-08-18",
    title: "President of the Viduthalai Chiruthaigal Katchi and Member of Parliament called on the Honble Chief Minister",
    summary: "President of the Viduthalai Chiruthaigal Katchi and Member of Parliament called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260818002,
    dept: ["Govt of TN"],
    date: "August 18, 2026",
    dateValue: "2026-08-18",
    title: "Finance Department – Government of Tamil Nadu announced redemption of 8.72 percent Tamil Nadu SDL, 2026 on 19th September 2026 – English Version",
    summary: "Finance Department – Government of Tamil Nadu announced redemption of 8.72 percent Tamil Nadu SDL, 2026 on 19th September 2026 – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826_e_554.pdf"]
  },
  {
    id: 20260818003,
    dept: ["Govt of TN"],
    date: "August 18, 2026",
    dateValue: "2026-08-18",
    title: "Finance Department – Government of Tamil Nadu announced redemption of 8.72 percent Tamil Nadu SDL, 2026 on 19th September 2026 – Tamil Version",
    summary: "Finance Department – Government of Tamil Nadu announced redemption of 8.72 percent Tamil Nadu SDL, 2026 on 19th September 2026 – Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826_t_554.pdf"]
  },
  {
    id: 20260818004,
    dept: ["CMO"],
    date: "August 18, 2026",
    dateValue: "2026-08-18",
    title: "Honble Chief Minister viewed the ancient Thirumangai Alvar Bronze Idol stolen from a Temple in Kumbakonam and repatriated from the United Kingdom to Tamil Nadu",
    summary: "The Chief Minister viewed the ancient Thirumangai Alvar Bronze Idol stolen from a Temple in Kumbakonam and repatriated from the United Kingdom to Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826f.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826_553.pdf"]
  },
  {
    id: 20260818005,
    dept: ["Govt of TN"],
    date: "August 18, 2026",
    dateValue: "2026-08-18",
    title: "Applications invited from Buddhists of Tamil Nadu to avail subsidy for attending the Dhamma Chakra Pravartan festival at Deekshabhoomi, Nagpur, in 2026",
    summary: "Applications invited from Buddhists of Tamil Nadu to avail subsidy for attending the Dhamma Chakra Pravartan festival at Deekshabhoomi, Nagpur, in 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826_552.pdf"]
  },
  {
    id: 20260818006,
    dept: ["CMO"],
    date: "August 18, 2026",
    dateValue: "2026-08-18",
    title: "Honble Chief Minister inaugurated devotee facilities at Arulmigu Mariamman Temple, Irukkankudi and presented appointment orders to 80 HR and CE department appointees",
    summary: "The Chief Minister inaugurated devotee facilities at Arulmigu Mariamman Temple, Irukkankudi and presented appointment orders to 80 HR and CE department appointees.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180826_551.pdf"]
  },
  {
    id: 20260819001,
    dept: ["CMO"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "On the occasion of World Photography Day, representatives of the Tamil Nadu Press Photographers’ Cooperative Housing Society called on the Honble Chief Minister",
    summary: "On the occasion of World Photography Day, representatives of the Tamil Nadu Press Photographers’ Cooperative Housing Society called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_cm_b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_cm_c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260819002,
    dept: ["Govt of TN"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Honble Minister for Micro, Small and Medium Enterprises chaired the policy note 2026–2027 review meeting",
    summary: "The Minister for Micro, Small and Medium Enterprises chaired the policy note 2026–2027 review meeting.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_msme.JPG"],
    pdfUrls: []
  },
  {
    id: 20260819003,
    dept: ["CMO"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Honble Chief Minister announced enhancement of milk procurement price, various Health and Family Welfare initiatives and provision of vehicles and allowances to Members of the Legislative Assembly under Rule 110",
    summary: "The Chief Minister announced enhancement of milk procurement price, various Health and Family Welfare initiatives and provision of vehicles and allowances to Members of the Legislative Assembly under Rule 110.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260819004,
    dept: ["Govt of TN"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Clarification regarding contractual compliance in the works at Namakkal Kavignar Maligai, Chennai Secretariat",
    summary: "Clarification regarding contractual compliance in the works at Namakkal Kavignar Maligai, Chennai Secretariat.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_557.pdf"]
  },
  {
    id: 20260819005,
    dept: ["CMO"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Social media post of the Honble Chief Minister on the occasion of World Photography Day",
    summary: "Social media post of the Chief Minister on the occasion of World Photography Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_556.pdf"]
  },
  {
    id: 20260819006,
    dept: ["Govt of TN"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Tamil Nadu Tourism Development Corporation - Applications Invited for Tamil Nadu Tourism Awards 2026",
    summary: "Tamil Nadu Tourism Development Corporation - Applications Invited for Tamil Nadu Tourism Awards 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_555.pdf"]
  },
  {
    id: 20260819007,
    dept: ["CMO"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Honble Chief Minister announced the provision of vehicles, vehicle allowance and assistant allowance to Members of the Legislative Assembly to enable them to effectively undertake public service activities in their respective constituencies under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced the provision of vehicles, vehicle allowance and assistant allowance to Members of the Legislative Assembly to enable them to effectively undertake public service activities in their respective constituencies under Rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_TNLA_11.pdf"]
  },
  {
    id: 20260819008,
    dept: ["CMO"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Honble Chief Minister announced various initiatives on behalf of the Department of Health and Family Welfare under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (19 Aug 2026), the CM announced a ₹300 crore, 400-bed super-specialty hospital at Perambur; CM's Comprehensive Health Insurance cover raised from ₹5 lakh to ₹25 lakh/year, with transgender care at 7 more GMCHs; 7 new nursing colleges and ~6,098 extra seats (₹351 crore); and a ₹673.44 crore CM's Cancer Care Mission incl. a ₹471.80 crore Rajiv Gandhi GH unit.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_TNLA_10.pdf"]
  },
  {
    id: 20260819009,
    dept: ["CMO"],
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    title: "Honble Chief Minister announced enhancement of the milk procurement price for Milk Producers’ Cooperative Societies under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (19 Aug 2026), CM C. Joseph Vijay raised the milk procurement price paid by cooperative societies from ₹38 to ₹41 per litre (for 4.3% fat, 8.2% SNF milk): ₹1 more via societies and the state incentive raised from ₹3 to ₹5. Benefits 3.16 lakh+ producers in 8,800 societies; costs ₹30 crore/month, ₹360 crore/year. No effective date stated.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_TNLA_09.pdf"]
  },
  {
    id: 20260820001,
    dept: ["Govt of TN"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Honble Minister for Social Welfare and Women Empowerment chaired a review meeting on the expansion of the Perunthalaivar Kamarajar Breakfast Scheme and Nutritious Meal Scheme",
    summary: "The Minister for Social Welfare and Women Empowerment chaired a review meeting on the expansion of the Perunthalaivar Kamarajar Breakfast Scheme and Nutritious Meal Scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826_swwe_1.JPG"],
    pdfUrls: []
  },
  {
    id: 20260820002,
    dept: ["CMO"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Honble Chief Minister delivered the welcome address at the 31st Southern Zonal Council Meeting in Mahabalipuram",
    summary: "On 20 Aug 2026 CM C. Joseph Vijay gave the welcome address at the 31st Southern Zonal Council meeting in Mahabalipuram, chaired by Union Home Minister Amit Shah. Attendees included CMs N. Chandrababu Naidu (AP), D.K. Shivakumar (Karnataka), V.D. Satheesan (Kerala), Telangana Deputy CM Mallu Bhatti Vikramarka and the LGs of Puducherry and Andaman & Nicobar.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260820003,
    dept: ["CMO"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Honble Chief Minister and other dignitaries at the 31st Southern Zonal Council Meeting in Mahabalipuram",
    summary: "The Chief Minister and other dignitaries at the 31st Southern Zonal Council Meeting in Mahabalipuram.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260820004,
    dept: ["CMO"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Honble Chief Minister welcomed Honble Union Minister for Home Affairs and Cooperation at Mahabalipuram for the 31st Southern Zonal Council Meeting",
    summary: "The Chief Minister welcomed the Union Minister for Home Affairs and Cooperation at Mahabalipuram for the 31st Southern Zonal Council Meeting.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260820005,
    dept: ["Health Dept"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Notification for admission to M.D. (Yoga and Naturopathy) Postgraduate Medical Degree Course for the Academic Year 2026–2027 - English Version",
    summary: "Notification for admission to M.D. (Yoga and Naturopathy) Postgraduate Medical Degree Course for the Academic Year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826_e_560.pdf"]
  },
  {
    id: 20260820006,
    dept: ["Health Dept"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Notification for admission to M.D. (Yoga and Naturopathy) Postgraduate Medical Degree Course for the Academic Year 2026–2027 - Tamil Version",
    summary: "Notification for admission to M.D. (Yoga and Naturopathy) Postgraduate Medical Degree Course for the Academic Year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826_t_560.pdf"]
  },
  {
    id: 20260820007,
    dept: ["Govt of TN"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "From Finance (Ways and Means-II) Department - Tamil Version",
    summary: "From Finance (Ways and Means-II) Department - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826_t_559.pdf"]
  },
  {
    id: 20260820008,
    dept: ["Govt of TN"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "From Finance (Ways and Means-II) Department - English Version",
    summary: "From Finance (Ways and Means-II) Department - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826_e_559.pdf"]
  },
  {
    id: 20260820009,
    dept: ["CMO"],
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    title: "Social media post of the Honble Chief Minister on the occasion of the Memorial Day of freedom fighter Ondiveeran",
    summary: "Social media post of the Chief Minister on the occasion of the Memorial Day of freedom fighter Ondiveeran.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200826_558.pdf"]
  },
  {
    id: 20260821001,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Honble Minister for Fisheries and Fishermen Welfare launched the upgraded Fisheries Department Website",
    summary: "The Minister for Fisheries and Fishermen Welfare launched the upgraded Fisheries Department Website.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_fw.JPG"],
    pdfUrls: []
  },
  {
    id: 20260821002,
    dept: ["CMO"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Governor of the Reserve Bank of India called on the Honble Chief Minister",
    summary: "Governor of the Reserve Bank of India called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260821003,
    dept: ["Health Dept"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Department of Medical and Public Health – “Thaimaman Thanga Modhiram Scheme” to honour newborn babies and mothers in Government Hospitals with gold rings",
    summary: "Department of Medical and Public Health – “Thaimaman Thanga Modhiram Scheme” to honour newborn babies and mothers in Government Hospitals with gold rings.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_570.pdf"]
  },
  {
    id: 20260821004,
    dept: ["Forests Dept"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Tamil Nadu Biodiversity Board – 13th board meeting held under the chairmanship of the Honble Minister for Forests - Tamil Version",
    summary: "Tamil Nadu Biodiversity Board – 13th board meeting held under the chairmanship of the Minister for Forests - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_t_569.pdf"]
  },
  {
    id: 20260821005,
    dept: ["Forests Dept"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Tamil Nadu Biodiversity Board – 13th board meeting held under the chairmanship of the Honble Minister for Forests - English Version",
    summary: "Tamil Nadu Biodiversity Board – 13th board meeting held under the chairmanship of the Minister for Forests - English Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_frst.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_e_569.pdf"]
  },
  {
    id: 20260821006,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Herbal Soap Products (Bio-Enzyme) Making - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Herbal Soap Products (Bio-Enzyme) Making - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_t_568.pdf"]
  },
  {
    id: 20260821007,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Herbal Soap Products (Bio-Enzyme) Making - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Herbal Soap Products (Bio-Enzyme) Making - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_e_568.pdf"]
  },
  {
    id: 20260821008,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Millets and Traditional Rice Instant Mix Making - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Millets and Traditional Rice Instant Mix Making - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_t_567.pdf"]
  },
  {
    id: 20260821009,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Millets and Traditional Rice Instant Mix Making - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Millets and Traditional Rice Instant Mix Making - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_e_567.pdf"]
  },
  {
    id: 20260821010,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – One-Day Training Programme on Expanding Business to Government Through GeM - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – One-Day Training Programme on Expanding Business to Government Through GeM - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_t_566.pdf"]
  },
  {
    id: 20260821011,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – One-Day Training Programme on Expanding Business to Government Through GeM - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – One-Day Training Programme on Expanding Business to Government Through GeM - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_e_566.pdf"]
  },
  {
    id: 20260821012,
    dept: ["Govt of TN"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "TNPCB conducted pre-event webinar on ELV recycling and resource recovery ahead of the 10th World Circular Economy Forum 2026",
    summary: "TNPCB conducted pre-event webinar on ELV recycling and resource recovery ahead of the 10th World Circular Economy Forum 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_565.pdf"]
  },
  {
    id: 20260821013,
    dept: ["Tamil Development & Info Dept"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Department of Artificial Intelligence, Information Technology and Digital Services – ICT Academy signed MoUs with Global Technology and Corporate (CSR) Organisations to enhance Artificial Intelligence skills in Tamil Nadu",
    summary: "Department of Artificial Intelligence, Information Technology and Digital Services – ICT Academy signed MoUs with Global Technology and Corporate (CSR) Organisations to enhance Artificial Intelligence skills in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_it1.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_it2.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_it3.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_564.pdf"]
  },
  {
    id: 20260821014,
    dept: ["Labour Dept"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Department of Employment and Training – Career guidance, counselling and competitive examination training for students and aspirants",
    summary: "Department of Employment and Training – Career guidance, counselling and competitive examination training for students and aspirants.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_563.pdf"]
  },
  {
    id: 20260821015,
    dept: ["Water Resources Dept"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Mordhana reservoir for irrigation in Gudiyatham Taluk, Vellore District",
    summary: "Statement of the Principal Secretary to Government, Water Resources Department on the release of water from Mordhana reservoir for irrigation in Gudiyatham Taluk, Vellore District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_562.pdf"]
  },
  {
    id: 20260821016,
    dept: ["CMO"],
    date: "August 21, 2026",
    dateValue: "2026-08-21",
    title: "Condolence message of the Honble Chief Minister on the sad demise of Veteran Actress Sowcar Janaki",
    summary: "Condolence message of the Chief Minister on the sad demise of Veteran Actress Sowcar Janaki.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210826_561.pdf"]
  },
  {
    id: 20260822001,
    dept: ["School Education Dept"],
    date: "August 22, 2026",
    dateValue: "2026-08-22",
    title: "Honble Ministers for School Education, Tamil Development, Information and Publicity and Tourism inaugurated the “Chennai to Madras” photo exhibition on the occasion of the 387th Madras Day",
    summary: "The Ministers for School Education, Tamil Development, Information and Publicity and Tourism inaugurated the “Chennai to Madras” photo exhibition on the occasion of the 387th Madras Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_sedu1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260822002,
    dept: ["Govt of TN"],
    date: "August 22, 2026",
    dateValue: "2026-08-22",
    title: "Honble Speaker and Honble Ministers paid floral tributes to veteran actress Sowcar Janaki",
    summary: "The Speaker and the Ministers paid floral tributes to veteran actress Sowcar Janaki.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260822003,
    dept: ["Labour Dept"],
    date: "August 22, 2026",
    dateValue: "2026-08-22",
    title: "Honble Ministers for Rural Development and Water Resources, Labour Welfare and Skill Development chaired the mega private sector job fair in Chennai",
    summary: "The Ministers for Rural Development and Water Resources, Labour Welfare and Skill Development chaired the mega private sector job fair in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_rd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_rd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_rd3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_573.pdf"]
  },
  {
    id: 20260822004,
    dept: ["CMO"],
    date: "August 22, 2026",
    dateValue: "2026-08-22",
    title: "Social media post of Honble Chief Minister on the occasion of Madras Day",
    summary: "Social media post of the Chief Minister on the occasion of Madras Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_572.pdf"]
  },
  {
    id: 20260822005,
    dept: ["CMO"],
    date: "August 22, 2026",
    dateValue: "2026-08-22",
    title: "Social media post of the Honble Chief Minister congratulating Teachers from Tamil Nadu selec ted for the National Teachers’ Award",
    summary: "Social media post of the Chief Minister congratulating Teachers from Tamil Nadu selec ted for the National Teachers’ Award.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220826_571.pdf"]
  },
  {
    id: 20260824001,
    dept: ["Water Resources Dept"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Honble Minister for Rural Development and Water Resources chaired a review meeting on monsoon preparedness measures",
    summary: "The Minister for Rural Development and Water Resources chaired a review meeting on monsoon preparedness measures.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826_rd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260824002,
    dept: ["School Education Dept"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Representatives of the Uzhaippor Urimai Iyakkam called on the Honble Minister for School Education, Tamil Development, Information and Publicity",
    summary: "Representatives of the Uzhaippor Urimai Iyakkam called on the Minister for School Education, Tamil Development, Information and Publicity.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826_sedu.JPG"],
    pdfUrls: []
  },
  {
    id: 20260824003,
    dept: ["Revenue Dept"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Honble Minister for Revenue and Disaster Management inaugurated the child care centre and canteen at Ezhilagam, Chennai",
    summary: "The Minister for Revenue and Disaster Management inaugurated the child care centre and canteen at Ezhilagam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826_rev.jpg"],
    pdfUrls: []
  },
  {
    id: 20260824004,
    dept: ["CMO"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Honble Chief Minister announced three free LPG cylinders, withdrawal of the Parandur Airport Project and “Vettri Payanam” scheme as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced three free LPG cylinders, withdrawal of the Parandur Airport Project and “Vettri Payanam” scheme as per rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260824005,
    dept: ["Govt of TN"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Obituary reference and silent tribute in the Tamil Nadu Legislative Assembly to Veteran Actress Sowcar Janaki",
    summary: "Obituary reference and silent tribute in the Tamil Nadu Legislative Assembly to Veteran Actress Sowcar Janaki.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260824006,
    dept: ["Govt of TN"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "From Additional Chief Secretary, Training Department - Free coaching for TNPSC, SSC, IBPS and RRB competitive examinations",
    summary: "From Additional Chief Secretary, Training Department - Free coaching for TNPSC, SSC, IBPS and RRB competitive examinations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826_574.pdf"]
  },
  {
    id: 20260824007,
    dept: ["CMO"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Honble Chief Minister announced the “Vettri Payanam” scheme as part of the “Vettri Thamizhagam” vision scheme as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (24 Aug 2026), the CM announced 'Vettri Payanam', expanding women's free bus travel from 2 Oct (Gandhi Jayanti). Phase 1 adds Express, LSS and Deluxe government buses in cities/towns and ordinary-fare mofussil and hill buses for inter-district trips (previously ordinary buses, up to 40 km). No income or trip limits; transgender persons included; ~₹6,000 crore/year.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190826_TNLA_14.pdf"]
  },
  {
    id: 20260824008,
    dept: ["CMO"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Honble Chief Minister announced the withdrawal of the proposal to establish a new Airport at Parandur as per Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (24 Aug 2026), CM C. Joseph Vijay announced the government is dropping the Parandur airport plan (12 villages, opposed by Ekanapuram and other villagers); alternative sites avoiding farmland and homes are shortlisted, with the final site after a feasibility study. Meanwhile Chennai airport gets a new Terminal-5 (20 million passengers/year) with AAI, taking capacity to 55 million.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826_TNLA_13.pdf"]
  },
  {
    id: 20260824009,
    dept: ["CMO"],
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    title: "Honble Chief Minister announced provision of free LPG cylinder to every family under the Vettri Thamizhagam scheme as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (24 Aug 2026), the CM announced, as a first phase, 'Annapoorani Super Six': women family heads get three free LPG cylinders a year, with the cost credited to bank accounts after delivery. ~1,30,16,104 families benefit—those with annual income up to ₹2.5 lakh, economically backward, small/marginal farmer and differently-abled families. Starts Pongal (January); ~₹4,000 crore/year.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240826_TNLA_12.pdf"]
  },
  {
    id: 20260825001,
    dept: ["CMO"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "Director General of the Indian Coast Guard called on the Honble Chief Minister",
    summary: "Director General of the Indian Coast Guard called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260825002,
    dept: ["CMO"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "Parandur Greenfield Airport Project protest committee representatives and farmers called on the Honble Chief Minister and expressed gratitude for withdrawing the proposed Airport Project",
    summary: "Parandur Greenfield Airport Project protest committee representatives and farmers called on the Chief Minister and expressed gratitude for withdrawing the proposed Airport Project.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260825003,
    dept: ["Govt of TN"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "Special eKYC camp to be conducted at all fair price shops in Tamil Nadu on 29th August 2026",
    summary: "Special eKYC camp to be conducted at all fair price shops in Tamil Nadu on 29th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826_579.pdf"]
  },
  {
    id: 20260825004,
    dept: ["Govt of TN"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "Honble Ministers to pay floral tributes to the portrait of Thiru. V. Kalyanasundaranar on his 143rd birth anniversary on 26th August 2026",
    summary: "The Ministers to pay floral tributes to the portrait of Thiru. V. Kalyanasundaranar on his 143rd birth anniversary on 26th August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826_578.pdf"]
  },
  {
    id: 20260825005,
    dept: ["Govt of TN"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "From Inspector General of Registration - Additional advance booking slots allocated at all sub-registrar offices for avani avittam and full moon day in avani month",
    summary: "From Inspector General of Registration - Additional advance booking slots allocated at all sub-registrar offices for avani avittam and full moon day in avani month.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826_577.pdf"]
  },
  {
    id: 20260825006,
    dept: ["CMO"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "Honble Chief Minister flagged off 250 new buses for Metropolitan Transport Corporation and Tamil Nadu State Transport Corporations",
    summary: "The Chief Minister flagged off 250 new buses for Metropolitan Transport Corporation and Tamil Nadu State Transport Corporations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826h.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826i.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826_576.pdf"]
  },
  {
    id: 20260825007,
    dept: ["CMO"],
    date: "August 25, 2026",
    dateValue: "2026-08-25",
    title: "Social media post of Honble Chief Minister on the birth anniversary of Captain Vijayakanth, President of DMDK",
    summary: "Social media post of the Chief Minister on the birth anniversary of Captain Vijayakanth, President of DMDK.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250826_575.pdf"]
  },
  {
    id: 20260826001,
    dept: ["School Education Dept"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity paid floral tribute to Thiru. V. Kalyanasundaranar on his 143rd birth anniversary",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity paid floral tribute to Thiru. V. Kalyanasundaranar on his 143rd birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_sedu2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260826002,
    dept: ["CMO"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Social media post of Honble Chief Minister on the measures taken to rescue Tamil Nadu residents stranded in sudden floods in Nepal",
    summary: "Social media post of the Chief Minister on the measures taken to rescue Tamil Nadu residents stranded in sudden floods in Nepal.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_584.pdf"]
  },
  {
    id: 20260826003,
    dept: ["Water Resources Dept"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Statement of the Honble Minister for Rural Development and Water Resources on the release of water from Mettur Dam",
    summary: "Statement of the Minister for Rural Development and Water Resources on the release of water from Mettur Dam.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_583.pdf"]
  },
  {
    id: 20260826004,
    dept: ["Govt of TN"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Chief Election Commissioner to address students and interact with BLOs at the Regional Conference on Electoral Literacy Clubs (ELC) and ECINET in Chennai on 27th August 2026 - English Version",
    summary: "Chief Election Commissioner to address students and interact with BLOs at the Regional Conference on Electoral Literacy Clubs (ELC) and ECINET in Chennai on 27th August 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_e_582.pdf"]
  },
  {
    id: 20260826005,
    dept: ["Govt of TN"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Chief Election Commissioner to address students and interact with BLOs at the Regional Conference on Electoral Literacy Clubs (ELC) and ECINET in Chennai on 27th August 2026 - Tamil Version",
    summary: "Chief Election Commissioner to address students and interact with BLOs at the Regional Conference on Electoral Literacy Clubs (ELC) and ECINET in Chennai on 27th August 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_t_582.pdf"]
  },
  {
    id: 20260826006,
    dept: ["CMO"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Greetings message from Honble Chief Minister on the occasion of Onam",
    summary: "Greetings message from the Chief Minister on the occasion of Onam.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_581.pdf"]
  },
  {
    id: 20260826007,
    dept: ["CMO"],
    date: "August 26, 2026",
    dateValue: "2026-08-26",
    title: "Greetings message from the Honble Chief Minister on the occasion of Milad-un-Nabi",
    summary: "Greetings message from the Chief Minister on the occasion of Milad-un-Nabi.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260826_580.pdf"]
  },
  {
    id: 20260827001,
    dept: ["Govt of TN"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Minister for Social Welfare and Women Empowerment chaired a review meeting on various welfare schemes for women, children, senior citizens and transgender persons",
    summary: "The Minister for Social Welfare and Women Empowerment chaired a review meeting on various welfare schemes for women, children, senior citizens and transgender persons.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_swwe.jpg"],
    pdfUrls: []
  },
  {
    id: 20260827002,
    dept: ["CMO"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Chief Minister presented appointment orders to candidates selec ted for various posts through TNPSC in the Human Resources Management Department",
    summary: "The Chief Minister presented appointment orders to candidates selec ted for various posts through TNPSC in the Human Resources Management Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260827003,
    dept: ["CMO"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Chief Minister inaugurated the World’s First Pinhole Pupilloplasty Centre and interacted with a Patient after Pinhole Pupilloplasty Surgery",
    summary: "The Chief Minister inaugurated the World’s First Pinhole Pupilloplasty Centre and interacted with a Patient after Pinhole Pupilloplasty Surgery.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826b.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260827004,
    dept: ["Revenue Dept"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Revenue Augmentation Committee held consultative meeting with trade and industry associations, public finance experts and the public in Chennai - Tamil Version",
    summary: "Revenue Augmentation Committee held consultative meeting with trade and industry associations, public finance experts and the public in Chennai - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_t_594.pdf"]
  },
  {
    id: 20260827005,
    dept: ["Revenue Dept"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Revenue Augmentation Committee held consultative meeting with trade and industry associations, public finance experts and the public in Chennai - English Version",
    summary: "Revenue Augmentation Committee held consultative meeting with trade and industry associations, public finance experts and the public in Chennai - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_e_594.pdf"]
  },
  {
    id: 20260827006,
    dept: ["Govt of TN"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Tamil Nadu recognised as a winner state under the PMFME scheme at the Conclave",
    summary: "Tamil Nadu recognised as a winner state under the PMFME scheme at the Conclave.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_msme.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_593.pdf"]
  },
  {
    id: 20260827007,
    dept: ["Govt of TN"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Chief Election Commissioner addressed students and interacted with booth level officers at the Chennai Regional Conference - English Version",
    summary: "Chief Election Commissioner addressed students and interacted with booth level officers at the Chennai Regional Conference - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_e_592.pdf"]
  },
  {
    id: 20260827008,
    dept: ["Govt of TN"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Chief Election Commissioner addressed students and interacted with booth level officers at the Chennai Regional Conference - Tamil Version",
    summary: "Chief Election Commissioner addressed students and interacted with booth level officers at the Chennai Regional Conference - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_t_592.pdf"]
  },
  {
    id: 20260827009,
    dept: ["School Education Dept"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Minister for Higher Education announced extension of online application registration for M.Ed. admissions in Government Colleges of Education",
    summary: "The Minister for Higher Education announced extension of online application registration for M.Ed. admissions in Government Colleges of Education.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_590.pdf"]
  },
  {
    id: 20260827010,
    dept: ["CMO"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Chief Minister chaired a meeting on measures to rescue Tamil Nadu tourists stranded in Nepal due to sudden floods",
    summary: "The Chief Minister chaired a meeting on measures to rescue Tamil Nadu tourists stranded in Nepal due to sudden floods.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_589.pdf"]
  },
  {
    id: 20260827011,
    dept: ["Govt of TN"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Registration Department introduced presenceless online registration of MODT and mortgage documents under the Anywhere Registration Scheme",
    summary: "Registration Department introduced presenceless online registration of MODT and mortgage documents under the Anywhere Registration Scheme.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_588.pdf"]
  },
  {
    id: 20260827012,
    dept: ["CMO"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Chief Minister presented the Sarvottam Jeevan Raksha Padak to the wife of late Headmaster P.S. Gaurishankar Raja of Krishnagiri District",
    summary: "The Chief Minister presented the Sarvottam Jeevan Raksha Padak to the wife of late Headmaster P.S. Gaurishankar Raja of Krishnagiri District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826h.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_587.pdf"]
  },
  {
    id: 20260827013,
    dept: ["CMO"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Chief Minister presented the Nammalvar Award for best organic farmer for 2025–2026 to three farmers",
    summary: "The Chief Minister presented the Nammalvar Award for best organic farmer for 2025–2026 to three farmers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826g.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_586.pdf"]
  },
  {
    id: 20260827014,
    dept: ["CMO"],
    date: "August 27, 2026",
    dateValue: "2026-08-27",
    title: "Honble Chief Minister inaugurated new buildings for the Police, Fire and Rescue Services Departments",
    summary: "The Chief Minister inaugurated new buildings for the Police, Fire and Rescue Services Departments.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826f.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270826_585.pdf"]
  },
  {
    id: 20260828001,
    dept: ["Govt of TN"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Honble Ministers met the Union Foreign Secretary and discussed rescue operations for Tamil Nadu Tourists stranded in Nepal",
    summary: "The Ministers met the Union Foreign Secretary and discussed rescue operations for Tamil Nadu Tourists stranded in Nepal.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_sedu3.jpg"],
    pdfUrls: []
  },
  {
    id: 20260828002,
    dept: ["Govt of TN"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Honble Ministers received 21 Tamil Nadu tourists rescued from Nepal and visited the control room at the Union Ministry of External Affairs in New Delhi",
    summary: "The Ministers received 21 Tamil Nadu tourists rescued from Nepal and visited the control room at the Union Ministry of External Affairs in New Delhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_sedu2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260828003,
    dept: ["Govt of TN"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "From the Inspector General of Registration – Additional booking slots allocated at all sub-registrar offices for the auspicious day on 31st August 2026",
    summary: "From the Inspector General of Registration – Additional booking slots allocated at all sub-registrar offices for the auspicious day on 31st August 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_600.pdf"]
  },
  {
    id: 20260828004,
    dept: ["Govt of TN"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Honble Minister for Handlooms, Textiles and Khadi visited the renovated and air-conditioned khadi craft showroom at Chennai Illam",
    summary: "The Minister for Handlooms, Textiles and Khadi visited the renovated and air-conditioned khadi craft showroom at Chennai Illam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_hhtk.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_599.pdf"]
  },
  {
    id: 20260828005,
    dept: ["Tamil Development & Info Dept"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Tamil Development Department extended the last date for applications under the Best Book Award Scheme to 5th October 2026",
    summary: "Tamil Development Department extended the last date for applications under the Best Book Award Scheme to 5th October 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_598.pdf"]
  },
  {
    id: 20260828006,
    dept: ["Govt of TN"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 1st September 2026 – English Version",
    summary: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 1st September 2026 – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_e_597.pdf"]
  },
  {
    id: 20260828007,
    dept: ["Govt of TN"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 1st September 2026 – Tamil Version",
    summary: "Government of Tamil Nadu announced auction of State Government securities to be conducted by the RBI on 1st September 2026 – Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_t_597.pdf"]
  },
  {
    id: 20260828008,
    dept: ["CMO"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Honble Chief Minister visited puzhal central prison and reviewed basic facilities for Prisoners",
    summary: "The Chief Minister visited puzhal central prison and reviewed basic facilities for Prisoners.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826e.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_596.pdf"]
  },
  {
    id: 20260828009,
    dept: ["CMO"],
    date: "August 28, 2026",
    dateValue: "2026-08-28",
    title: "Social media post of Honble Chief Minister congratulating Grandmaster Praggnanandhaa on winning the Grand Chess Tour 2026 Championship",
    summary: "Social media post of the Chief Minister congratulating Grandmaster Praggnanandhaa on winning the Grand Chess Tour 2026 Championship.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280826_595.pdf"]
  },
  {
    id: 20260829001,
    dept: ["Govt of TN"],
    date: "August 29, 2026",
    dateValue: "2026-08-29",
    title: "Honble Minister for Handlooms, Textiles and Khadi received the Honble Vice President of India in Erode District",
    summary: "The Minister for Handlooms, Textiles and Khadi received the Vice President of India in Erode District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290826_hhtk.jpg"],
    pdfUrls: []
  },
  {
    id: 20260829002,
    dept: ["Govt of TN"],
    date: "August 29, 2026",
    dateValue: "2026-08-29",
    title: "Honble Minister for Backward Classes Welfare received the Honble Vice President of India at Coimbatore International Airport",
    summary: "The Minister for Backward Classes Welfare received the Vice President of India at Coimbatore International Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290826_bcmbc.jpg"],
    pdfUrls: []
  },
  {
    id: 20260829003,
    dept: ["Water Resources Dept"],
    date: "August 29, 2026",
    dateValue: "2026-08-29",
    title: "Statement of the Secretary to Government, Water Resources Department on the release of water from the Amaravathi Dam for Tiruppur and Karur districts",
    summary: "Statement of the Secretary to Government, Water Resources Department on the release of water from the Amaravathi Dam for Tiruppur and Karur districts.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290826_602.pdf"]
  },
  {
    id: 20260829004,
    dept: ["CMO"],
    date: "August 29, 2026",
    dateValue: "2026-08-29",
    title: "Social media post of the Honble Chief Minister on the occasion of National Sports Day",
    summary: "Social media post of the Chief Minister on the occasion of National Sports Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290826_601.pdf"]
  },
  {
    id: 20260830001,
    dept: ["CMO"],
    date: "August 30, 2026",
    dateValue: "2026-08-30",
    title: "Condolences and financial assistance of the Honble Chief Minister to the families of those who lost their lives and those injured in a vehicle accident on the Kollapatti–Puthur Road in Vedasandur Taluk, Dindigul District",
    summary: "Condolences and financial assistance of the Chief Minister to the families of those who lost their lives and those injured in a vehicle accident on the Kollapatti–Puthur Road in Vedasandur Taluk, Dindigul District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300826_603.pdf"]
  },
  {
    id: 20260831001,
    dept: ["CMO"],
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    title: "Members of the Parliamentary Standing Committee on Housing and Urban Affairs called on the Honble Chief Minister",
    summary: "Members of the Parliamentary Standing Committee on Housing and Urban Affairs called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310826b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260831002,
    dept: ["CMO"],
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    title: "Honble Chief Minister announced major initiatives on milk procurement, power infrastructure, semiconductor, digital finance and logistics as per rule 110",
    summary: "The Chief Minister announced major initiatives on milk procurement, power infrastructure, semiconductor, digital finance and logistics as per rule 110.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310826a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260831003,
    dept: ["Govt of TN"],
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    title: "Tamil Nadu Government nodal officers camp in Kathmandu to assist Tamil Nadu Tourists affected by the sudden floods in Nepal",
    summary: "Tamil Nadu Government nodal officers camp in Kathmandu to assist Tamil Nadu Tourists affected by the sudden floods in Nepal.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310826_604.pdf"]
  },
  {
    id: 20260831004,
    dept: ["CMO"],
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    title: "Honble Chief Minister announced new semiconductor, digital finance and logistics hubs as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (31 Aug 2026), the CM announced a ₹175 crore SIPCOT Semiconductor & Electronics Manufacturing Park with R&D facilities at Mathuramangalam, Kancheepuram district (expected ~₹2,000 crore investment, ~5,000 direct/indirect jobs); a ₹400 crore Coimbatore FinTech Hub by TIDCO via public-private partnership; and a TIDCO Multi-Modal Logistics Hub in the Tiruchirappalli region after a study and project report.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310826_TNLA_17.pdf"]
  },
  {
    id: 20260831005,
    dept: ["CMO"],
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    title: "Honble Chief Minister announced new power infrastructure initiatives as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (31 Aug 2026), the CM announced a ₹33,066 crore Tamil Nadu Transmission Improvement Scheme (196 new substations, 15,000 km of new lines); a ₹20,800 crore, 1,600 MW (2×800 MW) supercritical thermal power station at Thoothukudi under PPP, phasing out five 210 MW units; and ₹1,762 crore of Chennai distribution upgrades including 36 new 33/11 kV substations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310826_TNLA_16.pdf"]
  },
  {
    id: 20260831006,
    dept: ["CMO"],
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    title: "Honble Chief Minister announced increase in milk procurement price for the benefit of milk producers as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced increase in milk procurement price for the benefit of milk producers as per rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr310826_TNLA_15.pdf"]
  },
  {
    id: 20260901001,
    dept: ["Govt of TN"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Minister for Agriculture - Farmers Welfare attended a meeting on release of funds to states under RKVY and Agriculture Development Schemes",
    summary: "The Minister for Agriculture - Farmers Welfare attended a meeting on release of funds to states under RKVY and Agriculture Development Schemes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926_agri.JPG"],
    pdfUrls: []
  },
  {
    id: 20260901002,
    dept: ["Govt of TN"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Minister for Human Resources Management welcomed Tamil Nadu tourists rescued from the disaster in Nepal at Chennai Airport",
    summary: "The Minister for Human Resources Management welcomed Tamil Nadu tourists rescued from the disaster in Nepal at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926_hrm.JPG"],
    pdfUrls: []
  },
  {
    id: 20260901003,
    dept: ["CMO"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Chief Minister visited a farmer’s residence, interacted with his family and elderly people during his visit to Salem district",
    summary: "The Chief Minister visited a farmer’s residence, interacted with his family and elderly people during his visit to Salem district.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926j.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926k.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926l.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926m.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926n.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926o.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926p.jpg"],
    pdfUrls: []
  },
  {
    id: 20260901004,
    dept: ["CMO"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Chief Minister inspected the Mettur Dam power station control room and reviewed Its operations",
    summary: "The Chief Minister inspected the Mettur Dam power station control room and reviewed Its operations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926h.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926i.jpg"],
    pdfUrls: []
  },
  {
    id: 20260901005,
    dept: ["PWD"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Minister for Public Works and Sports Development presented financial assistance to Acrobatic Gymnastics Junior World Championship participants",
    summary: "The Minister for Public Works and Sports Development presented financial assistance to Acrobatic Gymnastics Junior World Championship participants.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926_pwsd.jpg"],
    pdfUrls: []
  },
  {
    id: 20260901006,
    dept: ["CMO"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Chief Minister received an enthusiastic public welcome during his visit to Salem District to release water from Mettur Dam",
    summary: "The Chief Minister received an enthusiastic public welcome during his visit to Salem District to release water from Mettur Dam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260901007,
    dept: ["CMO"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Honble Chief Minister released water from Mettur Dam for samba cultivation and drinking water needs in the Cauvery Delta, and interacted with farmers",
    summary: "The Chief Minister released water from Mettur Dam for samba cultivation and drinking water needs in the Cauvery Delta, and interacted with farmers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926f.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926_606.pdf"]
  },
  {
    id: 20260901008,
    dept: ["CMO"],
    date: "September 1, 2026",
    dateValue: "2026-09-01",
    title: "Social media post of Honble Chief Minister on the birth anniversary of Freedom Fighter Maaveeran Puli Thevan",
    summary: "Social media post of the Chief Minister on the birth anniversary of Freedom Fighter Maaveeran Puli Thevan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr010926_605.pdf"]
  },
  {
    id: 20260902001,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "The British Acting Consul General for Tamil Nadu, Kerala and Puducherry called on the Honble Chief Minister",
    summary: "The British Acting Consul General for Tamil Nadu, Kerala and Puducherry called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260902002,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Thiru Takahashi Muneo, Consul General of Japan in Chennai, called on the Honble Chief Minister",
    summary: "Thiru Takahashi Muneo, Consul General of Japan in Chennai, called on the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260902003,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Honble Chief Minister announced new initiatives, digital vehicle documents and withdrawal of cases as per rule 110",
    summary: "The Chief Minister announced new initiatives, digital vehicle documents and withdrawal of cases as per rule 110.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260902004,
    dept: ["Health Dept"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Directorate of Indian Medicine and Homoeopathy – Extended Last Date for Online Applications for Admission to M.D. (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 – Tamil Version",
    summary: "Directorate of Indian Medicine and Homoeopathy – Extended Last Date for Online Applications for Admission to M.D. (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 – Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_t_608.pdf"]
  },
  {
    id: 20260902005,
    dept: ["Health Dept"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Directorate of Indian Medicine and Homoeopathy – Extended Last Date for Online Applications for Admission to M.D. (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 – English Version",
    summary: "Directorate of Indian Medicine and Homoeopathy – Extended Last Date for Online Applications for Admission to M.D. (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_e_608.pdf"]
  },
  {
    id: 20260902006,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "CB-CID Tamil Nadu took action against AI-Generated deepfake scam video impersonating the Honble Chief Minister - Tamil Version",
    summary: "CB-CID Tamil Nadu took action against AI-Generated deepfake scam video impersonating the Chief Minister - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_t_607.pdf"]
  },
  {
    id: 20260902007,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "CB-CID Tamil Nadu took action against AI-Generated deepfake scam video impersonating the Honble Chief Minister - English Version",
    summary: "CB-CID Tamil Nadu took action against AI-Generated deepfake scam video impersonating the Chief Minister - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_e_607.pdf"]
  },
  {
    id: 20260902008,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Honble Chief Minister announced withdrawal of cases against Farmers and Teachers as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced withdrawal of cases against Farmers and Teachers as per rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_TNLA_20.pdf"]
  },
  {
    id: 20260902009,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Honble Chief Minister announced digital download facility for driving licence and vehicle registration certificate as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced digital download facility for driving licence and vehicle registration certificate as per rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_TNLA_19.pdf"]
  },
  {
    id: 20260902010,
    dept: ["CMO"],
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    title: "Honble Chief Minister announced new initiatives for the Municipal Administration and Water Supply Department as per rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced new initiatives for the Municipal Administration and Water Supply Department as per rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr020926_TNLA_18.pdf"]
  },
  {
    id: 20260903001,
    dept: ["Govt of TN"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "A consultation meeting was held at the Secretariat in the presence of the Honble Minister for Finance, Planning and Development and the Honble Minister for Commercial Taxes and Registration, ahead of the 57th meeting of the Goods and Services Tax Council",
    summary: "A consultation meeting was held at the Secretariat in the presence of the Minister for Finance, Planning and Development and the Minister for Commercial Taxes and Registration, ahead of the 57th meeting of the Goods and Services Tax Council.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_e.jpg"],
    pdfUrls: []
  },
  {
    id: 20260903002,
    dept: ["CMO"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Government Resolution moved by the Honble Chief Minister in the Tamil Nadu Legislative Assembly urging the Union Government to recognize Tamil as the primary court language of the Madras High Court",
    summary: "On 3 Sep 2026 CM C. Joseph Vijay moved a government resolution in the Assembly urging the Union Government to recognise Tamil as the primary court language of the Madras High Court, create a framework for issuing all judgments, decrees and orders in Tamil, and act immediately on the Governor's proposals under Article 348(2) and Section 7 of the Official Languages Act, 1963.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260903003,
    dept: ["CMO"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Honble Chief Minister announced the establishment of a world-class “Tamil Nadu Olympic City” in Chennai, a world-class “Motor Sports City” in Tamil Nadu, and a new building complex comprising the Legislative Assembly and Secretariat with modern facilities in Chennai under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "On 3 Sep 2026, under Rule 110, CM C. Joseph Vijay announced a world-class 'Tamil Nadu Olympic City' in Chennai, a world-class 'Motor Sports City' in Tamil Nadu, and a new building complex housing the Legislative Assembly and Secretariat with modern facilities in Chennai. No costs, sites or timelines are given.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260903004,
    dept: ["Govt of TN"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Tamil Nadu Pollution Control Board – Instructions to unauthorized textile processing units - English Version",
    summary: "Tamil Nadu Pollution Control Board – Instructions to unauthorized textile processing units - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_e_616.pdf"]
  },
  {
    id: 20260903005,
    dept: ["Govt of TN"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Tamil Nadu Pollution Control Board – Instructions to unauthorized textile processing units - Tamil Version",
    summary: "Tamil Nadu Pollution Control Board – Instructions to unauthorized textile processing units - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_t_616.pdf"]
  },
  {
    id: 20260903006,
    dept: ["Tamil Development & Info Dept"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Tamil Development Department – Speech, poetry and tamil oli poetry recitation competitions for school students 2026",
    summary: "Tamil Development Department – Speech, poetry and tamil oli poetry recitation competitions for school students 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_615.pdf"]
  },
  {
    id: 20260903007,
    dept: ["CMO"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Solatium and financial assistance from the Chief Minister’s Public Relief Fund to the families of the deceased and injured in the Virudhunagar explosives factory explosions",
    summary: "Solatium and financial assistance from the Chief Minister’s Public Relief Fund to the families of the deceased and injured in the Virudhunagar explosives factory explosions.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_614.pdf"]
  },
  {
    id: 20260903008,
    dept: ["School Education Dept"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Minorities Welfare Department – Educational assistance for muslim students pursuing postgraduate studies abroad 2026–2027",
    summary: "Minorities Welfare Department – Educational assistance for muslim students pursuing postgraduate studies abroad 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_613.pdf"]
  },
  {
    id: 20260903009,
    dept: ["Co-operation Dept"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Cooperation Department – Public distribution system commodities to be distributed at doorsteps for senior citizens and persons with disabilities on 5th, 7th and 8th September",
    summary: "Cooperation Department – Public distribution system commodities to be distributed at doorsteps for senior citizens and persons with disabilities on 5th, 7th and 8th September.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_612.pdf"]
  },
  {
    id: 20260903010,
    dept: ["Govt of TN"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Tamil Nadu Government arranges DNA testing through Forensic Science Laboratories to facilitate identification of persons missing in Nepal floods",
    summary: "Tamil Nadu Government arranges DNA testing through Forensic Science Laboratories to facilitate identification of persons missing in Nepal floods.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_611.pdf"]
  },
  {
    id: 20260903011,
    dept: ["Labour Dept"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "From the Director, Department of Employment and Training",
    summary: "From the Director, Department of Employment and Training.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_610.pdf"]
  },
  {
    id: 20260903012,
    dept: ["Food and Civil Supplies Dept"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Honble Minister for Food and Civil Supplies and Honble Minister for Cooperation inaugurated the scheme for selling onions at ₹35 per kg to family cardholders at the Fair Price Shop of the Triplicane Urban Cooperative Society in Alwarpet, Chennai, to control the rise in onion prices",
    summary: "The Minister for Food and Civil Supplies and the Minister for Cooperation inaugurated the scheme for selling onions at ₹35 per kg to family cardholders at the Fair Price Shop of the Triplicane Urban Cooperative Society in Alwarpet, Chennai, to control the rise in onion prices.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_cfcpa.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_cfcpb.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_cfcpc.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_cfcpd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_609.pdf"]
  },
  {
    id: 20260903013,
    dept: ["CMO"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Honble Chief Minister announced the establishment of a new building complex comprising the Legislative Assembly and Secretariat with modern facilities in Chennai under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced the establishment of a new building complex comprising the Legislative Assembly and Secretariat with modern facilities in Chennai under Rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_TNLA_23.pdf"]
  },
  {
    id: 20260903014,
    dept: ["CMO"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Honble Chief Minister announced the establishment of a world-class “Motor Sports City” in Tamil Nadu under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "The Chief Minister announced the establishment of a world-class “Motor Sports City” in Tamil Nadu under Rule 110 in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_TNLA_22.pdf"]
  },
  {
    id: 20260903015,
    dept: ["CMO"],
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    title: "Honble Chief Minister announced the establishment of a world-class Tamil Nadu Olympic City in Chennai under Rule 110 in the Tamil Nadu Legislative Assembly",
    summary: "Under Rule 110 (3 Sep 2026), CM C. Joseph Vijay announced a world-class 'Tamil Nadu Olympic City' in Chennai, by the Sports Development Authority of Tamil Nadu: an Olympic-standard integrated complex with stadia, modern equipment, a High Performance Training Centre, sports science and sports medicine centres and athlete/coach accommodation, to host national and international events. No cost, site or timeline stated.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr030926_TNLA_21.pdf"]
  },
  {
    id: 20260904001,
    dept: ["Govt of TN"],
    date: "September 4, 2026",
    dateValue: "2026-09-04",
    title: "Honble Ministers held discussions with Greater Chennai Corporation sanitary workers on their demands",
    summary: "The Ministers held discussions with Greater Chennai Corporation sanitary workers on their demands.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040926_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260904002,
    dept: ["Govt of TN"],
    date: "September 4, 2026",
    dateValue: "2026-09-04",
    title: "Chief Secretary to Government, Public and Rehabilitation Department – Applications invited for the Vaikom Award 2026",
    summary: "Chief Secretary to Government, Public and Rehabilitation Department – Applications invited for the Vaikom Award 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040926_619.pdf"]
  },
  {
    id: 20260904003,
    dept: ["CMO"],
    date: "September 4, 2026",
    dateValue: "2026-09-04",
    title: "Solatium and financial assistance from the Chief Minister’s Public Relief Fund to the families of the deceased in the road accident at Konnaiyar Village, Namakkal District",
    summary: "Solatium and financial assistance from the Chief Minister’s Public Relief Fund to the families of the deceased in the road accident at Konnaiyar Village, Namakkal District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040926_618.pdf"]
  },
  {
    id: 20260904004,
    dept: ["CMO"],
    date: "September 4, 2026",
    dateValue: "2026-09-04",
    title: "Social media post of the Honble Chief Minister on the occasion of Krishna Jayanthi",
    summary: "Social media post of the Chief Minister on the occasion of Krishna Jayanthi.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr040926_617.pdf"]
  },
  {
    id: 20260905001,
    dept: ["School Education Dept"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity presented Dr. Radhakrishnan Awards to 396 teachers on Teachers’ Day",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity presented Dr. Radhakrishnan Awards to 396 teachers on Teachers’ Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_sedu2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260905002,
    dept: ["School Education Dept"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Hon’ble Minister for School Education, Tamil Development, Information and Publicity received the Honble Vice President of India at Chennai Airport",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity received the Vice President of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_sedu.jpg"],
    pdfUrls: []
  },
  {
    id: 20260905003,
    dept: ["CMO"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Solatium and financial assistance from the Chief Minister’s Public Relief Fund to the family of the deceased in the private explosives factory in Virudhunagar District",
    summary: "Solatium and financial assistance from the Chief Minister’s Public Relief Fund to the family of the deceased in the private explosives factory in Virudhunagar District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_626.pdf"]
  },
  {
    id: 20260905004,
    dept: ["CMO"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Solatium from the Chief Minister’s Public Relief Fund to the families of the eight students from Dindigul District who lost their lives in a road accident in Kerala",
    summary: "Solatium from the Chief Minister’s Public Relief Fund to the families of the eight students from Dindigul District who lost their lives in a road accident in Kerala.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_625.pdf"]
  },
  {
    id: 20260905005,
    dept: ["Govt of TN"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Guidelines for immersion of Lord Vinayagar idols in notified water bodies - Tamil Version",
    summary: "Guidelines for immersion of Lord Vinayagar idols in notified water bodies - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_t_624.pdf"]
  },
  {
    id: 20260905006,
    dept: ["Govt of TN"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Guidelines for immersion of Lord Vinayagar idols in notified water bodies - English Version",
    summary: "Guidelines for immersion of Lord Vinayagar idols in notified water bodies - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_e_624.pdf"]
  },
  {
    id: 20260905007,
    dept: ["Govt of TN"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Chief Secretary inspected the northeast monsoon preparedness works in Adyar, Perungudi and Sholinganallur Zones",
    summary: "Chief Secretary inspected the northeast monsoon preparedness works in Adyar, Perungudi and Sholinganallur Zones.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_cs1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_cs2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_cs3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_cs4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_cs5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_623.pdf"]
  },
  {
    id: 20260905008,
    dept: ["Govt of TN"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Honble Ministers paid floral tributes to V.O. Chidambaranar on his birth anniversary",
    summary: "The Ministers paid floral tributes to V.O. Chidambaranar on his birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_sedu3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_sedu4.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_622.pdf"]
  },
  {
    id: 20260905009,
    dept: ["CMO"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Social media post of the Honble Chief Minister on the birth anniversary of Kappalottiya Thamizhan V.O. Chidambaranar",
    summary: "Social media post of the Chief Minister on the birth anniversary of Kappalottiya Thamizhan V.O. Chidambaranar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_621.pdf"]
  },
  {
    id: 20260905010,
    dept: ["CMO"],
    date: "September 5, 2026",
    dateValue: "2026-09-05",
    title: "Social media post of the Honble Chief Minister on the occasion of Teachers’ Day",
    summary: "Social media post of the Chief Minister on the occasion of Teachers’ Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr050926_620.pdf"]
  },
  {
    id: 20260906001,
    dept: ["CMO"],
    date: "September 6, 2026",
    dateValue: "2026-09-06",
    title: "Social media post of the Honble Chief Minister on the occasion of Police Day",
    summary: "Social media post of the Chief Minister on the occasion of Police Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr060926_627.pdf"]
  },
  {
    id: 20260907001,
    dept: ["Food and Civil Supplies Dept"],
    date: "September 7, 2026",
    dateValue: "2026-09-07",
    title: "Honble Minister for Food and Civil Supplies chaired the 518th board meeting of the Tamil Nadu Civil Supplies Corporation",
    summary: "The Minister for Food and Civil Supplies chaired the 518th board meeting of the Tamil Nadu Civil Supplies Corporation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070926_fcs.jpg"],
    pdfUrls: []
  },
  {
    id: 20260907002,
    dept: ["CMO"],
    date: "September 7, 2026",
    dateValue: "2026-09-07",
    title: "Honble Chief Minister received thanks from Police, Fire and Rescue Services Department Officials and Personnel for New Announcements for 2026–2027",
    summary: "The Chief Minister received thanks from Police, Fire and Rescue Services Department Officials and Personnel for New Announcements for 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070926b.jpg"],
    pdfUrls: []
  },
  {
    id: 20260907003,
    dept: ["CMO"],
    date: "September 7, 2026",
    dateValue: "2026-09-07",
    title: "Honble Chief Minister addressed the Tamil Nadu Legislative Assembly on the 2026–2027 Police, Fire and Rescue Services Department Demands for Grants",
    summary: "The Chief Minister addressed the Tamil Nadu Legislative Assembly on the 2026–2027 Police, Fire and Rescue Services Department Demands for Grants.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070926a.jpg"],
    pdfUrls: []
  },
  {
    id: 20260907004,
    dept: ["School Education Dept"],
    date: "September 7, 2026",
    dateValue: "2026-09-07",
    title: "Honble Minister for Higher Education announced second phase of B.Ed. admissions from 7th to 15th September 2026",
    summary: "The Minister for Higher Education announced second phase of B.Ed. admissions from 7th to 15th September 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr070926_628.pdf"]
  },
  {
    id: 20260908001,
    dept: ["Forests Dept"],
    date: "September 8, 2026",
    dateValue: "2026-09-08",
    title: "Honble Minister for Environment and Climate Change called on the Union Minister of State for Power, New and Renewable Energy in Chennai",
    summary: "The Minister for Environment and Climate Change called on the Union Minister of State for Power, New and Renewable Energy in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080926_env1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr080926_env2.jpg"],
    pdfUrls: []
  },
  {
    id: 20260908002,
    dept: ["Govt of TN"],
    date: "September 8, 2026",
    dateValue: "2026-09-08",
    title: "Tamil Nadu Government to launch two-Year Postgraduate Degree Programme in Theatre Arts at Tamil Nadu Dr. J. Jayalalithaa Music and Fine Arts University, Chennai",
    summary: "Tamil Nadu Government to launch two-Year Postgraduate Degree Programme in Theatre Arts at Tamil Nadu Dr. J. Jayalalithaa Music and Fine Arts University, Chennai.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080926_630.pdf"]
  },
  {
    id: 20260908003,
    dept: ["CMO"],
    date: "September 8, 2026",
    dateValue: "2026-09-08",
    title: "Honble Chief Minister chaired a review meeting on North East Monsoon preparedness measures",
    summary: "On 8 Sep 2026 CM C. Joseph Vijay reviewed North East Monsoon preparedness for Chennai, Kancheepuram, Tiruvallur, Cuddalore, Villupuram and Tiruvannamalai. Senior IAS officers under ministers were assigned to all Greater Chennai Corporation zones; he ordered twice-weekly reviews, desilting and water-hyacinth removal, completion of pending water/sewer/road works, fixing of weak power lines, and readiness of pumps, JCBs, boats, relief centres and community kitchens.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080926a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr080926_629.pdf"]
  },
  {
    id: 20260909001,
    dept: ["School Education Dept"],
    date: "September 9, 2026",
    dateValue: "2026-09-09",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity presented awards to the winners of the State-Level Art competitions for young artists",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity presented awards to the winners of the State-Level Art competitions for young artists.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_sedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_sedu2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_sedu3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_633.pdf"]
  },
  {
    id: 20260909002,
    dept: ["Govt of TN"],
    date: "September 9, 2026",
    dateValue: "2026-09-09",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Mobile Phone Repair and Service - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Mobile Phone Repair and Service - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_e_632.pdf"]
  },
  {
    id: 20260909003,
    dept: ["Govt of TN"],
    date: "September 9, 2026",
    dateValue: "2026-09-09",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Mobile Phone Repair and Service - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-Day Training Programme on Mobile Phone Repair and Service - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_t_632.pdf"]
  },
  {
    id: 20260909004,
    dept: ["CMO"],
    date: "September 9, 2026",
    dateValue: "2026-09-09",
    title: "Honble Minister for Public Works and Sports Development inaugurated the 2026 Chief Minister’s Trophy sports competitions",
    summary: "The Minister for Public Works and Sports Development inaugurated the 2026 Chief Minister’s Trophy sports competitions.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_pwsd.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_pwsd1.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_pwsd2.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_pwsd3.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_pwsd4.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_pwsd5.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_631.pdf"]
  },
  {
    id: 20260909005,
    dept: ["Govt of TN"],
    date: "September 9, 2026",
    dateValue: "2026-09-09",
    title: "Tamil Nadu Legislative Assembly session concluded with a focus on Democracy and Public Welfare",
    summary: "Tamil Nadu Legislative Assembly session concluded with a focus on Democracy and Public Welfare.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr090926_TNLA_24.pdf"]
  },
  {
    id: 20260910001,
    dept: ["CMO"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Honble Chief Minister visited the United Kingdom to facilitate investments in Tamil Nadu",
    summary: "The Chief Minister visited the United Kingdom to facilitate investments in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_641.pdf"],
    highlight: true
  },
  {
    id: 20260910002,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Finance Department – Government of Tamil Nadu Announced Redemption of 7.14 Percent Tamil Nadu SDL, 2026 on 13th October 2026 – English Version",
    summary: "Finance Department – Government of Tamil Nadu Announced Redemption of 7.14 Percent Tamil Nadu SDL, 2026 on 13th October 2026 – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_e_640.pdf"]
  },
  {
    id: 20260910003,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Finance Department – Government of Tamil Nadu Announced Redemption of 7.14 Percent Tamil Nadu SDL, 2026 on 13th October 2026 – Tamil Version",
    summary: "Finance Department – Government of Tamil Nadu Announced Redemption of 7.14 Percent Tamil Nadu SDL, 2026 on 13th October 2026 – Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_t_640.pdf"]
  },
  {
    id: 20260910004,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "From Finance (Ways and Means-II) Department - English Version",
    summary: "From Finance (Ways and Means-II) Department - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_e_639.pdf"]
  },
  {
    id: 20260910005,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "From Finance (Ways and Means-II) Department - Tamil Version",
    summary: "From Finance (Ways and Means-II) Department - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_t_639.pdf"]
  },
  {
    id: 20260910006,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Election Commission of India – Alternative photo identity documents for electors in the 35-Madurantakam (SC) and 101-Dharapuram (SC) Assembly Constituencies - English Version",
    summary: "Election Commission of India – Alternative photo identity documents for electors in the 35-Madurantakam (SC) and 101-Dharapuram (SC) Assembly Constituencies - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_e_638.pdf"]
  },
  {
    id: 20260910007,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Election Commission of India – Alternative photo identity documents for electors in the 35-Madurantakam (SC) and 101-Dharapuram (SC) Assembly Constituencies - Tamil Version",
    summary: "Election Commission of India – Alternative photo identity documents for electors in the 35-Madurantakam (SC) and 101-Dharapuram (SC) Assembly Constituencies - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_t_638.pdf"]
  },
  {
    id: 20260910008,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Special discount at Handloom Weavers’ Cooperative Societies and Co-optex from 15th September 2026 to 31st January 2027 on the occasion of the 117th birth anniversary of Perarignar Anna",
    summary: "Special discount at Handloom Weavers’ Cooperative Societies and Co-optex from 15th September 2026 to 31st January 2027 on the occasion of the 117th birth anniversary of Perarignar Anna.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_637.pdf"]
  },
  {
    id: 20260910009,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Spices and Sweet Ready Mix Value Added Products - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Spices and Sweet Ready Mix Value Added Products - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_e_636.pdf"]
  },
  {
    id: 20260910010,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Spices and Sweet Ready Mix Value Added Products - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on Spices and Sweet Ready Mix Value Added Products - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_t_636.pdf"]
  },
  {
    id: 20260910011,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Tamil Nadu Fine Arts Council – Applications invited from painting and sculpture artists for individual and group art exhibitions",
    summary: "Tamil Nadu Fine Arts Council – Applications invited from painting and sculpture artists for individual and group art exhibitions.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_635.pdf"]
  },
  {
    id: 20260910012,
    dept: ["Govt of TN"],
    date: "September 10, 2026",
    dateValue: "2026-09-10",
    title: "Thoothukudi Shipyard Project advances to detailed feasibility and project preparation with Government Support",
    summary: "Thoothukudi Shipyard Project advances to detailed feasibility and project preparation with Government Support.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_ind.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr100926_634.pdf"]
  },
  {
    id: 20260911001,
    dept: ["Govt of TN"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "Social Justice Department – Expression of interest invited from coaching institutions for competitive examination coaching - Tamil Version",
    summary: "Social Justice Department – Expression of interest invited from coaching institutions for competitive examination coaching - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_t_647.pdf"]
  },
  {
    id: 20260911002,
    dept: ["Govt of TN"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "Social Justice Department – Expression of interest invited from coaching institutions for competitive examination coaching - English Version",
    summary: "Social Justice Department – Expression of interest invited from coaching institutions for competitive examination coaching - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_e_647.pdf"]
  },
  {
    id: 20260911003,
    dept: ["Govt of TN"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "First randomization of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - Tamil Version",
    summary: "First randomization of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_t_646.pdf"]
  },
  {
    id: 20260911004,
    dept: ["Govt of TN"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "First randomization of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - English Version",
    summary: "First randomization of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_e_646.pdf"]
  },
  {
    id: 20260911005,
    dept: ["CMO"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "Condolence message of the Honble Chief Minister on the sad demise of Tamil Scholar and Pattimandram Moderator Professor Solomon Pappaiya",
    summary: "Condolence message of the Chief Minister on the sad demise of Tamil Scholar and Pattimandram Moderator Professor Solomon Pappaiya.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_645.pdf"]
  },
  {
    id: 20260911006,
    dept: ["CMO"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "Social media post of the Honble Chief Minister on the death anniversary of Thiyagi Immanuel Sekaranar",
    summary: "Social media post of the Chief Minister on the death anniversary of Thiyagi Immanuel Sekaranar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_644.pdf"]
  },
  {
    id: 20260911007,
    dept: ["Govt of TN"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "Honble Ministers paid floral tributes to Mahakavi Bharathiyar on the occasion of Mahakavi Day",
    summary: "The Ministers paid floral tributes to Mahakavi Bharathiyar on the occasion of Mahakavi Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_b.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_643.pdf"]
  },
  {
    id: 20260911008,
    dept: ["CMO"],
    date: "September 11, 2026",
    dateValue: "2026-09-11",
    title: "Honble Ministers paid floral tributes to the former Chief Minister of Madras Presidency Dr. P. Subbarayan on his birth anniversary",
    summary: "The Ministers paid floral tributes to the former Chief Minister of Madras Presidency Dr. P. Subbarayan on his birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_a.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr110926_642.pdf"]
  },
  {
    id: 20260912001,
    dept: ["CMO"],
    date: "September 12, 2026",
    dateValue: "2026-09-12",
    title: "Honble Chief Minister visited Silverstone Motor Racing Circuit, inspected its infrastructure and flagged off the 2026 Michelin Le Mans Cup Car Race",
    summary: "The Chief Minister visited Silverstone Motor Racing Circuit, inspected its infrastructure and flagged off the 2026 Michelin Le Mans Cup Car Race.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120926a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120926_652.pdf"]
  },
  {
    id: 20260912002,
    dept: ["Energy Dept"],
    date: "September 12, 2026",
    dateValue: "2026-09-12",
    title: "Tamil Nadu Electricity Board procured additional 2,000 MW of power to meet increased demand and ensure uninterrupted power supply",
    summary: "Tamil Nadu Electricity Board procured additional 2,000 MW of power to meet increased demand and ensure uninterrupted power supply.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120926_651.pdf"]
  },
  {
    id: 20260912003,
    dept: ["Govt of TN"],
    date: "September 12, 2026",
    dateValue: "2026-09-12",
    title: "Honble Minister for Transport chaired a review meeting on preparatory measures for the consecutive holidays ahead of Vinayagar Chaturthi",
    summary: "The Minister for Transport chaired a review meeting on preparatory measures for the consecutive holidays ahead of Vinayagar Chaturthi.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120926_650.pdf"]
  },
  {
    id: 20260912004,
    dept: ["Govt of TN"],
    date: "September 12, 2026",
    dateValue: "2026-09-12",
    title: "Tamil Nadu Government – Social security pensions to be disbursed to beneficiaries from 14th September 2026",
    summary: "Tamil Nadu Government – Social security pensions to be disbursed to beneficiaries from 14th September 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120926_649.pdf"]
  },
  {
    id: 20260912005,
    dept: ["Govt of TN"],
    date: "September 12, 2026",
    dateValue: "2026-09-12",
    title: "Tamil Nadu Government – State honours for the final journey of late Tamil Scholar Professor Solomon Pappaiya",
    summary: "Tamil Nadu Government – State honours for the final journey of late Tamil Scholar Professor Solomon Pappaiya.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr120926_648.pdf"]
  },
  {
    id: 20260913001,
    dept: ["Govt of TN"],
    date: "September 13, 2026",
    dateValue: "2026-09-13",
    title: "Special transport arrangements made for the convenience of the public returning to Chennai after Vinayagar Chaturthi and consecutive holidays",
    summary: "Special transport arrangements made for the convenience of the public returning to Chennai after Vinayagar Chaturthi and consecutive holidays.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130926_656.pdf"]
  },
  {
    id: 20260913002,
    dept: ["Food and Civil Supplies Dept"],
    date: "September 13, 2026",
    dateValue: "2026-09-13",
    title: "Tamil Nadu Civil Supplies Corporation procured 42,082 metric tonnes of paddy in KMS 2026–2027 at enhanced procurement prices",
    summary: "Tamil Nadu Civil Supplies Corporation procured 42,082 metric tonnes of paddy in KMS 2026–2027 at enhanced procurement prices.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130926_655.pdf"]
  },
  {
    id: 20260913003,
    dept: ["Govt of TN"],
    date: "September 13, 2026",
    dateValue: "2026-09-13",
    title: "Special inspection of omni buses to prevent overcharging ahead of Vinayagar Chaturthi until 16th September 2026",
    summary: "Special inspection of omni buses to prevent overcharging ahead of Vinayagar Chaturthi until 16th September 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130926_654.pdf"]
  },
  {
    id: 20260913004,
    dept: ["Energy Dept"],
    date: "September 13, 2026",
    dateValue: "2026-09-13",
    title: "Tamil Nadu Electricity Board ensured uninterrupted power supply across the State with an additional 2,000 MW procurement",
    summary: "Tamil Nadu Electricity Board ensured uninterrupted power supply across the State with an additional 2,000 MW procurement.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr130926_653.pdf"]
  },
  {
    id: 20260914001,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Social media post of the Honble Chief Minister leading European Auto Components Manufacturer, submitting its letter of intent to invest in Tamil Nadu",
    summary: "Social media post of the Chief Minister leading European Auto Components Manufacturer, submitting its letter of intent to invest in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_664.pdf"],
    highlight: true
  },
  {
    id: 20260914002,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Ashok Leyland, Finolex Industries and Senior Industry Leaders called on the Honble Chief Minister in London",
    summary: "On 14 Sep 2026 in London, Ashok Leyland chairman Dheeraj Hinduja, Finolex Industries chairman Prakash P. Chhabria and director Reeta Hinduja Chhabria called on CM C. Joseph Vijay. Hinduja briefed him on the group's Tamil Nadu investments, including action on the ₹2,500 crore MoU signed at the VETTRI investors' conference (Aug 2026); they sought more wind-energy investment and discussed boosting commercial-vehicle exports.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926h.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_663.pdf"],
    highlight: true
  },
  {
    id: 20260914003,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Social media post of the Honble Chief Minister on the MoU signed with Wilson Power Solutions for new jobs in Tiruvallur District",
    summary: "Social media post of the Chief Minister on the MoU signed with Wilson Power Solutions for new jobs in Tiruvallur District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926f.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_662.pdf"],
    highlight: true
  },
  {
    id: 20260914004,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Social media post of the Honble Chief Minister on two MoUs signed to establish and expand Global Capability Centres (GCCs) in Tamil Nadu",
    summary: "Social media post of the Chief Minister on two MoUs signed to establish and expand Global Capability Centres (GCCs) in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_661.pdf"],
    highlight: true
  },
  {
    id: 20260914005,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Social media post of the Honble Chief Minister on the MoU signed with Samvardhana Motherson International Limited for investments and new jobs in Tamil Nadu",
    summary: "Social media post of the Chief Minister on the MoU signed with Samvardhana Motherson International Limited for investments and new jobs in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_660.pdf"],
    highlight: true
  },
  {
    id: 20260914006,
    dept: ["Govt of TN"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Tamil Nadu Government ensured timely release of social security pensions to 19.71 Lakh beneficiaries ahead of the festival - Tamil Version",
    summary: "Tamil Nadu Government ensured timely release of social security pensions to 19.71 Lakh beneficiaries ahead of the festival - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_t_659.pdf"]
  },
  {
    id: 20260914007,
    dept: ["Govt of TN"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Tamil Nadu Government ensured timely release of social security pensions to 19.71 Lakh beneficiaries ahead of the festival - English Version",
    summary: "Tamil Nadu Government ensured timely release of social security pensions to 19.71 Lakh beneficiaries ahead of the festival - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_e_659.pdf"]
  },
  {
    id: 20260914008,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Honble Chief Minister ordered Anna Medals to Officers, Personnel of Police and Other Uniformed Services on the occasion of Dr. Anna’s birth anniversary - Tamil Version",
    summary: "The Chief Minister ordered Anna Medals to Officers, Personnel of Police and Other Uniformed Services on the occasion of Dr. Anna’s birth anniversary - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_t_658.pdf"]
  },
  {
    id: 20260914009,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Honble Chief Minister ordered Anna Medals to Officers, Personnel of Police and Other Uniformed Services on the occasion of Dr. Anna’s birth anniversary - English Version",
    summary: "The Chief Minister ordered Anna Medals to Officers, Personnel of Police and Other Uniformed Services on the occasion of Dr. Anna’s birth anniversary - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_e_658.pdf"]
  },
  {
    id: 20260914010,
    dept: ["CMO"],
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    title: "Greetings message from the Honble Chief Minister on the occasion of Vinayagar Chaturthi",
    summary: "Greetings message from the Chief Minister on the occasion of Vinayagar Chaturthi.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr140926_657.pdf"]
  },
  {
    id: 20260915001,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Municipal Administration and Water Supply Department – Inquiry and action on tender procedural lapses in Tambaram Corporation",
    summary: "Municipal Administration and Water Supply Department – Inquiry and action on tender procedural lapses in Tambaram Corporation.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_673.pdf"]
  },
  {
    id: 20260915002,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Election Commission of India – Restrictions on publication and dissemination of opinion and exit poll results for the 2026 Bye-Elections - Tamil Version",
    summary: "Election Commission of India – Restrictions on publication and dissemination of opinion and exit poll results for the 2026 Bye-Elections - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_t_672.pdf"]
  },
  {
    id: 20260915003,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Election Commission of India – Restrictions on publication and dissemination of opinion and exit poll results for the 2026 Bye-Elections - English Version",
    summary: "Election Commission of India – Restrictions on publication and dissemination of opinion and exit poll results for the 2026 Bye-Elections - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_e_672.pdf"]
  },
  {
    id: 20260915004,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Transport and Road Safety Department – Digitalisation of driving licences and registration certificates across Tamil Nadu - Tamil Version",
    summary: "Transport and Road Safety Department – Digitalisation of driving licences and registration certificates across Tamil Nadu - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_t_671.pdf"]
  },
  {
    id: 20260915005,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Transport and Road Safety Department – Digitalisation of driving licences and registration certificates across Tamil Nadu - English Version",
    summary: "Transport and Road Safety Department – Digitalisation of driving licences and registration certificates across Tamil Nadu - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_e_671.pdf"]
  },
  {
    id: 20260915006,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Transport Department – Intensive inspection of omni buses to prevent overcharging during Vinayagar Chaturthi",
    summary: "Transport Department – Intensive inspection of omni buses to prevent overcharging during Vinayagar Chaturthi.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_670.pdf"]
  },
  {
    id: 20260915007,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Election Commission of India – Exemption of travel expenses of star campaigners for 2026 Bye-Elections - Tamil Version",
    summary: "Election Commission of India – Exemption of travel expenses of star campaigners for 2026 Bye-Elections - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_t_669.pdf"]
  },
  {
    id: 20260915008,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Election Commission of India – Exemption of travel expenses of star campaigners for 2026 Bye-Elections - English Version",
    summary: "Election Commission of India – Exemption of travel expenses of star campaigners for 2026 Bye-Elections - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_e_669.pdf"]
  },
  {
    id: 20260915009,
    dept: ["CMO"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Honble Chief Minister witnessed MoUs signed with leading Global Companies for Manufacturing, Global Capability Centres and, R and D Facilities in Tamil Nadu",
    summary: "In London on 14 Sep 2026, before the CM, Guidance Tamil Nadu signed MoUs and got an LoI worth over ₹15,300 crore and 10,000+ jobs: Samvardhana Motherson ~₹11,000 crore/~7,000 jobs; Wilson Power Solutions ₹300 crore, Tiruvallur, 400 jobs; Sigma Technology GCC expansion (Tiruchirappalli/Chennai), 600 jobs; Ernst & Young-built GCC ~₹1,000 crore, 2,000+ jobs; unnamed European auto-parts maker ₹3,000 crore LoI.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_668.pdf"],
    highlight: true
  },
  {
    id: 20260915010,
    dept: ["Govt of TN"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Honble Ministers paid floral tributes to Perarignar Anna on his birth anniversary",
    summary: "The Ministers paid floral tributes to Perarignar Anna on his birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926a.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_667.pdf"]
  },
  {
    id: 20260915011,
    dept: ["CMO"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Greetings message from the Honble Chief Minister on the occasion of National Engineers’ Day",
    summary: "Greetings message from the Chief Minister on the occasion of National Engineers’ Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_666.pdf"]
  },
  {
    id: 20260915012,
    dept: ["CMO"],
    date: "September 15, 2026",
    dateValue: "2026-09-15",
    title: "Social media post of the Honble Chief Minister on the birth anniversary of Perarignar Anna",
    summary: "Social media post of the Chief Minister on the birth anniversary of Perarignar Anna.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr150926_665.pdf"]
  },
  {
    id: 20260916001,
    dept: ["Health Dept"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Directorate of Public Health and Preventive Medicine – Dengue situation in Tamil Nadu – No cause for panic",
    summary: "Directorate of Public Health and Preventive Medicine – Dengue situation in Tamil Nadu – No cause for panic.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_681.pdf"]
  },
  {
    id: 20260916002,
    dept: ["CMO"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Social media post of the Honble Chief Minister on the Thirukuda Nanneerattu Peruvizha of Madurai Meenakshi Sundareswarar Temple",
    summary: "Social media post of the Chief Minister on the Thirukuda Nanneerattu Peruvizha of Madurai Meenakshi Sundareswarar Temple.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_680.pdf"]
  },
  {
    id: 20260916003,
    dept: ["Co-operation Dept"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Cooperation Department – Public distribution system grievance redressal camp to be held in 19 zones of Chennai on 19th September 2026",
    summary: "Cooperation Department – Public distribution system grievance redressal camp to be held in 19 zones of Chennai on 19th September 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_679.pdf"]
  },
  {
    id: 20260916004,
    dept: ["Govt of TN"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Special eKYC camp to be conducted at all fair price shops on 19th September 2026",
    summary: "Special eKYC camp to be conducted at all fair price shops on 19th September 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_678.pdf"]
  },
  {
    id: 20260916005,
    dept: ["Govt of TN"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "From the Inspector General of Registration – Additional advance booking slots allocated at all sub-registrar offices on the last muhurtham day of avani",
    summary: "From the Inspector General of Registration – Additional advance booking slots allocated at all sub-registrar offices on the last muhurtham day of avani.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_677.pdf"]
  },
  {
    id: 20260916006,
    dept: ["Labour Dept"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Employment and Training Department – Direct ITI admissions extended until 22nd September 2026",
    summary: "Employment and Training Department – Direct ITI admissions extended until 22nd September 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_676.pdf"]
  },
  {
    id: 20260916007,
    dept: ["Govt of TN"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Honble Ministers paid floral tributes to S.S. Ramasamy Padaiyachi on his birth anniversary",
    summary: "The Ministers paid floral tributes to S.S. Ramasamy Padaiyachi on his birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_675.pdf"]
  },
  {
    id: 20260916008,
    dept: ["CMO"],
    date: "September 16, 2026",
    dateValue: "2026-09-16",
    title: "Social media post of the Honble Chief Minister on the birth anniversary of Freedom Fighter and Former Minister Ramasamy Padaiyachiyar",
    summary: "Social media post of the Chief Minister on the birth anniversary of Freedom Fighter and Former Minister Ramasamy Padaiyachiyar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr160926_674.pdf"]
  },
  {
    id: 20260917001,
    dept: ["CMO"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Honble Chief Minister and Ministers took the Social Justice Day pledge on the 148th birth anniversary of Thanthai Periyar",
    summary: "The Chief Minister and Ministers took the Social Justice Day pledge on the 148th birth anniversary of Thanthai Periyar.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926c.jpg"],
    pdfUrls: []
  },
  {
    id: 20260917002,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Social Justice Department – Clarification on non-release of second-year scholarship to a Ph.D. student in Malaysia",
    summary: "Social Justice Department – Clarification on non-release of second-year scholarship to a Ph.D. student in Malaysia.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_692.pdf"]
  },
  {
    id: 20260917003,
    dept: ["Housing Dept"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Tamil Nadu Housing Board – Online applications invited for allotment of residential units through lottery",
    summary: "Tamil Nadu Housing Board – Online applications invited for allotment of residential units through lottery.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_691.pdf"]
  },
  {
    id: 20260917004,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Applications invited for production, finishing, inspection and maintenance jobs in Oman",
    summary: "Applications invited for production, finishing, inspection and maintenance jobs in Oman.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_690.pdf"]
  },
  {
    id: 20260917005,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Geographical Indication registration for Tribal and Adi Dravidar community products – Expression of Interest invited from experienced Consultants and Agencies - English Version",
    summary: "Geographical Indication registration for Tribal and Adi Dravidar community products – Expression of Interest invited from experienced Consultants and Agencies - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_e_689.pdf"]
  },
  {
    id: 20260917006,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Geographical Indication registration for Tribal and Adi Dravidar community products – Expression of Interest invited from experienced Consultants and Agencies - Tamil Version",
    summary: "Geographical Indication registration for Tribal and Adi Dravidar community products – Expression of Interest invited from experienced Consultants and Agencies - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_t_689.pdf"]
  },
  {
    id: 20260917007,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on App Development using AI - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on App Development using AI - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_t_688.pdf"]
  },
  {
    id: 20260917008,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on App Development using AI - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Three-day training programme on App Development using AI - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_e_688.pdf"]
  },
  {
    id: 20260917009,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-day training programme on Gold Appraisal - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-day training programme on Gold Appraisal - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_e_687.pdf"]
  },
  {
    id: 20260917010,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-day training programme on Gold Appraisal - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – Five-day training programme on Gold Appraisal - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_t_687.pdf"]
  },
  {
    id: 20260917011,
    dept: ["Govt of TN"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Honble Ministers paid floral tributes to Thanthai Periyar on the occasion of Social Justice Day",
    summary: "The Ministers paid floral tributes to Thanthai Periyar on the occasion of Social Justice Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_sedu.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_686.pdf"]
  },
  {
    id: 20260917012,
    dept: ["Co-operation Dept"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Honble Minister for Cooperation reviewed new online procurement procedures for Consumer Cooperative Institutions",
    summary: "The Minister for Cooperation reviewed new online procurement procedures for Consumer Cooperative Institutions.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_685.pdf"]
  },
  {
    id: 20260917013,
    dept: ["CMO"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Birthday greetings of the Honble Chief Minister to the Honble Prime Minister of India",
    summary: "Birthday greetings of the Chief Minister to the Prime Minister of India.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_684.pdf"]
  },
  {
    id: 20260917014,
    dept: ["CMO"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Social media post of the Honble Chief Minister on the birth anniversary of Thanthai Periyar",
    summary: "Social media post of the Chief Minister on the birth anniversary of Thanthai Periyar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_683.pdf"]
  },
  {
    id: 20260917015,
    dept: ["CMO"],
    date: "September 17, 2026",
    dateValue: "2026-09-17",
    title: "Honble Chief Minister visited the United Kingdom to promote investments and industrial growth in Tamil Nadu",
    summary: "The Chief Minister visited the United Kingdom to promote investments and industrial growth in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr170926_682.pdf"],
    highlight: true
  },
  {
    id: 20260918001,
    dept: ["Govt of TN"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Honble Ministers conducted a meeting with farmers’ associations on cooperative loan waiver",
    summary: "The Ministers conducted a meeting with farmers’ associations on cooperative loan waiver.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_a.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260918002,
    dept: ["Govt of TN"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Government of Tamil Nadu – Withdrawal of land acquisition notification for SIPCOT Cheyyar Industrial Park Phase III",
    summary: "Government of Tamil Nadu – Withdrawal of land acquisition notification for SIPCOT Cheyyar Industrial Park Phase III.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_701.pdf"]
  },
  {
    id: 20260918003,
    dept: ["Govt of TN"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Honble Minister for Milk and Dairy Development chaired a review meeting on departmental schemes, milk procurement and sales",
    summary: "The Minister for Milk and Dairy Development chaired a review meeting on departmental schemes, milk procurement and sales.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_md1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_md2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_700.pdf"]
  },
  {
    id: 20260918004,
    dept: ["Govt of TN"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Honble Minister for Transport chaired a review meeting on north east monsoon preparedness works in Alandur and Adyar Zones",
    summary: "The Minister for Transport chaired a review meeting on north east monsoon preparedness works in Alandur and Adyar Zones.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_trpt.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_699.pdf"]
  },
  {
    id: 20260918005,
    dept: ["Revenue Dept"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Revenue Augmentation Committee held its 4th meeting with Government of Tamil Nadu Departments in Chennai - Tamil Version",
    summary: "Revenue Augmentation Committee held its 4th meeting with Government of Tamil Nadu Departments in Chennai - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_t_698.pdf"]
  },
  {
    id: 20260918006,
    dept: ["Revenue Dept"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Revenue Augmentation Committee held its 4th meeting with Government of Tamil Nadu Departments in Chennai - English Version",
    summary: "Revenue Augmentation Committee held its 4th meeting with Government of Tamil Nadu Departments in Chennai - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_e_698.pdf"]
  },
  {
    id: 20260918007,
    dept: ["Govt of TN"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Social Welfare and Women’s Rights Department – Community baby shower ceremony for pregnant women under the Integrated Child Development Services Scheme",
    summary: "Social Welfare and Women’s Rights Department – Community baby shower ceremony for pregnant women under the Integrated Child Development Services Scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_rd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_rd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_rd3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_rd4.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_697.pdf"]
  },
  {
    id: 20260918008,
    dept: ["Govt of TN"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Social Justice Department – EoI invited for natural farming and organic certification for Tribal Farmers",
    summary: "Social Justice Department – EoI invited for natural farming and organic certification for Tribal Farmers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_696.pdf"]
  },
  {
    id: 20260918009,
    dept: ["CMO"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Honble Chief Minister chaired a review meeting on the launch and implementation of the Thaimaman Thanga Modhiram scheme",
    summary: "The Chief Minister chaired a review meeting on the launch and implementation of the Thaimaman Thanga Modhiram scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926c.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_695.pdf"]
  },
  {
    id: 20260918010,
    dept: ["CMO"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Honble Chief Minister chaired a review meeting on the expansion of the Perunthalaivar Kamarajar breakfast scheme for students of classes 6 to 8",
    summary: "The Chief Minister chaired a review meeting on the expansion of the Perunthalaivar Kamarajar breakfast scheme for students of classes 6 to 8.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_694.pdf"]
  },
  {
    id: 20260918011,
    dept: ["CMO"],
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    title: "Honble Chief Minister witnessed the MoU signed with Walgreens India for its first Global Capability Centre in India at DLF Downtown, Taramani",
    summary: "On 18 Sep 2026 at the Secretariat, in the CM's presence, US-based Walgreens India Pvt Ltd signed an MoU for its first Global Capability Centre in India, at DLF Downtown Taramani on the newly announced OMR GCC corridor, Chennai, with 250 high-value jobs in year one and expansion planned. The CM urged hiring youth from Tier-II/III towns. Industries Minister S. Keerthana attended.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180926_693.pdf"],
    highlight: true
  },
  {
    id: 20260919001,
    dept: ["Govt of TN"],
    date: "September 19, 2026",
    dateValue: "2026-09-19",
    title: "Honble Minister for Micro, Small and Medium Enterprises visited Thalakonḍalapalli in Telangana and interacted with silk farmers as part of the knowledge exchange tour",
    summary: "The Minister for Micro, Small and Medium Enterprises visited Thalakonḍalapalli in Telangana and interacted with silk farmers as part of the knowledge exchange tour.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190926_msme1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr190926_msme2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190926_704.pdf"]
  },
  {
    id: 20260919002,
    dept: ["Forests Dept"],
    date: "September 19, 2026",
    dateValue: "2026-09-19",
    title: "Gudalur Forest Division – Statement on tiger capture operations and human-wildlife conflict prevention in O’Valley forest range",
    summary: "Gudalur Forest Division – Statement on tiger capture operations and human-wildlife conflict prevention in O’Valley forest range.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190926_703.pdf"]
  },
  {
    id: 20260919003,
    dept: ["Labour Dept"],
    date: "September 19, 2026",
    dateValue: "2026-09-19",
    title: "Employment and Training Department – Applications invited from private candidates for Preliminary Examination, November 2026",
    summary: "Employment and Training Department – Applications invited from private candidates for Preliminary Examination, November 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr190926_702.pdf"]
  },
  {
    id: 20260920001,
    dept: ["Govt of TN"],
    date: "September 20, 2026",
    dateValue: "2026-09-20",
    title: "Honble Minister for Micro, Small and Medium Enterprises inspected the Telangana Handicrafts Development Corporation (Golconda) showroom for marketing poompuhar handicrafts",
    summary: "The Minister for Micro, Small and Medium Enterprises inspected the Telangana Handicrafts Development Corporation (Golconda) showroom for marketing poompuhar handicrafts.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200926_msme1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200926_msme2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200926_msme3.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr200926_705.pdf"]
  },
  {
    id: 20260921001,
    dept: ["Govt of TN"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Honble Minister for Prohibition and Excise welcomed the Honble Vice President of India at Coonoor, Nilgiris District",
    summary: "The Minister for Prohibition and Excise welcomed the Vice President of India at Coonoor, Nilgiris District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_pe.jpeg"],
    pdfUrls: []
  },
  {
    id: 20260921002,
    dept: ["Govt of TN"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Honble Minister for Natural Resources chaired review meeting on various activities of the Geology and Mining Department and the performance of District Officers",
    summary: "The Minister for Natural Resources chaired review meeting on various activities of the Geology and Mining Department and the performance of District Officers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_nr1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_nr2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_712.pdf"]
  },
  {
    id: 20260921003,
    dept: ["School Education Dept"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity presented certificates and medals to 48 Celebrate Education competition winners",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity presented certificates and medals to 48 Celebrate Education competition winners.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_schedu1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_schedu2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_711.pdf"]
  },
  {
    id: 20260921004,
    dept: ["Food and Civil Supplies Dept"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Tamil Nadu Civil Supplies Corporation – WhatsApp helpline for complaints on paddy procurement centres",
    summary: "Tamil Nadu Civil Supplies Corporation – WhatsApp helpline for complaints on paddy procurement centres.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_710.pdf"]
  },
  {
    id: 20260921005,
    dept: ["CMO"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Honble Chief Minister chaired a review meeting on north east monsoon preparedness and dengue prevention measures across Tamil Nadu",
    summary: "The Chief Minister chaired a review meeting on north east monsoon preparedness and dengue prevention measures across Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926d.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_709.pdf"]
  },
  {
    id: 20260921006,
    dept: ["CMO"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Honble Chief Minister chaired a review meeting on preparatory measures for the launch of the Vettri Payanam scheme",
    summary: "The Chief Minister chaired a review meeting on preparatory measures for the launch of the Vettri Payanam scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_708.pdf"]
  },
  {
    id: 20260921007,
    dept: ["CMO"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Social media post of the Honble Chief Minister congratulating Ilavenil Valarivan on winning silver medals at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Ilavenil Valarivan on winning silver medals at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_707.pdf"]
  },
  {
    id: 20260921008,
    dept: ["CMO"],
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    title: "Honble Chief Minister witnessed the MoU signed with Starbucks Coffee to establish a Global Capability Centre in Chennai",
    summary: "On 21 Sep 2026 at the Secretariat, in the CM's presence, Starbucks Coffee signed an MoU with Guidance Tamil Nadu to set up its first Global Capability Centre in India, in Chennai, giving high-paying jobs to 800 tech professionals; it will operate separately from its retail JV partner Tata Consumer Products. Starbucks CTO Anand Varadarajan and Industries Minister S. Keerthana attended.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926a.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr210926_706.pdf"],
    highlight: true
  },
  {
    id: 20260922001,
    dept: ["Energy Dept"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Minister for Energy Resources and Law presented college allotment orders to the top 10 LLM students for the 2026–2027 academic year",
    summary: "The Minister for Energy Resources and Law presented college allotment orders to the top 10 LLM students for the 2026–2027 academic year.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_enrgy.JPG"],
    pdfUrls: []
  },
  {
    id: 20260922002,
    dept: ["CMO"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "National Commission for Scheduled Tribes Delegation called on the Honble Chief Minister at the Secretariat",
    summary: "National Commission for Scheduled Tribes Delegation called on the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926f.jpg"],
    pdfUrls: []
  },
  {
    id: 20260922003,
    dept: ["Govt of TN"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Minister for Natural Resources chaired a meeting with representatives of various mineral resources associations",
    summary: "The Minister for Natural Resources chaired a meeting with representatives of various mineral resources associations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_719.pdf"]
  },
  {
    id: 20260922004,
    dept: ["PWD"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Minister for Public Works and Sports Development directed engineers to ensure timely completion of major projects",
    summary: "The Minister for Public Works and Sports Development directed engineers to ensure timely completion of major projects.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_pwsd.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_718.pdf"]
  },
  {
    id: 20260922005,
    dept: ["Govt of TN"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Minister for Micro, Small and Medium Enterprises visited T-Hub and T-Works centres in Hyderabad and held discussions regarding the establishment of an international-standard business incubator in Coimbatore.",
    summary: "The Minister for Micro, Small and Medium Enterprises visited T-Hub and T-Works centres in Hyderabad and held discussions regarding the establishment of an international-standard business incubator in Coimbatore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_msme.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_msme1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_717.pdf"]
  },
  {
    id: 20260922006,
    dept: ["CMO"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Social media post of the Honble Chief Minister congratulating the Indian Women’s Cricket Team and Kamalini on winning gold at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating the Indian Women’s Cricket Team and Kamalini on winning gold at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_716.pdf"]
  },
  {
    id: 20260922007,
    dept: ["CMO"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Chief Minister chaired a review meeting on the preparation of the detailed project report and development works for the Cooum River Restoration project",
    summary: "The Chief Minister chaired a review meeting on the preparation of the detailed project report and development works for the Cooum River Restoration project.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926h.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_715.pdf"]
  },
  {
    id: 20260922008,
    dept: ["CMO"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Chief Minister chaired a review meeting on north east monsoon preparedness and dengue prevention measures in Southern and Western Districts",
    summary: "The Chief Minister chaired a review meeting on north east monsoon preparedness and dengue prevention measures in Southern and Western Districts.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926g.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_714.pdf"]
  },
  {
    id: 20260922009,
    dept: ["CMO"],
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    title: "Honble Chief Minister launched the expanded Perunthalaivar Kamarajar breakfast scheme for classes 6 to 8 in Thiruvanmiyur",
    summary: "On 22 Sep 2026 CM C. Joseph Vijay launched the expansion of the Perunthalaivar Kamarajar Breakfast Scheme to classes 6–8 at Gandhigramam Chennai Middle School, Thiruvanmiyur. It adds ~15.30 lakh students in 7,537 government and aided schools (₹217.63 crore extra this year); total coverage becomes ~34.64 lakh students (classes 1–8) in 44,984 schools, with ₹724 crore allocated overall.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926e.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr220926_713.pdf"]
  },
  {
    id: 20260923001,
    dept: ["Govt of TN"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Minister for Backward Classes Welfare chaired a review meeting on the implementation of welfare schemes with District Welfare Officers",
    summary: "The Minister for Backward Classes Welfare chaired a review meeting on the implementation of welfare schemes with District Welfare Officers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_bcmbc.jpg"],
    pdfUrls: []
  },
  {
    id: 20260923002,
    dept: ["Govt of TN"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Minister for Handlooms, Textiles and Khadi inaugurated and visited the special exhibition and sale of Kolu dolls organised by the Tamil Nadu Khadi and Village Industries Board",
    summary: "The Minister for Handlooms, Textiles and Khadi inaugurated and visited the special exhibition and sale of Kolu dolls organised by the Tamil Nadu Khadi and Village Industries Board.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_hhtk1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_hhtk2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_728.pdf"]
  },
  {
    id: 20260923003,
    dept: ["Govt of TN"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Minister for Handlooms, Textiles and Khadi chaired a review meeting at the Secretariat on the implementation of the Dhoti and Saree Distribution Scheme – Pongal 2027 and the distribution of dhotis and sarees to Old Age Pension Scheme beneficiaries for Deepavali 2026",
    summary: "The Minister for Handlooms, Textiles and Khadi chaired a review meeting at the Secretariat on the implementation of the Dhoti and Saree Distribution Scheme – Pongal 2027 and the distribution of dhotis and sarees to Old Age Pension Scheme beneficiaries for Deepavali 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_hhtk.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_726.pdf"]
  },
  {
    id: 20260923004,
    dept: ["CMO"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Social media post of the Honble Chief Minister congratulating the Indian Men’s Badminton Team and Tamil Nadu badminton player Hariharan on winning the Bronze Medal in the Asian Games",
    summary: "Social media post of the Chief Minister congratulating the Indian Men’s Badminton Team and Tamil Nadu badminton player Hariharan on winning the Bronze Medal in the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_726.pdf"]
  },
  {
    id: 20260923005,
    dept: ["Housing Dept"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Minister for Food and Civil Supplies chaired a review meeting on Tamil Nadu Warehousing Corporation",
    summary: "The Minister for Food and Civil Supplies chaired a review meeting on Tamil Nadu Warehousing Corporation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_fcs1.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_725.pdf"]
  },
  {
    id: 20260923006,
    dept: ["Govt of TN"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Speaker inaugurated the first meeting of the Government Assurances Committee",
    summary: "The Speaker inaugurated the first meeting of the Government Assurances Committee.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_spkr.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_724.pdf"]
  },
  {
    id: 20260923007,
    dept: ["Govt of TN"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Minister for Social Justice inaugurated a 24x7 control room to address grievances of students in Government hostels",
    summary: "The Minister for Social Justice inaugurated a 24x7 control room to address grievances of students in Government hostels.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_sj1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_sj2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_723.pdf"]
  },
  {
    id: 20260923008,
    dept: ["Food and Civil Supplies Dept"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Ministers for Food and Civil Supplies and Cooperation chaired a review meeting on the Public Distribution System",
    summary: "The Ministers for Food and Civil Supplies and Cooperation chaired a review meeting on the Public Distribution System.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_fcs.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_722.pdf"]
  },
  {
    id: 20260923009,
    dept: ["CMO"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Honble Chief Minister inspected and reviewed uninterrupted power supply, power infrastructure and consumer services at the TNEB headquarters",
    summary: "The Chief Minister inspected and reviewed uninterrupted power supply, power infrastructure and consumer services at the TNEB headquarters.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926a.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926b.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926c.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926d.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926e.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926f.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926g.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926h.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_721.pdf"]
  },
  {
    id: 20260923010,
    dept: ["CMO"],
    date: "September 23, 2026",
    dateValue: "2026-09-23",
    title: "Social media post of Honble Chief Minister on Tamil Nadu Organ Donation Day",
    summary: "Social media post of the Chief Minister on Tamil Nadu Organ Donation Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr230926_720.pdf"]
  },
  {
    id: 20260924001,
    dept: ["CMO"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Social media post of the Honble Chief Minister congratulating Vidya Ramraj and Vishal T.K. on winning silver at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Vidya Ramraj and Vishal T.K. on winning silver at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_738.pdf"]
  },
  {
    id: 20260924002,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "From Finance (Ways and Means-II) Department - Tamil Version",
    summary: "From Finance (Ways and Means-II) Department - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_t_737.pdf"]
  },
  {
    id: 20260924003,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "From Finance (Ways and Means-II) Department - English Version",
    summary: "From Finance (Ways and Means-II) Department - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_e_737.pdf"]
  },
  {
    id: 20260924004,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Finance Department – Government of Tamil Nadu announced redemption of 7.23 percent Tamil Nadu SDL, 2026 on 26th October 2026 - Tamil Version",
    summary: "Finance Department – Government of Tamil Nadu announced redemption of 7.23 percent Tamil Nadu SDL, 2026 on 26th October 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_t_736.pdf"]
  },
  {
    id: 20260924005,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Finance Department – Government of Tamil Nadu announced redemption of 7.23 percent Tamil Nadu SDL, 2026 on 26th October 2026 - English Version",
    summary: "Finance Department – Government of Tamil Nadu announced redemption of 7.23 percent Tamil Nadu SDL, 2026 on 26th October 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_e_736.pdf"]
  },
  {
    id: 20260924006,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Honble Minister for Handlooms, Textiles and Khadi chaired a review meeting on Co-optex Diwali Sale 2026",
    summary: "The Minister for Handlooms, Textiles and Khadi chaired a review meeting on Co-optex Diwali Sale 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_735.pdf"]
  },
  {
    id: 20260924007,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Second randomization and commissioning of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - Tamil Version",
    summary: "Second randomization and commissioning of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_t_734.pdf"]
  },
  {
    id: 20260924008,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Second randomization and commissioning of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - English Version",
    summary: "Second randomization and commissioning of EVMs and VVPATs for the 2026 Bye-Elections in Madurantakam (SC) and Dharapuram (SC) assembly constituencies - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_e_734.pdf"]
  },
  {
    id: 20260924009,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "From the Director of Art and Culture – Applications invited from artists for participation in State-level Painting and Sculpture Art Exhibition and sele ction of 50 best artworks for awards",
    summary: "From the Director of Art and Culture – Applications invited from artists for participation in State-level Painting and Sculpture Art Exhibition and sele ction of 50 best artworks for awards.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_733.pdf"]
  },
  {
    id: 20260924010,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "From the Director of Adi Dravidar Welfare – Expressions of Interest (EoI) invited from reputed coaching institutions for providing special coaching for competitive examinations to college students residing in Social Justice Hostels - Tamil Version",
    summary: "From the Director of Adi Dravidar Welfare – Expressions of Interest (EoI) invited from reputed coaching institutions for providing special coaching for competitive examinations to college students residing in Social Justice Hostels - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_t_732.pdf"]
  },
  {
    id: 20260924011,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "From the Director of Adi Dravidar Welfare – Expressions of Interest (EoI) invited from reputed coaching institutions for providing special coaching for competitive examinations to college students residing in Social Justice Hostels - English Version",
    summary: "From the Director of Adi Dravidar Welfare – Expressions of Interest (EoI) invited from reputed coaching institutions for providing special coaching for competitive examinations to college students residing in Social Justice Hostels - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_e_732.pdf"]
  },
  {
    id: 20260924012,
    dept: ["Housing Dept"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Tamil Nadu Housing Board – Public demand registration invited for new residential projects through online portal",
    summary: "Tamil Nadu Housing Board – Public demand registration invited for new residential projects through online portal.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_731.pdf"]
  },
  {
    id: 20260924013,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3 Days Mobile Phone Repair and Service Training Programme - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3 Days Mobile Phone Repair and Service Training Programme - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_e_730.pdf"]
  },
  {
    id: 20260924014,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3 Days Mobile Phone Repair and Service Training Programme - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3 Days Mobile Phone Repair and Service Training Programme - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_t_730.pdf"]
  },
  {
    id: 20260924015,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3-Days CCTV Installation and Service Training Programme - English Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3-Days CCTV Installation and Service Training Programme - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_e_729.pdf"]
  },
  {
    id: 20260924016,
    dept: ["Govt of TN"],
    date: "September 24, 2026",
    dateValue: "2026-09-24",
    title: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3-Days CCTV Installation and Service Training Programme - Tamil Version",
    summary: "Entrepreneurship Development and Innovation Institute (EDII-TN) – 3-Days CCTV Installation and Service Training Programme - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr240926_t_729.pdf"]
  },
  {
    id: 20260925001,
    dept: ["CMO"],
    date: "September 25, 2026",
    dateValue: "2026-09-25",
    title: "Social media post of Honble Chief Minister congratulating Tamil Nadu athlete Paranika Ilangovan on winning the bronze medal in the pole vault event at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Tamil Nadu athlete Paranika Ilangovan on winning the bronze medal in the pole vault event at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250926_743.pdf"]
  },
  {
    id: 20260925002,
    dept: ["Govt of TN"],
    date: "September 25, 2026",
    dateValue: "2026-09-25",
    title: "From the Commissioner of Minorities Welfare – Jerusalem pilgrimage subsidy scheme for Christians",
    summary: "From the Commissioner of Minorities Welfare – Jerusalem pilgrimage subsidy scheme for Christians.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250926_742.pdf"]
  },
  {
    id: 20260925003,
    dept: ["Govt of TN"],
    date: "September 25, 2026",
    dateValue: "2026-09-25",
    title: "Special eKYC camp to be held on 26th September 2026 at all fair price shops across Tamil Nadu",
    summary: "Special eKYC camp to be held on 26th September 2026 at all fair price shops across Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250926_741.pdf"]
  },
  {
    id: 20260925004,
    dept: ["Govt of TN"],
    date: "September 25, 2026",
    dateValue: "2026-09-25",
    title: "Art and Culture Department – PG degree programme to commence at Government College of Architecture and Sculpture, Mamallapuram from 2026–2027",
    summary: "Art and Culture Department – PG degree programme to commence at Government College of Architecture and Sculpture, Mamallapuram from 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250926_740.pdf"]
  },
  {
    id: 20260925005,
    dept: ["School Education Dept"],
    date: "September 25, 2026",
    dateValue: "2026-09-25",
    title: "Honble Minister for School Education, Tamil Development, Information and Publicity inaugurated the Ilaiyor Ilakkiya Payirchi Pasarai Programme",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity inaugurated the Ilaiyor Ilakkiya Payirchi Pasarai Programme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250926_sedu.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr250926_739.pdf"]
  },
  {
    id: 20260926001,
    dept: ["CMO"],
    date: "September 26, 2026",
    dateValue: "2026-09-26",
    title: "Social media post of Honble Chief Minister congratulating Tamil Nadu squash players Joshna Chinappa and Velavan Senthilkumar on winning the bronze medal in the mixed doubles event at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Tamil Nadu squash players Joshna Chinappa and Velavan Senthilkumar on winning the bronze medal in the mixed doubles event at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr260926_744.pdf"]
  },
  {
    id: 20260927001,
    dept: ["CMO"],
    date: "September 27, 2026",
    dateValue: "2026-09-27",
    title: "Social media post of Honble Chief Minister congratulating Praggnanandhaa, Gukesh, Vaishali and Savitha Sri for their medal-winning performances at the 46th Chess Olympiad",
    summary: "Social media post of the Chief Minister congratulating Praggnanandhaa, Gukesh, Vaishali and Savitha Sri for their medal-winning performances at the 46th Chess Olympiad.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270926_748.pdf"]
  },
  {
    id: 20260927002,
    dept: ["CMO"],
    date: "September 27, 2026",
    dateValue: "2026-09-27",
    title: "Social media post of Honble Chief Minister congratulating Tamil Nadu squash player Abhay Singh on winning the silver medal in the men’s singles event at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Tamil Nadu squash player Abhay Singh on winning the silver medal in the men’s singles event at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270926_747.pdf"]
  },
  {
    id: 20260927003,
    dept: ["CMO"],
    date: "September 27, 2026",
    dateValue: "2026-09-27",
    title: "Social media post of the Hon’ble Chief Minister in connection with the birth anniversary of Thamizhar Thanthai Thiru. Si. Pa. Adithanar",
    summary: "Social media post of the Chief Minister in connection with the birth anniversary of Thamizhar Thanthai Thiru. Si. Pa. Adithanar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr270926_745.pdf"]
  },
  {
    id: 20260928001,
    dept: ["Govt of TN"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Secretary of Handlooms, Handicrafts, Textiles and Khadi Department inaugurated the navaratri golu dolls exhibition and sale at Poompuhar",
    summary: "Secretary of Handlooms, Handicrafts, Textiles and Khadi Department inaugurated the navaratri golu dolls exhibition and sale at Poompuhar.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926.jpg"],
    pdfUrls: []
  },
  {
    id: 20260928002,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Honble Chief Minister paid floral tribute to the statue of Mahatma Gandhi at the Gandhi Memorial Museum complex in Madurai",
    summary: "The Chief Minister paid floral tribute to the statue of Mahatma Gandhi at the Gandhi Memorial Museum complex in Madurai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_15.jpg"],
    pdfUrls: []
  },
  {
    id: 20260928003,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Honble Chief Minister launched the Thaimaman Thanga Mothiram Scheme at Government Rajaji Hospital, Madurai - Set 2",
    summary: "The Chief Minister launched the Thaimaman Thanga Mothiram Scheme at Government Rajaji Hospital, Madurai - Set 2.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_09.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_08.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_07.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_06.jpg"],
    pdfUrls: []
  },
  {
    id: 20260928004,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Honble Chief Minister received an enthusiastic welcome from the public upon his arrival in Madurai to launch the Thaimaman Thanga Mothiram Scheme",
    summary: "The Chief Minister received an enthusiastic welcome from the public upon his arrival in Madurai to launch the Thaimaman Thanga Mothiram Scheme.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_cm5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_cm4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_cm3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_cm2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_cm1.jpg"],
    pdfUrls: []
  },
  {
    id: 20260928005,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Social media post of the Honble Chief Minister congratulating Vidya Ramraj on winning bronze at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Vidya Ramraj on winning bronze at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_752.pdf"]
  },
  {
    id: 20260928006,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Honble Chief Minister to present State Awards for outstanding service to persons with disabilities on World Disability Day 2026",
    summary: "The Chief Minister to present State Awards for outstanding service to persons with disabilities on World Disability Day 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_751.pdf"]
  },
  {
    id: 20260928007,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Honble Chief Minister inaugurated and visited the Gandhi Memorial Museum in Madurai, renovated using modern methods",
    summary: "The Chief Minister inaugurated and visited the Gandhi Memorial Museum in Madurai, renovated using modern methods.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_19.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_20.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_21.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_22.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_750.pdf"]
  },
  {
    id: 20260928008,
    dept: ["CMO"],
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    title: "Honble Chief Minister launched the Thaimaman Thanga Mothiram Scheme at Government Rajaji Hospital, Madurai - Set 1",
    summary: "On 28 Sep 2026 at Government Rajaji Hospital, Madurai, the CM launched the Thaimaman Thanga Mothiram scheme: every baby born in a government hospital from 22 Jun 2026 gets a 1-gram gold ring (unique serial number, tamper-proof pack). ₹755.83 crore allocated this year; ~4.41 lakh babies/year. ~1.07 lakh babies born 22 Jun–27 Sep get rings via 102 hubs; Chengalpattu and Tiruppur (by-elections) excluded.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_01.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_02.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_03.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_04.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_05.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr280926_749.pdf"]
  },
  {
    id: 20260929001,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Tamil Nadu Electricity Regulatory Commission members called on the Honble Chief Minister at the Secretariat",
    summary: "Tamil Nadu Electricity Regulatory Commission members called on the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926d.jpg"],
    pdfUrls: []
  },
  {
    id: 20260929002,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "State Human Rights Commission members called on the Honble Chief Minister at the Secretariat",
    summary: "State Human Rights Commission members called on the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926e.JPG"],
    pdfUrls: []
  },
  {
    id: 20260929003,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Representatives of IIT Madras called on the Honble Chief Minister at the Secretariat",
    summary: "Representatives of IIT Madras called on the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926f.JPG"],
    pdfUrls: []
  },
  {
    id: 20260929004,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Tamil Nadu Chief Postmaster General and Assam Additional Chief Secretary called on the Honble Chief Minister at the Secretariat",
    summary: "Tamil Nadu Chief Postmaster General and Assam Additional Chief Secretary called on the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926g.jpg"],
    pdfUrls: []
  },
  {
    id: 20260929005,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Social media post of the Honble Chief Minister congratulating Abinaya Rajarajan on winning bronze at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Abinaya Rajarajan on winning bronze at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_761.pdf"]
  },
  {
    id: 20260929006,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Social media post of the Honble Chief Minister congratulating Vishal and Rajesh on winning bronze at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Vishal and Rajesh on winning bronze at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_760.pdf"]
  },
  {
    id: 20260929007,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Social media post of the Honble Chief Minister congratulating Vidya Ramraj on winning gold at the Asian Games",
    summary: "Social media post of the Chief Minister congratulating Vidya Ramraj on winning gold at the Asian Games.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_759.pdf"]
  },
  {
    id: 20260929008,
    dept: ["Govt of TN"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Solatium and financial assistance to the family of the woman head constable who died while on duty in Ramanathapuram district",
    summary: "Solatium and financial assistance to the family of the woman head constable who died while on duty in Ramanathapuram district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_758.pdf"]
  },
  {
    id: 20260929009,
    dept: ["Labour Dept"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Employment and Training Department – Employment services recognised with Skoch award",
    summary: "Employment and Training Department – Employment services recognised with Skoch award.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_757.pdf"]
  },
  {
    id: 20260929010,
    dept: ["Govt of TN"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Tamil Nadu’s Journey to WorldSkills Shanghai 2026 - Tamil Version",
    summary: "Tamil Nadu’s Journey to WorldSkills Shanghai 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_t_756.pdf"]
  },
  {
    id: 20260929011,
    dept: ["Govt of TN"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Tamil Nadu’s Journey to WorldSkills Shanghai 2026 - English Version",
    summary: "Tamil Nadu’s Journey to WorldSkills Shanghai 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_e_756.pdf"]
  },
  {
    id: 20260929012,
    dept: ["CMO"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Honble Chief Minister appreciated Kovilpalayam Police Station head constable M. Velmurugan for his outstanding service",
    summary: "The Chief Minister appreciated Kovilpalayam Police Station head constable M. Velmurugan for his outstanding service.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926a.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926b.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926c.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_755.pdf"]
  },
  {
    id: 20260929013,
    dept: ["Govt of TN"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Poompuhar – Navarathiri kolu toys exhibition and sale from 28th September to 31st October 2026 - English Version",
    summary: "Poompuhar – Navarathiri kolu toys exhibition and sale from 28th September to 31st October 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_e_754.pdf"]
  },
  {
    id: 20260929014,
    dept: ["Govt of TN"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Poompuhar – Navarathiri kolu toys exhibition and sale from 28th September to 31st October 2026 - Tamil Version",
    summary: "Poompuhar – Navarathiri kolu toys exhibition and sale from 28th September to 31st October 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_t_754.pdf"]
  },
  {
    id: 20260929015,
    dept: ["Govt of TN"],
    date: "September 29, 2026",
    dateValue: "2026-09-29",
    title: "Honble Ministers paid floral tributes to former Chennai Mayor Sivaraj on his birth anniversary",
    summary: "The Ministers paid floral tributes to former Chennai Mayor Sivaraj on his birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_a.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_b.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr290926_753.pdf"]
  },
  {
    id: 20260930001,
    dept: ["School Education Dept"],
    date: "September 30, 2026",
    dateValue: "2026-09-30",
    title: "Honble Minister for Higher Education chaired a tripartite meeting on Annamalai University staff demands",
    summary: "The Minister for Higher Education chaired a tripartite meeting on Annamalai University staff demands.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr300926_he.jpg"],
    pdfUrls: []
  },
  {
    id: 20261008001,
    dept: ["CMO"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Tamil Nadu Chief Minister Launches ‘Dream Olympics’ Scheme and Distributes ₹8.57 Crore in Incentives to Athletes",
    summary: "Tamil Nadu Chief Minister Launches ‘Dream Olympics’ Scheme and Distributes ₹8.57 Crore in Incentives to Athletes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sd3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sd4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sd5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sd1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_809.pdf"]
  },
  {
    id: 20261008002,
    dept: ["School Education Dept"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Hon’ble Minister for the School Education Department Distributed Monthly Pension Orders to Journalists at Kalaivanar Arangam, Chennai",
    summary: "The Minister for the School Education Department Distributed Monthly Pension Orders to Journalists at Kalaivanar Arangam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sed1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_sed2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_813.pdf"]
  },
  {
    id: 20261008003,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "First Zonal Conference on ‘Winning Tamil Nadu – Vision Document’ and Northeast Monsoon Preparedness Held in Chennai",
    summary: "First Zonal Conference on ‘Winning Tamil Nadu – Vision Document’ and Northeast Monsoon Preparedness Held in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_rd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_rd2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_812.pdf"]
  },
  {
    id: 20261008004,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Tamil Nadu Government Issues Guidelines for Third-Party Certification of Building Permits in Industrial Layouts",
    summary: "Tamil Nadu Government Issues Guidelines for Third-Party Certification of Building Permits in Industrial Layouts.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_811.pdf"]
  },
  {
    id: 20261008005,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Hon’ble Agriculture Minister Leads Consultative Meeting with Private Sugar Mill Representatives in Chennai",
    summary: "The Agriculture Minister Leads Consultative Meeting with Private Sugar Mill Representatives in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_fw.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_810.pdf"]
  },
  {
    id: 20261008006,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Tamil Nadu Launches Youth-Led “Tuberculosis-Free JOSH” Team to Strengthen TB Eradication Efforts",
    summary: "Tamil Nadu Launches Youth-Led “Tuberculosis-Free JOSH” Team to Strengthen TB Eradication Efforts.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_hfw1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_hfw2.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_808.pdf"]
  },
  {
    id: 20261008007,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Public Distribution System – Public Grievance Redressal Camp to Be Held on 10 October 2026",
    summary: "Public Distribution System – Public Grievance Redressal Camp to Be Held on 10 October 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_807.pdf"]
  },
  {
    id: 20261008008,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Repayment of 7.39 Percent Tamil Nadu SDL 2026 - Tamil Version",
    summary: "Repayment of 7.39 Percent Tamil Nadu SDL 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_t_806.pdf"]
  },
  {
    id: 20261008009,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "Repayment of 7.39 Percent Tamil Nadu SDL 2026 - English Version",
    summary: "Repayment of 7.39 Percent Tamil Nadu SDL 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_e_806.pdf"]
  },
  {
    id: 20261008010,
    dept: ["Govt of TN"],
    date: "October 8, 2026",
    dateValue: "2026-10-08",
    title: "G.O sanctioning Rs.603.34 crore special incentive for sugarcane farmers for the crushing season 2025-2026",
    summary: "G.O sanctioning Rs.603.34 crore special incentive for sugarcane farmers for the crushing season 2025-2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_805.pdf"]
  },
  {
    id: 20261009001,
    dept: ["Co-operation Dept"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hon’ble Cooperation Minister inspected the dispatch of 700 metric tonnes of onions to fair price shops in Chennai",
    summary: "The Cooperation Minister inspected the dispatch of 700 metric tonnes of onions to fair price shops in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_cf1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_cf2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261009002,
    dept: ["School Education Dept"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hiroshima Deputy Governor paid a courtesy visit to the Hon’ble Minister for Higher Education at the Secretariat",
    summary: "Hiroshima Deputy Governor paid a courtesy visit to the Minister for Higher Education at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_he.jpg"],
    pdfUrls: []
  },
  {
    id: 20261009003,
    dept: ["Forests Dept"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hon’ble Minister for Environment and Climate Change inaugurated the Online Consent Management and Monitoring System (OCMMS) Help Desk – Tamil Version",
    summary: "The Minister for Environment and Climate Change inaugurated the Online Consent Management and Monitoring System (OCMMS) Help Desk – Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_t_819.pdf"]
  },
  {
    id: 20261009004,
    dept: ["Forests Dept"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hon’ble Minister for Environment and Climate Change inaugurated the Online Consent Management and Monitoring System (OCMMS) Help Desk – English Version",
    summary: "The Minister for Environment and Climate Change inaugurated the Online Consent Management and Monitoring System (OCMMS) Help Desk – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_e_819.pdf"]
  },
  {
    id: 20261009005,
    dept: ["Govt of TN"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "One-day entrepreneurship development workshop on value addition to moringa - Tamil Version",
    summary: "One-day entrepreneurship development workshop on value addition to moringa - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_t_818.pdf"]
  },
  {
    id: 20261009006,
    dept: ["Govt of TN"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "One-day entrepreneurship development workshop on value addition to moringa - English Version",
    summary: "One-day entrepreneurship development workshop on value addition to moringa - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_e_818.pdf"]
  },
  {
    id: 20261009007,
    dept: ["Govt of TN"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Entrepreneurship training on greens cultivation and value addition for three days – Tamil Version",
    summary: "Entrepreneurship training on greens cultivation and value addition for three days – Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_t_817.pdf"]
  },
  {
    id: 20261009008,
    dept: ["Govt of TN"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Entrepreneurship training on greens cultivation and value addition for three days – English Version",
    summary: "Entrepreneurship training on greens cultivation and value addition for three days – English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_e_817.pdf"]
  },
  {
    id: 20261009009,
    dept: ["Forests Dept"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hon’ble Forest Minister launched a wildlife ambulance at Guindy Children’s Nature Park - English Version",
    summary: "The Forest Minister launched a wildlife ambulance at Guindy Children’s Nature Park - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_e_816.pdf"]
  },
  {
    id: 20261009010,
    dept: ["Forests Dept"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hon’ble Forest Minister launched a wildlife ambulance at Guindy Children’s Nature Park - Tamil Version",
    summary: "The Forest Minister launched a wildlife ambulance at Guindy Children’s Nature Park - Tamil Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_fd1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_fd2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081026_fd3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_t_816.pdf"]
  },
  {
    id: 20261009011,
    dept: ["CMO"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Hon’ble Chief Minister social media post congratulating Ms. Navanethem Pillay on being awarded the Nobel Peace Prize for 2026",
    summary: "The Chief Minister social media post congratulating Ms. Navanethem Pillay on being awarded the Nobel Peace Prize for 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_815.pdf"]
  },
  {
    id: 20261009012,
    dept: ["CMO"],
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    title: "Social media post released by the Hon’ble Chief Minister of Tamil Nadu on the birth anniversary of Thiyagi Immanuel Sekaranar",
    summary: "Social media post released by the Chief Minister of Tamil Nadu on the birth anniversary of Thiyagi Immanuel Sekaranar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091026_814.pdf"]
  },
  {
    id: 20261010001,
    dept: ["Govt of TN"],
    date: "October 10, 2026",
    dateValue: "2026-10-10",
    title: "Asian Games medalist Joshna Chinappa promoted as Director Sports at Tamil Nadu Generation and Distribution Corporation",
    summary: "Asian Games medalist Joshna Chinappa promoted as Director Sports at Tamil Nadu Generation and Distribution Corporation.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101026.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101026_821.pdf"]
  },
  {
    id: 20261010002,
    dept: ["Govt of TN"],
    date: "October 10, 2026",
    dateValue: "2026-10-10",
    title: "By-elections to the Tamil Nadu Legislative Assembly constituencies of Maduranthakam and Dharapuram - Safe storage of EVM and VVPAT machines after counting of votes - Tamil Version",
    summary: "By-elections to the Tamil Nadu Legislative Assembly constituencies of Maduranthakam and Dharapuram - Safe storage of EVM and VVPAT machines after counting of votes - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101026_t_820.pdf"]
  },
  {
    id: 20261010003,
    dept: ["Govt of TN"],
    date: "October 10, 2026",
    dateValue: "2026-10-10",
    title: "By-elections to the Tamil Nadu Legislative Assembly constituencies of Maduranthakam and Dharapuram - Safe storage of EVM and VVPAT machines after counting of votes - English Version",
    summary: "By-elections to the Tamil Nadu Legislative Assembly constituencies of Maduranthakam and Dharapuram - Safe storage of EVM and VVPAT machines after counting of votes - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101026_e_820.pdf"]
  },
  {
    id: 20261011001,
    dept: ["CMO"],
    date: "October 11, 2026",
    dateValue: "2026-10-11",
    title: "Hon’ble Chief Minister saw off the Hon’ble Prime Minister of India at Chennai Airport",
    summary: "The Chief Minister saw off the Prime Minister of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261011002,
    dept: ["CMO"],
    date: "October 11, 2026",
    dateValue: "2026-10-11",
    title: "Hon’ble Chief Minister welcomed the Hon’ble Prime Minister of India at Chennai Airport",
    summary: "The Chief Minister welcomed the Prime Minister of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261011003,
    dept: ["Govt of TN"],
    date: "October 11, 2026",
    dateValue: "2026-10-11",
    title: "Hon’ble Prime Minister inaugurated development projects worth Rs 13,000 crore, including Chennai Metro Rail Project Phase II",
    summary: "The Prime Minister inaugurated development projects worth Rs 13,000 crore, including Chennai Metro Rail Project Phase II.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_6.jpg"],
    pdfUrls: []
  },
  {
    id: 20261011004,
    dept: ["CMO"],
    date: "October 11, 2026",
    dateValue: "2026-10-11",
    title: "Social media post by the Hon’ble Chief Minister of Tamil Nadu on the occasion of the International Day of the Girl Child",
    summary: "Social media post by the Chief Minister of Tamil Nadu on the occasion of the International Day of the Girl Child.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111026_822.pdf"]
  },
  {
    id: 20261012001,
    dept: ["CMO"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Newly elected office-bearers of the Bar Council of Tamil Nadu and Puducherry meet the Chief Minister",
    summary: "Newly elected office-bearers of the Bar Council of Tamil Nadu and Puducherry meet the Chief Minister.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261012002,
    dept: ["CMO"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Air Marshal Seethapalli Srinivas meets the Chief Minister at the Secretariat",
    summary: "Air Marshal Seethapalli Srinivas meets the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_5.jpg"],
    pdfUrls: []
  },
  {
    id: 20261012003,
    dept: ["CMO"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Newly elected MLAs Mrs. Maragatham Kumaravel and Mrs. Po. Sathiyabama meet the Chief Minister",
    summary: "On 12 Oct 2026 at the Secretariat, Mrs. Maragatham Kumaravel, winner of the Madurantakam Assembly by-election, and Mrs. Po. Sathiyabama, winner of the Dharapuram Assembly by-election, met CM C. Joseph Vijay and received his greetings after taking office as MLAs.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261012004,
    dept: ["CMO"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Former Indian cricketers Robin Singh and Banda Srinivasa Babu meet the Chief Minister at the Secretariat",
    summary: "Former Indian cricketers Robin Singh and Banda Srinivasa Babu meet the Chief Minister at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261012005,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Assembly Mrs. Maragatham Kumaravel takes oath as Member of the Legislative Assembly",
    summary: "Assembly Mrs. Maragatham Kumaravel takes oath as Member of the Legislative Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261012006,
    dept: ["CMO"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Hon’ble Chief Minister of Tamil Nadu conveys best wishes to Thiru Rajendra Vishwanath Arlekar on his appointment as Governor of Tamil Nadu",
    summary: "A social media post by CM C. Joseph Vijay (released 12 Oct 2026) congratulated Thiru Rajendra Vishwanath Arlekar on his appointment as Governor of Tamil Nadu and wished him success in work that protects Tamil Nadu's development, state rights and people's welfare. No other details.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_833.pdf"]
  },
  {
    id: 20261012007,
    dept: ["Health Dept"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Nilavembu Kudineer powder made available across government hospitals and primary health centres in Tamil Nadu - Tamil Version",
    summary: "Nilavembu Kudineer powder made available across government hospitals and primary health centres in Tamil Nadu - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_t_832.pdf"]
  },
  {
    id: 20261012008,
    dept: ["Health Dept"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Nilavembu Kudineer powder made available across government hospitals and primary health centres in Tamil Nadu - English Version",
    summary: "Nilavembu Kudineer powder made available across government hospitals and primary health centres in Tamil Nadu - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_e_832.pdf"]
  },
  {
    id: 20261012009,
    dept: ["Food and Civil Supplies Dept"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Hon’ble Minister for Food and Civil Supplies chairs the Price Monitoring Committee review meeting",
    summary: "The Minister for Food and Civil Supplies chairs the Price Monitoring Committee review meeting.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_21.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_831.pdf"]
  },
  {
    id: 20261012010,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Newly elected members of the Tamil Nadu Legislative Assembly take oath in the Speaker’s chamber",
    summary: "Newly elected members of the Tamil Nadu Legislative Assembly take oath in the Speaker’s chamber.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_830.pdf"]
  },
  {
    id: 20261012011,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Newly elected MLAs from Maduranthakam and Dharapuram constituencies take oath in the Tamil Nadu Legislative Assembly",
    summary: "Newly elected MLAs from Maduranthakam and Dharapuram constituencies take oath in the Tamil Nadu Legislative Assembly.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_828.pdf"]
  },
  {
    id: 20261012012,
    dept: ["Labour Dept"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Hon’ble Minister for Labour Welfare and Skill Development distributes welfare assistance to unorganised sector workers",
    summary: "The Minister for Labour Welfare and Skill Development distributes welfare assistance to unorganised sector workers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_19.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_827.pdf"]
  },
  {
    id: 20261012013,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "All India Civil Services Coaching Centre publishes marks of assessment test candidates for the 2027 UPSC Civil Services Preliminary Examination incentive scheme - English Version",
    summary: "All India Civil Services Coaching Centre publishes marks of assessment test candidates for the 2027 UPSC Civil Services Preliminary Examination incentive scheme - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_e_826.pdf"]
  },
  {
    id: 20261012014,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "All India Civil Services Coaching Centre publishes marks of assessment test candidates for the 2027 UPSC Civil Services Preliminary Examination incentive scheme - Tamil Version",
    summary: "All India Civil Services Coaching Centre publishes marks of assessment test candidates for the 2027 UPSC Civil Services Preliminary Examination incentive scheme - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_t_826.pdf"]
  },
  {
    id: 20261012015,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Restoration of power supply on the first floor of the Secretariat",
    summary: "Restoration of power supply on the first floor of the Secretariat.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_825.pdf"]
  },
  {
    id: 20261012016,
    dept: ["Govt of TN"],
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    title: "Hon’ble Minister for Social Justice inaugurates Social Justice Trust and acknowledges financial support from Mahindra World City Developers Limited for classrooms at Ekalavya Model Residential School",
    summary: "The Minister for Social Justice inaugurates Social Justice Trust and acknowledges financial support from Mahindra World City Developers Limited for classrooms at Ekalavya Model Residential School.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_11.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121026_824.pdf"]
  },
  {
    id: 20261013001,
    dept: ["School Education Dept"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Hon’ble Minister for School Education chairs review meeting with education officers at Anna Centenary Library Complex",
    summary: "The Minister for School Education chairs review meeting with education officers at Anna Centenary Library Complex.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_25.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_26.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_27.jpg"],
    pdfUrls: []
  },
  {
    id: 20261013002,
    dept: ["CMO"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Hon’ble Chief Minister of Tamil Nadu participates in Vijayawada Utsav alongside the Hon’ble Chief Minister of Andhra Pradesh",
    summary: "The Chief Minister of Tamil Nadu participates in Vijayawada Utsav alongside the Chief Minister of Andhra Pradesh.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_19.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_20.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_21.jpg"],
    pdfUrls: []
  },
  {
    id: 20261013003,
    dept: ["CMO"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Hon’ble Andhra Pradesh Chief Minister honours Hon’ble Tamil Nadu Chief Minister with a ponnadai and presents a memento",
    summary: "The Andhra Pradesh Chief Minister honours the Tamil Nadu Chief Minister with a ponnadai and presents a memento.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_14.jpg"],
    pdfUrls: []
  },
  {
    id: 20261013004,
    dept: ["CMO"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Hon’ble Andhra Pradesh Chief Minister welcomes Hon’ble Tamil Nadu Chief Minister in Vijayawada for discussions on the Godavari-Cauvery linking project and the release of additional Krishna river water to Chennai city",
    summary: "On 13 Oct 2026 Andhra Pradesh CM N. Chandrababu Naidu welcomed CM C. Joseph Vijay with a bouquet at his residence in Vijayawada, and AP Minister Nara Lokesh also received him. The visit was for talks on the Godavari–Cauvery link project and release of additional Krishna water to Chennai; no outcome of the talks is reported.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261013005,
    dept: ["CMO"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Hon’ble Chief Minister of Tamil Nadu offers prayers at Sri Kanaka Durga Temple in Vijayawada",
    summary: "The Chief Minister of Tamil Nadu offers prayers at Sri Kanaka Durga Temple in Vijayawada.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261013006,
    dept: ["CMO"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Hon’ble Chief Minister of Tamil Nadu arrives in Vijayawada to discuss water-sharing issues and is welcomed at the airport by the Hon’ble Minister for Municipal Administration and Urban Development of Andhra Pradesh",
    summary: "The Chief Minister of Tamil Nadu arrives in Vijayawada to discuss water-sharing issues and is welcomed at the airport by the Minister for Municipal Administration and Urban Development of Andhra Pradesh.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261013007,
    dept: ["Govt of TN"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Application deadline extended to 9 November 2026 for overseas postgraduate scholarships for minority Muslim students",
    summary: "Application deadline extended to 9 November 2026 for overseas postgraduate scholarships for minority Muslim students.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_838.pdf"]
  },
  {
    id: 20261013008,
    dept: ["Govt of TN"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Indian Medicine and Homoeopathy Commission announces admissions to AYUSH diploma courses for the academic year 2026–2027 - English Version",
    summary: "Indian Medicine and Homoeopathy Commission announces admissions to AYUSH diploma courses for the academic year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_e_836.pdf"]
  },
  {
    id: 20261013009,
    dept: ["Govt of TN"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Indian Medicine and Homoeopathy Commission announces admissions to AYUSH diploma courses for the academic year 2026–2027 - Tamil Version",
    summary: "Indian Medicine and Homoeopathy Commission announces admissions to AYUSH diploma courses for the academic year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_t_836.pdf"]
  },
  {
    id: 20261013010,
    dept: ["Forests Dept"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Tamil Nadu Government announces Environmental Awards for 2025",
    summary: "Tamil Nadu Government announces Environmental Awards for 2025.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_835.pdf"]
  },
  {
    id: 20261013011,
    dept: ["CMO"],
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    title: "Social media post by the Hon’ble Chief Minister of Tamil Nadu commemorating martyr Shankaralinganar",
    summary: "Social media post by the Chief Minister of Tamil Nadu commemorating martyr Shankaralinganar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131026_834.pdf"]
  },
  {
    id: 20261014001,
    dept: ["Govt of TN"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Hon’ble Minister for Fisheries and Fishermen Welfare welcomes newly appointed Governor Rajendra Viswanath Arlekar to Tamil Nadu",
    summary: "The Minister for Fisheries and Fishermen Welfare welcomes newly appointed Governor Rajendra Viswanath Arlekar to Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_16.jpg"],
    pdfUrls: []
  },
  {
    id: 20261014002,
    dept: ["CMO"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Lieutenant Generals of the Indian Army meet the Hon’ble Chief Minister of Tamil Nadu at the Secretariat",
    summary: "Lieutenant Generals of the Indian Army meet the Chief Minister of Tamil Nadu at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_5.jpg"],
    pdfUrls: []
  },
  {
    id: 20261014003,
    dept: ["School Education Dept"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Hon’ble Minister for School Education, Tamil Development, News and Publicity inaugurates artificial intelligence training for postgraduate teachers",
    summary: "The Minister for School Education, Tamil Development, News and Publicity inaugurates artificial intelligence training for postgraduate teachers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261014004,
    dept: ["Govt of TN"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Hon’ble Ministers chair consultative meeting on preparations for Deepathi Thiruvathikai 2026 at Arulmigu Arunachaleswarar Temple, Tiruvannamalai",
    summary: "The Ministers chair consultative meeting on preparations for Deepathi Thiruvathikai 2026 at Arulmigu Arunachaleswarar Temple, Tiruvannamalai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_3.jpg"],
    pdfUrls: []
  },
  {
    id: 20261014005,
    dept: ["Govt of TN"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Census 2027 to deploy over 1.6 lakh personnel for population enumeration across Tamil Nadu",
    summary: "Census 2027 to deploy over 1.6 lakh personnel for population enumeration across Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_845.pdf"]
  },
  {
    id: 20261014006,
    dept: ["Energy Dept"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "BIS Standards Festival 2026 highlights the role of standards in ensuring affordable and clean energy",
    summary: "BIS Standards Festival 2026 highlights the role of standards in ensuring affordable and clean energy.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_15.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_844.pdf"]
  },
  {
    id: 20261014007,
    dept: ["Govt of TN"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Applications invited for the Kottai Ameer Religious Harmony Medal 2027",
    summary: "Applications invited for the Kottai Ameer Religious Harmony Medal 2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_843.pdf"]
  },
  {
    id: 20261014008,
    dept: ["Revenue Dept"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Revenue Development Committee holds its fifth meeting to discuss measures for enhancing the State’s revenue - English Version",
    summary: "Revenue Development Committee holds its fifth meeting to discuss measures for enhancing the State’s revenue - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_e_842.pdf"]
  },
  {
    id: 20261014009,
    dept: ["Revenue Dept"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Revenue Development Committee holds its fifth meeting to discuss measures for enhancing the State’s revenue - Tamil Version",
    summary: "Revenue Development Committee holds its fifth meeting to discuss measures for enhancing the State’s revenue - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_t_842.pdf"]
  },
  {
    id: 20261014010,
    dept: ["CMO"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Hon’ble Chief Minister inspects flood prevention preparatory works at Okkiyam Maduvu in South Chennai",
    summary: "The Chief Minister inspects flood prevention preparatory works at Okkiyam Maduvu in South Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_8.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_841.pdf"]
  },
  {
    id: 20261014011,
    dept: ["CMO"],
    date: "October 14, 2026",
    dateValue: "2026-10-14",
    title: "Social media post by the Hon’ble Chief Minister of Tamil Nadu congratulating the newly appointed Additional Judges of the Madras High Court",
    summary: "Social media post by the Chief Minister of Tamil Nadu congratulating the newly appointed Additional Judges of the Madras High Court.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141026_839.pdf"]
  },
  {
    id: 20261015001,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Hon’ble Minister of Public Works and Sports Development inaugurates the State Level Chief Ministers Cup 2026 Games by lighting the sports flame at Jawaharlal Nehru Indoor Stadium in Chennai",
    summary: "The Minister of Public Works and Sports Development inaugurates the State Level Chief Ministers Cup 2026 Games by lighting the sports flame at Jawaharlal Nehru Indoor Stadium in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_15.jpg"],
    pdfUrls: []
  },
  {
    id: 20261015002,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "JSW Group Chairman and Managing Director Sajjan Jindal calls on Hon’ble Chief Minister of Tamil Nadu at the Secretariat",
    summary: "CM C. Joseph Vijay met JSW Group Chairman & MD Sajjan Jindal at the Secretariat on 15.10.2026. Also present: P.K. Murugan (head, JSW Steel Vijayanagar), Ashraf Ali Khan (Executive VP, JSW Steel) and Jyoti Panda (Senior VP, JSW Energy). No investment figures or outcomes are stated.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_12.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261015003,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Hon’ble Chief Minister meets Tamil Nadu Governor Rajendra Viswanath Arlekar and extends congratulations on his appointment",
    summary: "The Chief Minister meets Tamil Nadu Governor Rajendra Viswanath Arlekar and extends congratulations on his appointment.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_14.jpg"],
    pdfUrls: []
  },
  {
    id: 20261015004,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Hon’ble Chief Minister inspects flood prevention works at the junction of Otteri Nalla Canal and Buckingham Canal in Chennai",
    summary: "The Chief Minister inspects flood prevention works at the junction of Otteri Nalla Canal and Buckingham Canal in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261015005,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Ho’nble Chief Minister holds bilateral talks with Singapore delegation to strengthen economic ties and attract investments to Tamil Nadu",
    summary: "CM C. Joseph Vijay held bilateral talks with a Singapore Government delegation led by Deputy Prime Minister Gan Kim Yong on strengthening Tamil Nadu–Singapore economic ties and more Singaporean investment in Tamil Nadu. Industries Minister S. Keerthana, Singapore High Commissioner Simon Wong and Singapore EDB officials attended. No investment figures stated.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_1.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261015006,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Public welcomes Hon’ble Chief Minister at the inauguration of CapitaLand Data Center Chennai 01 in Ambattur",
    summary: "On 15 Oct 2026 CM C. Joseph Vijay inaugurated CapitaLand Data Centre Chennai 01 at Ambattur, Chennai, rolling a pineapple per Singaporean tradition, and received an enthusiastic public welcome. Singapore Deputy PM Gan Kim Yong, Industries Minister S. Keerthana and CapitaLand India Trust CEO Gauri Shankar Nagabhushanam attended. No capacity or investment figures given.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_5.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261015007,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Second Regional Conference on Victory Tamil Nadu Vision Document Implementation and Northeast Monsoon Preparations held in Coimbatore by the Rural Development and Panchayat Raj Department",
    summary: "Second Regional Conference on Victory Tamil Nadu Vision Document Implementation and Northeast Monsoon Preparations held in Coimbatore by the Rural Development and Panchayat Raj Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_18.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_855.pdf"]
  },
  {
    id: 20261015008,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Special drive conducted across Tamil Nadu to ensure no eligible voter is left out of the electoral roll - Tamil Version",
    summary: "Special drive conducted across Tamil Nadu to ensure no eligible voter is left out of the electoral roll - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_t_854.pdf"]
  },
  {
    id: 20261015009,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Special drive conducted across Tamil Nadu to ensure no eligible voter is left out of the electoral roll - English Version",
    summary: "Special drive conducted across Tamil Nadu to ensure no eligible voter is left out of the electoral roll - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_e_854.pdf"]
  },
  {
    id: 20261015010,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Women Farmers Day celebrated under the leadership of the Hon’ble Minister for Agriculture and Farmers Welfare in Chennai",
    summary: "Women Farmers Day celebrated under the leadership of the Minister for Agriculture and Farmers Welfare in Chennai.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_853.pdf"]
  },
  {
    id: 20261015011,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Sannaraka rice sold at Rs. 30 per kg through Amudham and Cooperative Stores to ensure uninterrupted supply of essential commodities",
    summary: "Sannaraka rice sold at Rs. 30 per kg through Amudham and Cooperative Stores to ensure uninterrupted supply of essential commodities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_852.pdf"]
  },
  {
    id: 20261015012,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Tamil Nadu Government announces repayment of 7.05 percent Tamil Nadu SDL 2026 on 20 November 2026 - English Version",
    summary: "Tamil Nadu Government announces repayment of 7.05 percent Tamil Nadu SDL 2026 on 20 November 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_e_851.pdf"]
  },
  {
    id: 20261015013,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Tamil Nadu Government announces repayment of 7.05 percent Tamil Nadu SDL 2026 on 20 November 2026 - Tamil Version",
    summary: "Tamil Nadu Government announces repayment of 7.05 percent Tamil Nadu SDL 2026 on 20 November 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_t_851.pdf"]
  },
  {
    id: 20261015014,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Directorate of Tribal Welfare invites applications for Project Manager and Assistant Project Manager posts on a contractual basis",
    summary: "Directorate of Tribal Welfare invites applications for Project Manager and Assistant Project Manager posts on a contractual basis.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_850.pdf"]
  },
  {
    id: 20261015015,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Hon’ble Chief Minister releases Tamil Nadu Semiconductor Ecosystem Plan to attract investments and strengthen advanced manufacturing",
    summary: "On 15 Oct 2026 at the Secretariat, CM C. Joseph Vijay released the Tamil Nadu Semiconductor Ecosystem Plan with two tracks: extra state incentives on top of Union support for projects approved under Semicon India Programme 2.0/India Semiconductor Mission (approved 15 Jul 2026), and customised incentives for eligible strategic projects outside the Union scheme. It follows the Mathuramangalam semiconductor park announced 31 Aug 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_11.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_849.pdf"],
    highlight: true
  },
  {
    id: 20261015016,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Hon’ble Chief Minister writes to Union Minister of External Affairs seeking release of 25 Tamil Nadu fishermen arrested by Maldivian Coast Guard",
    summary: "The Chief Minister writes to Union Minister of External Affairs seeking release of 25 Tamil Nadu fishermen arrested by Maldivian Coast Guard.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_848.pdf"]
  },
  {
    id: 20261015017,
    dept: ["Govt of TN"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Hon’ble Speaker of the Legislative Assembly and Ministers pay floral tributes to former President Dr. A. P. J. Abdul Kalam on his birth anniversary",
    summary: "The Speaker of the Legislative Assembly and Ministers pay floral tributes to former President Dr. A. P. J. Abdul Kalam on his birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_10.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_847.pdf"]
  },
  {
    id: 20261015018,
    dept: ["CMO"],
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    title: "Social media post by the Hon’ble Chief Minister of Tamil Nadu wishing former President Dr. A. P. J. Abdul Kalam on his birth anniversary",
    summary: "Social media post by the Chief Minister of Tamil Nadu wishing former President Dr. A. P. J. Abdul Kalam on his birth anniversary.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151026_846.pdf"]
  },
  {
    id: 20261016001,
    dept: ["School Education Dept"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Speaker inaugurates the first meeting of the Legislative Assembly Library Committee for 2026 to 2027 at Omandurar Government Estate, Chennai",
    summary: "The Speaker inaugurates the first meeting of the Legislative Assembly Library Committee for 2026 to 2027 at Omandurar Government Estate, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_25.JPG"],
    pdfUrls: []
  },
  {
    id: 20261016002,
    dept: ["CMO"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Chief Minister of Tamil Nadu presents house allotment order to a differently abled beneficiary under the Tamil Nadu Urban Habitat Development Board",
    summary: "The Chief Minister of Tamil Nadu presents house allotment order to a differently abled beneficiary under the Tamil Nadu Urban Habitat Development Board.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_18.jpg"],
    pdfUrls: []
  },
  {
    id: 20261016003,
    dept: ["CMO"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Chief Minister of Tamil Nadu distributes welfare assistance worth 34 crore 72 lakh rupees to 9343 beneficiaries in Coimbatore",
    summary: "The Chief Minister of Tamil Nadu distributes welfare assistance worth 34 crore 72 lakh rupees to 9343 beneficiaries in Coimbatore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_19.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_20.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_21.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_22.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_23.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_24.jpg"],
    pdfUrls: []
  },
  {
    id: 20261016004,
    dept: ["CMO"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Chief Minister of Tamil Nadu inaugurates 89 completed projects worth 408.25 crore rupees at a government function in Coimbatore",
    summary: "The Chief Minister of Tamil Nadu inaugurates 89 completed projects worth 408.25 crore rupees at a government function in Coimbatore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_17.jpg"],
    pdfUrls: []
  },
  {
    id: 20261016005,
    dept: ["CMO"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Chief Minister of Tamil Nadu receives a warm welcome from the public on arrival in Coimbatore",
    summary: "The Chief Minister of Tamil Nadu receives a warm welcome from the public on arrival in Coimbatore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_6.jpg"],
    pdfUrls: []
  },
  {
    id: 20261016006,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Transport Department makes special bus arrangements for the public to travel to their native places for Ayudha Puja",
    summary: "Transport Department makes special bus arrangements for the public to travel to their native places for Ayudha Puja.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_864.pdf"]
  },
  {
    id: 20261016007,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Applications invited for the Anna Medal for Gallantry Award 2027 - English Version",
    summary: "Applications invited for the Anna Medal for Gallantry Award 2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_e_863.pdf"]
  },
  {
    id: 20261016008,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Applications invited for the Anna Medal for Gallantry Award 2027 - Tamil Version",
    summary: "Applications invited for the Anna Medal for Gallantry Award 2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_t_863.pdf"]
  },
  {
    id: 20261016009,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Special summary revision of photo electoral rolls for 2027 announced by the Election Commission of India - Tamil Version",
    summary: "Special summary revision of photo electoral rolls for 2027 announced by the Election Commission of India - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_t_862.pdf"]
  },
  {
    id: 20261016010,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Special summary revision of photo electoral rolls for 2027 announced by the Election Commission of India - English Version",
    summary: "Special summary revision of photo electoral rolls for 2027 announced by the Election Commission of India - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_e_862.pdf"]
  },
  {
    id: 20261016011,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Intensive inspections of omni buses to prevent overcharging ahead of Ayudha Puja and Vijayadashami holidays",
    summary: "Intensive inspections of omni buses to prevent overcharging ahead of Ayudha Puja and Vijayadashami holidays.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_861.pdf"]
  },
  {
    id: 20261016012,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Notification inviting applications for membership in the State Advisory Board for Persons with Disabilities",
    summary: "Notification inviting applications for membership in the State Advisory Board for Persons with Disabilities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_860.pdf"]
  },
  {
    id: 20261016013,
    dept: ["Govt of TN"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Minister of Agriculture and Horticulture urges cotton farmers to benefit from the Cotton Revival Movement with an allocation of 26.21 crore rupees for 2026 to 2027",
    summary: "The Minister of Agriculture and Horticulture urges cotton farmers to benefit from the Cotton Revival Movement with an allocation of 26.21 crore rupees for 2026 to 2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_859.pdf"]
  },
  {
    id: 20261016014,
    dept: ["CMO"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Chief Ministerof Tamil Nadu inaugurates Periyar Arivulagam mega library and science centre built at a cost of 301.71 crore rupees in Coimbatore",
    summary: "On 16.10.2026 CM inaugurated the 'Periyar Arivulagam' mega library and science centre at Anupparpalayam, Coimbatore, built for ₹301.71 crore on 6.96 acres (ground + 7 floors, 1,98,000 sq ft). It has ~1,00,000 books, a 356-seat auditorium, 90-seat planetarium, 100-seat observatory, STEM/VR/AR labs, an incubation centre and parking for 130 cars and 450 two-wheelers. He also unveiled a Periyar statue there.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_857.pdf"]
  },
  {
    id: 20261016015,
    dept: ["CMO"],
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    title: "Hon’ble Chief Minister of Tamil Nadu pays tribute to freedom fighter Veerapandia Kattabomman on his commemoration day",
    summary: "The Chief Minister of Tamil Nadu pays tribute to freedom fighter Veerapandia Kattabomman on his commemoration day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161026_856.pdf"]
  },
  {
    id: 20261017001,
    dept: ["Food and Civil Supplies Dept"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Hon’ble Ministers for Food and Food Supplies and Cooperatives launch the sale of Sannaraka rice at Rs. 30 per kg through cooperative and Amutham stores across Tamil Nadu.",
    summary: "The Ministers for Food and Food Supplies and Cooperatives launch the sale of Sannaraka rice at Rs. 30 per kg through cooperative and Amutham stores across Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261017002,
    dept: ["Govt of TN"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Hon’ble Minister for Social Justice inspects the newly constructed Social Welfare Girls Hostel at Kodambakkam, Chennai",
    summary: "The Minister for Social Justice inspects the newly constructed Social Welfare Girls Hostel at Kodambakkam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_6.jpg"],
    pdfUrls: []
  },
  {
    id: 20261017003,
    dept: ["Revenue Dept"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Chief Secretary chairs review meeting on North-East monsoon preparedness and disaster management measures in Tamil Nadu",
    summary: "Chief Secretary chairs review meeting on North-East monsoon preparedness and disaster management measures in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261017004,
    dept: ["Govt of TN"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Intensive inspections of omni buses to prevent overcharging ahead of the Ayudha Puja and Vijayadashami holidays",
    summary: "Intensive inspections of omni buses to prevent overcharging ahead of the Ayudha Puja and Vijayadashami holidays.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_870.pdf"]
  },
  {
    id: 20261017005,
    dept: ["Govt of TN"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Public can register complaints with Greater Chennai Corporation officials and the Integrated Control Centre regarding North East monsoon issues",
    summary: "Public can register complaints with Greater Chennai Corporation officials and the Integrated Control Centre regarding North East monsoon issues.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_869.pdf"]
  },
  {
    id: 20261017006,
    dept: ["CMO"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Hon’ble Chief Minister of Tamil Nadu announces state honours for the last rites of composer Deva.",
    summary: "The Chief Minister of Tamil Nadu announces state honours for the last rites of composer Deva.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_867.pdf"]
  },
  {
    id: 20261017007,
    dept: ["Govt of TN"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "60 students of Tamil Nadu Vocational Training Institute set a national record by securing first place",
    summary: "60 students of Tamil Nadu Vocational Training Institute set a national record by securing first place.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_866.pdf"]
  },
  {
    id: 20261017008,
    dept: ["CMO"],
    date: "October 17, 2026",
    dateValue: "2026-10-17",
    title: "Hon’ble Chief Minister pays floral tribute to renowned film music composer Deva at his residence in Chennai",
    summary: "The Chief Minister pays floral tribute to renowned film music composer Deva at his residence in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_4.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171026_865.pdf"]
  },
  {
    id: 20261018001,
    dept: ["CMO"],
    date: "October 18, 2026",
    dateValue: "2026-10-18",
    title: "Hon’ble Chief Minister of Tamil Nadu chairs review meeting on North East monsoon preparedness and rain relief operations at Ripon Building, Chennai",
    summary: "The Chief Minister of Tamil Nadu chairs review meeting on North East monsoon preparedness and rain relief operations at Ripon Building, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261018002,
    dept: ["CMO"],
    date: "October 18, 2026",
    dateValue: "2026-10-18",
    title: "Hon’ble Chief Minister of Tamil Nadu inspects North East monsoon precautionary measures and the Integrated Command and Control Centre in Chennai.",
    summary: "The Chief Minister of Tamil Nadu inspects North East monsoon precautionary measures and the Integrated Command and Control Centre in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_4.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_872.pdf"]
  },
  {
    id: 20261018003,
    dept: ["Govt of TN"],
    date: "October 18, 2026",
    dateValue: "2026-10-18",
    title: "Greater Chennai Corporation carries out round the clock rescue operations following heavy rains, with smooth traffic flow in all 22 tunnels",
    summary: "Greater Chennai Corporation carries out round the clock rescue operations following heavy rains, with smooth traffic flow in all 22 tunnels.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181026_871.pdf"]
  },
  {
    id: 20261019001,
    dept: ["CMO"],
    date: "October 19, 2026",
    dateValue: "2026-10-19",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates Tamil Nadu skaters for winning medals and creating a record at the 2026 World Skating Championships in Paraguay",
    summary: "The Chief Minister of Tamil Nadu congratulates Tamil Nadu skaters for winning medals and creating a record at the 2026 World Skating Championships in Paraguay.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191026_876.pdf"]
  },
  {
    id: 20261019002,
    dept: ["CMO"],
    date: "October 19, 2026",
    dateValue: "2026-10-19",
    title: "Hon’ble Chief Minister of Tamil Nadu announces new schemes for the development and upliftment of the Dharapuram Assembly Constituency.",
    summary: "The Chief Minister of Tamil Nadu announces new schemes for the development and upliftment of the Dharapuram Assembly Constituency.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191026_875.pdf"]
  },
  {
    id: 20261019003,
    dept: ["CMO"],
    date: "October 19, 2026",
    dateValue: "2026-10-19",
    title: "Hon’ble Chief Minister of Tamil Nadu announces new schemes for the development and upliftment of the Madhurantakam Assembly Constituency.",
    summary: "The Chief Minister of Tamil Nadu announces new schemes for the development and upliftment of the Madhurantakam Assembly Constituency.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191026_874.pdf"]
  },
  {
    id: 20261019004,
    dept: ["CMO"],
    date: "October 19, 2026",
    dateValue: "2026-10-19",
    title: "Hon’ble Chief Minister of Tamil Nadu extends greetings on the occasion of Ayudha Puja and Vijayadashami.",
    summary: "The Chief Minister of Tamil Nadu extends greetings on the occasion of Ayudha Puja and Vijayadashami.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191026_873.pdf"]
  },
  {
    id: 20261020001,
    dept: ["CMO"],
    date: "October 20, 2026",
    dateValue: "2026-10-20",
    title: "Chief Ministers Cup Sports Competitions 2026 Minister presents prizes to winning teams in college football tournament",
    summary: "Chief Ministers Cup Sports Competitions 2026 Minister presents prizes to winning teams in college football tournament.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201026_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261020002,
    dept: ["CMO"],
    date: "October 20, 2026",
    dateValue: "2026-10-20",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates Jehan Torap Madan on winning the bronze medal in the Men’s Singles Class 1 Table Tennis event at the Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates Jehan Torap Madan on winning the bronze medal in the Men’s Singles Class 1 Table Tennis event at the Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201026_878.pdf"]
  },
  {
    id: 20261020003,
    dept: ["CMO"],
    date: "October 20, 2026",
    dateValue: "2026-10-20",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates Sahana Ravi on winning the bronze medal in the Women’s Class 9 Table Tennis event at the Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates Sahana Ravi on winning the bronze medal in the Women’s Class 9 Table Tennis event at the Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201026_877.pdf"]
  },
  {
    id: 20261021001,
    dept: ["CMO"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "The Hon’ble Chief Minister of Tamil Nadu visits the rainwater harvesting model house at the Tamil Nadu Drinking Water and Drainage Board Headquarters, Chepauk, Chennai",
    summary: "The Chief Minister of Tamil Nadu visits the rainwater harvesting model house at the Tamil Nadu Drinking Water and Drainage Board Headquarters, Chepauk, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_14.jpg"],
    pdfUrls: []
  },
  {
    id: 20261021002,
    dept: ["Govt of TN"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "The Hon’ble Speaker of the Legislative Assembly inaugurates the first meeting of the Tamil Nadu Legislative Assembly Evaluation Committee for 2026 to 2027 at Omandurar, Chennai",
    summary: "The Speaker of the Legislative Assembly inaugurates the first meeting of the Tamil Nadu Legislative Assembly Evaluation Committee for 2026 to 2027 at Omandurar, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261021003,
    dept: ["Govt of TN"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "Repayment of outstanding 6.84 percent Tamil Nadu State Development Loan 2026 on November 23, 2026 - Tamil Version",
    summary: "Repayment of outstanding 6.84 percent Tamil Nadu State Development Loan 2026 on November 23, 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_t_884.pdf"]
  },
  {
    id: 20261021004,
    dept: ["Govt of TN"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "Repayment of outstanding 6.84 percent Tamil Nadu State Development Loan 2026 on November 23, 2026 - English Version",
    summary: "Repayment of outstanding 6.84 percent Tamil Nadu State Development Loan 2026 on November 23, 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_e_884.pdf"]
  },
  {
    id: 20261021005,
    dept: ["CMO"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates the Indian team and Tamil Nadu athlete Sivarajan Solaimalai on winning the silver medal in Men’s Doubles Badminton at the 5th Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates the Indian team and Tamil Nadu athlete Sivarajan Solaimalai on winning the silver medal in Men’s Doubles Badminton at the 5th Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_883.pdf"]
  },
  {
    id: 20261021006,
    dept: ["CMO"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "As per the orders of the Hon’ble Chief Minister of Tamil Nadu, Rs. 71 crore allocated to increase daily petty expenses for police stations across the state to promote corruption free administration",
    summary: "As per the orders of the Chief Minister of Tamil Nadu, Rs. 71 crore allocated to increase daily petty expenses for police stations across the state to promote corruption free administration.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_882.pdf"]
  },
  {
    id: 20261021007,
    dept: ["CMO"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates Kasthuri Rajamani on winning the silver medal in the Women’s 67 kg Powerlifting event at the 5th Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates Kasthuri Rajamani on winning the silver medal in the Women’s 67 kg Powerlifting event at the 5th Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_881.pdf"]
  },
  {
    id: 20261021008,
    dept: ["CMO"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "Hon’ble Chief Minister pays tribute to police personnel on Police Valor Day and provides ₹5.96 crore in insurance assistance to their families",
    summary: "The Chief Minister pays tribute to police personnel on Police Valor Day and provides ₹5.96 crore in insurance assistance to their families.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_10.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_880.pdf"]
  },
  {
    id: 20261021009,
    dept: ["CMO"],
    date: "October 21, 2026",
    dateValue: "2026-10-21",
    title: "Hon’ble Chief Minister pays tribute to martyred police personnel on Police Valor Day",
    summary: "The Chief Minister pays tribute to martyred police personnel on Police Valor Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211026_879.pdf"]
  },
  {
    id: 20261022001,
    dept: ["Water Resources Dept"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Hon’ble Minister for Rural Development and Water Resources receives the World Heritage Irrigation Structure Award and Certificate for 2026 awarded to Pechiparai Dam",
    summary: "The Minister for Rural Development and Water Resources receives the World Heritage Irrigation Structure Award and Certificate for 2026 awarded to Pechiparai Dam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_17.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261022002,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "A consultation meeting on the waiver of cooperative crop loans for farmers was held at the Secretariat in the presence of the Hon’ble Ministers and senior government officials",
    summary: "A consultation meeting on the waiver of cooperative crop loans for farmers was held at the Secretariat in the presence of the Ministers and senior government officials.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_16.JPG"],
    pdfUrls: []
  },
  {
    id: 20261022003,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Hon’ble Speaker of the Legislative Assembly inaugurates the first meeting of the Tamil Nadu Legislative Assembly Petitions Committee for 2026 to 2027 at Omandurar Government Estate, Chennai",
    summary: "The Speaker of the Legislative Assembly inaugurates the first meeting of the Tamil Nadu Legislative Assembly Petitions Committee for 2026 to 2027 at Omandurar Government Estate, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_15.jpg"],
    pdfUrls: []
  },
  {
    id: 20261022004,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister of Tamil Nadu reviews monsoon preparedness with District Collectors of districts under very heavy rainfall warning",
    summary: "The Chief Minister of Tamil Nadu reviews monsoon preparedness with District Collectors of districts under very heavy rainfall warning.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261022005,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister issues government order for free supply of 45 kg of sandalwood for Nagore Dargah Kanduri Festival",
    summary: "The Chief Minister issues government order for free supply of 45 kg of sandalwood for Nagore Dargah Kanduri Festival.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_3.jpg"],
    pdfUrls: []
  },
  {
    id: 20261022006,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Australian Ambassador and delegation call on the Hon’ble Chief Minister of Tamil Nadu at the Secretariat",
    summary: "Australian Ambassador and delegation call on the Chief Minister of Tamil Nadu at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261022007,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister felicitates 11 officers promoted to the Indian Administrative Service",
    summary: "The Chief Minister felicitates 11 officers promoted to the Indian Administrative Service.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261022008,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister assures necessary support for expediting railway projects in Tamil Nadu during meeting with Southern Railway General Manager",
    summary: "The Chief Minister assures necessary support for expediting railway projects in Tamil Nadu during meeting with Southern Railway General Manager.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261022009,
    dept: ["Food and Civil Supplies Dept"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Government of Tamil Nadu increases food charges for students in hostels run by the Social Justice Department, benefiting 1,16,424 students",
    summary: "The Government of Tamil Nadu increases food charges for students in hostels run by the Social Justice Department, benefiting 1,16,424 students.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_900.pdf"]
  },
  {
    id: 20261022010,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Hon’ble Minister for Human Resources Management distributes departmental allotment orders to 22 candidates appointed as Assistant Section Officers in the Tamil Nadu Secretariat through the TNPSC Group II examination",
    summary: "The Minister for Human Resources Management distributes departmental allotment orders to 22 candidates appointed as Assistant Section Officers in the Tamil Nadu Secretariat through the TNPSC Group II examination.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_14.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_899.pdf"]
  },
  {
    id: 20261022011,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Hon’ble Chief Minister of Tamil Nadu congratulates athlete Solairaj Dharmaraj on winning the gold medal in the Men’s Long Jump T64 category at the 5th Asian Para Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates athlete Solairaj Dharmaraj on winning the gold medal in the Men’s Long Jump T64 category at the 5th Asian Para Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_898.pdf"]
  },
  {
    id: 20261022012,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Quotations invited from eligible agencies, institutions, consultants and individual professionals for the formation, registration and strengthening of 10 Farmer Producer Organizations for tribal farmers in 10 districts of Tamil Nadu for 2026–2027",
    summary: "Quotations invited from eligible agencies, institutions, consultants and individual professionals for the formation, registration and strengthening of 10 Farmer Producer Organizations for tribal farmers in 10 districts of Tamil Nadu for 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_897.pdf"]
  },
  {
    id: 20261022013,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Hon’ble Chief Minister of Tamil Nadu congratulates the Indian men’s doubles badminton team and Tamil Nadu athlete Naveen Sivakumar on winning the bronze medal at the 5th Asian Para Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates the Indian men’s doubles badminton team and Tamil Nadu athlete Naveen Sivakumar on winning the bronze medal at the 5th Asian Para Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_896.pdf"]
  },
  {
    id: 20261022014,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Entrepreneurship Development and Innovation Institute, Chennai, organises a five-day Gold Appraiser Training Programme from 26 to 30 October 2026 - Tamil Version",
    summary: "The Entrepreneurship Development and Innovation Institute, Chennai, organises a five-day Gold Appraiser Training Programme from 26 to 30 October 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_t_895.pdf"]
  },
  {
    id: 20261022015,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "The Entrepreneurship Development and Innovation Institute, Chennai, organises a five-day Gold Appraiser Training Programme from 26 to 30 October 2026 - English Version",
    summary: "The Entrepreneurship Development and Innovation Institute, Chennai, organises a five-day Gold Appraiser Training Programme from 26 to 30 October 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_e_895.pdf"]
  },
  {
    id: 20261022016,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister of Tamil Nadu inspects North East monsoon preparedness and coordination activities at the State Emergency Operations Centre",
    summary: "The Chief Minister of Tamil Nadu inspects North East monsoon preparedness and coordination activities at the State Emergency Operations Centre.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_8.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_894.pdf"]
  },
  {
    id: 20261022017,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "A social media post by the Hon’ble Chief Minister of Tamil Nadu on the occasion of the 1041st birth anniversary of Emperor Rajaraja Chola",
    summary: "A social media post by the Chief Minister of Tamil Nadu on the occasion of the 1041st birth anniversary of Emperor Rajaraja Chola.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_893.pdf"]
  },
  {
    id: 20261022018,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "A social media post by the Hon’ble Chief Minister of Tamil Nadu congratulating Tamil Nadu athlete Manisha Ramadoss on winning the bronze medal in women’s singles badminton at the 5th Asian Para Games in Japan",
    summary: "A social media post by the Chief Minister of Tamil Nadu congratulating Tamil Nadu athlete Manisha Ramadoss on winning the bronze medal in women’s singles badminton at the 5th Asian Para Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_892.pdf"]
  },
  {
    id: 20261022019,
    dept: ["Govt of TN"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Applications invited for the Dr. Ambedkar Award for the year 2026–2027",
    summary: "Applications invited for the Dr. Ambedkar Award for the year 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_891.pdf"]
  },
  {
    id: 20261022020,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "A social media post by the Hon’ble Chief Minister of Tamil Nadu condoling the demise of playback singer Krishnaraj",
    summary: "A social media post by the Chief Minister of Tamil Nadu condoling the demise of playback singer Krishnaraj.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_890.pdf"]
  },
  {
    id: 20261022021,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister of Tamil Nadu extends birthday greetings to Union Home and Cooperation Minister Amit Shah",
    summary: "The Chief Minister of Tamil Nadu extends birthday greetings to Union Home and Cooperation Minister Amit Shah.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_889.pdf"]
  },
  {
    id: 20261022022,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister of Tamil Nadu announces solace and financial assistance to the families of those killed and injured in the explosion at a private firecracker factory in Anicuttu village, Vellore district",
    summary: "The Chief Minister of Tamil Nadu announces solace and financial assistance to the families of those killed and injured in the explosion at a private firecracker factory in Anicuttu village, Vellore district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_888.pdf"]
  },
  {
    id: 20261022023,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates the Indian team and Tamil Nadu athlete Nithya Sri on winning the bronze medal in Mixed Doubles Badminton at the 5th Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates the Indian team and Tamil Nadu athlete Nithya Sri on winning the bronze medal in Mixed Doubles Badminton at the 5th Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_887.pdf"]
  },
  {
    id: 20261022024,
    dept: ["CMO"],
    date: "October 22, 2026",
    dateValue: "2026-10-22",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates the Indian team and Tamil Nadu athlete Manisha Ramadoss on winning the bronze medal in Mixed Doubles Badminton at the Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates the Indian team and Tamil Nadu athlete Manisha Ramadoss on winning the bronze medal in Mixed Doubles Badminton at the Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221026_886.pdf"]
  },
  {
    id: 20261023001,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Speaker of the Legislative Assembly inaugurates the first meeting of the Tamil Nadu Legislative Assembly Committee for 2026–2027",
    summary: "The Speaker of the Legislative Assembly inaugurates the first meeting of the Tamil Nadu Legislative Assembly Committee for 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_14.JPG"],
    pdfUrls: []
  },
  {
    id: 20261023002,
    dept: ["CMO"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Chief Minister of Tamil Nadu meets the Deputy High Commissioner of Italy at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu meets the Deputy High Commissioner of Italy at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_12.jpg"],
    pdfUrls: []
  },
  {
    id: 20261023003,
    dept: ["CMO"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Chief Minister of Tamil Nadu receives the newly appointed Chairman and members of the Tamil Nadu Real Estate Regulatory Authority at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu receives the newly appointed Chairman and members of the Tamil Nadu Real Estate Regulatory Authority at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261023004,
    dept: ["CMO"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Executive Member of the Tamil Nadu Real Estate Appellate Tribunal calls on the Hon’ble Chief Minister of Tamil Nadu at the Secretariat",
    summary: "Executive Member of the Tamil Nadu Real Estate Appellate Tribunal calls on the Chief Minister of Tamil Nadu at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_13.jpg"],
    pdfUrls: []
  },
  {
    id: 20261023005,
    dept: ["Water Resources Dept"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Minister for Rural Development and Water Resources chairs the third zonal conference in Madurai to review the Vision Document Action Plan and North-East Monsoon preparedness across 15 districts",
    summary: "The Minister for Rural Development and Water Resources chairs the third zonal conference in Madurai to review the Vision Document Action Plan and North-East Monsoon preparedness across 15 districts.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_8.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_9.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261023006,
    dept: ["School Education Dept"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Minister for School Education, Tamil Development, News and Publicity inaugurates the “Higher Education Guidance – College Field Trip for Government School Students 2026” programme at Anna University, Chennai",
    summary: "The Minister for School Education, Tamil Development, News and Publicity inaugurates the “Higher Education Guidance – College Field Trip for Government School Students 2026” programme at Anna University, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261023007,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Chief Electoral Officer holds meeting with recognised political parties on the Special Summary Revision of Photo Electoral Rolls 2027 - English Version",
    summary: "Chief Electoral Officer holds meeting with recognised political parties on the Special Summary Revision of Photo Electoral Rolls 2027 - English Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_16.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_e_916.pdf"]
  },
  {
    id: 20261023008,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Chief Electoral Officer holds meeting with recognised political parties on the Special Summary Revision of Photo Electoral Rolls 2027 - Tamil Version",
    summary: "Chief Electoral Officer holds meeting with recognised political parties on the Special Summary Revision of Photo Electoral Rolls 2027 - Tamil Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_16.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_t_916.pdf"]
  },
  {
    id: 20261023009,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Commissioner of Agricultural Production and Government Secretary chairs review meeting on preparations for the North-East Monsoon",
    summary: "Commissioner of Agricultural Production and Government Secretary chairs review meeting on preparations for the North-East Monsoon.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_915.pdf"]
  },
  {
    id: 20261023010,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Address and dedicated WhatsApp number announced for grievance redressal related to Sannaraka Rice Cooperative Sales Centres in Chennai District",
    summary: "Address and dedicated WhatsApp number announced for grievance redressal related to Sannaraka Rice Cooperative Sales Centres in Chennai District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_914.pdf"]
  },
  {
    id: 20261023011,
    dept: ["Health Dept"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Admission to Postgraduate Medical Degree Courses in Siddha, Unani and Homoeopathy for the Academic Year 2026–2027 - English Version",
    summary: "Admission to Postgraduate Medical Degree Courses in Siddha, Unani and Homoeopathy for the Academic Year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_e_913.pdf"]
  },
  {
    id: 20261023012,
    dept: ["Health Dept"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Admission to Postgraduate Medical Degree Courses in Siddha, Unani and Homoeopathy for the Academic Year 2026–2027 - Tamil Version",
    summary: "Admission to Postgraduate Medical Degree Courses in Siddha, Unani and Homoeopathy for the Academic Year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_t_913.pdf"]
  },
  {
    id: 20261023013,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "“College Field Trip for the Year 2026-27” Opening Ceremony.",
    summary: "“College Field Trip for the Year 2026-27” Opening Ceremony.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_912.pdf"]
  },
  {
    id: 20261023014,
    dept: ["Housing Dept"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Minister for Housing and Urban Development announces the construction of 12,648 new houses in 20 project areas at an estimated cost of Rs. 2,882.62 crore this year",
    summary: "The Minister for Housing and Urban Development announces the construction of 12,648 new houses in 20 project areas at an estimated cost of Rs. 2,882.62 crore this year.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_7.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_911.pdf"]
  },
  {
    id: 20261023015,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Tamil Nadu Government announces auction of State Government Securities worth Rs. 9,000 crore on October 27, 2026 - English Version",
    summary: "Tamil Nadu Government announces auction of State Government Securities worth Rs. 9,000 crore on October 27, 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_e_910.pdf"]
  },
  {
    id: 20261023016,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Tamil Nadu Government announces auction of State Government Securities worth Rs. 9,000 crore on October 27, 2026 - Tamil Version",
    summary: "Tamil Nadu Government announces auction of State Government Securities worth Rs. 9,000 crore on October 27, 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_t_910.pdf"]
  },
  {
    id: 20261023017,
    dept: ["Water Resources Dept"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Minister for Rural Development and Water Resources receives congratulations on Pechiparai Dam receiving the World Heritage Irrigation Structure Award",
    summary: "The Minister for Rural Development and Water Resources receives congratulations on Pechiparai Dam receiving the World Heritage Irrigation Structure Award.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_908.pdf"]
  },
  {
    id: 20261023018,
    dept: ["CMO"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Chief Minister of Tamil Nadu congratulates Indian badminton teams and Tamil Nadu player Thulasimathi Murugesan on their medal wins at the 5th Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates Indian badminton teams and Tamil Nadu player Thulasimathi Murugesan on their medal wins at the 5th Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_907.pdf"]
  },
  {
    id: 20261023019,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "Public auction of spare parts from old police vehicles that are beyond repair",
    summary: "Public auction of spare parts from old police vehicles that are beyond repair.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_906.pdf"]
  },
  {
    id: 20261023020,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "EDII Tamil Nadu organises a two-day Travel and Tourism Training Programme - Tamil Version",
    summary: "EDII Tamil Nadu organises a two-day Travel and Tourism Training Programme - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_t_905.pdf"]
  },
  {
    id: 20261023021,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "EDII Tamil Nadu organises a two-day Travel and Tourism Training Programme - English Version",
    summary: "EDII Tamil Nadu organises a two-day Travel and Tourism Training Programme - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_e_905.pdf"]
  },
  {
    id: 20261023022,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "EDII Tamil Nadu organises a three-day training programme on spices and sweet ready-mix value-added products - English Version",
    summary: "EDII Tamil Nadu organises a three-day training programme on spices and sweet ready-mix value-added products - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_e_904.pdf"]
  },
  {
    id: 20261023023,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "EDII Tamil Nadu organises a three-day training programme on spices and sweet ready-mix value-added products - Tamil Version",
    summary: "EDII Tamil Nadu organises a three-day training programme on spices and sweet ready-mix value-added products - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_t_904.pdf"]
  },
  {
    id: 20261023024,
    dept: ["CMO"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "The Hon’ble Chief Minister of Tamil Nadu congratulates Tamil Nadu athletes who won medals at the 5th Para Asian Games in Japan",
    summary: "The Chief Minister of Tamil Nadu congratulates Tamil Nadu athletes who won medals at the 5th Para Asian Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_903.pdf"]
  },
  {
    id: 20261023025,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "EDII Tamil Nadu organises a two-day Entrepreneurship Development Programme on Perfumery Formulation - English Version",
    summary: "EDII Tamil Nadu organises a two-day Entrepreneurship Development Programme on Perfumery Formulation - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_e_902.pdf"]
  },
  {
    id: 20261023026,
    dept: ["Govt of TN"],
    date: "October 23, 2026",
    dateValue: "2026-10-23",
    title: "EDII Tamil Nadu organises a two-day Entrepreneurship Development Programme on Perfumery Formulation - Tamil Version",
    summary: "EDII Tamil Nadu organises a two-day Entrepreneurship Development Programme on Perfumery Formulation - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231026_t_902.pdf"]
  },
  {
    id: 20261024001,
    dept: ["Govt of TN"],
    date: "October 24, 2026",
    dateValue: "2026-10-24",
    title: "Hon’ble Minister pays floral tribute to the Marudhu Pandiyar Brothers on their Memorial Day",
    summary: "The Minister pays floral tribute to the Marudhu Pandiyar Brothers on their Memorial Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241026_31.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241026_32.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241026_918.pdf"]
  },
  {
    id: 20261024002,
    dept: ["CMO"],
    date: "October 24, 2026",
    dateValue: "2026-10-24",
    title: "The Hon’ble Chief Minister of Tamil Nadu pays tribute to the Marudhu Brothers on their Memorial Day",
    summary: "The Chief Minister of Tamil Nadu pays tribute to the Marudhu Brothers on their Memorial Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241026_917.pdf"]
  },
  {
    id: 20261025001,
    dept: ["CMO"],
    date: "October 25, 2026",
    dateValue: "2026-10-25",
    title: "Hon’ble Chief Minister of Tamil Nadu expresses condolences on the demise of renowned chef Damu",
    summary: "The Chief Minister of Tamil Nadu expresses condolences on the demise of renowned chef Damu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr251026_921.pdf"]
  },
  {
    id: 20261025002,
    dept: ["CMO"],
    date: "October 25, 2026",
    dateValue: "2026-10-25",
    title: "Hon’ble Chief Minister of Tamil Nadu congratulates Tamil Nadu athletes on winning 15 medals at the 5th Asian Para Games in Japan.",
    summary: "The Chief Minister of Tamil Nadu congratulates Tamil Nadu athletes on winning 15 medals at the 5th Asian Para Games in Japan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr251026_920.pdf"]
  },
  {
    id: 20261026001,
    dept: ["CMO"],
    date: "October 26, 2026",
    dateValue: "2026-10-26",
    title: "Hon’ble Chief Minister of Tamil Nadu inspects sluice gates, intake tower, overflow drain and embankments of Chembarambakkam Lake",
    summary: "The Chief Minister of Tamil Nadu inspects sluice gates, intake tower, overflow drain and embankments of Chembarambakkam Lake.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261026_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr261026_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr261026_4.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261026002,
    dept: ["Govt of TN"],
    date: "October 26, 2026",
    dateValue: "2026-10-26",
    title: "Medal-winning Tamil Nadu athletes returning from the 5th Asian Para Games in Japan welcomed by officials at Chennai Airport",
    summary: "Medal-winning Tamil Nadu athletes returning from the 5th Asian Para Games in Japan welcomed by officials at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261026_1.JPG"],
    pdfUrls: []
  },
  {
    id: 20261027001,
    dept: ["Govt of TN"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "Hon’ble Speaker Inaugurates Two-Day Leadership Training Programme for Tamil Nadu Legislative Assembly Members at Mamallapuram",
    summary: "The Speaker Inaugurates Two-Day Leadership Training Programme for Tamil Nadu Legislative Assembly Members at Mamallapuram.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_29.jpg"],
    pdfUrls: []
  },
  {
    id: 20261027002,
    dept: ["CMO"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "The Hon’ble Chief Minister of Tamil Nadu meets senior executives of United Parcel Service at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu meets senior executives of United Parcel Service at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_29.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261027003,
    dept: ["Govt of TN"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "Government Announces 10 percent Increase in Basic Wages and Dearness Allowance for 74,000 Handloom Weavers",
    summary: "Government Announces 10 percent Increase in Basic Wages and Dearness Allowance for 74,000 Handloom Weavers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_927.pdf"]
  },
  {
    id: 20261027004,
    dept: ["Govt of TN"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "Hon’ble Minister felicitates Tamil Nadu sportspersons who won medals at the 5th Asian Para Games in Japan",
    summary: "The Minister felicitates Tamil Nadu sportspersons who won medals at the 5th Asian Para Games in Japan.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_28.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_926.pdf"]
  },
  {
    id: 20261027005,
    dept: ["Govt of TN"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "The Hon’ble Ministers inaugurate a new Amudham Fair Price Shop at Netaji Nagar, Washermanpet, benefiting 956 family cardholders",
    summary: "The Ministers inaugurate a new Amudham Fair Price Shop at Netaji Nagar, Washermanpet, benefiting 956 family cardholders.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_27.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_925.pdf"]
  },
  {
    id: 20261027006,
    dept: ["CMO"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "Honble Chief Minister of Tamil Nadu announces bonus and ex gratia payment of up to 20 percent to Category C and D employees of all State Public Sector Undertakings",
    summary: "CM ordered 2025-26 bonus and ex gratia for Category C and D PSU workers, relaxing statutory wage ceilings: up to 20% (8.33% bonus + 11.67% ex gratia) in profit-making PSUs, TN Power Distribution Corp, transport corporations, TNCSC and Aavin; 10% in PSUs without surplus, TNHB and CMWSSB; 8.33% in TWAD Board; ₹3,000 for TNCSC temporary staff. Total ₹367.20 crore for 2,60,497 workers (₹8,400–₹16,800 each).",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_924.pdf"]
  },
  {
    id: 20261027007,
    dept: ["CMO"],
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    title: "Hon’ble Chief Minister of Tamil Nadu honours 12 participants from Tamil Nadu who won medals or participated in the WorldSkills Competition held in Shanghai, China, with incentives totalling ₹49 lakh.",
    summary: "The Chief Minister of Tamil Nadu honours 12 participants from Tamil Nadu who won medals or participated in the WorldSkills Competition held in Shanghai, China, with incentives totalling ₹49 lakh.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271026_923.pdf"]
  },
  {
    id: 20261028001,
    dept: ["Govt of TN"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Speaker, Ministers and Legislative Assembly Officials Attend Closing Ceremony of Leadership Programme for Tamil Nadu MLAs at Mamallapuram",
    summary: "The Speaker, Ministers and Legislative Assembly Officials Attend Closing Ceremony of Leadership Programme for Tamil Nadu MLAs at Mamallapuram.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_31.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_32.JPG"],
    pdfUrls: []
  },
  {
    id: 20261028002,
    dept: ["Tamil Development & Info Dept"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Minister of Artificial Intelligence, Information Technology and Digital Services Inaugurates 18th Indian Game Developers Conference (IGDC 2026) in Chennai",
    summary: "The Minister of Artificial Intelligence, Information Technology and Digital Services Inaugurates 18th Indian Game Developers Conference (IGDC 2026) in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_30.JPG"],
    pdfUrls: []
  },
  {
    id: 20261028003,
    dept: ["CMO"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Chief Minister of Tamil Nadu poses for a group photograph with winners of the 59th State-Level Skills Competition and newly appointed Junior Training Officers at Guindy, Chennai.",
    summary: "The Chief Minister of Tamil Nadu poses for a group photograph with winners of the 59th State-Level Skills Competition and newly appointed Junior Training Officers at Guindy, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_13.jpg"],
    pdfUrls: []
  },
  {
    id: 20261028004,
    dept: ["Health Dept"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "The Hon’ble Minister for Health and Family Welfare of Tamil Nadu participates in the 19th National Health Council Meeting in Thailand on behalf of the Government of Tamil Nadu",
    summary: "The Minister for Health and Family Welfare of Tamil Nadu participates in the 19th National Health Council Meeting in Thailand on behalf of the Government of Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_21.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_22.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_23.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261028005,
    dept: ["CMO"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Chief Minister of Tamil Nadu orders a five-year increase in the upper age limit for direct recruitment to government services.",
    summary: "The Chief Minister of Tamil Nadu orders a five-year increase in the upper age limit for direct recruitment to government services.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261028006,
    dept: ["CMO"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Chief Minister of Tamil Nadu visits exhibition showcasing skill-based creations of Government Industrial Training Institute (ITI) students at Guindy, Chennai.",
    summary: "The Chief Minister of Tamil Nadu visits exhibition showcasing skill-based creations of Government Industrial Training Institute (ITI) students at Guindy, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_6.jpg"],
    pdfUrls: []
  },
  {
    id: 20261028007,
    dept: ["CMO"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Newly appointed Chairman of the Tamil Nadu Backward Classes Economic Development Corporation, Mr. S. Vigneswaran, meets the Hon’ble Chief Minister of Tamil Nadu and receives his best wishes.",
    summary: "Newly appointed Chairman of the Tamil Nadu Backward Classes Economic Development Corporation, Mr. S. Vigneswaran, meets the Chief Minister of Tamil Nadu and receives his best wishes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261028008,
    dept: ["Forests Dept"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Minister of Forests Inaugurates Workshop on Conservation Strategy and Action Plan for Endangered Species on World Sustainability Day",
    summary: "The Minister of Forests Inaugurates Workshop on Conservation Strategy and Action Plan for Endangered Species on World Sustainability Day.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_33.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_34.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_931.pdf"]
  },
  {
    id: 20261028009,
    dept: ["Govt of TN"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Tamil Nadu Minority Economic Development Corporation (TAMCO) Wins First Prize for Outstanding Performance in the Southern Zone for 2025–2026",
    summary: "Tamil Nadu Minority Economic Development Corporation (TAMCO) Wins First Prize for Outstanding Performance in the Southern Zone for 2025–2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_930.pdf"]
  },
  {
    id: 20261028010,
    dept: ["Govt of TN"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "The Government of Tamil Nadu revises auto rickshaw fares based on the recommendations of the Officers’ Committee and issues a Government Order",
    summary: "The Government of Tamil Nadu revises auto rickshaw fares based on the recommendations of the Officers’ Committee and issues a Government Order.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_929.pdf"]
  },
  {
    id: 20261028011,
    dept: ["CMO"],
    date: "October 28, 2026",
    dateValue: "2026-10-28",
    title: "Hon’ble Chief Minister of Tamil Nadu inaugurates advanced electrical laboratories in 30 Government ITIs, signs MoU with Schneider Electric India for setting up laboratories in 40 more ITIs, and distributes awards and appointment orders to students and Junior Training Officers.",
    summary: "On 28.10.2026 at Guindy Govt ITI, Chennai, CM opened advanced electrical labs set up with Schneider Electric India in 30 Govt ITIs (₹5.10 crore; 9,250 trainees/year) and witnessed an MoU for labs in 40 more ITIs (₹6.80 crore). He gave ₹25,000 each to 15 state skill-competition winners, certificates to 60 national-level toppers, and appointment orders to 673 TNPSC-selected Junior Training Officers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_11.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281026_928.pdf"],
    highlight: true
  },
  {
    id: 20261029001,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Hon’ble Chief Minister of Tamil Nadu inaugurates Tamil Nadu Olympic Aquatic Academy in Ramanathapuram and multi-purpose sports complex in Salem, constructed at a total cost of ₹62.90 crore.",
    summary: "The Chief Minister of Tamil Nadu inaugurates Tamil Nadu Olympic Aquatic Academy in Ramanathapuram and multi-purpose sports complex in Salem, constructed at a total cost of ₹62.90 crore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261029002,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Hon’ble Chief Minister of Tamil Nadu presents the Chief Minister’s Trophy 2026 to Chennai district for securing first place in the state-level sports competitions with 142 gold, 97 silver and 80 bronze medals.",
    summary: "The Chief Minister of Tamil Nadu presents the Chief Minister’s Trophy 2026 to Chennai district for securing first place in the state-level sports competitions with 142 gold, 97 silver and 80 bronze medals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261029003,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Hon’ble Chief Minister of Tamil Nadu presents the Chief Minister’s Trophy 2026 to Chengalpattu district for securing second place in the state-level sports competitions with 64 gold, 43 silver and 36 bronze medals.",
    summary: "The Chief Minister of Tamil Nadu presents the Chief Minister’s Trophy 2026 to Chengalpattu district for securing second place in the state-level sports competitions with 64 gold, 43 silver and 36 bronze medals.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_9.jpg"],
    pdfUrls: []
  },
  {
    id: 20261029004,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Hon’ble Chief Minister of Tamil Nadu launches the Sports Persons Development Scholarship Scheme, providing annual financial assistance of ₹1.77 crore to 2,600 athletes.",
    summary: "The Chief Minister of Tamil Nadu launches the Sports Persons Development Scholarship Scheme, providing annual financial assistance of ₹1.77 crore to 2,600 athletes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_6.jpg"],
    pdfUrls: []
  },
  {
    id: 20261029005,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Hon’ble Chief Minister of Tamil Nadu honours nine medal-winning athletes of the 5th Asian Para Games with cash incentives totalling ₹6.85 crore at the Chief Minister’s Trophy 2026 closing ceremony.",
    summary: "The Chief Minister of Tamil Nadu honours nine medal-winning athletes of the 5th Asian Para Games with cash incentives totalling ₹6.85 crore at the Chief Minister’s Trophy 2026 closing ceremony.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261029006,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "The third Cabinet meeting was held at the Secretariat under the chairmanship of the Hon’ble Chief Minister of Tamil Nadu on 29 October 2026",
    summary: "The third Cabinet meeting was held at the Secretariat under the chairmanship of the Chief Minister of Tamil Nadu on 29 October 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261029007,
    dept: ["Health Dept"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Directorate of Indian Medicine and Homoeopathy extends the last date for admission to Diploma (DIP\\DNT) AYUSH Paramedical Courses for the Academic Year 2026–2027- Tamil Version",
    summary: "Directorate of Indian Medicine and Homoeopathy extends the last date for admission to Diploma (DIP\\DNT) AYUSH Paramedical Courses for the Academic Year 2026–2027- Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_t_935.pdf"]
  },
  {
    id: 20261029008,
    dept: ["Health Dept"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Directorate of Indian Medicine and Homoeopathy extends the last date for admission to Diploma (DIP\\DNT) AYUSH Paramedical Courses for the Academic Year 2026–2027- English Version",
    summary: "Directorate of Indian Medicine and Homoeopathy extends the last date for admission to Diploma (DIP\\DNT) AYUSH Paramedical Courses for the Academic Year 2026–2027- English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_e_935.pdf"]
  },
  {
    id: 20261029009,
    dept: ["Govt of TN"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Hon’ble Minister of Human Resource Management Delivers Address at the Inauguration of All India Civil Services Examination Training Centre for Preliminary Examination",
    summary: "The Minister of Human Resource Management Delivers Address at the Inauguration of All India Civil Services Examination Training Centre for Preliminary Examination.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_934.pdf"]
  },
  {
    id: 20261029010,
    dept: ["CMO"],
    date: "October 29, 2026",
    dateValue: "2026-10-29",
    title: "Message from the Hon’ble Chief Minister of Tamil Nadu on the occasion of World Thrift Day.",
    summary: "Message from the Chief Minister of Tamil Nadu on the occasion of World Thrift Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr291026_932.pdf"]
  },
  {
    id: 20261030001,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Hon’ble Minister Presents Government Subsidy Cheques to Tamil Film Producers at Kalaivanar Arangam, Chennai",
    summary: "The Minister Presents Government Subsidy Cheques to Tamil Film Producers at Kalaivanar Arangam, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_12.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_14.jpg"],
    pdfUrls: []
  },
  {
    id: 20261030002,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Tamil Nadu Day to be celebrated on 1 November with awards for Tamil scholars, recognition of students and cultural programmes across the State",
    summary: "Tamil Nadu Day to be celebrated on 1 November with awards for Tamil scholars, recognition of students and cultural programmes across the State.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_952.pdf"]
  },
  {
    id: 20261030003,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "The Government of Tamil Nadu introduces the Aetraam Scheme for the economic development of sanitation workers",
    summary: "The Government of Tamil Nadu introduces the Aetraam Scheme for the economic development of sanitation workers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_951.pdf"]
  },
  {
    id: 20261030004,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "The Government of Tamil Nadu delegates additional powers to local bodies for granting residential and commercial building permits - English Version",
    summary: "The Government of Tamil Nadu delegates additional powers to local bodies for granting residential and commercial building permits - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_e_950.pdf"]
  },
  {
    id: 20261030005,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "The Government of Tamil Nadu delegates additional powers to local bodies for granting residential and commercial building permits - Tamil Version",
    summary: "The Government of Tamil Nadu delegates additional powers to local bodies for granting residential and commercial building permits - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_t_950.pdf"]
  },
  {
    id: 20261030006,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "State-Level Workshop Held in Chennai to Expand Tamil Nadu’s Global Export Opportunities and Promote the Benefits of Free Trade Agreements for Industries - English Version",
    summary: "State-Level Workshop Held in Chennai to Expand Tamil Nadu’s Global Export Opportunities and Promote the Benefits of Free Trade Agreements for Industries - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_e_949.pdf"]
  },
  {
    id: 20261030007,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "State-Level Workshop Held in Chennai to Expand Tamil Nadu’s Global Export Opportunities and Promote the Benefits of Free Trade Agreements for Industries - Tamil Version",
    summary: "State-Level Workshop Held in Chennai to Expand Tamil Nadu’s Global Export Opportunities and Promote the Benefits of Free Trade Agreements for Industries - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_t_949.pdf"]
  },
  {
    id: 20261030008,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Online Appeal and Dispute Resolution System launched for filing, processing and monitoring appeals related to planning and building permission applications - Tamil Version",
    summary: "Online Appeal and Dispute Resolution System launched for filing, processing and monitoring appeals related to planning and building permission applications - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_t_948.pdf"]
  },
  {
    id: 20261030009,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Online Appeal and Dispute Resolution System launched for filing, processing and monitoring appeals related to planning and building permission applications - English Version",
    summary: "Online Appeal and Dispute Resolution System launched for filing, processing and monitoring appeals related to planning and building permission applications - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_e_948.pdf"]
  },
  {
    id: 20261030010,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Social media post highlighting the successful implementation of the travel plan",
    summary: "Social media post highlighting the successful implementation of the travel plan.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_947.pdf"]
  },
  {
    id: 20261030011,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Tamil Nadu Transport Department takes strict measures to prevent excessive fares charged by omni buses during the Deepavali festival",
    summary: "Tamil Nadu Transport Department takes strict measures to prevent excessive fares charged by omni buses during the Deepavali festival.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_946.pdf"]
  },
  {
    id: 20261030012,
    dept: ["Co-operation Dept"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "The Hon’ble Minister for Cooperation launches a special grocery package containing 10 essential items for Rs. 200 to control rising prices of essential commodities",
    summary: "The Minister for Cooperation launches a special grocery package containing 10 essential items for Rs. 200 to control rising prices of essential commodities.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_2.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_944.pdf"]
  },
  {
    id: 20261030013,
    dept: ["CMO"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "The Hon’ble Chief Minister of Tamil Nadu – Financial Assistance for the Purchase of Artificial Intelligence (AI)-Based Modern Assistive Devices for Persons with Disabilities",
    summary: "The Chief Minister of Tamil Nadu – Financial Assistance for the Purchase of Artificial Intelligence (AI)-Based Modern Assistive Devices for Persons with Disabilities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_943.pdf"]
  },
  {
    id: 20261030014,
    dept: ["Forests Dept"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Tamil Nadu Pollution Control Board Intensifies Stringent Enforcement Action Against Units Violating Environmental Regulations - Tamil Version",
    summary: "Tamil Nadu Pollution Control Board Intensifies Stringent Enforcement Action Against Units Violating Environmental Regulations - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_t_942.pdf"]
  },
  {
    id: 20261030015,
    dept: ["Forests Dept"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Tamil Nadu Pollution Control Board Intensifies Stringent Enforcement Action Against Units Violating Environmental Regulations - English Version",
    summary: "Tamil Nadu Pollution Control Board Intensifies Stringent Enforcement Action Against Units Violating Environmental Regulations - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_e_942.pdf"]
  },
  {
    id: 20261030016,
    dept: ["CMO"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Hon’ble Chief Minister of Tamil Nadu orders a five-year increase in the upper age limit for direct recruitment to government services.",
    summary: "The Chief Minister of Tamil Nadu orders a five-year increase in the upper age limit for direct recruitment to government services.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_941.pdf"]
  },
  {
    id: 20261030017,
    dept: ["CMO"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Hon’ble Chief Minister of Tamil Nadu orders a five-year increase in the upper age limit for direct recruitment to Government services.",
    summary: "The Chief Minister of Tamil Nadu orders a five-year increase in the upper age limit for direct recruitment to Government services.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_941.pdf"]
  },
  {
    id: 20261030018,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Adi Dravidar Welfare Department Announces Agricultural Development Initiative to Empower Adi Dravidar Farmers through FPO\\FPC Formation, Registration and Business Development Across 10 Districts in Tamil Nadu",
    summary: "Adi Dravidar Welfare Department Announces Agricultural Development Initiative to Empower Adi Dravidar Farmers through FPO\\FPC Formation, Registration and Business Development Across 10 Districts in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_940.pdf"]
  },
  {
    id: 20261030019,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "Invitation for Quotations to Form, Register and Strengthen 10 Farmers Producer Organizations (FPOs\\FPCs) for Adi Dravidar Farmers in Tamil Nadu – 2026–2027",
    summary: "Invitation for Quotations to Form, Register and Strengthen 10 Farmers Producer Organizations (FPOs\\FPCs) for Adi Dravidar Farmers in Tamil Nadu – 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_939.pdf"]
  },
  {
    id: 20261030020,
    dept: ["Govt of TN"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "World Thrift Day -2026 Greetings",
    summary: "World Thrift Day -2026 Greetings.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_938.pdf"]
  },
  {
    id: 20261030021,
    dept: ["CMO"],
    date: "October 30, 2026",
    dateValue: "2026-10-30",
    title: "A social media post by the Hon’ble Chief Minister of Tamil Nadu on the occasion of the birth anniversary and Guru Puja of Pasumpon Muthuramalinga Thevar.",
    summary: "A social media post by the Chief Minister of Tamil Nadu on the occasion of the birth anniversary and Guru Puja of Pasumpon Muthuramalinga Thevar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301026_936.pdf"]
  },
  {
    id: 20261031001,
    dept: ["Water Resources Dept"],
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    title: "The Government of Tamil Nadu orders the release of water from Manimutharu Reservoir for 151 days to irrigate 2756.62 acres under Perungal irrigation system in Tirunelveli district",
    summary: "The Government of Tamil Nadu orders the release of water from Manimutharu Reservoir for 151 days to irrigate 2756.62 acres under Perungal irrigation system in Tirunelveli district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr311026_957.pdf"]
  },
  {
    id: 20261031002,
    dept: ["CMO"],
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    title: "The Government of Tamil Nadu orders the withdrawal of 65 criminal cases registered against approximately 1,800 persons involved in anti-NEET protests, as per the instructions of the Hon’ble Chief Minister of Tamil Nadu",
    summary: "On CM's instructions, the TN government issued an order to immediately take legal steps to withdraw all 65 criminal cases registered at various police stations against about 1,800 people who took part in anti-NEET protests in Tamil Nadu between 10.05.2026 and 31.07.2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr311026_956.pdf"]
  },
  {
    id: 20261031003,
    dept: ["CMO"],
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    title: "Honble Chief Minister of Tamil Nadu announces a 3 percent increase in Dearness Allowance for Government employees and teachers effective from 1 July 2026",
    summary: "CM ordered Dearness Allowance for state government employees and teachers raised from 60% to 63% with effect from 01.07.2026, following the Union government's identical hike. About 16 lakh employees, teachers, pensioners and family pensioners benefit; additional annual cost to the state is ₹1,858 crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr311026_955.pdf"]
  },
  {
    id: 20261031004,
    dept: ["CMO"],
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    title: "Hon’ble Chief Minister of Tamil Nadu expresses condolences and announces financial assistance to the families of those who died due to electrocution in Pudur village, Tiruvarur district.",
    summary: "The Chief Minister of Tamil Nadu expresses condolences and announces financial assistance to the families of those who died due to electrocution in Pudur village, Tiruvarur district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr311026_954.pdf"]
  },
  {
    id: 20261031005,
    dept: ["CMO"],
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    title: "The Hon’ble Chief Minister of Tamil Nadu orders action against officials for negligence in prison security following the escape of prisoners from Theni District Jail",
    summary: "After 17 prisoners escaped Theni District Jail on the night of 26.10.2026 by attacking guards (all 17 were recaptured), CM ordered strict action: Deputy Jailor N. Nageswaran, in additional charge as superintendent since 06.08.2024, was suspended from 30.10.2026, and Madurai Central Prison Superintendent R. Krishnaraj was transferred to Salem Central Prison. CM warned of strict action against negligent officials.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr311026_953.pdf"]
  },
  {
    id: 20261101001,
    dept: ["Govt of TN"],
    date: "November 1, 2026",
    dateValue: "2026-11-01",
    title: "Tamil Nadu Disaster Risk Reduction and Management Agency Issues General Weather Advisory and Public Safety Guidelines for Cyclone “Murasu”",
    summary: "Tamil Nadu Disaster Risk Reduction and Management Agency Issues General Weather Advisory and Public Safety Guidelines for Cyclone “Murasu”.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_962.pdf"]
  },
  {
    id: 20261101002,
    dept: ["Tamil Development & Info Dept"],
    date: "November 1, 2026",
    dateValue: "2026-11-01",
    title: "Tamil Nadu Government Celebrates Tamil Nadu Day on November 1, Honours Tamil Scholars and Awards Tamil Development Prizes",
    summary: "Tamil Nadu Government Celebrates Tamil Nadu Day on November 1, Honours Tamil Scholars and Awards Tamil Development Prizes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_51.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_52.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_53.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_54.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_961.pdf"]
  },
  {
    id: 20261101003,
    dept: ["CMO"],
    date: "November 1, 2026",
    dateValue: "2026-11-01",
    title: "Hon’ble Chief Minister of Tamil Nadu expresses condolences and announces financial assistance to the family of a Home Guard personnel who died while on duty under Thalavai Police Station in Ariyalur district.",
    summary: "The Chief Minister of Tamil Nadu expresses condolences and announces financial assistance to the family of a Home Guard personnel who died while on duty under Thalavai Police Station in Ariyalur district.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_960.pdf"]
  },
  {
    id: 20261101004,
    dept: ["CMO"],
    date: "November 1, 2026",
    dateValue: "2026-11-01",
    title: "The Government of Tamil Nadu orders the establishment of 26 special courts to try POCSO Act cases and four special courts to try NDPS Act cases, as directed by the Hon’ble Chief Minister of Tamil Nadu",
    summary: "On CM's orders, GOs were issued for 26 new POCSO special courts (12 new + 14 additional) at ₹46.59 crore, taking the total to 52 POCSO courts for 47 police districts, and 4 new NDPS Act special courts (one each in Kancheepuram, Tiruvallur and Vellore, plus an additional court in Chennai; 11 exist now) under the Drug-Free Tamil Nadu drive.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_959.pdf"]
  },
  {
    id: 20261101005,
    dept: ["CMO"],
    date: "November 1, 2026",
    dateValue: "2026-11-01",
    title: "A social media post by the Hon’ble Chief Minister of Tamil Nadu on the occasion of Tamil Nadu Day.",
    summary: "A social media post by the Chief Minister of Tamil Nadu on the occasion of Tamil Nadu Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011126_958.pdf"]
  },
  {
    id: 20261102001,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Chief Secretary Chairs Review Meeting on Precautionary and Safety Measures in View of Cyclone “Murasu”",
    summary: "Chief Secretary Chairs Review Meeting on Precautionary and Safety Measures in View of Cyclone “Murasu”.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_29.jpg"],
    pdfUrls: []
  },
  {
    id: 20261102002,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Hon’ble Ministers Inspect Ancient Historical Documents at Tamil Nadu Archives and Historical Research Office, Egmore, Chennai",
    summary: "The Ministers Inspect Ancient Historical Documents at Tamil Nadu Archives and Historical Research Office, Egmore, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_27.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_28.JPG"],
    pdfUrls: []
  },
  {
    id: 20261102003,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Reforms in Procurement Process for Consumer Cooperative Wholesale Warehouses Through “Shandhai” Online Platform – Encouraging Wider Participation of Cooperative Societies, Self-Help Groups and Farmer Producer Organizations",
    summary: "Reforms in Procurement Process for Consumer Cooperative Wholesale Warehouses Through “Shandhai” Online Platform – Encouraging Wider Participation of Cooperative Societies, Self-Help Groups and Farmer Producer Organizations.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_972.pdf"]
  },
  {
    id: 20261102004,
    dept: ["Health Dept"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Tamil Nadu Delegation Led by Hon’ble Minister of Health Participates in the 19th National Health Conference in Thailand",
    summary: "Tamil Nadu Delegation Led by the Minister of Health Participates in the 19th National Health Conference in Thailand.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_971.pdf"]
  },
  {
    id: 20261102005,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Additional Wages and S-Grant for 2022–2023 Announced for Workers and Employees of Cooperative and Public Sector Sugar Mills",
    summary: "Additional Wages and S-Grant for 2022–2023 Announced for Workers and Employees of Cooperative and Public Sector Sugar Mills.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_970.pdf"]
  },
  {
    id: 20261102006,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Tamil Nadu Government Announces Diwali Bonus and Ex-Gratia of Up to 20 percent for Cooperative Society Employees",
    summary: "Tamil Nadu Government Announces Diwali Bonus and Ex-Gratia of Up to 20 percent for Cooperative Society Employees.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_969.pdf"]
  },
  {
    id: 20261102007,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Doorstep Distribution of Public Distribution Scheme Commodities to Senior Citizens and Persons with Disabilities on November 4 and 5",
    summary: "Doorstep Distribution of Public Distribution Scheme Commodities to Senior Citizens and Persons with Disabilities on November 4 and 5.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_968.pdf"]
  },
  {
    id: 20261102008,
    dept: ["Govt of TN"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Hon’ble Minister of MSMEs Directs Officials to Coordinate on Precautionary Measures to Protect Micro, Small and Medium Enterprises from Flood Damage",
    summary: "The Minister of MSMEs Directs Officials to Coordinate on Precautionary Measures to Protect Micro, Small and Medium Enterprises from Flood Damage.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_967.pdf"]
  },
  {
    id: 20261102009,
    dept: ["CMO"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Hon’ble Chief Minister of Tamil Nadu Announces ₹167.12 Crore Bonus and Ex-Gratia for 1,06,001 State Transport Corporation Employees for 2025–2026",
    summary: "The Chief Minister of Tamil Nadu Announces ₹167.12 Crore Bonus and Ex-Gratia for 1,06,001 State Transport Corporation Employees for 2025–2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_966.pdf"]
  },
  {
    id: 20261102010,
    dept: ["CMO"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "The Hon’ble Chief Minister of Tamil Nadu Orders Constitution of a High-Level Committee Under the Chairmanship of Thiru J.K. Tripathy IPS (Retd.) to Review and Strengthen Prison Security Across the State-Tamil Version",
    summary: "Following the Theni jail escape of 17 prisoners, CM ordered a high-level committee chaired by former DGP J.K. Tripathy IPS (Retd.), with members K. Sankar IPS (ADGP/DG, Prisons and Correctional Services) and S. Rajendran (retd. DIG, Prisons), to probe security lapses, review SOPs, technology gaps and staffing, study best practices in India and abroad, and submit recommendations soon.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_t_965.pdf"]
  },
  {
    id: 20261102011,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Directorate of Adi Dravidar Welfare Invites Expressions of Interest from Training Institutions for Uniformed Services Examination Training Scheme 2026–2027",
    summary: "Directorate of Adi Dravidar Welfare Invites Expressions of Interest from Training Institutions for Uniformed Services Examination Training Scheme 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_964.pdf"]
  },
  {
    id: 20261102012,
    dept: ["CMO"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "Hon’ble Chief Minister of Tamil Nadu inaugurates 44 completed projects worth ₹68.31 crore, lays foundation stones for 70 new projects worth ₹11.72 crore and distributes welfare assistance worth ₹62.73 crore to 13,676 beneficiaries in Pudukkottai district.",
    summary: "The Chief Minister of Tamil Nadu inaugurates 44 completed projects worth ₹68.31 crore, lays foundation stones for 70 new projects worth ₹11.72 crore and distributes welfare assistance worth ₹62.73 crore to 13,676 beneficiaries in Pudukkottai district.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_19.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_20.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_21.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_22.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_23.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_24.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_25.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_26.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_963.pdf"]
  },
  {
    id: 20261102013,
    dept: ["CMO"],
    date: "November 2, 2026",
    dateValue: "2026-11-02",
    title: "The Hon’ble Chief Minister of Tamil Nadu Orders Constitution of a High-Level Committee Under the Chairmanship of Thiru J.K. Tripathy IPS (Retd.) to Review and Strengthen Prison Security Across the State - English Version",
    summary: "The Chief Minister of Tamil Nadu Orders Constitution of a High-Level Committee Under the Chairmanship of Thiru J.K. Tripathy IPS (Retd.) to Review and Strengthen Prison Security Across the State - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021126_ e_965.pdf"]
  },
  {
    id: 20261103001,
    dept: ["Energy Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Hon’ble Minister of Energy and Law Releases Tamil Nadu Battery Energy Storage Policy 2026, Aiming to Achieve 10 GWh Storage Capacity by 2029",
    summary: "The Minister of Energy and Law Releases Tamil Nadu Battery Energy Storage Policy 2026, Aiming to Achieve 10 GWh Storage Capacity by 2029.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_42.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_43.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261103002,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Minister Reviews Performance of Commercial Taxes Department Joint Commissioners Up to October 2026",
    summary: "Minister Reviews Performance of Commercial Taxes Department Joint Commissioners Up to October 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_41.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261103003,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Hon’ble Minister Chairs Consultation Meeting with Rice Mill Owners and Trade Associations to Control the Price Rise of Sorghum Rice",
    summary: "The Minister Chairs Consultation Meeting with Rice Mill Owners and Trade Associations to Control the Price Rise of Sorghum Rice.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_40.jpg"],
    pdfUrls: []
  },
  {
    id: 20261103004,
    dept: ["Energy Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Hon’ble Minister Launches Renewable Energy Application Website to Simplify Application Procedures",
    summary: "The Minister Launches Renewable Energy Application Website to Simplify Application Procedures.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_38.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_39.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261103005,
    dept: ["CMO"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Hon’ble Chief Minister of Tamil Nadu Inspects Karumathampatti Police Station in Coimbatore District",
    summary: "The Chief Minister of Tamil Nadu Inspects Karumathampatti Police Station in Coimbatore District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_31.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_32.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_33.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_34.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_35.jpg"],
    pdfUrls: []
  },
  {
    id: 20261103006,
    dept: ["Food and Civil Supplies Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "The Hon’ble Minister for Food and Food Supplies directs officials to ensure the availability of all essential commodities at fair price shops during the Deepavali festival",
    summary: "The Minister for Food and Food Supplies directs officials to ensure the availability of all essential commodities at fair price shops during the Deepavali festival.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_1.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_984.pdf"]
  },
  {
    id: 20261103007,
    dept: ["Water Resources Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Government Orders Release of Water from Thirumoorthy Dam for Irrigation and Livestock Drinking Needs in Tiruppur District",
    summary: "Government Orders Release of Water from Thirumoorthy Dam for Irrigation and Livestock Drinking Needs in Tiruppur District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_983.pdf"]
  },
  {
    id: 20261103008,
    dept: ["Water Resources Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Tamil Nadu Government Orders Release of Water from Thirumoorthy Dam for Irrigation of 94,201 Acres in Tiruppur District",
    summary: "Tamil Nadu Government Orders Release of Water from Thirumoorthy Dam for Irrigation of 94,201 Acres in Tiruppur District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_982.pdf"]
  },
  {
    id: 20261103009,
    dept: ["CMO"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "The Hon’ble Chief Minister of Tamil Nadu Announces Condolences and Financial Assistance to the Family of a Police Personnel Who Lost His Life in a Road Accident Near Thirukannangudi Village in Nagapattinam District",
    summary: "The Chief Minister of Tamil Nadu Announces Condolences and Financial Assistance to the Family of a Police Personnel Who Lost His Life in a Road Accident Near Thirukannangudi Village in Nagapattinam District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_981.pdf"]
  },
  {
    id: 20261103010,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Election Commission of India approves the rationalised list of 75,088 polling stations in Tamil Nadu for the Special Summary Revision of Photo Electoral Rolls 2027 - Tamil Version",
    summary: "Election Commission of India approves the rationalised list of 75,088 polling stations in Tamil Nadu for the Special Summary Revision of Photo Electoral Rolls 2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_t_980.pdf"]
  },
  {
    id: 20261103011,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Election Commission of India approves the rationalised list of 75,088 polling stations in Tamil Nadu for the Special Summary Revision of Photo Electoral Rolls 2027 - English Version",
    summary: "Election Commission of India approves the rationalised list of 75,088 polling stations in Tamil Nadu for the Special Summary Revision of Photo Electoral Rolls 2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_e_980.pdf"]
  },
  {
    id: 20261103012,
    dept: ["Health Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Notification for the First Stray Vacancy Round of Admissions to the BNYS (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 - English Version",
    summary: "Notification for the First Stray Vacancy Round of Admissions to the BNYS (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_e_979.pdf"]
  },
  {
    id: 20261103013,
    dept: ["Health Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Notification for the First Stray Vacancy Round of Admissions to the BNYS (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 - Tamil Version",
    summary: "Notification for the First Stray Vacancy Round of Admissions to the BNYS (Yoga and Naturopathy) Medical Degree Course for the Academic Year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_t_979.pdf"]
  },
  {
    id: 20261103014,
    dept: ["CMO"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "The Hon’ble Chief Minister of Tamil Nadu Orders Permission for Six Daily Shows in Cinemas for One Week from the Release Date of New Tamil Films",
    summary: "The Chief Minister of Tamil Nadu Orders Permission for Six Daily Shows in Cinemas for One Week from the Release Date of New Tamil Films.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_978.pdf"]
  },
  {
    id: 20261103015,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Government appeals to the public to celebrate an eco-friendly Deepavali 2026 with minimal noise and air pollution - English Version",
    summary: "Government appeals to the public to celebrate an eco-friendly Deepavali 2026 with minimal noise and air pollution - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_e_977.pdf"]
  },
  {
    id: 20261103016,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Government appeals to the public to celebrate an eco-friendly Deepavali 2026 with minimal noise and air pollution - Tamil Version",
    summary: "Government appeals to the public to celebrate an eco-friendly Deepavali 2026 with minimal noise and air pollution - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_t_977.pdf"]
  },
  {
    id: 20261103017,
    dept: ["Govt of TN"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Hon’ble Minister Presents Marriage and Monthly Financial Assistance to Families of Ex-Servicemen and Differently Abled Ex-Servicemen",
    summary: "The Minister Presents Marriage and Monthly Financial Assistance to Families of Ex-Servicemen and Differently Abled Ex-Servicemen.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_36.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_37.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_975.pdf"]
  },
  {
    id: 20261103018,
    dept: ["Co-operation Dept"],
    date: "November 3, 2026",
    dateValue: "2026-11-03",
    title: "Tamil Nadu Government Cancels Purchase Order for 400 Metric Tonnes of Onions Issued to NAFED Through the Cooperation Department",
    summary: "Tamil Nadu Government Cancels Purchase Order for 400 Metric Tonnes of Onions Issued to NAFED Through the Cooperation Department.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031126_973.pdf"]
  },
  {
    id: 20261104001,
    dept: ["Govt of TN"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "Hon’ble Minister of Fisheries and Fishermen’s Welfare Inaugurates Enhanced Fishing Relief Scheme, Increasing Assistance from ₹6,000 to ₹7,000",
    summary: "The Minister of Fisheries and Fishermen’s Welfare Inaugurates Enhanced Fishing Relief Scheme, Increasing Assistance from ₹6,000 to ₹7,000.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_33.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_34.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_35.jpg"],
    pdfUrls: []
  },
  {
    id: 20261104002,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets High-Level Task Force on Examination Reforms and Reiterates Opposition to NEET and NEET-Like Examinations",
    summary: "The Chief Minister of Tamil Nadu Meets High-Level Task Force on Examination Reforms and Reiterates Opposition to NEET and NEET-Like Examinations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_31.JPG"],
    pdfUrls: []
  },
  {
    id: 20261104003,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Chief Minister of Tamil Nadu receives greetings from the newly appointed Vice President of the World Tamil Sangam at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu receives greetings from the newly appointed Vice President of the World Tamil Sangam at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261104004,
    dept: ["Revenue Dept"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Minister of Commercial Taxes and Registration Announces That the Registration Department Earned Revenue of ₹1,950 Crore in October 2026",
    summary: "The Minister of Commercial Taxes and Registration Announces That the Registration Department Earned Revenue of ₹1,950 Crore in October 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_32.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_992.pdf"]
  },
  {
    id: 20261104005,
    dept: ["Govt of TN"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Minister of Commercial Taxes and Registration Announces Formation of District-Level Taxpayers Advisory Committees Under the Chairmanship of District Collectors",
    summary: "The Minister of Commercial Taxes and Registration Announces Formation of District-Level Taxpayers Advisory Committees Under the Chairmanship of District Collectors.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_991.pdf"]
  },
  {
    id: 20261104006,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "Hon’ble Chief Minister of Tamil Nadu Writes to Hon’ble Prime Minister Requesting Establishment of a Supreme Court Branch in Chennai",
    summary: "The Chief Minister of Tamil Nadu Writes to the Prime Minister Requesting Establishment of a Supreme Court Branch in Chennai.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_990.pdf"]
  },
  {
    id: 20261104007,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Chief Minister of Tamil Nadu Inaugurates Integrated Government Cocoon Market Complex at Sogathur in Dharmapuri District at a Cost of ₹19.20 Crore",
    summary: "The Chief Minister of Tamil Nadu Inaugurates Integrated Government Cocoon Market Complex at Sogathur in Dharmapuri District at a Cost of ₹19.20 Crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_987.pdf"]
  },
  {
    id: 20261104008,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Chief Minister of Tamil Nadu Inaugurates 2 New Industrial Estates Established by Tamil Nadu Small Industries Development Corporation and a Common Facility Centre at a Total Cost of ₹34.85 Crore",
    summary: "The Chief Minister of Tamil Nadu Inaugurates 2 New Industrial Estates Established by Tamil Nadu Small Industries Development Corporation and a Common Facility Centre at a Total Cost of ₹34.85 Crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_986.pdf"]
  },
  {
    id: 20261104009,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Chief Minister of Tamil Nadu Inaugurates Buildings Constructed for the Police Department and Fire and Rescue Services Department at a Cost of ₹17.31 Crore",
    summary: "The Chief Minister of Tamil Nadu Inaugurates Buildings Constructed for the Police Department and Fire and Rescue Services Department at a Cost of ₹17.31 Crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_985.pdf"]
  },
  {
    id: 20261104010,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Chief Minister of Tamil Nadu Launches the Disbursement of Special Incentive of ₹709.50 Per Tonne to Sugarcane Farmers",
    summary: "The Chief Minister of Tamil Nadu Launches the Disbursement of Special Incentive of ₹709.50 Per Tonne to Sugarcane Farmers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_989.pdf"]
  },
  {
    id: 20261104011,
    dept: ["CMO"],
    date: "November 4, 2026",
    dateValue: "2026-11-04",
    title: "The Hon’ble Chief Minister of Tamil Nadu Inaugurates 643 Apartments and Commercial Complexes Constructed by the Tamil Nadu Housing Board and 125 Apartments at Kolandha Goundanur",
    summary: "The Chief Minister of Tamil Nadu Inaugurates 643 Apartments and Commercial Complexes Constructed by the Tamil Nadu Housing Board and 125 Apartments at Kolandha Goundanur.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041126_988.pdf"]
  },
  {
    id: 20261105001,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "MoU Signed with IIT-M Pravarthak Technologies Foundation and ELCAT for Setting Up Tamil Nadu Government AI Data Centre",
    summary: "MoU Signed with IIT-M Pravarthak Technologies Foundation and ELCAT for Setting Up Tamil Nadu Government AI Data Centre.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_52.jpg"],
    pdfUrls: []
  },
  {
    id: 20261105002,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "11th Journalists Welfare Board Recommendation Committee Meeting Held at the Secretariat",
    summary: "11th Journalists Welfare Board Recommendation Committee Meeting Held at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_51.jpg"],
    pdfUrls: []
  },
  {
    id: 20261105003,
    dept: ["CMO"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "Hon’ble Chief Minister of Tamil Nadu announces condolences and financial assistance to the families of fishermen who died off the Andhra Pradesh coast",
    summary: "The Chief Minister of Tamil Nadu announces condolences and financial assistance to the families of fishermen who died off the Andhra Pradesh coast.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_1000.pdf"]
  },
  {
    id: 20261105004,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "Tamil Nadu Declares 6 November 2026 a Working Day for All Fair Price Shops Ahead of Diwali",
    summary: "Tamil Nadu Declares 6 November 2026 a Working Day for All Fair Price Shops Ahead of Diwali.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_999.pdf"]
  },
  {
    id: 20261105005,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "Government of Tamil Nadu Announces Auction of State Government Securities Worth ₹9,500 Crore - English Version",
    summary: "Government of Tamil Nadu Announces Auction of State Government Securities Worth ₹9,500 Crore - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_e_998.pdf"]
  },
  {
    id: 20261105006,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "Government of Tamil Nadu Announces Auction of State Government Securities Worth ₹9,500 Crore - Tamil Version",
    summary: "Government of Tamil Nadu Announces Auction of State Government Securities Worth ₹9,500 Crore - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_t_998.pdf"]
  },
  {
    id: 20261105007,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "Tamil Nadu Government Invites Applications for 10 Awards Honouring Tamil Scholars, Including the Thiruvalluvar Award",
    summary: "Tamil Nadu Government Invites Applications for 10 Awards Honouring Tamil Scholars, Including the Thiruvalluvar Award.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_997.pdf"]
  },
  {
    id: 20261105008,
    dept: ["Govt of TN"],
    date: "November 5, 2026",
    dateValue: "2026-11-05",
    title: "Tamil Nadu Promotes Eco-Friendly Diwali in Bird-Friendly Villages and Intensifies Enforcement Against Single-Use Plastics",
    summary: "Tamil Nadu Promotes Eco-Friendly Diwali in Bird-Friendly Villages and Intensifies Enforcement Against Single-Use Plastics.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051126_996.pdf"]
  },
  {
    id: 20261106001,
    dept: ["Govt of TN"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Hon’ble Ministers Distribute Bank Loan Linkages Worth ₹117.07 Crore to 1,276 Women’s Self-Help Groups in Chennai",
    summary: "The Ministers Distribute Bank Loan Linkages Worth ₹117.07 Crore to 1,276 Women’s Self-Help Groups in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_34.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_35.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_36.jpg"],
    pdfUrls: []
  },
  {
    id: 20261106002,
    dept: ["CMO"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Secretary, Department of Space, Chairman of the Space Commission and ISRO Chairman Dr. V. Narayanan at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets Secretary, Department of Space, Chairman of the Space Commission and ISRO Chairman Dr. V. Narayanan at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_31.jpg"],
    pdfUrls: []
  },
  {
    id: 20261106003,
    dept: ["CMO"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets NABARD Chairman Dr. V. Shaji Krishnan at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets NABARD Chairman Dr. V. Shaji Krishnan at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_32.jpg"],
    pdfUrls: []
  },
  {
    id: 20261106004,
    dept: ["Govt of TN"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Tamil Nadu Government Issues Order to Conduct Certificate Courses on Tribal Languages to Promote Learning, Intergenerational Transmission and Awareness Among Students",
    summary: "Tamil Nadu Government Issues Order to Conduct Certificate Courses on Tribal Languages to Promote Learning, Intergenerational Transmission and Awareness Among Students.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_1007.pdf"]
  },
  {
    id: 20261106005,
    dept: ["Govt of TN"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Government Issues Order to Establish “Mullai” and “Kalvarayan” Value Addition Units for Tribal Produce",
    summary: "Government Issues Order to Establish “Mullai” and “Kalvarayan” Value Addition Units for Tribal Produce.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_1006.pdf"]
  },
  {
    id: 20261106006,
    dept: ["Govt of TN"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Hon’ble Minister Launches Upgraded Integrated Web Application to Facilitate Online Registration and Job Opportunities for Ex-Servicemen",
    summary: "The Minister Launches Upgraded Integrated Web Application to Facilitate Online Registration and Job Opportunities for Ex-Servicemen.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_33.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_1005.pdf"]
  },
  {
    id: 20261106007,
    dept: ["Energy Dept"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "MoU Signed to Establish Modern Training Laboratories in Government ITIs for Electric Vehicle and Solar Energy Technologies",
    summary: "MoU Signed to Establish Modern Training Laboratories in Government ITIs for Electric Vehicle and Solar Energy Technologies.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_1004.pdf"]
  },
  {
    id: 20261106008,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Directorate of Adi Dravidar Welfare Invites Expressions of Interest for Appointment of 5 Temporary Resource Analysts - English Version",
    summary: "Directorate of Adi Dravidar Welfare Invites Expressions of Interest for Appointment of 5 Temporary Resource Analysts - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_e_1003.pdf"]
  },
  {
    id: 20261106009,
    dept: ["Adi Dravidar and Tribal Welfare Dept"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "Directorate of Adi Dravidar Welfare Invites Expressions of Interest for Appointment of 5 Temporary Resource Analysts - Tamil Version",
    summary: "Directorate of Adi Dravidar Welfare Invites Expressions of Interest for Appointment of 5 Temporary Resource Analysts - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_t_1003.pdf"]
  },
  {
    id: 20261106010,
    dept: ["Govt of TN"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "79 Candidates Qualify for UPSC Personality Test Through Tamil Nadu’s All India Civil Services Coaching Centre - English Version",
    summary: "79 Candidates Qualify for UPSC Personality Test Through Tamil Nadu’s All India Civil Services Coaching Centre - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_e_1002.pdf"]
  },
  {
    id: 20261106011,
    dept: ["Govt of TN"],
    date: "November 6, 2026",
    dateValue: "2026-11-06",
    title: "79 Candidates Qualify for UPSC Personality Test Through Tamil Nadu’s All India Civil Services Coaching Centre - Tamil Version",
    summary: "79 Candidates Qualify for UPSC Personality Test Through Tamil Nadu’s All India Civil Services Coaching Centre - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061126_t_1002.pdf"]
  },
  {
    id: 20261107001,
    dept: ["Govt of TN"],
    date: "November 7, 2026",
    dateValue: "2026-11-07",
    title: "Public Safety Advisory - Do Not Hold or Ignite Fireworks That Explode High in the Sky by Hand",
    summary: "Public Safety Advisory - Do Not Hold or Ignite Fireworks That Explode High in the Sky by Hand.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071126_1011.pdf"]
  },
  {
    id: 20261107002,
    dept: ["CMO"],
    date: "November 7, 2026",
    dateValue: "2026-11-07",
    title: "The Hon’ble Chief Minister of Tamil Nadu extends greetings to the people on the occasion of Deepavali",
    summary: "The Chief Minister of Tamil Nadu extends greetings to the people on the occasion of Deepavali.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071126_1010.pdf"]
  },
  {
    id: 20261107003,
    dept: ["CMO"],
    date: "November 7, 2026",
    dateValue: "2026-11-07",
    title: "Hon’ble Chief Minister of Tamil Nadu Writes to Hon’ble Prime Minister Urging Protection of Tamil Nadu’s Cauvery Water Rights and Opposing the Mekedatu Dam Project",
    summary: "In a D.O. letter dated 6.11.2026 to PM Narendra Modi, CM objected to a reported site inspection by Union officials of Karnataka's proposed 67.16 TMC Mekedatu reservoir, asking that MoJS/MoEF&CC give no inspections, evaluations or clearances without lower-riparian consent, defer follow-up action, and advise Karnataka not to proceed. He cited TN's NGT application (27.05.2026), Assembly resolution (19.06.2026) and SC writ petition (03.08.2026).",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071126_1009.pdf"]
  },
  {
    id: 20261107004,
    dept: ["CMO"],
    date: "November 7, 2026",
    dateValue: "2026-11-07",
    title: "Hon’ble Chief Minister of Tamil Nadu orders implementation of the Vetri Laptop Scheme at a cost of Rs. 2,000 crore to enhance the technological skills of college students",
    summary: "CM ordered implementation of the Vetri Laptop Scheme (Budget 2026-27) with ₹2,000 crore; a GO with guidelines was issued. Beneficiaries: 1st/2nd-year UG and diploma students in government and aided arts & science, engineering, polytechnic, ITI, medical, veterinary, fisheries, agriculture and law colleges in 2026-27, plus 3rd/4th-year professional students missed in 2025-26. Engineering students get Core i5-class laptops; ELCOT procures.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071126_1008.pdf"]
  },
  {
    id: 20261108001,
    dept: ["Govt of TN"],
    date: "November 8, 2026",
    dateValue: "2026-11-08",
    title: "Hon’ble Ministers Pay Floral Tributes to Veerama Munivar on His Birth Anniversary",
    summary: "The Ministers Pay Floral Tributes to Veerama Munivar on His Birth Anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081126_31.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081126_32.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081126_1012.pdf"]
  },
  {
    id: 20261109001,
    dept: ["CMO"],
    date: "November 9, 2026",
    dateValue: "2026-11-09",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders Procurement of 1,000 New Air-Conditioned Electric Buses for Chennai Metropolitan Transport Corporation (MTC)",
    summary: "CM ordered procurement of 1,000 new air-conditioned electric buses for Chennai MTC under the Gross Cost Contract model in the current financial year, and allocated ₹500 crore for electrical and mechanical infrastructure at bus depots to operate them. MTC currently runs 755 electric buses, 355 of them air-conditioned.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091126_1015.pdf"]
  },
  {
    id: 20261109002,
    dept: ["CMO"],
    date: "November 9, 2026",
    dateValue: "2026-11-09",
    title: "Hon’ble Chief Minister of Tamil Nadu Approves Installation of Vehicle Location Tracking Devices and Panic Buttons in State Transport Corporation Buses at a Cost of ₹17.99 Crore.",
    summary: "The Chief Minister of Tamil Nadu Approves Installation of Vehicle Location Tracking Devices and Panic Buttons in State Transport Corporation Buses at a Cost of ₹17.99 Crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091126_1014.pdf"]
  },
  {
    id: 20261109003,
    dept: ["CMO"],
    date: "November 9, 2026",
    dateValue: "2026-11-09",
    title: "Hon’ble Chief Minister of Tamil Nadu Expresses Condolences and Announces Financial Assistance to the Family of the Special Assistant Sub-Inspector Who Died Following an Assault in Theni District.",
    summary: "The Chief Minister of Tamil Nadu Expresses Condolences and Announces Financial Assistance to the Family of the Special Assistant Sub-Inspector Who Died Following an Assault in Theni District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091126_1013.pdf"]
  },
  {
    id: 20261110001,
    dept: ["Housing Dept"],
    date: "November 10, 2026",
    dateValue: "2026-11-10",
    title: "Tamil Nadu Housing Board Chairman Issues Appointment Orders to 12 Surveyors Selected Through TNPSC",
    summary: "Tamil Nadu Housing Board Chairman Issues Appointment Orders to 12 Surveyors Selected Through TNPSC.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_51.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_1020.pdf"]
  },
  {
    id: 20261110002,
    dept: ["CMO"],
    date: "November 10, 2026",
    dateValue: "2026-11-10",
    title: "Hon’ble Chief Minister Announces Condolences and Financial Assistance to Families of Those Who Died in Samudra Periya Lake Drowning Incident in Tiruvannamalai District",
    summary: "The Chief Minister Announces Condolences and Financial Assistance to Families of Those Who Died in Samudra Periya Lake Drowning Incident in Tiruvannamalai District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_1018.pdf"]
  },
  {
    id: 20261110003,
    dept: ["Govt of TN"],
    date: "November 10, 2026",
    dateValue: "2026-11-10",
    title: "Applications Invited for Job Opportunities in Germany for Physiotherapists, Car Technicians, Commercial Technicians and Truck Drivers",
    summary: "Applications Invited for Job Opportunities in Germany for Physiotherapists, Car Technicians, Commercial Technicians and Truck Drivers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_1017.pdf"]
  },
  {
    id: 20261110004,
    dept: ["CMO"],
    date: "November 10, 2026",
    dateValue: "2026-11-10",
    title: "Hon’ble Chief Minister of Tamil Nadu Launches “Aeri” Website for Online Issuance of No Objection Certificates to Promote Water Body Restoration",
    summary: "The Chief Minister of Tamil Nadu Launches “Aeri” Website for Online Issuance of No Objection Certificates to Promote Water Body Restoration.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101126_1016.pdf"]
  },
  {
    id: 20261111001,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Hon’ble Minister of Industries Receives Letter of Intent for ₹850 Crore Investment by Hawass Automobile India Private Limited Over Five Years",
    summary: "The Minister of Industries Receives Letter of Intent for ₹850 Crore Investment by Hawass Automobile India Private Limited Over Five Years.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_51.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_52.jpg"],
    pdfUrls: []
  },
  {
    id: 20261111002,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Tamil Nadu Celebrates Children’s Day",
    summary: "Tamil Nadu Celebrates Children’s Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_1030.pdf"]
  },
  {
    id: 20261111003,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Public Distribution System (PDS) People’s Grievance Redressal Camps to Be Held in 19 Zones Across Chennai on 14.11.2026",
    summary: "Public Distribution System (PDS) People’s Grievance Redressal Camps to Be Held in 19 Zones Across Chennai on 14.11.2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_1029.pdf"]
  },
  {
    id: 20261111004,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Tamil Nadu Government Approves Installation of Four New Wind Turbines with a Total Capacity of 1 MW at Kanyakumari District Cooperative Spinning Mills",
    summary: "Tamil Nadu Government Approves Installation of Four New Wind Turbines with a Total Capacity of 1 MW at Kanyakumari District Cooperative Spinning Mills.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_1027.pdf"]
  },
  {
    id: 20261111005,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Tamil Nadu Government Approves Procurement of New Machinery and Spare Parts to Modernise Six Cooperative Spinning Mills",
    summary: "Tamil Nadu Government Approves Procurement of New Machinery and Spare Parts to Modernise Six Cooperative Spinning Mills.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_1026.pdf"]
  },
  {
    id: 20261111006,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Tamil Manam Project Invites Applications for Temporary Tamil Teaching Positions Abroad",
    summary: "Tamil Manam Project Invites Applications for Temporary Tamil Teaching Positions Abroad.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_1025.pdf"]
  },
  {
    id: 20261111007,
    dept: ["Govt of TN"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "Hon’ble Minister of Agriculture and Farmers Welfare Announces Extension of Samba Paddy Crop Insurance Deadline to 1 December 2026",
    summary: "The Minister of Agriculture and Farmers Welfare Announces Extension of Samba Paddy Crop Insurance Deadline to 1 December 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_1024.pdf"]
  },
  {
    id: 20261111008,
    dept: ["CMO"],
    date: "November 11, 2026",
    dateValue: "2026-11-11",
    title: "The Hon’ble Chief Minister of Tamil Nadu Orders Additional Financial Assistance of ₹5.25 Crore to Families Affected by the Thoothukudi Sterlite Plant Protest",
    summary: "The Chief Minister of Tamil Nadu Orders Additional Financial Assistance of ₹5.25 Crore to Families Affected by the Thoothukudi Sterlite Plant Protest.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111126_ 1023.pdf"]
  },
  {
    id: 20261112001,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets German Ambassador to India at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets German Ambassador to India at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_31.jpg"],
    pdfUrls: []
  },
  {
    id: 20261112002,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "The Hon’ble Chief Minister of Tamil Nadu Chairs Review Meeting on State Law and Order Situation and Functioning of Prisons Department",
    summary: "The Chief Minister of Tamil Nadu Chairs Review Meeting on State Law and Order Situation and Functioning of Prisons Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_3.jpg"],
    pdfUrls: []
  },
  {
    id: 20261112003,
    dept: ["Health Dept"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Tamil Nadu Government Announces New Health Insurance Scheme – 2026 Details for Government Employees and Pensioners - English Version",
    summary: "Tamil Nadu Government Announces New Health Insurance Scheme – 2026 Details for Government Employees and Pensioners - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_e_1047.pdf"]
  },
  {
    id: 20261112004,
    dept: ["Health Dept"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Tamil Nadu Government Announces New Health Insurance Scheme – 2026 Details for Government Employees and Pensioners - Tamil Version",
    summary: "Tamil Nadu Government Announces New Health Insurance Scheme – 2026 Details for Government Employees and Pensioners - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_t_1047.pdf"]
  },
  {
    id: 20261112005,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "The Hon`ble Chief Minister of Tamil Nadu – Implementation of Virtual Reality Learning Project for Students with Hearing Impairments",
    summary: "The Chief Minister of Tamil Nadu – Implementation of Virtual Reality Learning Project for Students with Hearing Impairments.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1045.pdf"]
  },
  {
    id: 20261112006,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "As part of the voluntary sector, 10 additional homes for mentally ill persons have been approved by the Hon’ble Tamil Nadu Chief Minister to be implemented with a financial allocation of Rs. 1.82 lakhs.",
    summary: "As part of the voluntary sector, 10 additional homes for mentally ill persons have been approved by the Tamil Nadu Chief Minister to be implemented with a financial allocation of Rs. 1.82 lakhs.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1044.pdf"]
  },
  {
    id: 20261112007,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Hon’ble Ministers Conduct Field Inspection of SIPCOT Industrial Areas",
    summary: "The Ministers Conduct Field Inspection of SIPCOT Industrial Areas.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_34.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1043.pdf"]
  },
  {
    id: 20261112008,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Hon’ble Minister for Human Resources Management Issues Departmental Allotment Orders to 41 Candidates Selected Through the TNPSC Combined Civil Services Examination",
    summary: "The Minister for Human Resources Management Issues Departmental Allotment Orders to 41 Candidates Selected Through the TNPSC Combined Civil Services Examination.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_32.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1042.pdf"]
  },
  {
    id: 20261112009,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Election Commission of India Publishes Draft Photo Electoral Rolls for Special Summary Revision 2027 in Tamil Nadu - Total Electorate Stands at 5.77 Crore - English Version",
    summary: "Election Commission of India Publishes Draft Photo Electoral Rolls for Special Summary Revision 2027 in Tamil Nadu - Total Electorate Stands at 5.77 Crore - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_e_1041.pdf"]
  },
  {
    id: 20261112010,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Election Commission of India Publishes Draft Photo Electoral Rolls for Special Summary Revision 2027 in Tamil Nadu - Total Electorate Stands at 5.77 Crore - Tamil Version",
    summary: "Election Commission of India Publishes Draft Photo Electoral Rolls for Special Summary Revision 2027 in Tamil Nadu - Total Electorate Stands at 5.77 Crore - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_t_1041.pdf"]
  },
  {
    id: 20261112011,
    dept: ["PWD"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Hon’ble Minister for Public Works and Sports Development Chairs Review Meeting on Coastal Security Along Tamil Nadu’s 1,069 km Coastline",
    summary: "The Minister for Public Works and Sports Development Chairs Review Meeting on Coastal Security Along Tamil Nadu’s 1,069 km Coastline.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_33.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1040.pdf"]
  },
  {
    id: 20261112012,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Children’s Day Celebration – Distribution of Cakes and Greeting Cards to Students of Government and Government-Aided Schools",
    summary: "Children’s Day Celebration – Distribution of Cakes and Greeting Cards to Students of Government and Government-Aided Schools.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1039.pdf"]
  },
  {
    id: 20261112013,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Global Engineering Company WEG Announces ₹2,000 Crore Investment in SIPCOT Dharmapuri to Establish Greenfield Manufacturing Facility, Creating 3,000 Jobs",
    summary: "Global Engineering Company WEG Announces ₹2,000 Crore Investment in SIPCOT Dharmapuri to Establish Greenfield Manufacturing Facility, Creating 3,000 Jobs.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1038.pdf"]
  },
  {
    id: 20261112014,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Institute of Global Tamil Research Invites Applications for One-Year Diploma Course in Epigraphy and Archaeology for 2027",
    summary: "Institute of Global Tamil Research Invites Applications for One-Year Diploma Course in Epigraphy and Archaeology for 2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1037.pdf"]
  },
  {
    id: 20261112015,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Tamil Nadu Government Allocates ₹25 Lakh for Feasibility Study and DPR Preparation for Tiruppur Textile Technology Centre and Sports Textiles Specialised Centre",
    summary: "Tamil Nadu Government Allocates ₹25 Lakh for Feasibility Study and DPR Preparation for Tiruppur Textile Technology Centre and Sports Textiles Specialised Centre.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1036.pdf"]
  },
  {
    id: 20261112016,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Tamil Nadu Government Allocates ₹25 Lakh for Feasibility Study to Establish a Centre of Excellence for HomeTech Textiles in Karur",
    summary: "Tamil Nadu Government Allocates ₹25 Lakh for Feasibility Study to Establish a Centre of Excellence for HomeTech Textiles in Karur.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1035.pdf"]
  },
  {
    id: 20261112017,
    dept: ["Govt of TN"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "Three Beaches in Tamil Nadu Receive International Blue Flag Certification - Kovalam Beach Retains Recognition for the Sixth Consecutive Time",
    summary: "Three Beaches in Tamil Nadu Receive International Blue Flag Certification - Kovalam Beach Retains Recognition for the Sixth Consecutive Time.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1034.pdf"]
  },
  {
    id: 20261112018,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "The Hon’ble Chief Minister of Tamil Nadu has ordered a waiver of interest for the benefit of allottees who have failed to pay the outstanding amount under the Tamil Nadu Housing Board’s installment purchase schemes and whose installment period expired on 31.03.2026.",
    summary: "The Chief Minister of Tamil Nadu has ordered a waiver of interest for the benefit of allottees who have failed to pay the outstanding amount under the Tamil Nadu Housing Board’s installment purchase schemes and whose installment period expired on 31.03.2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1033.pdf"]
  },
  {
    id: 20261112019,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "The Hon’ble Chief Minister of Tamil Nadu Orders Establishment of 12 Mini Taluk Offices in 8 Taluks of Chennai District at a Cost of ₹2.14 Crore",
    summary: "The Chief Minister of Tamil Nadu Orders Establishment of 12 Mini Taluk Offices in 8 Taluks of Chennai District at a Cost of ₹2.14 Crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1032.pdf"]
  },
  {
    id: 20261112020,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "The Hon’ble Chief Minister of Tamil Nadu Orders Construction of 6157 Apartments in 9 Project Areas Across Chennai at a Cost of 1401.75 Crore",
    summary: "CM approved construction of 6,157 apartments in 9 TNUHDB project areas in Chennai at ₹1,401.75 crore (reconstruction of dilapidated tenements and new EWS housing): Anathaikuppam 64, Old Block Vyasarpadi 1,158, Foreshore Estate 1,484, Rukmani Nagar 111, Mullai Nagar 462, Udhayasooriyan Nagar 850, Pachaikal Veerasamy Street 912, Merku Kallarai Salai 792, Kakkan Colony 324.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1031.pdf"]
  },
  {
    id: 20261112021,
    dept: ["CMO"],
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    title: "The Hon’ble Chief Minister of Tamil Nadu – Establishment of 10 Homes for Persons with Intellectual Disabilities",
    summary: "The Chief Minister of Tamil Nadu – Establishment of 10 Homes for Persons with Intellectual Disabilities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121126_1046.pdf"]
  },
  {
    id: 20261113001,
    dept: ["Govt of TN"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Minister Chairs 99th Tamil Nadu Maritime Board Meeting to Discuss Development of Minor Ports",
    summary: "The Minister Chairs 99th Tamil Nadu Maritime Board Meeting to Discuss Development of Minor Ports.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_31.jpg"],
    pdfUrls: []
  },
  {
    id: 20261113002,
    dept: ["CMO"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Chief Minister of Tamil Nadu Receives Public Petitions During Visit to Perambur MLA Office in Chennai",
    summary: "The Chief Minister of Tamil Nadu Receives Public Petitions During Visit to Perambur MLA Office in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_8.JPG"],
    pdfUrls: []
  },
  {
    id: 20261113003,
    dept: ["CMO"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates “Vetri Library” in Perambur, Chennai, to Support Competitive Examination Aspirants",
    summary: "The Chief Minister of Tamil Nadu Inaugurates “Vetri Library” in Perambur, Chennai, to Support Competitive Examination Aspirants.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261113004,
    dept: ["CMO"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Chief Minister of Tamil Nadu Distributes Community, Income and Other Certificates to Applicants at e-Sevai Centre in Perambur, Chennai",
    summary: "The Chief Minister of Tamil Nadu Distributes Community, Income and Other Certificates to Applicants at e-Sevai Centre in Perambur, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_5.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_6.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261113005,
    dept: ["Govt of TN"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Crop Insurance Scheme – Tamil Nadu Government Prioritises Farmers’ Welfare and Livelihood Security - State Level Farmers’ Awareness Meeting Held",
    summary: "Crop Insurance Scheme – Tamil Nadu Government Prioritises Farmers’ Welfare and Livelihood Security - State Level Farmers’ Awareness Meeting Held.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1058.pdf"]
  },
  {
    id: 20261113006,
    dept: ["Govt of TN"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Repayment of Outstanding 7.07 percent Tamil Nadu State Development Loan (SDL), 2026 on December 14, 2026 - Tamil Version",
    summary: "Repayment of Outstanding 7.07 percent Tamil Nadu State Development Loan (SDL), 2026 on December 14, 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_t_1057.pdf"]
  },
  {
    id: 20261113007,
    dept: ["Govt of TN"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Repayment of Outstanding 7.07 percent Tamil Nadu State Development Loan (SDL), 2026 on December 14, 2026 - English Version",
    summary: "Repayment of Outstanding 7.07 percent Tamil Nadu State Development Loan (SDL), 2026 on December 14, 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_e_1057.pdf"]
  },
  {
    id: 20261113008,
    dept: ["Water Resources Dept"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Tamil Nadu Government Orders Release of Water from Adavinayanarkovil Reservoir for Irrigation of 7,643.15 Acres in Tenkasi District",
    summary: "Tamil Nadu Government Orders Release of Water from Adavinayanarkovil Reservoir for Irrigation of 7,643.15 Acres in Tenkasi District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1056.pdf"]
  },
  {
    id: 20261113009,
    dept: ["Water Resources Dept"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Tamil Nadu Government Orders Release of Vaigai Dam Water for Irrigation of 45,041 Acres Under Periyar Main Canal",
    summary: "Tamil Nadu Government Orders Release of Vaigai Dam Water for Irrigation of 45,041 Acres Under Periyar Main Canal.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1055.pdf"]
  },
  {
    id: 20261113010,
    dept: ["Tamil Development & Info Dept"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Department of Information and Public Relations Organizes Six Special Competitions for Students and the Public on Tamil Nadu Day",
    summary: "Department of Information and Public Relations Organizes Six Special Competitions for Students and the Public on Tamil Nadu Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1054.pdf"]
  },
  {
    id: 20261113011,
    dept: ["Govt of TN"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Tamil Nadu Government Invites Applications from Tamil Scholars for 2026 Tamil Language Awards and Pure Tamil Patrilar Award",
    summary: "Tamil Nadu Government Invites Applications from Tamil Scholars for 2026 Tamil Language Awards and Pure Tamil Patrilar Award.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1053.pdf"]
  },
  {
    id: 20261113012,
    dept: ["Govt of TN"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Minister of Agriculture and Farmers Welfare Urges Tenant Farmers and Landowners to Enrol in Crop Insurance Scheme",
    summary: "The Minister of Agriculture and Farmers Welfare Urges Tenant Farmers and Landowners to Enrol in Crop Insurance Scheme.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1052.pdf"]
  },
  {
    id: 20261113013,
    dept: ["CMO"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders a ₹5,000 Increase in Monthly Stipend for 9,646 Honorary Lecturers from November 2026",
    summary: "CM ordered a ₹5,000 hike in the monthly consolidated pay of 9,646 temporary guest (honorary) lecturers from 01.11.2026: ₹30,000 to ₹35,000 in government arts & science, education and engineering colleges, and ₹25,000 to ₹30,000 in government polytechnics. Beneficiaries: 8,741 (arts & science), 319 (engineering), 586 (polytechnics). Extra cost: ₹24.12 crore this financial year.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1051.pdf"]
  },
  {
    id: 20261113014,
    dept: ["CMO"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Chief Minister  of Tamil Nadu Chairs Review Meeting on Ensuring the Safety of Fishermen Venturing into the Sea",
    summary: "The Chief Minister of Tamil Nadu Chairs Review Meeting on Ensuring the Safety of Fishermen Venturing into the Sea.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_20.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1050.pdf"]
  },
  {
    id: 20261113015,
    dept: ["School Education Dept"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Dr. Ambedkar Overseas Higher Education Scholarship Scheme 2026–27 – Current Status",
    summary: "Dr. Ambedkar Overseas Higher Education Scholarship Scheme 2026–27 – Current Status.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1049.pdf"]
  },
  {
    id: 20261113016,
    dept: ["CMO"],
    date: "November 13, 2026",
    dateValue: "2026-11-13",
    title: "Hon’ble Chief Minister of Tamil Nadu Launches Statewide Children’s Day Celebrations with Distribution of Cakes, Greeting Cards and Sweet Pongal to School and Anganwadi Children",
    summary: "The Chief Minister of Tamil Nadu Launches Statewide Children’s Day Celebrations with Distribution of Cakes, Greeting Cards and Sweet Pongal to School and Anganwadi Children.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_9.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_10.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_14.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_15.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_16.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_19.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131126_1048.pdf"]
  },
  {
    id: 20261114001,
    dept: ["Govt of TN"],
    date: "November 14, 2026",
    dateValue: "2026-11-14",
    title: "Hon’ble Ministers Pay Floral Tributes to Pandit Jawaharlal Nehru on His Birth Anniversary",
    summary: "The Ministers Pay Floral Tributes to Pandit Jawaharlal Nehru on His Birth Anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_36.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_37.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_1063.pdf"]
  },
  {
    id: 20261114002,
    dept: ["Govt of TN"],
    date: "November 14, 2026",
    dateValue: "2026-11-14",
    title: "Status Report on the Confirmation of Highly Pathogenic Avian Influenza (H5N1) and Implementation of Control and Containment Measures in Cuddalore District",
    summary: "Status Report on the Confirmation of Highly Pathogenic Avian Influenza (H5N1) and Implementation of Control and Containment Measures in Cuddalore District.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_31.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_32.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_33.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_34.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_1062.pdf"]
  },
  {
    id: 20261114003,
    dept: ["CMO"],
    date: "November 14, 2026",
    dateValue: "2026-11-14",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares Children’s Day Greetings on the Birth Anniversary of Pandit Jawaharlal Nehru",
    summary: "The Chief Minister of Tamil Nadu Shares Children’s Day Greetings on the Birth Anniversary of Pandit Jawaharlal Nehru.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_1061.pdf"]
  },
  {
    id: 20261114004,
    dept: ["Govt of TN"],
    date: "November 14, 2026",
    dateValue: "2026-11-14",
    title: "First Meeting of Tamil Nadu Investment Promotion Authority Held to Review Investment Facilitation and Industrial Development Initiatives",
    summary: "First Meeting of Tamil Nadu Investment Promotion Authority Held to Review Investment Facilitation and Industrial Development Initiatives.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_35.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_1060.pdf"]
  },
  {
    id: 20261114005,
    dept: ["Govt of TN"],
    date: "November 14, 2026",
    dateValue: "2026-11-14",
    title: "Tamil Nadu Government Announces Stock Limits to Ensure Availability of Essential Commodities at Reasonable Prices",
    summary: "Tamil Nadu Government Announces Stock Limits to Ensure Availability of Essential Commodities at Reasonable Prices.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141126_1059.pdf"]
  },
  {
    id: 20261115001,
    dept: ["Govt of TN"],
    date: "November 15, 2026",
    dateValue: "2026-11-15",
    title: "Hon’ble Ministers Inaugurate Tamil Nadu Day Celebrations at India International Trade Fair 2026 in New Delhi",
    summary: "The Ministers Inaugurate Tamil Nadu Day Celebrations at India International Trade Fair 2026 in New Delhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151126_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151126_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151126_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151126_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151126_3.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261116001,
    dept: ["Govt of TN"],
    date: "November 16, 2026",
    dateValue: "2026-11-16",
    title: "Tamil Nadu Government Sanctions Funds for Announcements Made by the Minister of Handlooms, Textiles and Khadi for 2026–2027",
    summary: "Tamil Nadu Government Sanctions Funds for Announcements Made by the Minister of Handlooms, Textiles and Khadi for 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161126_1068.pdf"]
  },
  {
    id: 20261116002,
    dept: ["CMO"],
    date: "November 16, 2026",
    dateValue: "2026-11-16",
    title: "Hon’ble Chief Minister of Tamil Nadu Increases Monsoon Relief Assistance for Salt Workers from ₹5,000 to ₹7,000",
    summary: "The Chief Minister of Tamil Nadu Increases Monsoon Relief Assistance for Salt Workers from ₹5,000 to ₹7,000.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161126_1067.pdf"]
  },
  {
    id: 20261116003,
    dept: ["CMO"],
    date: "November 16, 2026",
    dateValue: "2026-11-16",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders Withdrawal of Cases Against Farmers and Teachers for Peaceful Protests Held Between May 2021 and April 2026",
    summary: "Following CM's 02.09.2026 Assembly announcement under Rule 110, 600 cases filed between May 2021 and April 2026 against farmers and teachers who protested peacefully were identified, and orders were issued discharging over 92,000 farmers and teachers from them. Released by the Principal Secretary, Home, Prohibition and Excise Department.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161126_1066.pdf"]
  },
  {
    id: 20261116004,
    dept: ["CMO"],
    date: "November 16, 2026",
    dateValue: "2026-11-16",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares a Social Media Message on the Occasion of National Press Day",
    summary: "The Chief Minister of Tamil Nadu Shares a Social Media Message on the Occasion of National Press Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161126_1065.pdf"]
  },
  {
    id: 20261117001,
    dept: ["School Education Dept"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister of School Education Meets Union Minister of Education and Submits Request for Financial Assistance for School Education Projects",
    summary: "The Minister of School Education Meets Union Minister of Education and Submits Request for Financial Assistance for School Education Projects.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_16.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_17.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261117002,
    dept: ["PWD"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister of Public Works and Sports Development Meets Union Minister to Seek Financial Assistance for Major Maritime Infrastructure Projects in Tamil Nadu",
    summary: "The Minister of Public Works and Sports Development Meets Union Minister to Seek Financial Assistance for Major Maritime Infrastructure Projects in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_13.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_14.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_15.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261117003,
    dept: ["Govt of TN"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Under the Chairmanship of the Chief Electoral Officer, Meeting Held with Electoral Roll Observers on Special Summary Revision of Photo Electoral Rolls with 01.01.2027 as the Qualifying Date",
    summary: "Under the Chairmanship of the Chief Electoral Officer, Meeting Held with Electoral Roll Observers on Special Summary Revision of Photo Electoral Rolls with 01.01.2027 as the Qualifying Date.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_12.jpg"],
    pdfUrls: []
  },
  {
    id: 20261117004,
    dept: ["CMO"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Chief Minister of Tamil Nadu Inspects 108 Emergency Response Call Centre at D.M.S Campus, Chennai",
    summary: "The Chief Minister of Tamil Nadu Inspects 108 Emergency Response Call Centre at D.M.S Campus, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261117005,
    dept: ["CMO"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Chief Minister Issues Guidelines for ‘Annan Seer’ Scheme with ₹812 Crore Allocation to Provide Welfare Assistance to Eligible Brides",
    summary: "Social Welfare Minister K. Jegatheeswari said guidelines for the 'Annan Seer' scheme (₹812 crore allocated) were issued. Eligibility: legal marriage age; bride's family income up to ₹2.5 lakh/year; bride named on a PDS ration card. Apply via e-Sevai centres or tnesevai.tn.gov.in from 60 days before the wedding to the wedding day (weddings 5.10.2026-15.1.2027: by 15.1.2027). Benefit amount not stated.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1078.pdf"]
  },
  {
    id: 20261117006,
    dept: ["PWD"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister of Public Works and Sports Development Meets Union Minister Nitin Gadkari to Seek Support for Tamil Nadu Road Infrastructure Projects",
    summary: "The Minister of Public Works and Sports Development Meets Union Minister Nitin Gadkari to Seek Support for Tamil Nadu Road Infrastructure Projects.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_10.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1077.pdf"]
  },
  {
    id: 20261117007,
    dept: ["Health Dept"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister of Labour Welfare and Skill Development Chairs Review Meeting on the Functioning of ESI Hospitals and Dispensaries Across Tamil Nadu",
    summary: "The Minister of Labour Welfare and Skill Development Chairs Review Meeting on the Functioning of ESI Hospitals and Dispensaries Across Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_18.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1074.pdf"]
  },
  {
    id: 20261117008,
    dept: ["Govt of TN"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Tamil Nadu Government Orders Establishment of New Zonal Deputy Director (Textiles) Office in Erode to Promote Textile Industry Development",
    summary: "Tamil Nadu Government Orders Establishment of New Zonal Deputy Director (Textiles) Office in Erode to Promote Textile Industry Development.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1073.pdf"]
  },
  {
    id: 20261117009,
    dept: ["Govt of TN"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister P. Madhan Raja Urges Statewide Awareness Campaigns to Help MSMEs Avail Additional Credit Facilities Under ECLGS 5.0",
    summary: "The Minister P. Madhan Raja Urges Statewide Awareness Campaigns to Help MSMEs Avail Additional Credit Facilities Under ECLGS 5.0.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1072.pdf"]
  },
  {
    id: 20261117010,
    dept: ["Energy Dept"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister Announces Establishment of Energy Efficiency Facilitation Desks in Five Regions to Support MSMEs in Tamil Nadu",
    summary: "The Minister Announces Establishment of Energy Efficiency Facilitation Desks in Five Regions to Support MSMEs in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1071.pdf"]
  },
  {
    id: 20261117011,
    dept: ["PWD"],
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    title: "Hon’ble Minister of Public Works and Sports Development Meets Union Minister of Ports, Shipping and Waterways to Seek ₹9,618 Crore Funding for Major Maritime Infrastructure Projects in Tamil Nadu",
    summary: "The Minister of Public Works and Sports Development Meets Union Minister of Ports, Shipping and Waterways to Seek ₹9,618 Crore Funding for Major Maritime Infrastructure Projects in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171126_1070.pdf"]
  },
  {
    id: 20261118001,
    dept: ["Govt of TN"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Minister of Social Welfare and Women’s Rights Participates in National-Level Sectoral Summit in New Delhi",
    summary: "The Minister of Social Welfare and Women’s Rights Participates in National-Level Sectoral Summit in New Delhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_8.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261118002,
    dept: ["CMO"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Confederation of Indian Industry (CII) Representatives at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets Confederation of Indian Industry (CII) Representatives at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261118003,
    dept: ["Govt of TN"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "News Reports on the Removal of the Second Phase of the Women’s Rights Fund Are Completely False",
    summary: "News Reports on the Removal of the Second Phase of the Women’s Rights Fund Are Completely False.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1088.pdf"]
  },
  {
    id: 20261118004,
    dept: ["PWD"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Minister Discusses Sports Development, Infrastructure Funding and Major Sporting Events in Tamil Nadu with Union Minister in New Delhi",
    summary: "The Minister Discusses Sports Development, Infrastructure Funding and Major Sporting Events in Tamil Nadu with Union Minister in New Delhi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_9.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_10.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1087.pdf"]
  },
  {
    id: 20261118005,
    dept: ["Govt of TN"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Tamil Nadu Presents Letter to Union Minister Opposing Mekedatu Project",
    summary: "Tamil Nadu Presents Letter to Union Minister Opposing Mekedatu Project.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_6.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_7.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1086.pdf"]
  },
  {
    id: 20261118006,
    dept: ["PWD"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Minister for Public Works and Sports Development Announces Sanction of ₹6,513.18 Crore for 2,221 Road Works Covering 4,126 km Under CRIDP 2026–27",
    summary: "The Minister for Public Works and Sports Development Announces Sanction of ₹6,513.18 Crore for 2,221 Road Works Covering 4,126 km Under CRIDP 2026–27.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1085.pdf"]
  },
  {
    id: 20261118007,
    dept: ["Govt of TN"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Tamil Nadu Government Approves New Technical Textile Sewing Unit at Aruppukottai and Office Building and Warehouse at Kurichi, Coimbatore",
    summary: "Tamil Nadu Government Approves New Technical Textile Sewing Unit at Aruppukottai and Office Building and Warehouse at Kurichi, Coimbatore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1084.pdf"]
  },
  {
    id: 20261118008,
    dept: ["CMO"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates Higher Education Buildings Worth ₹52.01 Crore and Lays Foundation Stone for New Government Arts and Science College at Alandur",
    summary: "The Chief Minister of Tamil Nadu Inaugurates Higher Education Buildings Worth ₹52.01 Crore and Lays Foundation Stone for New Government Arts and Science College at Alandur.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1082.pdf"]
  },
  {
    id: 20261118009,
    dept: ["CMO"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates Hospital Additional Buildings and Intensive Care Units Worth ₹210.14 Crore Across the State",
    summary: "The Chief Minister of Tamil Nadu Inaugurates Hospital Additional Buildings and Intensive Care Units Worth ₹210.14 Crore Across the State.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_6.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1081.pdf"]
  },
  {
    id: 20261118010,
    dept: ["CMO"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates 12 Development Projects Worth ₹174.97 Crore and Lays Foundation Stone for Chennai Airport Green Corridor Projects Worth ₹11.15 Crore",
    summary: "The Chief Minister of Tamil Nadu Inaugurates 12 Development Projects Worth ₹174.97 Crore and Lays Foundation Stone for Chennai Airport Green Corridor Projects Worth ₹11.15 Crore.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_4.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1080.pdf"]
  },
  {
    id: 20261118011,
    dept: ["CMO"],
    date: "November 18, 2026",
    dateValue: "2026-11-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Pays Tribute to ‘Kappalottiya Tamilan’ V.O. Chidambaranar on His Commemoration Day",
    summary: "The Chief Minister of Tamil Nadu Pays Tribute to ‘Kappalottiya Tamilan’ V.O. Chidambaranar on His Commemoration Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_1079.pdf"]
  },
  {
    id: 20261119001,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Hon’ble Minister Chairs Discussion with C40 Cities on Climate Change Strategies",
    summary: "The Minister Chairs Discussion with C40 Cities on Climate Change Strategies.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_8.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_9.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261119002,
    dept: ["CMO"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Founder and Coordinator of Green Kalam Organization at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets Founder and Coordinator of Green Kalam Organization at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_5.jpg"],
    pdfUrls: []
  },
  {
    id: 20261119003,
    dept: ["CMO"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Renault Group CEO and Delegation, Urges Increased Investment in Tamil Nadu",
    summary: "On 19.11.2026 at the Secretariat, CM met a Renault Group delegation led by CEO François Provost, with Chief Growth Officer Fabrice Cambolive, Renault India CEO Stephane Deblaise and others. CM urged Renault to keep increasing its investment in Tamil Nadu and assured all necessary state support. No investment figures are stated.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_4.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261119004,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Hon’ble Minister of Social Welfare and Women’s Rights Urges Union Government to Allocate Funds for Establishing Drug Prevention Centres in Tamil Nadu",
    summary: "The Minister of Social Welfare and Women’s Rights Urges Union Government to Allocate Funds for Establishing Drug Prevention Centres in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_7.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1097.pdf"]
  },
  {
    id: 20261119005,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Hon’ble Minister for Agriculture and Farmers Welfare Chairs Review Meeting on Department’s Financial Report, 2026–2027 Announcements and Agricultural Welfare Schemes",
    summary: "The Minister for Agriculture and Farmers Welfare Chairs Review Meeting on Department’s Financial Report, 2026–2027 Announcements and Agricultural Welfare Schemes.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_7.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1096.pdf"]
  },
  {
    id: 20261119006,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Tamil Nadu Government Announces ₹9,500 Crore State Government Securities Auction on 23 November 2026 - English Version",
    summary: "Tamil Nadu Government Announces ₹9,500 Crore State Government Securities Auction on 23 November 2026 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_e_1095.pdf"]
  },
  {
    id: 20261119007,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Tamil Nadu Government Announces ₹9,500 Crore State Government Securities Auction on 23 November 2026 - Tamil Version",
    summary: "Tamil Nadu Government Announces ₹9,500 Crore State Government Securities Auction on 23 November 2026 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_t_1095.pdf"]
  },
  {
    id: 20261119008,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Government Presents ₹34.05 Crore in Incentives to 1,304 Medal-Winning Sportspersons and Coaches",
    summary: "Government Presents ₹34.05 Crore in Incentives to 1,304 Medal-Winning Sportspersons and Coaches.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_11.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1094.pdf"]
  },
  {
    id: 20261119009,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Tamil Nadu AICSCC to Conduct Intensive Personality Test Coaching for UPSC Main Examination Qualifiers - Tamil Version",
    summary: "Tamil Nadu AICSCC to Conduct Intensive Personality Test Coaching for UPSC Main Examination Qualifiers - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_t_1092.pdf"]
  },
  {
    id: 20261119010,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Tamil Nadu AICSCC to Conduct Intensive Personality Test Coaching for UPSC Main Examination Qualifiers - English Version",
    summary: "Tamil Nadu AICSCC to Conduct Intensive Personality Test Coaching for UPSC Main Examination Qualifiers - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_e_1092.pdf"]
  },
  {
    id: 20261119011,
    dept: ["Govt of TN"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Overseas Job Opportunities for Male Candidates in Electrical and Engineering Positions in Dubai and Abu Dhabi, UAE",
    summary: "Overseas Job Opportunities for Male Candidates in Electrical and Engineering Positions in Dubai and Abu Dhabi, UAE.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1091.pdf"]
  },
  {
    id: 20261119012,
    dept: ["Water Resources Dept"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Tamil Nadu Government Orders Release of Water from Bhavanisagar Dam for Second-Phase Irrigation in Kalingarayan Canals",
    summary: "Tamil Nadu Government Orders Release of Water from Bhavanisagar Dam for Second-Phase Irrigation in Kalingarayan Canals.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1090.pdf"]
  },
  {
    id: 20261119013,
    dept: ["CMO"],
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    title: "Hon’ble Chief Minister of Tamil Nadu Expresses Condolences on the Demise of Kolathur Constituency MLA",
    summary: "The Chief Minister of Tamil Nadu Expresses Condolences on the Demise of Kolathur Constituency MLA.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191126_1089.pdf"]
  },
  {
    id: 20261120001,
    dept: ["Water Resources Dept"],
    date: "November 20, 2026",
    dateValue: "2026-11-20",
    title: "Government Orders Release of Water from Virudhunagar Region Reservoirs for Irrigation and Drinking Water Needs",
    summary: "Government Orders Release of Water from Virudhunagar Region Reservoirs for Irrigation and Drinking Water Needs.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201126_1101.pdf"]
  },
  {
    id: 20261120002,
    dept: ["Govt of TN"],
    date: "November 20, 2026",
    dateValue: "2026-11-20",
    title: "Tamil Nadu Government Announces UPSC Civil Services Examination Incentive Scheme for 2026",
    summary: "Tamil Nadu Government Announces UPSC Civil Services Examination Incentive Scheme for 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201126_1100.pdf"]
  },
  {
    id: 20261120003,
    dept: ["CMO"],
    date: "November 20, 2026",
    dateValue: "2026-11-20",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders Release of Water from Sasthakovil Reservoir to Provide Irrigation Facilities for 3,130.68 Acres in Virudhunagar District",
    summary: "The Chief Minister of Tamil Nadu Orders Release of Water from Sasthakovil Reservoir to Provide Irrigation Facilities for 3,130.68 Acres in Virudhunagar District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201126_1099.pdf"]
  },
  {
    id: 20261121001,
    dept: ["Tamil Development & Info Dept"],
    date: "November 21, 2026",
    dateValue: "2026-11-21",
    title: "Hon’ble Minister of Artificial Intelligence, Information Technology and Digital Services Welcomes Hon’ble Vice President of India at Chennai Airport",
    summary: "The Minister of Artificial Intelligence, Information Technology and Digital Services Welcomes the Vice President of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_3.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261121002,
    dept: ["Govt of TN"],
    date: "November 21, 2026",
    dateValue: "2026-11-21",
    title: "Hon’ble Minister Releases Logo for Chennai International Book Fair 2027 and Announces Thailand as Guest of Honour",
    summary: "The Minister Releases Logo for Chennai International Book Fair 2027 and Announces Thailand as Guest of Honour.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_2.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_1110.pdf"]
  },
  {
    id: 20261121003,
    dept: ["Labour Dept"],
    date: "November 21, 2026",
    dateValue: "2026-11-21",
    title: "Hon’ble Minister of Labour Welfare and Skill Development Presents Certificates to Students and Appointment Orders to Officers at Skill Graduation Ceremony",
    summary: "The Minister of Labour Welfare and Skill Development Presents Certificates to Students and Appointment Orders to Officers at Skill Graduation Ceremony.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_5.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_1109.pdf"]
  },
  {
    id: 20261121004,
    dept: ["CMO"],
    date: "November 21, 2026",
    dateValue: "2026-11-21",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares Social Media Message on the Occasion of World Fisheries Day",
    summary: "The Chief Minister of Tamil Nadu Shares Social Media Message on the Occasion of World Fisheries Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211126_1108.pdf"]
  },
  {
    id: 20261122001,
    dept: ["Tamil Development & Info Dept"],
    date: "November 22, 2026",
    dateValue: "2026-11-22",
    title: "Hon’ble Minister of Artificial Intelligence, Information Technology and Digital Services Sees Off Hon’ble Vice President of India at Chennai Airport",
    summary: "The Minister of Artificial Intelligence, Information Technology and Digital Services Sees Off the Vice President of India at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221126_1.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261123001,
    dept: ["Govt of TN"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Hon’ble Minister Inaugurates Training of Trainers Programme for Graduate Teachers at Chennai",
    summary: "The Minister Inaugurates Training of Trainers Programme for Graduate Teachers at Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261123002,
    dept: ["CMO"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets and Interacts with NLC India Limited Chairman and Managing Director at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets and Interacts with NLC India Limited Chairman and Managing Director at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_4.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261123003,
    dept: ["CMO"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Representatives of Taiwan-Based Hong Fu Company and Florence Footwear Company at the Secretariat",
    summary: "On 23.11.2026 at the Secretariat, CM met Akeel Panaruna (India director of Taiwanese footwear maker Hong Fu and chairman of Florence Footwear), Sanan Panaruna (MD, Florence Footwear) and Rayan Panaruna (Director, SRL International). No investment amount or project details are stated.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_3.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261123004,
    dept: ["CMO"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets High-Level Committee on Strengthening Prison Security",
    summary: "The Chief Minister of Tamil Nadu Meets High-Level Committee on Strengthening Prison Security.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261123005,
    dept: ["CMO"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Hon’ble Chief Minister of Tamil Nadu Felicitated by Newly Appointed Chief Information Commissioner and State Information Commissioners",
    summary: "The Chief Minister of Tamil Nadu Felicitated by Newly Appointed Chief Information Commissioner and State Information Commissioners.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261123006,
    dept: ["Govt of TN"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Tamil Nadu Government Appoints District-Wise Senior Officers to Monitor Agriculture and Farmers Welfare Department Schemes and Activities",
    summary: "Tamil Nadu Government Appoints District-Wise Senior Officers to Monitor Agriculture and Farmers Welfare Department Schemes and Activities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_1115.pdf"]
  },
  {
    id: 20261123007,
    dept: ["Govt of TN"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Special Camps Conducted Across Tamil Nadu for Special Summary Revision of Photo Electoral Rolls 2027 - English Version",
    summary: "Special Camps Conducted Across Tamil Nadu for Special Summary Revision of Photo Electoral Rolls 2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_e_1114.pdf"]
  },
  {
    id: 20261123008,
    dept: ["Govt of TN"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Special Camps Conducted Across Tamil Nadu for Special Summary Revision of Photo Electoral Rolls 2027 - Tamil Version",
    summary: "Special Camps Conducted Across Tamil Nadu for Special Summary Revision of Photo Electoral Rolls 2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_t_1114.pdf"]
  },
  {
    id: 20261123009,
    dept: ["Govt of TN"],
    date: "November 23, 2026",
    dateValue: "2026-11-23",
    title: "Hon’ble Minister Pays Floral Tribute to Poet Suratha on His Birth Anniversary",
    summary: "The Minister Pays Floral Tribute to Poet Suratha on His Birth Anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_6.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231126_1111.pdf"]
  },
  {
    id: 20261124001,
    dept: ["CMO"],
    date: "November 24, 2026",
    dateValue: "2026-11-24",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Representatives of the Federation of Automobile Dealers Associations",
    summary: "The Chief Minister of Tamil Nadu Meets Representatives of the Federation of Automobile Dealers Associations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241126_2.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261124002,
    dept: ["CMO"],
    date: "November 24, 2026",
    dateValue: "2026-11-24",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Representatives of the Tamil Nadu Self-Financing Arts, Science and Management Colleges Association",
    summary: "The Chief Minister of Tamil Nadu Meets Representatives of the Tamil Nadu Self-Financing Arts, Science and Management Colleges Association.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241126_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261124003,
    dept: ["Govt of TN"],
    date: "November 24, 2026",
    dateValue: "2026-11-24",
    title: "Hon’ble Minister of Agriculture and Farmers Welfare Issues Press Release on Developing Drought Situation in Tamil Nadu",
    summary: "The Minister of Agriculture and Farmers Welfare Issues Press Release on Developing Drought Situation in Tamil Nadu.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241126_1117.pdf"]
  },
  {
    id: 20261125001,
    dept: ["CMO"],
    date: "November 25, 2026",
    dateValue: "2026-11-25",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders Release of Water from Palaru Phatthalaru Dam for First Season Irrigation Benefiting 844 Acres in Dindigul District",
    summary: "The Chief Minister of Tamil Nadu Orders Release of Water from Palaru Phatthalaru Dam for First Season Irrigation Benefiting 844 Acres in Dindigul District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_1120.pdf"]
  },
  {
    id: 20261125002,
    dept: ["CMO"],
    date: "November 25, 2026",
    dateValue: "2026-11-25",
    title: "Hon’ble Chief Minister of Tamil Nadu Announces Investment Commitments Worth ₹58,214 Crore at Vetri Tamil Nadu Investment and Implementation Conference, Generating Employment Opportunities for 65,786 Persons",
    summary: "At the Vetri Tamil Nadu Investment and Implementation Conference, Chennai, 25.11.2026: 78 MoUs worth ₹58,214 crore (65,786 jobs); foundation stones for 15 projects (₹7,925 crore, 19,965 jobs); 6 projects opened (₹1,430 crore, 1,710 jobs); 18 appointment orders. Largest: CSE Development ₹8,140 cr, JM Baxi ₹5,200 cr, WEG ₹2,000 cr, Royal Enfield e-motorcycles ₹1,000 cr. 200-day total: over ₹1.73 lakh crore, 190 MoUs, 1,98,557 jobs.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_18.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr251126_1118.pdf"],
    highlight: true
  },
  {
    id: 20261126001,
    dept: ["Govt of TN"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Minister of Social Welfare and Women’s Rights Chairs Review Meeting on Integrated Child Development Services in Chennai",
    summary: "The Minister of Social Welfare and Women’s Rights Chairs Review Meeting on Integrated Child Development Services in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_6.JPG"],
    pdfUrls: []
  },
  {
    id: 20261126002,
    dept: ["CMO"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Representatives of Dakshina Chitra Museum at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets Representatives of Dakshina Chitra Museum at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261126003,
    dept: ["CMO"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Australian Ambassador to India and Australian Consular Delegation at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets Australian Ambassador to India and Australian Consular Delegation at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_5.jpg"],
    pdfUrls: []
  },
  {
    id: 20261126004,
    dept: ["Water Resources Dept"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Government Orders Release of Water for Direct Irrigation of 40,830 Acres in Tirunelveli and Thoothukudi Districts",
    summary: "Government Orders Release of Water for Direct Irrigation of 40,830 Acres in Tirunelveli and Thoothukudi Districts.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_1126.pdf"]
  },
  {
    id: 20261126005,
    dept: ["CMO"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Chief Minister of Tamil Nadu Announces Paternity Leave for Male Government Employees for the First Time",
    summary: "CM announced, for the first time, 15 days' paternity leave for married male TN government employees, to be availed from 15 days before childbirth or within six months of the birth; the GO has been issued. Women employees already receive 365 days' maternity leave.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_1124.pdf"]
  },
  {
    id: 20261126006,
    dept: ["CMO"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates 148 New Houses and Basic Amenities for Sri Lankan Tamil Families at Pambaru Dam Rehabilitation Camp",
    summary: "The Chief Minister of Tamil Nadu Inaugurates 148 New Houses and Basic Amenities for Sri Lankan Tamil Families at Pambaru Dam Rehabilitation Camp.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_1123.pdf"]
  },
  {
    id: 20261126007,
    dept: ["CMO"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares Social Media Message on the Occasion of National Milk Day",
    summary: "The Chief Minister of Tamil Nadu Shares Social Media Message on the Occasion of National Milk Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_1122.pdf"]
  },
  {
    id: 20261126008,
    dept: ["CMO"],
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares Social Media Message on the Occasion of Indian Constitution Day",
    summary: "The Chief Minister of Tamil Nadu Shares Social Media Message on the Occasion of Indian Constitution Day.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr261126_1121.pdf"]
  },
  {
    id: 20261127001,
    dept: ["CMO"],
    date: "November 27, 2026",
    dateValue: "2026-11-27",
    title: "Hon’ble Chief Minister of Tamil Nadu Felicitates Tamil Nadu Team for Winning Gold Medal at India International Trade Fair 2026",
    summary: "The Chief Minister of Tamil Nadu Felicitates Tamil Nadu Team for Winning Gold Medal at India International Trade Fair 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261127002,
    dept: ["CMO"],
    date: "November 27, 2026",
    dateValue: "2026-11-27",
    title: "Hon’ble Chief Minister of Tamil Nadu Conducts Detailed Review of the Impacts of Below-Normal Monsoon",
    summary: "At a 27.11.2026 review, CM noted rainfall 20% below normal (June to 25 Nov), deficits in 22 districts, dam storage at 32.9%, ~73% of WRD tanks at or below 50%, and crop area down 18.4%. Decisions: crop-loss enumeration and relief where loss exceeds 33%; crop-insurance camps; minister teams to affected districts; a summer-2027 drinking-water plan; ₹13.26 crore from SDRF for fodder (Feb-June 2027).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_6.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_1129.pdf"]
  },
  {
    id: 20261127003,
    dept: ["CMO"],
    date: "November 27, 2026",
    dateValue: "2026-11-27",
    title: "Hon’ble Chief Minister of Tamil Nadu Felicitates Former Ministers on Their Centenary Birth Anniversaries",
    summary: "The Chief Minister of Tamil Nadu Felicitates Former Ministers on Their Centenary Birth Anniversaries.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_1128.pdf"]
  },
  {
    id: 20261127004,
    dept: ["CMO"],
    date: "November 27, 2026",
    dateValue: "2026-11-27",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders Upgradation of 340 Panchayat and Panchayat Union Roads at an Estimated Cost of ₹1,037.70 Crore",
    summary: "The Chief Minister of Tamil Nadu Orders Upgradation of 340 Panchayat and Panchayat Union Roads at an Estimated Cost of ₹1,037.70 Crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr271126_1127.pdf"]
  },
  {
    id: 20261128001,
    dept: ["Govt of TN"],
    date: "November 28, 2026",
    dateValue: "2026-11-28",
    title: "Paraquat Dichloride Herbicide Banned Across Tamil Nadu - Agriculture and Farmers Welfare Department to Identify and Seize Stockpiled Supplies",
    summary: "Paraquat Dichloride Herbicide Banned Across Tamil Nadu - Agriculture and Farmers Welfare Department to Identify and Seize Stockpiled Supplies.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281126_1135.pdf"]
  },
  {
    id: 20261128002,
    dept: ["Govt of TN"],
    date: "November 28, 2026",
    dateValue: "2026-11-28",
    title: "Tamil-Language Life Coaching Training Programme 2026–2027 to Be Held at Kongu Arts and Science College, Erode",
    summary: "Tamil-Language Life Coaching Training Programme 2026–2027 to Be Held at Kongu Arts and Science College, Erode.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281126_1134.pdf"]
  },
  {
    id: 20261128003,
    dept: ["CMO"],
    date: "November 28, 2026",
    dateValue: "2026-11-28",
    title: "Hon’ble Chief Minister of Tamil Nadu Congratulates Savita Sri on Winning World Junior U-20 Women’s Chess Championship 2026 and Nivedita on Securing Third Place",
    summary: "The Chief Minister of Tamil Nadu Congratulates Savita Sri on Winning World Junior U-20 Women’s Chess Championship 2026 and Nivedita on Securing Third Place.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr281126_1133.pdf"]
  },
  {
    id: 20261130001,
    dept: ["Govt of TN"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Hon’ble Minister Inaugurates Renovated Textbook Sales Outlet at Tamil Nadu Textbook Corporation Head Office in Chennai",
    summary: "The Minister Inaugurates Renovated Textbook Sales Outlet at Tamil Nadu Textbook Corporation Head Office in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_12.jpg"],
    pdfUrls: []
  },
  {
    id: 20261130002,
    dept: ["CMO"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Hon’ble Chief Minister of Tamil Nadu Congratulates Hon’ble Minister for Labour Welfare and Skill Development Jha. Mohammed Parvez and N. Reshma on Their Wedding",
    summary: "The Chief Minister of Tamil Nadu Congratulates the Minister for Labour Welfare and Skill Development Jha. Mohammed Parvez and N. Reshma on Their Wedding.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_4.jpg"],
    pdfUrls: []
  },
  {
    id: 20261130003,
    dept: ["CMO"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Hon’ble Chief Minister of Tamil Nadu Chairs Review Meeting on Major Infrastructure Projects and Government Announcements",
    summary: "The Chief Minister of Tamil Nadu Chairs Review Meeting on Major Infrastructure Projects and Government Announcements.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_6.jpg"],
    pdfUrls: []
  },
  {
    id: 20261130004,
    dept: ["Govt of TN"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Tamil Nadu Receives 1,46,831 Claims and Objections During Special Camps Held on 29.11.2026 for Special Summary Revision of Photo Electoral Rolls, 2027 - English Version",
    summary: "Tamil Nadu Receives 1,46,831 Claims and Objections During Special Camps Held on 29.11.2026 for Special Summary Revision of Photo Electoral Rolls, 2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_E_1149.pdf"]
  },
  {
    id: 20261130005,
    dept: ["Govt of TN"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Permission Granted to Release Water for Crop Protection in Irrigated Lands of Dindigul District",
    summary: "Permission Granted to Release Water for Crop Protection in Irrigated Lands of Dindigul District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_1148.pdf"]
  },
  {
    id: 20261130006,
    dept: ["CMO"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Hon’ble Chief Minister of Tamil Nadu’s World AIDS Day Message",
    summary: "The Chief Minister of Tamil Nadu’s World AIDS Day Message.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_1146.pdf"]
  },
  {
    id: 20261130007,
    dept: ["Govt of TN"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Tamil Nadu Receives 1,46,831 Claims and Objections During Special Camps Held on 29.11.2026 for Special Summary Revision of Photo Electoral Rolls, 2027 - Tamil Version",
    summary: "Tamil Nadu Receives 1,46,831 Claims and Objections During Special Camps Held on 29.11.2026 for Special Summary Revision of Photo Electoral Rolls, 2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_T_1149.pdf"]
  },
  {
    id: 20261130008,
    dept: ["Govt of TN"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Tamil Nadu Government Doubles Reading Allowance for Visually Impaired Students",
    summary: "Tamil Nadu Government Doubles Reading Allowance for Visually Impaired Students.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_1145.pdf"]
  },
  {
    id: 20261130009,
    dept: ["CMO"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Hon’ble Chief Minister of Tamil Nadu Witnesses MoU Signing with Intuitive to Establish Its First India Manufacturing Facility at Oragadam with Investment of Over ₹820 Crore - English Version",
    summary: "An MoU was signed in CM's presence on 30.11.2026 with medtech firm Intuitive to set up its first India manufacturing facility at SIPCOT Medical Devices Park, Oragadam, investing over ₹820 crore over five years. It will initially make da Vinci 5 robotic surgical systems, creating specialised robotics and precision-engineering jobs (no job count given). Industries Minister S. Keerthana attended.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_e_1144.pdf"],
    highlight: true
  },
  {
    id: 20261130010,
    dept: ["CMO"],
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    title: "Hon’ble Chief Minister of Tamil Nadu Witnesses MoU Signing with Intuitive to Establish Its First India Manufacturing Facility at Oragadam with Investment of Over ₹820 Crore - Tamil Version",
    summary: "The Chief Minister of Tamil Nadu Witnesses MoU Signing with Intuitive to Establish Its First India Manufacturing Facility at Oragadam with Investment of Over ₹820 Crore - Tamil Version.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_1.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr301126_t_1144.pdf"],
    highlight: true
  },
  {
    id: 20261201001,
    dept: ["CMO"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Chief Minister of Tamil Nadu Presents Gold Rings to Newborns Under Thaymaman Thanga Mothiyaram Yojana at Tiruchirappalli Government Hospital",
    summary: "The Chief Minister of Tamil Nadu Presents Gold Rings to Newborns Under Thaymaman Thanga Mothiyaram Yojana at Tiruchirappalli Government Hospital.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_18.jpg"],
    pdfUrls: []
  },
  {
    id: 20261201002,
    dept: ["CMO"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Chief Minister of Tamil Nadu Visits Departmental Exhibition Halls at Government Function in Tiruchirappalli",
    summary: "The Chief Minister of Tamil Nadu Visits Departmental Exhibition Halls at Government Function in Tiruchirappalli.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_15.jpg"],
    pdfUrls: []
  },
  {
    id: 20261201003,
    dept: ["CMO"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates 55 Projects Worth ₹224.65 Crore and Lays Foundation for 164 Projects Worth ₹44.66 Crore in Tiruchirappalli",
    summary: "The Chief Minister of Tamil Nadu Inaugurates 55 Projects Worth ₹224.65 Crore and Lays Foundation for 164 Projects Worth ₹44.66 Crore in Tiruchirappalli.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261201004,
    dept: ["CMO"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Chief Minister of Tamil Nadu Receives Warm Welcome from Public on Arrival in Tiruchirappalli",
    summary: "The Chief Minister of Tamil Nadu Receives Warm Welcome from Public on Arrival in Tiruchirappalli.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_5.jpg"],
    pdfUrls: []
  },
  {
    id: 20261201005,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Tamil Nadu Government Announces 25 percentage Investment Subsidy for MSMEs Engaged in Manufacturing Electric Vehicle Components and Charging Infrastructure - Tamil Version",
    summary: "Tamil Nadu Government Announces 25 percentage Investment Subsidy for MSMEs Engaged in Manufacturing Electric Vehicle Components and Charging Infrastructure - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_t_1158.pdf"]
  },
  {
    id: 20261201006,
    dept: ["Labour Dept"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Training for TNPSC, SSC, IBPS, RRB and Other Competitive Examinations to Enhance Employment Opportunities for Educated Youth",
    summary: "Training for TNPSC, SSC, IBPS, RRB and Other Competitive Examinations to Enhance Employment Opportunities for Educated Youth.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_1160.pdf"]
  },
  {
    id: 20261201007,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "POS Device Usage Inaugurated at Regulated Outlets to Advance Digitalization",
    summary: "POS Device Usage Inaugurated at Regulated Outlets to Advance Digitalization.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_1.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_1159.pdf"]
  },
  {
    id: 20261201008,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Tamil Nadu Government Announces 25 percentage Investment Subsidy for MSMEs Engaged in Manufacturing Electric Vehicle Components and Charging Infrastructure - English Version",
    summary: "Tamil Nadu Government Announces 25 percentage Investment Subsidy for MSMEs Engaged in Manufacturing Electric Vehicle Components and Charging Infrastructure - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_E_1158.pdf"]
  },
  {
    id: 20261201009,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Minister Inaugurates ‘Magizhvudan Munneru’ (Joyful Advancement) Scheme in Chennai",
    summary: "The Minister Inaugurates ‘Magizhvudan Munneru’ (Joyful Advancement) Scheme in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_19.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_20.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_21.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_22.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_1157.pdf"]
  },
  {
    id: 20261201010,
    dept: ["School Education Dept"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Minister of Higher Education issues transfer orders following online general transfer counselling for higher education staff.",
    summary: "The Minister of Higher Education issues transfer orders following online general transfer counselling for higher education staff.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_23.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_24.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_1156.pdf"]
  },
  {
    id: 20261201011,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "EDII-TN Organises One-Day Training Programme on Tamil Nadu Blue Adventure Enterprise Development - Tamil Version",
    summary: "EDII-TN Organises One-Day Training Programme on Tamil Nadu Blue Adventure Enterprise Development - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_t_1153.pdf"]
  },
  {
    id: 20261201012,
    dept: ["CMO"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Hon’ble Chief Minister of Tamil Nadu Launches Prime Minister’s Elderly Health Insurance Scheme for Senior Citizens Aged 70 and Above",
    summary: "On December 1, 2026 at Mahatma Gandhi Memorial Government Hospital, Tiruchirappalli, the Chief Minister launched the Chief Minister's Elderly Health Insurance Scheme (CMEHIS): cashless treatment for about 38 lakh people aged 70 and above with no income ceiling, covering 2,054 procedures at 2,168 empanelled hospitals (GO dated November 16, 2026). Enrolment at www.cmchistn.com or Collectorate centres; helpline 1800 425 3993.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_1151.pdf"]
  },
  {
    id: 20261201013,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "EDII-TN Organises One-Day Training Programme on Tamil Nadu Blue Adventure Enterprise Development - English Version",
    summary: "EDII-TN Organises One-Day Training Programme on Tamil Nadu Blue Adventure Enterprise Development - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_e_1153.pdf"]
  },
  {
    id: 20261201014,
    dept: ["Govt of TN"],
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    title: "Tamil Nadu Government Directs All Auto-Rickshaw Drivers and Owners to Display Revised Fare Charts by December 7, 2026 and Install Updated Digital Fare Meters",
    summary: "Tamil Nadu Government Directs All Auto-Rickshaw Drivers and Owners to Display Revised Fare Charts by December 7, 2026 and Install Updated Digital Fare Meters.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr011226_t_1155.pdf"]
  },
  {
    id: 20261202001,
    dept: ["CMO"],
    date: "December 2, 2026",
    dateValue: "2026-12-02",
    title: "Norwegian Ambassador to India Calls on Hon’ble Chief Minister of Tamil Nadu at the Secretariat",
    summary: "Norwegian Ambassador to India Calls on the Chief Minister of Tamil Nadu at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_1.jpg"],
    pdfUrls: []
  },
  {
    id: 20261202002,
    dept: ["Govt of TN"],
    date: "December 2, 2026",
    dateValue: "2026-12-02",
    title: "Hon’ble Industries Minister Meets Union Civil Aviation Minister to Discuss Development of Airport Infrastructure, Establishment of New Greenfield Airports and Expansion of Air Connectivity in Tamil Nadu",
    summary: "The Industries Minister Meets Union Civil Aviation Minister to Discuss Development of Airport Infrastructure, Establishment of New Greenfield Airports and Expansion of Air Connectivity in Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_4.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_ t_1165.pdf"]
  },
  {
    id: 20261202003,
    dept: ["CMO"],
    date: "December 2, 2026",
    dateValue: "2026-12-02",
    title: "Hon’ble Chief Minister of Tamil Nadu Extends Greetings on International Day of Persons with Disabilities",
    summary: "The Chief Minister of Tamil Nadu Extends Greetings on International Day of Persons with Disabilities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_1164.pdf"]
  },
  {
    id: 20261202004,
    dept: ["Water Resources Dept"],
    date: "December 2, 2026",
    dateValue: "2026-12-02",
    title: "Hon’ble Minister of Rural Development and Water Resources Chairs Review Meeting on Rural Development and Panchayat Raj Department",
    summary: "The Minister of Rural Development and Water Resources Chairs Review Meeting on Rural Development and Panchayat Raj Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_13.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_1163.pdf"]
  },
  {
    id: 20261202005,
    dept: ["CMO"],
    date: "December 2, 2026",
    dateValue: "2026-12-02",
    title: "Hon’ble Chief Minister  of Tamil Nadu Inspects Four Recovered Ancient Bronze Statues Worth ₹20 Crore at Secretariat",
    summary: "The Chief Minister of Tamil Nadu Inspects Four Recovered Ancient Bronze Statues Worth ₹20 Crore at Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_3.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_1161.pdf"]
  },
  {
    id: 20261202006,
    dept: ["Govt of TN"],
    date: "December 2, 2026",
    dateValue: "2026-12-02",
    title: "Tamil Nadu Records Crop Insurance Coverage for 5,63,265 Additional Farmers Covering 13,54,744 Acres During Extended Deadline for Samba, Thaladi and Pishanam Paddy Crops – Total of 18.23 Lakh Acres Insured for 2026–2027",
    summary: "Tamil Nadu Records Crop Insurance Coverage for 5,63,265 Additional Farmers Covering 13,54,744 Acres During Extended Deadline for Samba, Thaladi and Pishanam Paddy Crops – Total of 18.23 Lakh Acres Insured for 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr021226_t_1162.pdf"]
  },
  {
    id: 20261203001,
    dept: ["Govt of TN"],
    date: "December 3, 2026",
    dateValue: "2026-12-03",
    title: "Hon’ble Minister Chairs Review Meeting for District Social Welfare Officers in Chennai",
    summary: "The Minister Chairs Review Meeting for District Social Welfare Officers in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_20.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261203002,
    dept: ["CMO"],
    date: "December 3, 2026",
    dateValue: "2026-12-03",
    title: "Hon’ble Chief Minister of Tamil Nadu inaugurates assistive devices exhibition on World Disabled Day at Chennai Trade Centre",
    summary: "The Chief Minister of Tamil Nadu inaugurates assistive devices exhibition on World Disabled Day at Chennai Trade Centre.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_18.jpg"],
    pdfUrls: []
  },
  {
    id: 20261203003,
    dept: ["CMO"],
    date: "December 3, 2026",
    dateValue: "2026-12-03",
    title: "Hon’ble Chief Minister of Tamil Nadu meets Vaiko at Ramachandra Hospital and inquires about his health",
    summary: "The Chief Minister of Tamil Nadu meets Vaiko at Ramachandra Hospital and inquires about his health.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_19.jpg"],
    pdfUrls: []
  },
  {
    id: 20261203004,
    dept: ["School Education Dept"],
    date: "December 3, 2026",
    dateValue: "2026-12-03",
    title: "Hon’ble Minister of School Education, Tamil Development, Information and Publicity Invites Students to Participate in Tamil Development Department Competitions",
    summary: "The Minister of School Education, Tamil Development, Information and Publicity Invites Students to Participate in Tamil Development Department Competitions.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr031226_1170.pdf"]
  },
  {
    id: 20261204001,
    dept: ["CMO"],
    date: "December 4, 2026",
    dateValue: "2026-12-04",
    title: "Hon’ble Chief Minister of Tamil Nadu Visits Arunachaleswarar Temple in Tiruvannamalai for Swami Darshan",
    summary: "The Chief Minister of Tamil Nadu Visits Arunachaleswarar Temple in Tiruvannamalai for Swami Darshan.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_24.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_25.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_26.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_27.jpg"],
    pdfUrls: []
  },
  {
    id: 20261204002,
    dept: ["CMO"],
    date: "December 4, 2026",
    dateValue: "2026-12-04",
    title: "Hon’ble Chief Minister of Tamil Nadu Visits Cheyyar SEZ Developers Private Limited and Lotus Footwear Enterprises Limited",
    summary: "On 4.12.2026 CM visited non-leather footwear makers Cheyyar SEZ Developers Pvt Ltd and Lotus Footwear Enterprises Ltd at SIPCOT Cheyyar, Tiruvannamalai district, viewed a model of the estate's seven footwear units, and interacted with women workers and children at the workers' creche. About 33,700 people work there, ~20,000 of them women. No investment was announced.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_19.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_20.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_21.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_22.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_23.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_1172.pdf"],
    highlight: true
  },
  {
    id: 20261204003,
    dept: ["Govt of TN"],
    date: "December 4, 2026",
    dateValue: "2026-12-04",
    title: "Tamil Nadu State Council for Science and Technology Facilitates GI Application for ‘Nilgiris Toda Mund Buffalo Ghee’ - Tamil Version",
    summary: "Tamil Nadu State Council for Science and Technology Facilitates GI Application for ‘Nilgiris Toda Mund Buffalo Ghee’ - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_t_1171.pdf"]
  },
  {
    id: 20261204004,
    dept: ["Govt of TN"],
    date: "December 4, 2026",
    dateValue: "2026-12-04",
    title: "Tamil Nadu State Council for Science and Technology Facilitates GI Application for ‘Nilgiris Toda Mund Buffalo Ghee’ - English Version",
    summary: "Tamil Nadu State Council for Science and Technology Facilitates GI Application for ‘Nilgiris Toda Mund Buffalo Ghee’ - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr041226_e_1171.pdf"]
  },
  {
    id: 20261205001,
    dept: ["CMO"],
    date: "December 5, 2026",
    dateValue: "2026-12-05",
    title: "Hon’ble Chief Minister of Tamil Nadu Pays Tribute to Former Chief Minister Selvi J. Jayalalithaa on Her Death Anniversary",
    summary: "The Chief Minister of Tamil Nadu Pays Tribute to Former Chief Minister Selvi J. Jayalalithaa on Her Death Anniversary.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr051226_1180.pdf"]
  },
  {
    id: 20261206001,
    dept: ["CMO"],
    date: "December 6, 2026",
    dateValue: "2026-12-06",
    title: "Hon’ble Chief Minister of Tamil Nadu’s Flag Day Message",
    summary: "The Chief Minister of Tamil Nadu’s Flag Day Message.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061226_1186.pdf"]
  },
  {
    id: 20261206002,
    dept: ["CMO"],
    date: "December 6, 2026",
    dateValue: "2026-12-06",
    title: "Hon’ble Chief Minister of Tamil Nadu Pays Tribute to Dr. B. R. Ambedkar on His Death Anniversary",
    summary: "The Chief Minister of Tamil Nadu Pays Tribute to Dr. B. R. Ambedkar on His Death Anniversary.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr061226_1185.pdf"]
  },
  {
    id: 20261207001,
    dept: ["School Education Dept"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Ministers of School Education, Tamil Development, Information and Publicity, and Minority Welfare Chair Meeting on Sirajul Millat A.K.A. Abdus Samath Birth Centenary Celebrations",
    summary: "Ministers of School Education, Tamil Development, Information and Publicity, and Minority Welfare Chair Meeting on Sirajul Millat A.K.A. Abdus Samath Birth Centenary Celebrations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_13.jpg"],
    pdfUrls: []
  },
  {
    id: 20261207002,
    dept: ["CMO"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Hon’ble Chief Minister of Tamil Nadu to Attend 2026 Nobel Prize Award Ceremony in Norway as Special Guest",
    summary: "The Norwegian Nobel Committee invited CM as a special guest to the 2026 Nobel Prize ceremony, where Tamil Nadu-origin South African Navanethem 'Navi' Pillay, former South African High Court judge and UN High Commissioner for Human Rights, receives the Nobel Peace Prize. CM was to leave Chennai on the night of 7.12.2026 for events in Oslo on 9-11 December.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1196.pdf"]
  },
  {
    id: 20261207003,
    dept: ["Govt of TN"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Kavikko Abdul Rahman’s Birthday Celebration to Be Held in Vaniyambadi, Tirupattur",
    summary: "Kavikko Abdul Rahman’s Birthday Celebration to Be Held in Vaniyambadi, Tirupattur.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1194.pdf"]
  },
  {
    id: 20261207004,
    dept: ["Govt of TN"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Poetry, Essay and Speech Competitions to Be Held for School and College Students in Chennai District",
    summary: "Poetry, Essay and Speech Competitions to Be Held for School and College Students in Chennai District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1193.pdf"]
  },
  {
    id: 20261207005,
    dept: ["CMO"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Hon’ble Chief Minister of Tamil Nadu Orders Immediate Measures to Ensure Uninterrupted Drinking Water Supply During Summer",
    summary: "The Chief Minister of Tamil Nadu Orders Immediate Measures to Ensure Uninterrupted Drinking Water Supply During Summer.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_12.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1192.pdf"]
  },
  {
    id: 20261207006,
    dept: ["Govt of TN"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "OMCL - Recruitment of Electrician Assistant, Instrumentation Technician, Electrician, Electrical Fitter, Electrical Supervisor, Electrical Foreman, Operation , Maintenance Engineer , Testing and Commissioning Engineer",
    summary: "OMCL - Recruitment of Electrician Assistant, Instrumentation Technician, Electrician, Electrical Fitter, Electrical Supervisor, Electrical Foreman, Operation , Maintenance Engineer , Testing and Commissioning Engineer.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1189.pdf"]
  },
  {
    id: 20261207007,
    dept: ["CMO"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Hon’ble Chief Minister of Tamil Nadu Issues Appointment Orders to 1,061 Persons Across Various Government Departments and Public Sector Institutions",
    summary: "On 7.12.2026 at the Secretariat, CM issued appointment orders to 1,061 persons (64 handed over symbolically): 15 sportspersons under the 3% sports quota in government/PSU bodies (plus one promotion), 36 Junior Draughting Officers (Highways), 341 surveyors and 111 draughtsmen (Revenue/Survey), 100 graduate teachers, 42 secondary-grade teachers and 358 compassionate appointees (School Education), and 58 Senior Inspectors (Dairy).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_6.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_7.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_8.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_9.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_10.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_11.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1188.pdf"]
  },
  {
    id: 20261207008,
    dept: ["CMO"],
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    title: "Hon’ble Chief Minister of Tamil Nadu Launches 2026 Armed Forces Flag Day Collection by Contributing to the Flag Day Fund",
    summary: "The Chief Minister of Tamil Nadu Launches 2026 Armed Forces Flag Day Collection by Contributing to the Flag Day Fund.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr071226_1187.pdf"]
  },
  {
    id: 20261208001,
    dept: ["CMO"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Hon’ble Chief Minister of Tamil Nadu arrived in Norway to attend the 2026 Nobel Prize award ceremony and its associated events.",
    summary: "The Chief Minister of Tamil Nadu arrived in Norway to attend the 2026 Nobel Prize award ceremony and its associated events.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_7.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261208002,
    dept: ["School Education Dept"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Hon’ble Higher Education Minister presented certificates of appreciation 20 professors who have served for over 25 years in government arts, science, and education colleges, at the Government Arts College, Nandanam.",
    summary: "The Higher Education Minister presented certificates of appreciation 20 professors who have served for over 25 years in government arts, science, and education colleges, at the Government Arts College, Nandanam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_4.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261208003,
    dept: ["School Education Dept"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Hon’ble Higher Education Minister inaugurated six newly constructed classrooms at the Government Arts College, Nandanam.",
    summary: "The Higher Education Minister inaugurated six newly constructed classrooms at the Government Arts College, Nandanam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_3.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261208004,
    dept: ["Food and Civil Supplies Dept"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Hon’ble Food and Consumer Protection Minister monthly review meeting of the Department of Food and Consumer Protection was held on 07.12.2026 at the Secretariat",
    summary: "The Food and Consumer Protection Minister monthly review meeting of the Department of Food and Consumer Protection was held on 07.12.2026 at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_1.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261208005,
    dept: ["Govt of TN"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Hon’ble Minister of Fisheries and Fishermen’s Welfare chairs state-level consultation with fishermen’s associations from 14 coastal districts",
    summary: "The Minister of Fisheries and Fishermen’s Welfare chairs state-level consultation with fishermen’s associations from 14 coastal districts.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_11.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_12.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_1201.pdf"]
  },
  {
    id: 20261208006,
    dept: ["CMO"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Hon’ble Chief Minister of Tamil Nadu, condolences and financial assistance for the families of those who lost their lives or sustained injuries in an explosion at an explosives retail shop in the Srimushnam area of ​​Cuddalore District.",
    summary: "The Chief Minister of Tamil Nadu, condolences and financial assistance for the families of those who lost their lives or sustained injuries in an explosion at an explosives retail shop in the Srimushnam area of ​​Cuddalore District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_1200.pdf"]
  },
  {
    id: 20261208007,
    dept: ["Govt of TN"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Public Grievance Redressal Camp for the Public Distribution System to be held on 12.12.2026 across 19 zones in Chennai",
    summary: "Public Grievance Redressal Camp for the Public Distribution System to be held on 12.12.2026 across 19 zones in Chennai.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_1199.pdf"]
  },
  {
    id: 20261208008,
    dept: ["Govt of TN"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Heavy vehicle driver training for the economic upliftment of tribal youth.",
    summary: "Heavy vehicle driver training for the economic upliftment of tribal youth.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_6.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_1198.pdf"]
  },
  {
    id: 20261208009,
    dept: ["Housing Dept"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Tamil Nadu Housing Board  Tender Dates Extended up to December 10 - English Version",
    summary: "Tamil Nadu Housing Board Tender Dates Extended up to December 10 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_e_1197.pdf"]
  },
  {
    id: 20261208010,
    dept: ["Housing Dept"],
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    title: "Tamil Nadu Housing Board  Tender Dates Extended up to December 10 - Tamil Version",
    summary: "Tamil Nadu Housing Board Tender Dates Extended up to December 10 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr081226_t_1197.pdf"]
  },
  {
    id: 20261209001,
    dept: ["CMO"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "Hon’ble Chief Minister of Tamil Nadu, visited the Parliament of Norway (Storting). He was welcomed by the President of the Storting, who provided an overview of the Parliament’s functions, its constitutional framework, parliamentary procedures, and administrative structures.",
    summary: "On 09.12.2026 CM visited Norway's Parliament (Storting), where Storting President Masud Gharahkhani welcomed him and explained its functions, constitutional structure, parliamentary procedures and administrative structures.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_8.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261209002,
    dept: ["Govt of TN"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "A review meeting was held under the chairmanship of the Hon’ble Minister for Handlooms, Textiles, and Khadi, to discuss the announcements for the year 2026–2027 and the operational activities of the Handlooms, Textiles, and Khadi Department.",
    summary: "A review meeting was held under the chairmanship of the Minister for Handlooms, Textiles, and Khadi, to discuss the announcements for the year 2026–2027 and the operational activities of the Handlooms, Textiles, and Khadi Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_7.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261209003,
    dept: ["Govt of TN"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "Hon’ble Ministers Conduct Public Hearing With Fishermen Communities About the Proposed New Secretariat Complex",
    summary: "The Ministers Conduct Public Hearing With Fishermen Communities About the Proposed New Secretariat Complex.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_2.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261209004,
    dept: ["CMO"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "Hon’ble CM Message - International Human Rights Day 2026",
    summary: "The CM Message - International Human Rights Day 2026.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_1206.pdf"]
  },
  {
    id: 20261209005,
    dept: ["Water Resources Dept"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "The government has ordered the release of water from the Gomuki River Dam in Chinnasalem Taluk, Kallakurichi District, for a period of 27 days starting from December 10, 2026, to provide irrigation facilities for 10,860 acres of land.",
    summary: "The government has ordered the release of water from the Gomuki River Dam in Chinnasalem Taluk, Kallakurichi District, for a period of 27 days starting from December 10, 2026, to provide irrigation facilities for 10,860 acres of land.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_1205.pdf"]
  },
  {
    id: 20261209006,
    dept: ["School Education Dept"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "Competency-based assessment training for education officials and release of the draft curriculum",
    summary: "Competency-based assessment training for education officials and release of the draft curriculum.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_6.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_1204.pdf"]
  },
  {
    id: 20261209007,
    dept: ["Housing Dept"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "New Online Service Launched by the Tamil Nadu Urban Habitat Development Board – The public can now apply directly via the website to request the allotment of housing units in apartment complexes located in Chennai and other districts!",
    summary: "New Online Service Launched by the Tamil Nadu Urban Habitat Development Board – The public can now apply directly via the website to request the allotment of housing units in apartment complexes located in Chennai and other districts!",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_4.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_1203.pdf"]
  },
  {
    id: 20261209008,
    dept: ["Govt of TN"],
    date: "December 9, 2026",
    dateValue: "2026-12-09",
    title: "A review meeting regarding special initiatives to boost Co-optex sales for the year 2026–2027 was held on 08.12.2026 at the Co-optex head office, under the chairmanship of the Hon’ble Minister for Handlooms, Textiles, and Khadi",
    summary: "A review meeting regarding special initiatives to boost Co-optex sales for the year 2026–2027 was held on 08.12.2026 at the Co-optex head office, under the chairmanship of the Minister for Handlooms, Textiles, and Khadi.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_3.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr091226_1202.pdf"]
  },
  {
    id: 20261210001,
    dept: ["Govt of TN"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "MSME Department - Government orders for implementation have been issued to “Green Steel Production Incentive Scheme”.-Tamil Version",
    summary: "MSME Department - Government orders for implementation have been issued to “Green Steel Production Incentive Scheme”.-Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_t_1212.pdf"]
  },
  {
    id: 20261210002,
    dept: ["Govt of TN"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "MSME Department - Government orders for implementation have been issued to “Green Steel Production Incentive Scheme”.-English Version",
    summary: "MSME Department - Government orders for implementation have been issued to “Green Steel Production Incentive Scheme”.-English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_e_1212.pdf"]
  },
  {
    id: 20261210003,
    dept: ["CMO"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "Hon’ble CM Social Media Message - Sulur Girl Child death case judgement",
    summary: "The CM Social Media Message - Sulur Girl Child death case judgement.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_1211.pdf"]
  },
  {
    id: 20261210004,
    dept: ["School Education Dept"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "Hon’ble School Education, Tamil Development, Information and Publicity Minister flagged off buses arranged for school students to undertake educational excursions to archaeological sites, places of heritage significance, and higher educational institutions.",
    summary: "The School Education, Tamil Development, Information and Publicity Minister flagged off buses arranged for school students to undertake educational excursions to archaeological sites, places of heritage significance, and higher educational institutions.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_5.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_1210.pdf"]
  },
  {
    id: 20261210005,
    dept: ["Labour Dept"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "A scheme providing a subsidy of Rs. 75,000 for the purchase of a new electric auto-rickshaw, and Rs. 30,000 for converting an existing auto-rickshaw to a CNG-based system. Announcement by Hon’ble Labour Welfare and Skill Development Minister.",
    summary: "A scheme providing a subsidy of Rs. 75,000 for the purchase of a new electric auto-rickshaw, and Rs. 30,000 for converting an existing auto-rickshaw to a CNG-based system. Announcement by the Labour Welfare and Skill Development Minister.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_1209.pdf"]
  },
  {
    id: 20261210006,
    dept: ["Govt of TN"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "On the occasion of Rajaji’s birthday, the honorable ministers paid tribute by garlanding his statue and showering it with flowers.",
    summary: "On the occasion of Rajaji’s birthday, the honorable ministers paid tribute by garlanding his statue and showering it with flowers.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_2.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_1208.pdf"]
  },
  {
    id: 20261210007,
    dept: ["CMO"],
    date: "December 10, 2026",
    dateValue: "2026-12-10",
    title: "Hon’ble CM Social Media Message -Rajaji Birthday Greetings",
    summary: "The CM Social Media Message -Rajaji Birthday Greetings.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr101226_1207.pdf"]
  },
  {
    id: 20261211001,
    dept: ["Housing Dept"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Hon’ble Housing and Urban Development Minister handed over appointment orders to Surveyors and Assistant Draughtsmen in the Town and Country Planning Department.",
    summary: "The Housing and Urban Development Minister handed over appointment orders to Surveyors and Assistant Draughtsmen in the Town and Country Planning Department.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_3.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261211002,
    dept: ["PWD"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "A review meeting was held with all the District Sports Officers in Tamil Nadu, chaired by the Hon’ble Minister for Public Works and Sports Development.",
    summary: "A review meeting was held with all the District Sports Officers in Tamil Nadu, chaired by the Minister for Public Works and Sports Development.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_4.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_1221.pdf"]
  },
  {
    id: 20261211003,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Water to be released from Manjalar Dam at a rate of 300 cubic feet per second for four days.",
    summary: "Water to be released from Manjalar Dam at a rate of 300 cubic feet per second for four days.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_1220.pdf"]
  },
  {
    id: 20261211004,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Finance Department. - Tamil version",
    summary: "Finance Department. - Tamil version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_t_1219.pdf"]
  },
  {
    id: 20261211005,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Finance Department -English version",
    summary: "Finance Department -English version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_e_1219.pdf"]
  },
  {
    id: 20261211006,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Notification for Stray Vacancy Round-3  Admission to Under Graduate AUSH Courses for the Academic  Year – 2026-27.-Tamil Version",
    summary: "Notification for Stray Vacancy Round-3 Admission to Under Graduate AUSH Courses for the Academic Year – 2026-27.-Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_t_1218.pdf"]
  },
  {
    id: 20261211007,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Notification for Stray Vacancy Round-3  Admission to Under Graduate AUSH Courses   for the Academic  Year – 2026-27.-English Version",
    summary: "Notification for Stray Vacancy Round-3 Admission to Under Graduate AUSH Courses for the Academic Year – 2026-27.-English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_e_1218.pdf"]
  },
  {
    id: 20261211008,
    dept: ["Health Dept"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Notification for Stray Vacancy Round - 3  Admission To BNYS Medical Degree Course for the Academic Year 2026-2027. - English Version.",
    summary: "Notification for Stray Vacancy Round - 3 Admission To BNYS Medical Degree Course for the Academic Year 2026-2027. - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_e_1217.pdf"]
  },
  {
    id: 20261211009,
    dept: ["Health Dept"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Notification for Stray Vacancy Round - 3 Admission To BNYS Medical Degree Course for the Academic Year 2026-2027. - Tamil Version.",
    summary: "Notification for Stray Vacancy Round - 3 Admission To BNYS Medical Degree Course for the Academic Year 2026-2027. - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_t_1217.pdf"]
  },
  {
    id: 20261211010,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "An Aadhaar-based biometric authentication system is being introduced for examinations to be conducted by the Tamil Nadu Uniformed Services Recruitment Board in the future.",
    summary: "An Aadhaar-based biometric authentication system is being introduced for examinations to be conducted by the Tamil Nadu Uniformed Services Recruitment Board in the future.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_1216.pdf"]
  },
  {
    id: 20261211011,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Entrepreneurship Development and Innovation Institute – Tamil Nadu, Announces Six Flagship Development Programmes to Create1,000 New Entrepreneurs under the RAMP Scheme. -English Version.",
    summary: "Entrepreneurship Development and Innovation Institute – Tamil Nadu, Announces Six Flagship Development Programmes to Create1,000 New Entrepreneurs under the RAMP Scheme. -English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_e_1215.pdf"]
  },
  {
    id: 20261211012,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Entrepreneurship Development and Innovation Institute – Tamil Nadu  Announces Six Flagship Development Programmes to Create 1,000 New Entrepreneurs under the RAMP Scheme. -Tamil Version.",
    summary: "Entrepreneurship Development and Innovation Institute – Tamil Nadu Announces Six Flagship Development Programmes to Create 1,000 New Entrepreneurs under the RAMP Scheme. -Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_t_1215.pdf"]
  },
  {
    id: 20261211013,
    dept: ["Govt of TN"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Hon’ble ministers paid tribute by garlanding statue and showering flowers upon Mahakavi Bharathiyar portrait On the occasion of the birth anniversary",
    summary: "The ministers paid tribute by garlanding statue and showering flowers upon Mahakavi Bharathiyar portrait On the occasion of the birth anniversary.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_2.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_1214.pdf"]
  },
  {
    id: 20261211014,
    dept: ["CMO"],
    date: "December 11, 2026",
    dateValue: "2026-12-11",
    title: "Hon’ble CM Social Media Message on the Birth anniversary of Mahakavi Bharathiyar",
    summary: "The CM Social Media Message on the Birth anniversary of Mahakavi Bharathiyar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr111226_1213.pdf"]
  },
  {
    id: 20261212001,
    dept: ["Water Resources Dept"],
    date: "December 12, 2026",
    dateValue: "2026-12-12",
    title: "Regarding the Vetri Veedu scheme, the  Hon’ble Minister for Rural Development and Water Resources has stated",
    summary: "Rural Development and Water Resources Minister N. Anand said the Vetri Veedu housing unit cost has been raised to ₹5 lakh per house on the Chief Minister's orders, with a target of 70,000 houses at ₹3,500 crore this financial year. A G.O. amending scheme rules now lets eligible families missed in earlier surveys be included; bribery complaints can go to police stations or Collector offices.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr121226_1223.pdf"]
  },
  {
    id: 20261213001,
    dept: ["Govt of TN"],
    date: "December 13, 2026",
    dateValue: "2026-12-13",
    title: "Special sports events for transgender persons Plan to conduct regional and state-level competitions at a cost of Rs. 2.50 crore",
    summary: "Special sports events for transgender persons Plan to conduct regional and state-level competitions at a cost of Rs. 2.50 crore.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr131226_1224.pdf"]
  },
  {
    id: 20261214001,
    dept: ["CMO"],
    date: "December 14, 2026",
    dateValue: "2026-12-14",
    title: "As per the directive of the Hon’ble  Chief Minister of Tamil Nadu, the Hon’ble Minister for Public Works and Sports Development inaugurated the operation of 5 additional buses in the Villivakkam Assembly constituency today.",
    summary: "As per the directive of the Chief Minister of Tamil Nadu, the Minister for Public Works and Sports Development inaugurated the operation of 5 additional buses in the Villivakkam Assembly constituency today.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_6.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261214002,
    dept: ["CMO"],
    date: "December 14, 2026",
    dateValue: "2026-12-14",
    title: "The Hon’ble Minister for Forests, met the Hon’ble Chief Minister of Tamil Nadu at the Secretariat today. They briefed him on the safe capture of the tiger that had escaped from the Arignar Anna Zoological Park in Vandalur.",
    summary: "The Minister for Forests, met the Chief Minister of Tamil Nadu at the Secretariat today. They briefed him on the safe capture of the tiger that had escaped from the Arignar Anna Zoological Park in Vandalur.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_2.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261214003,
    dept: ["CMO"],
    date: "December 14, 2026",
    dateValue: "2026-12-14",
    title: "Mr. Suresh Kumar Sikkala, IOFS, Director of the Kalakshetra Foundation, along with his wife Mrs. Priya and Theatre Manager Mrs. Anita Suresh, met with the Hon’ble Chief Minister of Tamil Nadu at the Secretariat today.",
    summary: "Mr. Suresh Kumar Sikkala, IOFS, Director of the Kalakshetra Foundation, along with his wife Mrs. Priya and Theatre Manager Mrs. Anita Suresh, met with the Chief Minister of Tamil Nadu at the Secretariat today.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_1.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261214004,
    dept: ["Food and Civil Supplies Dept"],
    date: "December 14, 2026",
    dateValue: "2026-12-14",
    title: "The Hon’ble Minister for Food and Civil Supplies launched an inspection app for monitoring officers, aimed at improving the functioning of the Public Distribution System.",
    summary: "The Minister for Food and Civil Supplies launched an inspection app for monitoring officers, aimed at improving the functioning of the Public Distribution System.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_4.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_1227.pdf"]
  },
  {
    id: 20261214005,
    dept: ["CMO"],
    date: "December 14, 2026",
    dateValue: "2026-12-14",
    title: "In accordance with the directive of the Hon’ble Chief Minister of Tamil Nadu, the Government has ordered the release of water from the Bhavanisagar Dam in Erode District.",
    summary: "In accordance with the directive of the Chief Minister of Tamil Nadu, the Government has ordered the release of water from the Bhavanisagar Dam in Erode District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_1226.pdf"]
  },
  {
    id: 20261214006,
    dept: ["Govt of TN"],
    date: "December 14, 2026",
    dateValue: "2026-12-14",
    title: "Union Budget 2027-28 Pre-Budget Consultation Meeting with Finance Ministers of States and Union Territories.",
    summary: "Union Budget 2027-28 Pre-Budget Consultation Meeting with Finance Ministers of States and Union Territories.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr141226_1225.pdf"]
  },
  {
    id: 20261215001,
    dept: ["Govt of TN"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "A review meeting of the Government Assurances Committee of the Tamil Nadu Legislative Assembly was held today, chaired by the Committee’s Chairperson, at the Legislators’ Residential Complex in the Omandurar Government Estate, Chennai.",
    summary: "A review meeting of the Government Assurances Committee of the Tamil Nadu Legislative Assembly was held today, chaired by the Committee’s Chairperson, at the Legislators’ Residential Complex in the Omandurar Government Estate, Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_18.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261215002,
    dept: ["Health Dept"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "A coordination meeting with officials from various departments was held today at the Secretariat in Chennai, chaired by the Hon’ble Minister for Rural Development and Water Resources, and in the presence of the Hon’ble Minister for Medical, Medical Education, and Public Health, to address the prevention of the spread of dengue and other infectious diseases, and to intensify disease prevention and control measures.",
    summary: "A coordination meeting with officials from various departments was held today at the Secretariat in Chennai, chaired by the Minister for Rural Development and Water Resources, and in the presence of the Minister for Medical, Medical Education, and Public Health, to address the prevention of the spread of dengue and other infectious diseases, and to intensify disease prevention and control measures.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_17.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261215003,
    dept: ["CMO"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "The Hon’ble Chief Minister of Tamil Nadu inaugurated the 100th annual conference and music concert of the Music Academy in Chennai today.",
    summary: "On December 15, 2026, Chief Minister C. Joseph Vijay inaugurated the 100th annual conference and concerts of the Music Academy, Chennai, and presented The Hindu group's shield and cheque to veena artist Dr. Jayanthi Kumaresh, recommended for the Sangita Kalanidhi M.S. Subbulakshmi award. Academy president N. Murali and past awardees T.M. Krishna and R.K. Shriramkumar attended.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_13.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_14.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_15.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_16.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261215004,
    dept: ["CMO"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "A consultative meeting regarding the redevelopment of old bus stands through a public-private partnership (PPP) model—organized by the Municipal Administration and Water Supply Department—was held today at the Secretariat, under the leadership of the Hon’ble Chief Minister of Tamil Nadu.",
    summary: "A consultative meeting regarding the redevelopment of old bus stands through a public-private partnership (PPP) model—organized by the Municipal Administration and Water Supply Department—was held today at the Secretariat, under the leadership of the Chief Minister of Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_12.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261215005,
    dept: ["CMO"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "In accordance with the directive of the Hon’ble Chief Minister of Tamil Nadu, the Government of Tamil Nadu has ordered the release of water from the Ramanadhi Reservoir, located in Tenkasi Taluk, Tenkasi District.",
    summary: "In accordance with the directive of the Chief Minister of Tamil Nadu, the Government of Tamil Nadu has ordered the release of water from the Ramanadhi Reservoir, located in Tenkasi Taluk, Tenkasi District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1235.pdf"]
  },
  {
    id: 20261215006,
    dept: ["CMO"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "In accordance with the directive of the Hon’ble Chief Minister of Tamil Nadu, the Government of Tamil Nadu has ordered the release of water from the Kadana Reservoir, located in Dharmapuram Madam and Sivasailam villages of Tenkasi Taluk, Tenkasi District.",
    summary: "In accordance with the directive of the Chief Minister of Tamil Nadu, the Government of Tamil Nadu has ordered the release of water from the Kadana Reservoir, located in Dharmapuram Madam and Sivasailam villages of Tenkasi Taluk, Tenkasi District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1234.pdf"]
  },
  {
    id: 20261215007,
    dept: ["CMO"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "In accordance with the instructions of the Hon’ble Chief Minister of Tamil Nadu, the Government of Tamil Nadu has ordered the release of water from the Vaigai Dam.",
    summary: "In accordance with the instructions of the Chief Minister of Tamil Nadu, the Government of Tamil Nadu has ordered the release of water from the Vaigai Dam.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1233.pdf"]
  },
  {
    id: 20261215008,
    dept: ["Govt of TN"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "Applications are invited for the receipt of financial assistance for elderly Tamil scholars for the year 2026–2027.",
    summary: "Applications are invited for the receipt of financial assistance for elderly Tamil scholars for the year 2026–2027.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1232.pdf"]
  },
  {
    id: 20261215009,
    dept: ["School Education Dept"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "Applications are invited for educational stipends from students belonging to the Adi Dravidar, Scheduled Tribe, and Adi Dravidar-converted-to-Christianity communities who are pursuing full-time doctoral (Ph.D.) programs for the 2026-2027 academic year.",
    summary: "Applications are invited for educational stipends from students belonging to the Adi Dravidar, Scheduled Tribe, and Adi Dravidar-converted-to-Christianity communities who are pursuing full-time doctoral (Ph.D.) programs for the 2026-2027 academic year.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1231.pdf"]
  },
  {
    id: 20261215010,
    dept: ["PWD"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "For the first time in Tamil Nadu, the Hon’ble Minister for Public Works and Sports Development launched a registration website for sports competitions dedicated to transgender women and transgender men.",
    summary: "For the first time in Tamil Nadu, the Minister for Public Works and Sports Development launched a registration website for sports competitions dedicated to transgender women and transgender men.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_11.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1230.pdf"]
  },
  {
    id: 20261215011,
    dept: ["Govt of TN"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "Are you interested in starting a business in scuba diving, surfing, kayaking, snorkelling activities! Join the one-day entrepreneurship programme conducted by the Entrepreneurship Development and Innovation Institute, Tamil Nadu (EDII-TN).-Tamil version",
    summary: "Are you interested in starting a business in scuba diving, surfing, kayaking, snorkelling activities! Join the one-day entrepreneurship programme conducted by the Entrepreneurship Development and Innovation Institute, Tamil Nadu (EDII-TN).-Tamil version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_t_1229.pdf"]
  },
  {
    id: 20261215012,
    dept: ["Govt of TN"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "Are you interested in starting a business in scuba diving, surfing, kayaking, snorkelling activities! Join the one-day entrepreneurship programme conducted by the Entrepreneurship Development and Innovation Institute, Tamil Nadu (EDII-TN).-English version",
    summary: "Are you interested in starting a business in scuba diving, surfing, kayaking, snorkelling activities! Join the one-day entrepreneurship programme conducted by the Entrepreneurship Development and Innovation Institute, Tamil Nadu (EDII-TN).-English version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_e_1229.pdf"]
  },
  {
    id: 20261215013,
    dept: ["CMO"],
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    title: "Special medical camp for full-body health check-ups for Secretariat staff and media personnel – visited by the Hon’ble Chief Minister of Tamil Nadu.",
    summary: "Special medical camp for full-body health check-ups for Secretariat staff and media personnel – visited by the Chief Minister of Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_6.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_7.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_8.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_9.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_10.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr151226_1228.pdf"]
  },
  {
    id: 20261216001,
    dept: ["CMO"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "The Hon’ble President of India, who arrived in Tamil Nadu to participate in various events, was welcomed today at the Chennai Airport by the Hon’ble Chief Minister of Tamil Nadu, who presented him with a shawl and a basket of flowers. The Hon’ble Governor of Tamil Nadu was also present.",
    summary: "On December 16, 2026, Chief Minister C. Joseph Vijay received President Droupadi Murmu at Chennai Airport with a ponnadai (ceremonial shawl) and a flower basket as she arrived in Tamil Nadu for various events. Governor Rajendra Vishwanath Arlekar was present.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_7.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_8.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261216002,
    dept: ["Govt of TN"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "The Hon’ble Minister for Social Justice, at the Secretariat today, handed over appointment orders to the legal heirs of individuals in Chennai district who had been victims of atrocities.",
    summary: "The Minister for Social Justice, at the Secretariat today, handed over appointment orders to the legal heirs of individuals in Chennai district who had been victims of atrocities.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_4.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261216003,
    dept: ["Govt of TN"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "Hon’ble Minister for Commercial Taxes and Registration handed over appointment orders to 11 individuals in the Registration Department, on compassionate grounds.",
    summary: "The Minister for Commercial Taxes and Registration handed over appointment orders to 11 individuals in the Registration Department, on compassionate grounds.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_3.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261216004,
    dept: ["CMO"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "Hon’ble Chief Minister of Tamil Nadu Reviews his Dashboard Which Consisting Datas of Various Departments at Secretariat.",
    summary: "On December 16, 2026, the Chief Minister reviewed data from various government departments on the Chief Minister's Dashboard at the Secretariat and gave directions to improve it and the system for monitoring the performance of departments and schemes. Finance Additional Chief Secretary M.A. Siddique and TN e-Governance Agency advisor P.W.C. Davidar (IAS, retd.) attended.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_2.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261216005,
    dept: ["Food and Civil Supplies Dept"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "The Hon’ble Minister for Micro, Small and Medium Enterprises (MSME) conducted a review with officials regarding the operations of the MSME Facilitation Centre (FaMe TN) and the Tamil Nadu Food Processing and Agri-Export Promotion Corporation (TNAPEx).",
    summary: "The Minister for Micro, Small and Medium Enterprises (MSME) conducted a review with officials regarding the operations of the MSME Facilitation Centre (FaMe TN) and the Tamil Nadu Food Processing and Agri-Export Promotion Corporation (TNAPEx).",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_6.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/PR161226_1239.pdf"]
  },
  {
    id: 20261216006,
    dept: ["Food and Civil Supplies Dept"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "Tamil Nadu Steps are being taken to integrate the Tamil Nadu Civil Supplies Corporation’s (TNCSC) paddy and finger millet (ragi) procurement portal with the Farmers’ Registry, which is maintained by the Department of Agriculture and Farmers’ Welfare.",
    summary: "Tamil Nadu Steps are being taken to integrate the Tamil Nadu Civil Supplies Corporation’s (TNCSC) paddy and finger millet (ragi) procurement portal with the Farmers’ Registry, which is maintained by the Department of Agriculture and Farmers’ Welfare.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/PR161226_1238.pdf"]
  },
  {
    id: 20261216007,
    dept: ["CMO"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "The Hon’ble Chief Minister of Tamil Nadu inaugurated an additional 30 services under the ’SimpleGov’ (Simplified Governance) initiative—implemented by the Human Resources Management Department—aimed at making Government of Tamil Nadu services simpler, faster, and more easily accessible to the public.",
    summary: "On December 16, 2026, the Chief Minister launched 30 more simplified services under the Human Resources Management Department's SimpleGov initiative: 12 SIPCOT NOCs (Industries), 6 Legal Metrology Act licences (Labour), 3 fertiliser licences (Agriculture), 4 clinical/mental-health establishment registrations (Health), 2 disability-welfare services, and 3 pension schemes for destitute widows, deserted women and unmarried women (Revenue). Video guides are on YouTube 'TN SimpleGov'.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr161226_1.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/PR161226_1237.pdf"]
  },
  {
    id: 20261216008,
    dept: ["Govt of TN"],
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    title: "A high-level committee, comprising Hon’ble Ministers and senior government officials, is conducting a field inspection in the Cauvery Delta and the southern districts—regions affected by a deficit in rainfall—to assess the condition of agricultural crops, hear the grievances of farmers, and determine the necessary relief and precautionary measures to be undertaken.",
    summary: "After a Chief Minister-chaired review of below-normal northeast monsoon rainfall, a high-level committee of ministers (Water Resources, Public Works, Revenue, Cooperation, Agriculture and district in-charge ministers) and senior officials was ordered to inspect crops: December 19–20 in Tiruchirappalli, Thanjavur, Tiruvarur, Nagapattinam, Mayiladuthurai and Cuddalore; December 28–30 in Pudukkottai, Sivaganga, Madurai, Ramanathapuram, Virudhunagar and Tirunelveli, then recommend relief measures.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/PR161226_1236.pdf"]
  },
  {
    id: 20261217001,
    dept: ["Water Resources Dept"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "To meet the growing demand for fruits, vegetables, flowers, hill crops, and medicinal plants, the Department of Horticulture and Hill Crops continues to implement various welfare schemes—such as providing quality planting materials, promoting micro-irrigation systems, advancing organic farming, and establishing post-harvest management facilities.",
    summary: "To meet the growing demand for fruits, vegetables, flowers, hill crops, and medicinal plants, the Department of Horticulture and Hill Crops continues to implement various welfare schemes—such as providing quality planting materials, promoting micro-irrigation systems, advancing organic farming, and establishing post-harvest management facilities.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1248.pdf"]
  },
  {
    id: 20261217002,
    dept: ["CMO"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "Today, at the Kalaivanar Arangam in Chennai, the Hon’ble Chief Minister of Tamil Nadu inaugurated a special photographic exhibition held as part of the centenary celebrations of ‘Nallinakka Nayagar’ Sirajul Millath A.K.A. Abdus Samad—an event organized by the Government of Tamil Nadu. On this occasion, the Chief Minister also released a commemorative centenary souvenir dedicated to Sirajul Millath A.K.A. Abdus Samad, produced by ‘Tamil Arasu’ under the Department of Information and Public Relations.",
    summary: "Today, at the Kalaivanar Arangam in Chennai, the Chief Minister of Tamil Nadu inaugurated a special photographic exhibition held as part of the centenary celebrations of ‘Nallinakka Nayagar’ Sirajul Millath A.K.A. Abdus Samad—an event organized by the Government of Tamil Nadu. On this occasion, the Chief Minister also released a commemorative centenary souvenir dedicated to Sirajul Millath A.K.A. Abdus Samad, produced by ‘Tamil Arasu’ under the Department of Information and Public Relations.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_14.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_15.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_16.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_17.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_18.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_19.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_20.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_21.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_22.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1247.pdf"]
  },
  {
    id: 20261217003,
    dept: ["CMO"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "The Hon’ble Chief Minister of Tamil Nadu has ordered the establishment of two additional homes for individuals with spinal cord injuries, to be operated by voluntary organizations with government financial support, at an allocated cost of Rs. 0.49 crore.",
    summary: "The Chief Minister ordered two more government-aided homes for persons with spinal cord injuries, run by NGOs registered under the RPwD Act 2016, at ₹0.49 crore in Salem and Theni districts, housing 25 residents each (50 total) with shelter, food, medical care and rehabilitation training. Three such homes already operate; the homes were announced in the 2026–27 Differently Abled Welfare demand.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1246.pdf"]
  },
  {
    id: 20261217004,
    dept: ["Forests Dept"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "All packaged drinking water manufacturing industries operating in Tamil Nadu are hereby advised to obtain the necessary consent from TNPCB so as to ensure compliance with the applicable environmental norms.-English Version",
    summary: "All packaged drinking water manufacturing industries operating in Tamil Nadu are hereby advised to obtain the necessary consent from TNPCB so as to ensure compliance with the applicable environmental norms.-English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_e_1245.pdf"]
  },
  {
    id: 20261217005,
    dept: ["Forests Dept"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "All packaged drinking water manufacturing industries operating in Tamil Nadu are hereby advised to obtain the necessary consent from TNPCB so as to ensure compliance with the applicable environmental norms.-Tamil Version",
    summary: "All packaged drinking water manufacturing industries operating in Tamil Nadu are hereby advised to obtain the necessary consent from TNPCB so as to ensure compliance with the applicable environmental norms.-Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_t_1245.pdf"]
  },
  {
    id: 20261217006,
    dept: ["CMO"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "The Hon’ble Chief Minister of Tamil Nadu has ordered the establishment of 6 additional early-intervention training centers—catered to children with intellectual disabilities, children with developmental, cognitive impairments, and children with hearing impairments—to be operated through voluntary organizations, with an allocated budget of Rs. 0.97 crore.",
    summary: "The Chief Minister ordered six more NGO-run early-intervention centres at ₹0.97 crore for children aged 0–6: three for intellectual disabilities (Vellore, Tiruvallur, Dharmapuri), two for autism (Chengalpattu, Tirupattur) and one for hearing impairment (Ranipet), adding to 95 existing centres. They will provide early screening, therapy and parent training; announced in the 2026–27 departmental demand.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1244.pdf"]
  },
  {
    id: 20261217007,
    dept: ["Water Resources Dept"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "The Hon’ble Minister for Rural Development and Water Resources participated in and addressed a review meeting—chaired by the Hon’ble Union Minister for Jal Shakti—regarding the progress of actions taken on the decisions reached during a seminar concerning the water resources sector.",
    summary: "The Minister for Rural Development and Water Resources participated in and addressed a review meeting—chaired by the Union Minister for Jal Shakti—regarding the progress of actions taken on the decisions reached during a seminar concerning the water resources sector.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_13.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1243.pdf"]
  },
  {
    id: 20261217008,
    dept: ["Govt of TN"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "Appointment of the Chairperson for the Fee Fixation Committee for Private Schools.",
    summary: "Appointment of the Chairperson for the Fee Fixation Committee for Private Schools.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1242.pdf"]
  },
  {
    id: 20261217009,
    dept: ["CMO"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "Letter from the Hon’ble Chief Minister of Tamil Nadu to the Hon’ble Union Minister for Road Transport and Highways regarding the expeditious restoration of the Mettupalayam–Coonoor mountain road (NH-181)",
    summary: "Letter from the Chief Minister of Tamil Nadu to the Union Minister for Road Transport and Highways regarding the expeditious restoration of the Mettupalayam–Coonoor mountain road (NH-181).",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1241.pdf"]
  },
  {
    id: 20261217010,
    dept: ["CMO"],
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    title: "The Hon’ble Chief Minister of Tamil Nadu handed over four-wheeled vehicles, provided by the government for use within their respective constituencies, to those Members of the Legislative Assembly who had expressed a desire to receive them.",
    summary: "On December 17, 2026, at a Secretariat event chaired by Speaker J.C.D. Prabhakar, the Chief Minister handed over keys of government four-wheelers to 75 MLAs, out of 123 who opted to receive them for constituency work. This implements his August 19, 2026 announcement under Rule 110 in the Assembly.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_6.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_7.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_8.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_9.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_10.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_11.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_12.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr171226_1240.pdf"]
  },
  {
    id: 20261218001,
    dept: ["School Education Dept"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Minister for School Education, Tamil Development, Information and Publicity Bids Farewell to Hon’ble President of India Smt. Droupadi Murmu at Chennai Airport",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity Bids Farewell to the President of India Smt. Droupadi Murmu at Chennai Airport.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_31.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261218002,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Speaker Distributes Government Welfare Assistance to Beneficiaries at National Minorities Rights Day Event in Tambaram",
    summary: "The Speaker Distributes Government Welfare Assistance to Beneficiaries at National Minorities Rights Day Event in Tambaram.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_30.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_32.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_33.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261218003,
    dept: ["CMO"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Chief Minister of Tamil Nadu attends the wedding reception of Mettupalayam MLA’s son in Udhagamandalam",
    summary: "The Chief Minister of Tamil Nadu attends the wedding reception of Mettupalayam MLA’s son in Udhagamandalam.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_2.jpg"],
    pdfUrls: []
  },
  {
    id: 20261218004,
    dept: ["CMO"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Visits Sundapatti in the Nilgiris and Distributes House Construction Work Orders and Welfare Assistance to Irular Community",
    summary: "On December 18, 2026, the Chief Minister visited Sundapatti, an Irular hamlet in Kunjappanai panchayat, Kotagiri union, Nilgiris, and gave Vetri Veedu house-construction work orders to 10 beneficiaries, a nutrition kit to a pregnant woman, wheelchairs to two persons with disabilities, a water purifier for the anganwadi, sports equipment, educational materials and raincoats.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_22.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_23.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_24.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_25.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_26.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_1256.pdf"]
  },
  {
    id: 20261218005,
    dept: ["PWD"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Minister for Public Works and Sports Development Inaugurates Asian Junior Fencing Cup 2026",
    summary: "The Minister for Public Works and Sports Development Inaugurates Asian Junior Fencing Cup 2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_34.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_35.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_36.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_1255.pdf"]
  },
  {
    id: 20261218006,
    dept: ["Health Dept"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Tamil Nadu Government Issues Notification for Stray Vacancy Round Admissions to Diploma (DIP\\DNT) AYUSH Paramedical Courses for Academic Year 2026–2027 - English Version",
    summary: "Tamil Nadu Government Issues Notification for Stray Vacancy Round Admissions to Diploma (DIP\\DNT) AYUSH Paramedical Courses for Academic Year 2026–2027 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_e_1254.pdf"]
  },
  {
    id: 20261218007,
    dept: ["Health Dept"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Tamil Nadu Government Issues Notification for Stray Vacancy Round Admissions to Diploma (DIP\\DNT) AYUSH Paramedical Courses for Academic Year 2026–2027  - Tamil Version",
    summary: "Tamil Nadu Government Issues Notification for Stray Vacancy Round Admissions to Diploma (DIP\\DNT) AYUSH Paramedical Courses for Academic Year 2026–2027 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_t_1254.pdf"]
  },
  {
    id: 20261218008,
    dept: ["CMO"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Minister for School Education, Tamil Development, Information and Publicity Presents Chief Minister’s Computer Tamil Award 2024 and Bharathidasan Young Writer Award 2025 in Chennai",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity Presents Chief Minister’s Computer Tamil Award 2024 and Bharathidasan Young Writer Award 2025 in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_27.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_28.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr181126_29.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_1253.pdf"]
  },
  {
    id: 20261218009,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Tamil Nadu Government Announces Auction of State Government Securities Worth ₹10,350 Crore - English Version",
    summary: "Tamil Nadu Government Announces Auction of State Government Securities Worth ₹10,350 Crore - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_e_1252.pdf"]
  },
  {
    id: 20261218010,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Tamil Nadu Government Announces Auction of State Government Securities Worth ₹10,350 Crore - Tamil Version",
    summary: "Tamil Nadu Government Announces Auction of State Government Securities Worth ₹10,350 Crore - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_t_1252.pdf"]
  },
  {
    id: 20261218011,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Appointment of Social Worker Member to the Juvenile Justice Board under the Tamil Nadu Juvenile Justice Rules, 2017 - Tamil Version",
    summary: "Appointment of Social Worker Member to the Juvenile Justice Board under the Tamil Nadu Juvenile Justice Rules, 2017 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_t_1251.pdf"]
  },
  {
    id: 20261218012,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Appointment of Social Worker Member to the Juvenile Justice Board under the Tamil Nadu Juvenile Justice Rules, 2017 - English Version",
    summary: "Appointment of Social Worker Member to the Juvenile Justice Board under the Tamil Nadu Juvenile Justice Rules, 2017 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_e_1251.pdf"]
  },
  {
    id: 20261218013,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Appointment of Chairperson and Member to the Child Welfare Committee under the Tamil Nadu Juvenile Justice Rules, 2017 - English Version",
    summary: "Appointment of Chairperson and Member to the Child Welfare Committee under the Tamil Nadu Juvenile Justice Rules, 2017 - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_e_1250.pdf"]
  },
  {
    id: 20261218014,
    dept: ["Govt of TN"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Appointment of Chairperson and Member to the Child Welfare Committee under the Tamil Nadu Juvenile Justice Rules, 2017 - Tamil Version",
    summary: "Appointment of Chairperson and Member to the Child Welfare Committee under the Tamil Nadu Juvenile Justice Rules, 2017 - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_t_1250.pdf"]
  },
  {
    id: 20261218015,
    dept: ["CMO"],
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    title: "Hon’ble Chief Minister of Tamil Nadu Inaugurates 20 Projects Worth ₹49.72 Crore, Lays Foundation for 40 Projects Worth ₹62.35 Crore and Distributes Welfare Assistance to 2,760 Beneficiaries in the Nilgiris",
    summary: "At a government function at Tamilagam Guest House, Nilgiris, on December 18, 2026, the Chief Minister opened 20 works worth ₹49.72 crore, laid foundations for 40 works worth ₹62.35 crore and gave ₹55.87 crore aid to 2,760 beneficiaries. Highlights: ₹27.25 crore 0.79 MLD water supply for Udhagamandalam Government Medical College Hospital, ₹43.61 crore police camp office and quarters at Pudumandhu, 500 Vetri Veedu work orders.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_5.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_6.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_7.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_8.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_9.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_10.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_11.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_12.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_13.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_14.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_15.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_16.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_17.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_18.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_19.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_20.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr180126_21.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr181226_1249.pdf"]
  },
  {
    id: 20261219001,
    dept: ["Health Dept"],
    date: "December 19, 2026",
    dateValue: "2026-12-19",
    title: "Hon’ble Minister for School Education, Tamil Development, Information and Publicity Inspects Special Medical Camp for Media Personnel at Secretariat in Chennai",
    summary: "The Minister for School Education, Tamil Development, Information and Publicity Inspects Special Medical Camp for Media Personnel at Secretariat in Chennai.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191226_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191226_2.JPG", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr191226_3.jpg"],
    pdfUrls: []
  },
  {
    id: 20261219002,
    dept: ["CMO"],
    date: "December 19, 2026",
    dateValue: "2026-12-19",
    title: "Hon’ble Chief Minister of Tamil Nadu allocates Tamil Nadu Urban Habitat Development Board housing units to residents of Bharat Rajiv Gandhi Nagar in Kolathur",
    summary: "The Chief Minister of Tamil Nadu allocates Tamil Nadu Urban Habitat Development Board housing units to residents of Bharat Rajiv Gandhi Nagar in Kolathur.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191226_1259.pdf"]
  },
  {
    id: 20261219003,
    dept: ["CMO"],
    date: "December 19, 2026",
    dateValue: "2026-12-19",
    title: "Hon’ble Chief Minister of Tamil Nadu Inspects Breakthrough of TBM ‘PEACOCK’ After Completing 1,898-Metre Tunnel Stretch in Chennai Metro Rail Project Phase II",
    summary: "On December 19, 2026, the Chief Minister inspected the breakthrough of TBM 'PEACOCK' (S-1074B) at Boat Club after a 1,898 m tunnel drive from Panagal Park, T. Nagar, on Corridor 4 of Chennai Metro Phase II, passing under Nandanam station and the operational metro line. Run by CemIndia Projects Ltd (contract UG-02), it is Phase II's 31st TBM breakthrough; Phase II spans 118.9 km.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191226_1258.pdf"]
  },
  {
    id: 20261219004,
    dept: ["Water Resources Dept"],
    date: "December 19, 2026",
    dateValue: "2026-12-19",
    title: "Hon’ble Minister for Rural Development and Water Resources Writes to Union Minister Seeking Timely Payment of Wages to Rural Workers",
    summary: "The Minister for Rural Development and Water Resources Writes to Union Minister Seeking Timely Payment of Wages to Rural Workers.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr191226_1257.pdf"]
  },
  {
    id: 20261220001,
    dept: ["Water Resources Dept"],
    date: "December 20, 2026",
    dateValue: "2026-12-20",
    title: "Water Resources Department Officials Visit Tirupati to Secure Tamil Nadu’s Due Share of 12 TMC of Water Under the Krishna Water Supply Project",
    summary: "Water Resources Department Officials Visit Tirupati to Secure Tamil Nadu’s Due Share of 12 TMC of Water Under the Krishna Water Supply Project.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr201226_1260.pdf"]
  },
  {
    id: 20261221001,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Chief Minister of Tamil Nadu Chairs Review Meeting to Assess Progress and Expenditure of Key Schemes Announced by 15 Government Departments",
    summary: "On December 21, 2026, the Chief Minister chaired a Secretariat review of the current status and expenditure of key schemes announced by 15 government departments, attended by Chief Secretary M. Saikumar and senior officials.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_8.jpg"],
    pdfUrls: []
  },
  {
    id: 20261221002,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Naruvi Hospitals Chairman and Managing Director Dr. G.V. Sampath Calls on Hon’ble Chief Minister of Tamil Nadu at the Secretariat",
    summary: "Naruvi Hospitals Chairman and Managing Director Dr. G.V. Sampath Calls on the Chief Minister of Tamil Nadu at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_6.jpg"],
    pdfUrls: [],
    highlight: true
  },
  {
    id: 20261221003,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Chief Minister of Tamil Nadu Meets Representatives of Booksellers and Publishers Association of South India (BAPASI) at the Secretariat",
    summary: "The Chief Minister of Tamil Nadu Meets Representatives of Booksellers and Publishers Association of South India (BAPASI) at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_7.jpg"],
    pdfUrls: []
  },
  {
    id: 20261221004,
    dept: ["Govt of TN"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Tamil Nadu Government Orders Release of Water from Kuthiraiyaru Dam for Drinking Water Needs of People and Livestock",
    summary: "Tamil Nadu Government Orders Release of Water from Kuthiraiyaru Dam for Drinking Water Needs of People and Livestock.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1267.pdf"]
  },
  {
    id: 20261221005,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Chief Minister of Tamil Nadu Writes to Prime Minister Seeking Cancellation of Conditional Wildlife Clearance Recommendations for Karnataka’s Mekedatu Project",
    summary: "On December 21, 2026, Chief Minister C. Joseph Vijay wrote to PM Narendra Modi objecting to the NBWL Standing Committee's conditional clearance for survey, investigation and borehole drilling at Karnataka's proposed Mekedatu dam site. Citing the Cauvery Tribunal Final Award (Clause XI) and the Supreme Court's 16.02.2018 judgment, he urged the PM to have MoEF&CC cancel it and advise Karnataka not to drill without Tamil Nadu's consent.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1266.pdf"]
  },
  {
    id: 20261221006,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Chief Minister of Tamil Nadu to Chair All-Party Meeting on Mekedatu Dam Issue on December 28, 2026",
    summary: "The Chief Minister will chair a consultative meeting of leaders/representatives of all legislature parties on the Mekedatu dam issue on December 28, 2026, at 11 a.m. at Kalaivanar Arangam, Chennai, after the National Board for Wildlife recommended allowing Karnataka to conduct borehole surveys at Mekedatu across the Cauvery.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1265.pdf"]
  },
  {
    id: 20261221007,
    dept: ["Govt of TN"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Tamil Nadu Government Implements Sanitation Workers Development Scheme to Ensure Safety, Dignity and Zero Fatality - English Version",
    summary: "The Municipal Administration and Water Supply Department said it is implementing the Sanitation Workers Development Scheme (2022) and the Centre's NAMASTE scheme: mechanised cleaning, PPE, training, emergency response units, health and social security cover. It prohibited manual entry into sewers/septic tanks, promoted helpline 14420, and warned 2013 Manual Scavengers Act violations carry up to 2 years' jail or ₹2 lakh fine (5 years/₹5 lakh for repeat offences).",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_e_1264.pdf"]
  },
  {
    id: 20261221008,
    dept: ["Govt of TN"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Tamil Nadu Government Implements Sanitation Workers Development Scheme to Ensure Safety, Dignity and Zero Fatality - Tamil Version",
    summary: "Tamil Nadu Government Implements Sanitation Workers Development Scheme to Ensure Safety, Dignity and Zero Fatality - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_t_1264.pdf"]
  },
  {
    id: 20261221009,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares Social Media Post on Archaeological Excavations at Karivalamvandanallur–Malaiyadipatti in Tenkasi District",
    summary: "The Chief Minister of Tamil Nadu Shares Social Media Post on Archaeological Excavations at Karivalamvandanallur–Malaiyadipatti in Tenkasi District.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1263.pdf"]
  },
  {
    id: 20261221010,
    dept: ["School Education Dept"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Minister for Higher Education Announces General Counselling for Transfer of Non-Teaching Staff in Government Colleges",
    summary: "The Minister for Higher Education Announces General Counselling for Transfer of Non-Teaching Staff in Government Colleges.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1262.pdf"]
  },
  {
    id: 20261221011,
    dept: ["CMO"],
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    title: "Hon’ble Chief Minister of Tamil Nadu Sanctions ₹12.34 Crore to 64 Beneficiaries Under TANSEED and Tamil Nadu Space Tech Funds",
    summary: "On December 21, 2026, at a TANSIM event at CMRL's Nandanam complex, the Chief Minister issued sanction orders totalling ₹12.34 crore to 64 startups: ₹7 crore to 51 under TANSEED's 8th edition (selected from 926 applicants; from 17 districts; 20 women-led) and ₹5.34 crore to 13 under the TN Space Tech Fund, including Agnikul Cosmos, Big Bang Boom Solutions, Hather Rockets and OrbitAid Aerospace.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_2.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_3.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_4.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_5.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr211226_1261.pdf"]
  },
  {
    id: 20261222001,
    dept: ["Govt of TN"],
    date: "December 22, 2026",
    dateValue: "2026-12-22",
    title: "Tamil Nadu Government to Disburse ₹4.52 Crore as Monsoon Maintenance Allowance to 9,049 Potters for 2026–2027",
    summary: "Tamil Nadu Government to Disburse ₹4.52 Crore as Monsoon Maintenance Allowance to 9,049 Potters for 2026–2027.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221226_11.jpg"],
    pdfUrls: []
  },
  {
    id: 20261222002,
    dept: ["Water Resources Dept"],
    date: "December 22, 2026",
    dateValue: "2026-12-22",
    title: "Tamil Nadu Government Orders Release of Water from Palar-Porundalar Dam for Drinking Water Needs and Irrigation",
    summary: "Tamil Nadu Government Orders Release of Water from Palar-Porundalar Dam for Drinking Water Needs and Irrigation.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr221226_1268.pdf"]
  },
  {
    id: 20261223001,
    dept: ["CMO"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Communist Party of India  National and Tamil Nadu Leaders Meet Hon’ble Chief Minister of Tamil Nadu to Discuss Various Demands at the Secretariat",
    summary: "Communist Party of India National and Tamil Nadu Leaders Meet the Chief Minister of Tamil Nadu to Discuss Various Demands at the Secretariat.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_5.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261223002,
    dept: ["CMO"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Hon’ble Chief Minister of Tamil Nadu  Chairs Review Meeting to Ensure Uninterrupted Drinking Water Supply Across Tamil Nadu During Summer",
    summary: "At a December 23, 2026 review, the Chief Minister considered emergency plans to add 1,008.06 MLD of drinking water daily for summer: Chennai 353 MLD, TWAD schemes 153, corporations/municipalities 245.21, town panchayats 38.85 and rural areas 218. Rainfall to December 21 was 571.5 mm, 24% below normal; about 80% of 14,141 irrigation tanks are under half full. Collectors must monitor supply daily.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_4.JPG"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_1273.pdf"]
  },
  {
    id: 20261223003,
    dept: ["CMO"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Chennai to Host Inaugural Round of ‘Total Chess World Championship’ in March 2027 – FIDE Vice President Viswanathan Anand Meets Hon’ble Chief Minister  of Tamil Nadu",
    summary: "FIDE Deputy President Viswanathan Anand and Norway Chess representative Nandini Kumar met the Chief Minister on December 23, 2026. Chennai will host the opening leg of the FIDE-recognised Total Chess World Championship Tour, created by Norway Chess, in March 2027, and its opening legs for three years (2027–2029). The CM said facilities would be provided through the Sports Development Authority of Tamil Nadu.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_1.jpg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_2.jpg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_1272.pdf"]
  },
  {
    id: 20261223004,
    dept: ["Govt of TN"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Online Applications Invited for Special Scholarship Schemes (ELITE, MIMS and CDS) for Outstanding Sportspersons and Para-Sportspersons - Tamil Version",
    summary: "Online Applications Invited for Special Scholarship Schemes (ELITE, MIMS and CDS) for Outstanding Sportspersons and Para-Sportspersons - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_t_1271.pdf"]
  },
  {
    id: 20261223005,
    dept: ["Govt of TN"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Online Applications Invited for Special Scholarship Schemes (ELITE, MIMS and CDS) for Outstanding Sportspersons and Para-Sportspersons - English Version",
    summary: "Online Applications Invited for Special Scholarship Schemes (ELITE, MIMS and CDS) for Outstanding Sportspersons and Para-Sportspersons - English Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_e_1271.pdf"]
  },
  {
    id: 20261223006,
    dept: ["CMO"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Hon’ble Chief Minister of Tamil Nadu Shares National Farmers’ Day Message",
    summary: "The Chief Minister of Tamil Nadu Shares National Farmers’ Day Message.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_1270.pdf"]
  },
  {
    id: 20261223007,
    dept: ["CMO"],
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    title: "Hon’ble Chief Minister of Tamil Nadu Announces ₹1,000 Crore Initial Relief Assistance for Farmers in 24 Drought-Affected Districts",
    summary: "The Chief Minister ordered an initial ₹1,000 crore and the government declared 24 districts drought-affected over the northeast monsoon deficit: Ariyalur, Cuddalore, Dharmapuri, Erode, Chengalpattu, Kancheepuram, Kanniyakumari, Karur, Krishnagiri, Madurai, Mayiladuthurai, Nagapattinam, Namakkal, Perambalur, Pudukkottai, Salem, Thanjavur, Tiruvallur, Tiruvannamalai, Tiruvarur, Tiruppur, Ranipet, Kallakurichi, Villupuram. Funds cover drinking water, fodder, water-body restoration, crop-loss relief and short-to-medium-term loan conversion.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr231226_1269.pdf"]
  },
  {
    id: 20261224001,
    dept: ["CMO"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "Hon’ble Chief Minister of Tamil Nadu paid floral tributes to the portraits of Thanthai Periyar and former Chief Minister Puratchi Thalaivar Dr. M.G.R. at the Cabinet Meeting Hall in the Secretariat, on the occasion of their death anniversaries.",
    summary: "The Chief Minister of Tamil Nadu paid floral tributes to the portraits of Thanthai Periyar and former Chief Minister Puratchi Thalaivar Dr. M.G.R. at the Cabinet Meeting Hall in the Secretariat, on the occasion of their death anniversaries.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_7.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_8.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_9.jpeg"],
    pdfUrls: []
  },
  {
    id: 20261224002,
    dept: ["Govt of TN"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "The Hon’ble Minister for Micro, Small and Medium Enterprises inaugurated a new Poompuhar sales outlet in Bengaluru, the capital of the state of Karnataka, on 23.12.2026.",
    summary: "The Minister for Micro, Small and Medium Enterprises inaugurated a new Poompuhar sales outlet in Bengaluru, the capital of the state of Karnataka, on 23.12.2026.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_12.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1281.pdf"]
  },
  {
    id: 20261224003,
    dept: ["Govt of TN"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "Finance Department - English Version.",
    summary: "The Finance Department notified that the outstanding balance of the 7.20% Tamil Nadu State Development Loan (SDL) 2027 will be repaid at par on January 25, 2027, with interest up to January 24, 2027; no interest accrues thereafter. Holders without electronic bank mandates should tender securities at the Public Debt Office 20 days in advance.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_e_1280.pdf"]
  },
  {
    id: 20261224004,
    dept: ["Govt of TN"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "Finance Department - Tamil Version.",
    summary: "Finance Department - Tamil Version.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_t_1280.pdf"]
  },
  {
    id: 20261224005,
    dept: ["PWD"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "Sports Development Authority of Tamil Nadu - Silambam Rules and standards for referees and umpires have been published on the SDAT website. Comments and clarifications are invited.",
    summary: "Sports Development Authority of Tamil Nadu - Silambam Rules and standards for referees and umpires have been published on the SDAT website. Comments and clarifications are invited.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1279.pdf"]
  },
  {
    id: 20261224006,
    dept: ["CMO"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "At a Cabinet meeting chaired by the Hon’ble Chief Minister of Tamil Nadu, approval was granted for new industrial investment projects with an outlay of 97,060.13 crore, which will generate employment opportunities for 40,335 individuals.",
    summary: "At the fourth Cabinet meeting, chaired by the Chief Minister on December 24, 2026, 17 new industrial projects worth ₹97,060.13 crore creating 40,335 jobs were approved, with ₹54,783.64 crore in incentives, across Coimbatore, Krishnagiri, Chennai, Kancheepuram, Tiruvallur, Tirunelveli, Salem and backward districts Cuddalore, Ramanathapuram, Sivaganga, Theni and Thoothukudi. MoUs since May 2026 total ₹1,73,851.91 crore and 1,99,024 jobs.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_10.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_11.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1278.pdf"],
    highlight: true
  },
  {
    id: 20261224007,
    dept: ["CMO"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "In accordance with the directive of the  Hon’ble Chief Minister of Tamil Nadu, an allocation of Rs. 476.43 crore has been made for compensation cases related to accidents involving government buses.",
    summary: "On the Chief Minister's orders, ₹476.43 crore was sanctioned for 3,448 pending motor accident compensation cases of the eight state transport corporations, to be paid through the Tamil Nadu Transport Development Finance Corporation. This implements the Transport Minister's September 8, 2026 Assembly announcement of ₹500.67 crore for such cases.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1277.pdf"]
  },
  {
    id: 20261224008,
    dept: ["CMO"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "The  Hon’ble Chief Minister of Tamil Nadu inaugurated two hostel buildings—one for postgraduate medical students at the Madras Medical College and the other for students at the Tamil Nadu Government Dental College—constructed at a cost of Rs. 167.14 crore.",
    summary: "On December 24, 2026, the Chief Minister opened two hostels worth ₹167.14 crore on the Tamil Nadu Government Dental College campus, Chennai: a ₹102.24 crore ten-floor Madras Medical College postgraduate hostel (305 rooms, 614 students) and a ₹64.90 crore Dental College student hostel (157 rooms, 376 students), with gyms, study and recreation rooms.",
    imageUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_2.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_3.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_4.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_5.jpeg", "https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_6.jpeg"],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1276.pdf"]
  },
  {
    id: 20261224009,
    dept: ["CMO"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "Hon’ble CM Social Message on the Death Anniversary of Puratchi Thalaivar M.G.R.",
    summary: "The CM Social Message on the Death Anniversary of Puratchi Thalaivar M.G.R.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1275.pdf"]
  },
  {
    id: 20261224010,
    dept: ["CMO"],
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    title: "Hon’ble CM Social Media Message on the Death Anniversary of E.V.R. Periyar.",
    summary: "The CM Social Media Message on the Death Anniversary of E.V.R. Periyar.",
    imageUrls: [],
    pdfUrls: ["https://cms.tn.gov.in/cms_migrated/document/press_release/pr241226_1274.pdf"]
  },
];
