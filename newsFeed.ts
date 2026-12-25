/**
 * newsFeed.ts — Live updates feed (meetings, statements, CMO releases).
 * Agent Last Updated: June 01, 2026
 *
 * HOW TO UPDATE:
 *   - Append new entries at the bottom with a new id (YYYYMMDD###).
 *   - date: "Month DD, YYYY" or "Upcoming" for unscheduled items.
 *   - dateValue: "YYYY-MM-DD" proper date value for UI filtering.
 *   - source: "Source: CMO Press Release" | "Source: The News Minute" etc.
 *   - color: hex accent for the left border of the feed card.
 */

export interface FeedItem {
  id: number;       // YYYYMMDD### — sort key
  date: string;     // "May 10, 2026" | "Upcoming"
  dateValue: string; // "YYYY-MM-DD"
  text: string;
  source: string;
  color: string;    // CSS hex
  highlight?: boolean; // true for major company / foreign investor meetings with CM
  link?: string;
}

export const newsFeed: FeedItem[] = [
  { id: 20260510001, date: "May 10, 2026", dateValue: "2026-05-10", text: "CM Vijay sworn in as 22nd Chief Minister at Nehru Indoor Stadium, Chennai. 9 cabinet ministers also administered oath.", source: "Source: Official CMO Release", color: "#FF6B00" },
  { id: 20260510002, date: "May 10, 2026", dateValue: "2026-05-10", text: "Vijay signs first 3 government orders immediately post-oath — electricity, women safety, anti-narcotics.", source: "Source: The News Minute", color: "#FF6B00" },
  { id: 20260510003, date: "May 10, 2026", dateValue: "2026-05-10", text: "Vijay vacates Tiruchirappalli (East) seat, retains Perambur constituency as CM constituency.", source: "Source: Wikipedia / CMO", color: "#FFB800" },
  { id: 20260510004, date: "May 10, 2026", dateValue: "2026-05-10", text: "Governor Rajendra Arlekar directs new government to prove majority in Assembly by May 13, 2026.", source: "Source: The Federal", color: "#00C9A7" },
  { id: 20260510005, date: "May 10, 2026", dateValue: "2026-05-10", text: 'CM addresses state: "Era of real secular social justice begins. You can trust Vijay 100%.\" Promises transparency and minority protection.', source: "Source: The News Minute", color: "#64a8ff" },
  { id: 20260510006, date: "May 13, 2026", dateValue: "2026-05-13", text: "CM Vijay wins Trust Vote in Assembly. Speaker J.C.D. Prabhakar and Deputy Speaker M. Ravishankar elected on May 12.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260515001, date: "May 15, 2026", dateValue: "2026-05-15", text: "The Chairperson and Managing Director of TAFE and the Vice Chairperson called on Hon'ble Chief Minister Vijay at the Secretariat.", source: "Source: CMO Press Release", color: "#FF6B00", highlight: true },
  { id: 20260515002, date: "May 15, 2026", dateValue: "2026-05-15", text: "The Chairman of Confederation of Indian Industry (CII) Southern Region and Team met CM Vijay — investment and industry collaboration discussed.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260515003, date: "May 15, 2026", dateValue: "2026-05-15", text: "The Managing Director of BMW Group called on Hon'ble Chief Minister — potential automotive investment in Tamil Nadu explored.", source: "Source: CMO Press Release", color: "#1A73E8", highlight: true },
  { id: 20260515004, date: "May 15, 2026", dateValue: "2026-05-15", text: "Mr. Jim Aota, Chairman of Yamaha Motor India and Team, called on CM Vijay to discuss manufacturing expansion plans in Tamil Nadu.", source: "Source: CMO Press Release", color: "#FF6B00", highlight: true },
  { id: 20260515005, date: "May 15, 2026", dateValue: "2026-05-15", text: "CM Vijay chaired a high-level Review Meeting on Kuruvai Paddy Cultivation and Water Storage Levels in Major Dams ahead of the agricultural season.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260515006, date: "May 15, 2026", dateValue: "2026-05-15", text: "IAS officers of concerned departments called on CM Vijay to present Tamil Nadu's LEADS 2025 'Exemplar State' Award conferred by the Union Government.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260515007, date: "May 15, 2026", dateValue: "2026-05-15", text: "CM Vijay released a statement opposing the petroleum product price hike by Public Sector Oil Companies, calling for immediate rollback to ease burden on common people.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260516001, date: "May 16, 2026", dateValue: "2026-05-16", text: "Congress warns CM Vijay against inducting rebel AIADMK MLAs into the Tamil Nadu government.", source: "Source: Times of India", color: "#1A73E8" },
  { id: 20260517001, date: "May 17, 2026", dateValue: "2026-05-17", text: "Rajinikanth breaks silence on Vijay becoming TN CM, expressing he was 'extremely shocked' but defends friendship with MK Stalin.", source: "Source: Times of India", color: "#FFB800" },
  { id: 20260518001, date: "May 18, 2026", dateValue: "2026-05-18", text: "The Chairman of Federation of Indian Chambers of Commerce and Industry (FICCI) Tamil Nadu State Council called on Hon'ble Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#00C9A7", highlight: true },
  { id: 20260518002, date: "May 18, 2026", dateValue: "2026-05-18", text: "CM Vijay demands rollback of petrol and diesel price hike.", source: "Source: Mathrubhumi", color: "#FF6B00" },
  { id: 20260518003, date: "May 18, 2026", dateValue: "2026-05-18", text: "CM Vijay recalls Mullivaikkal genocide, reaffirming solidarity for the rights of Tamils across the world.", source: "Source: Times of India", color: "#FFB800" },
  { id: 20260519001, date: "May 19, 2026", dateValue: "2026-05-19", text: "IAS Officer Trainees allotted to Tamil Nadu for the year 2025 called on Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260519002, date: "May 19, 2026", dateValue: "2026-05-19", text: "CM Vijay met with representatives of Differently Abled Persons and rights activists from the transgender community.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260519003, date: "May 19, 2026", dateValue: "2026-05-19", text: "Executive Vice Chairperson and Officials of Apollo Hospitals called on Hon'ble Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#1A73E8", highlight: true },
  { id: 20260519004, date: "May 19, 2026", dateValue: "2026-05-19", text: "Honble Minister for School Education launched State-Level Orientation Training for new textbooks.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260519005, date: "May 19, 2026", dateValue: "2026-05-19", text: "Honble Minister for Public Works and Sports Development chaired a review meeting with sports department officials.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260519006, date: "May 19, 2026", dateValue: "2026-05-19", text: "CM Vijay skipped Keralam chief minister's swearing-in ceremony.", source: "Source: Times of India", color: "#1A73E8" },
  { id: 20260520001, date: "May 20, 2026", dateValue: "2026-05-20", text: "Honble Minister for School Education released SSLC Public Examination Results for March 2026.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260520002, date: "May 20, 2026", dateValue: "2026-05-20", text: "Honble Minister for School Education inaugurated the newly renovated 450-seat auditorium at Anna Centenary Library.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260520003, date: "May 20, 2026", dateValue: "2026-05-20", text: "Chief Minister Vijay flagged off 40 new vehicles for the use of the Directorate of Medical and Rural Health Services.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260520004, date: "May 20, 2026", dateValue: "2026-05-20", text: "Honble Minister for Public Works and Sports Development stated that sportspersons must complete higher education and extended wishes to TN Junior Basketball Teams.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260520005, date: "May 20, 2026", dateValue: "2026-05-20", text: "Chief Minister Vijay paid floral tribute to the portrait of Dravidian Luminary Pandithar Ayothidasar on his 181st birth anniversary.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260520006, date: "May 20, 2026", dateValue: "2026-05-20", text: "Honble Minister for Public Works and Sports Development facilitated direct interaction with sportspersons and sports associations.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260520007, date: "May 20, 2026", dateValue: "2026-05-20", text: "Chief Minister Vijay writes to PM Modi requesting intervention to ensure uninterrupted fertiliser supply to Tamil Nadu amid Strait of Hormuz crisis.", source: "Source: India Today", color: "#FF4757" },
  { id: 20260520008, date: "May 20, 2026", dateValue: "2026-05-20", text: "CM Vijay confirms two Congress MLAs will be inducted into the cabinet, pausing the induction of AIADMK rebels amid pressure from allies.", source: "Source: Times of India", color: "#1A73E8" },
  { id: 20260520009, date: "May 20, 2026", dateValue: "2026-05-20", text: "Representatives of Tamil Nadu Small and Tiny Industries Association (TANSTIA) called on Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260520010, date: "May 20, 2026", dateValue: "2026-05-20", text: "Representatives of Tamil Nadu Cauvery Farmers Association called on Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260520011, date: "May 20, 2026", dateValue: "2026-05-20", text: "Representatives of Textile Industry Associations called on Chief Minister Vijay and discussed Textile Sector Development.", source: "Source: CMO Press Release", color: "#1A73E8" },
  { id: 20260520012, date: "May 20, 2026", dateValue: "2026-05-20", text: "Tamil Nadu State Election Commissioner called on Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260520013, date: "May 20, 2026", dateValue: "2026-05-20", text: "Representatives of ACMA Southern Region called on Chief Minister Vijay and discussed Auto Components Sector Development.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260520014, date: "May 20, 2026", dateValue: "2026-05-20", text: "Chief Minister Vijay chaired a review meeting on granting permission to extract alluvial soil from water bodies for the benefit of farmers.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260520015, date: "May 20, 2026", dateValue: "2026-05-20", text: "Honble Minister for School Education inspected facilities at Anna Centenary Library Complex.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260521001, date: "May 21, 2026", dateValue: "2026-05-21", text: "Tamil Nadu Electricity Board initiated action over alleged irregularities in Green Energy Approvals (Press Release No. 056).", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260521002, date: "May 21, 2026", dateValue: "2026-05-21", text: "State General Secretary and National Secretary of Indian Union Muslim League called on Chief Minister Vijay.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260521003, date: "May 21, 2026", dateValue: "2026-05-21", text: "Chief Minister Vijay photographed with Governor Rajendra Vishwanath Arlekar and all members of the newly expanded Council of Ministers after swearing-in.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260521004, date: "May 21, 2026", dateValue: "2026-05-21", text: "Tamil Nadu creates a dedicated Artificial Intelligence & IT Ministry — R. Kumar (Velachery) sworn in as Minister for AI, Information Technology & Digital Services. TN joins Kerala as one of the first Indian states to grant AI a standalone cabinet-level ministry.", source: "Source: Times of India / Economic Times", color: "#7C3AED" },
  { id: 20260522001, date: "May 22, 2026", dateValue: "2026-05-22", text: "Governor administers Oath of Office and Secrecy to VCK's Vanni Arasu and IUML's A.M. Shahjahan in the presence of CM Vijay, completing the coalition cabinet expansion to 35 ministers.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260522002, date: "May 22, 2026", dateValue: "2026-05-22", text: "Congress returns to Tamil Nadu government after 59 years (since 1967) — S. Rajesh Kumar (Tourism) and P. Viswanathan (Higher Education) represent INC in the Vijay cabinet.", source: "Source: Times of India", color: "#1A73E8" },
  { id: 20260522003, date: "May 22, 2026", dateValue: "2026-05-22", text: "VCK's Vanni Arasu (Tindivanam MLA, Deputy General Secretary) sworn in as Minister for Social Justice, Adi Dravidar Welfare & Hill Tribes — VCK's first cabinet berth in the Vijay government.", source: "Source: ABP Live / CMO Press Release", color: "#FF4757" },
  { id: 20260522004, date: "May 22, 2026", dateValue: "2026-05-22", text: "IUML's A.M. Shahjahan (Papanasam MLA) sworn in as Minister for Minorities Welfare & Wakf Board — IUML joins the TVK-led coalition completing a four-party power-sharing arrangement.", source: "Source: ABP Live / CMO Press Release", color: "#00C9A7" },
  { id: 20260522005, date: "May 22, 2026", dateValue: "2026-05-22", text: "Minister for Public Works and Sports Development chaired consultative meeting with sports association representatives at Nehru Indoor Stadium.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260522006, date: "May 22, 2026", dateValue: "2026-05-22", text: "Minister for Human Resources Management chaired review meeting on department schemes.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260522007, date: "May 22, 2026", dateValue: "2026-05-22", text: "Chairman of Kothari Industrial Corporation and Chairman & Managing Director of MRF Limited called on Chief Minister Vijay separately at the Secretariat.", source: "Source: CMO Press Release", color: "#00C9A7", highlight: true },
  { id: 20260522008, date: "May 22, 2026", dateValue: "2026-05-22", text: "Minister for Forests chaired review meeting on schemes implemented by the Forest Department.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260522009, date: "May 22, 2026", dateValue: "2026-05-22", text: "President of Viduthalai Chiruthaigal Katchi and Member of Parliament called on Chief Minister Vijay at the Secretariat.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260522010, date: "May 22, 2026", dateValue: "2026-05-22", text: "Vijay govt revokes Goondas Act against YouTuber 'Savukku' Shankar — advisory board found no sufficient cause for continued detention. Shankar released immediately and publicly thanked CM Vijay for restoring freedom to media and journalists in Tamil Nadu.", source: "Source: Mathrubhumi / ABP Tamil", color: "#7C3AED" },
  { id: 20260522011, date: "May 22, 2026", dateValue: "2026-05-22", text: "Madras HC issues notice to Election Commission of India over PIL alleging TVK used children for voter influence and cash distribution during the 2026 TN election campaign. Court seeks ECI response.", source: "Source: Mathrubhumi / Zee News", color: "#FF4757" },
  { id: 20260522012, date: "May 22, 2026", dateValue: "2026-05-22", text: "Tamil Thai Vaazhthu row flares again — controversy erupts as Tamil Thai Vaazhthu was placed last in the song sequence at the VCK-IUML cabinet swearing-in ceremony, with critics demanding it be given precedence over Vande Mataram at all official Tamil Nadu government events.", source: "Source: Mathrubhumi / ABP Live", color: "#FFB800" },
  { id: 20260522013, date: "May 22, 2026", dateValue: "2026-05-22", text: "CM Vijay intensifies demand to abolish NEET following the NEET-UG 2026 paper leak — calls it a 'structural flaw' and urges the Union Government to allow medical admissions based on Class 12 marks alone. CBI has arrested 5 persons in connection with the paper leak.", source: "Source: Times of India / Mathrubhumi / The Wire", color: "#FF4757" },
  { id: 20260522014, date: "May 22, 2026", dateValue: "2026-05-22", text: "Malaysian Prime Minister Anwar Ibrahim held a telephone conversation with Chief Minister Vijay to congratulate him, expressing high hopes for stronger cultural and economic ties between Malaysia and Tamil Nadu.", source: "Source: Bernama / CMO Press Release", color: "#00C9A7" },
  { id: 20260523001, date: "May 23, 2026", dateValue: "2026-05-23", text: "Chief Minister Vijay is visiting New Delhi on his first official trip to the national capital since taking office to meet with Prime Minister Narendra Modi, President Droupadi Murmu, Union Home Minister Amit Shah, and Union Finance Minister Nirmala Sitharaman to discuss developmental projects and the release of pending central funds.", source: "Source: ETV Bharat / CMO", color: "#1A73E8" },
  { id: 20260523002, date: "May 23, 2026", dateValue: "2026-05-23", text: "Minister for Public Works and Sports Development Aadhav Arjuna assured that the government will guarantee alternative employment and job security for all TASMAC workers affected by the closure of the 717 liquor shops, leveraging vacancies across other state government departments.", source: "Source: The Hindu / CMO", color: "#00C9A7" },
  { id: 20260523003, date: "May 23, 2026", dateValue: "2026-05-23", text: "TN Police conducts state-wide anti-rowdy crackdown on CM Vijay's orders — 844 rowdies (488 history-sheeters + 356 non-history-sheeters) sent to judicial custody out of 3,246 apprehended over 3 days. 294 NDPS cases registered; 419 drug offenders arrested; 267.756 kg ganja + 2,476 narcotic tablets worth ₹1.43 crore seized across Tamil Nadu.", source: "Source: DGP Press Release / Tamil Oneindia", color: "#FF4757" },
  { id: 20260523004, date: "May 23, 2026", dateValue: "2026-05-23", text: "Transport Minister personally boarded a government bus from Saidapet to Guindy Race Course Bus Stop to experience commuter conditions first-hand and interact with the public, in a direct public-connect initiative.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260523005, date: "May 23, 2026", dateValue: "2026-05-23", text: "CM Vijay posts on social media condemning the brutal sexual assault and killing of a 10-year-old girl in Coimbatore, expressing grief and demanding the strictest action from police against the accused.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260523006, date: "May 23, 2026", dateValue: "2026-05-23", text: "Minister for Prohibition and Excise chairs dedicated meeting on the closure of 717 TASMAC liquor shops, reviewing implementation progress of the TVK government's partial prohibition pledge.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260524001, date: "May 24, 2026", dateValue: "2026-05-24", text: "Tamil Nadu CM Vijay orders daily law and order reviews; DGP holds meetings with district SPs and city commissioners via video conferencing to ensure public safety.", source: "Source: Tamil Oneindia", color: "#FF4757", link: "https://tamil.oneindia.com/news/tamilnadu/tamil-nadu-cm-vijay-orders-daily-law-order-review-dgp-holds-meetings-with-district-sps-802239.html" },
  { id: 20260524002, date: "May 24, 2026", dateValue: "2026-05-24", text: "CM Vijay assures severe punishment against the accused in the Tamil Nadu minor sexual assault and murder case.", source: "Source: Zee News", color: "#FF4757", link: "https://zeenews.india.com/india/tamil-nadu-minor-sexual-assault-murder-case-cm-vijay-assures-severe-punishment-against-accused-3049941.html" },
  { id: 20260524003, date: "May 24, 2026", dateValue: "2026-05-24", text: "CM Vijay personally spoke with the mother of the 10-year-old victim in the Coimbatore case, assuring her that the government will take strict action and ensure severe punishment for the accused.", source: "Source: Times of India", color: "#FF4757", link: "https://timesofindia.indiatimes.com/city/chennai/coimbatore-minor-girl-murder-cm-vijay-orders-fast-track-probe-vows-strict-punishment/articleshow/131276657.cms" },
  { id: 20260525001, date: "May 25, 2026", dateValue: "2026-05-25", text: "Following the tragic Coimbatore incident, the court has ordered swift proceedings, as CM Vijay demands expeditious trials and severe punishment for the accused.", source: "Source: Mathrubhumi / Zee News", color: "#FF4757" },
  { id: 20260525002, date: "May 25, 2026", dateValue: "2026-05-25", text: "Thousands of rowdies have been remanded to judicial custody following the massive state-wide crackdown by Tamil Nadu Police, acting on CM Vijay's directives.", source: "Source: Asianet Newsable / Tamil Oneindia", color: "#FF4757" },
  { id: 20260525003, date: "May 25, 2026", dateValue: "2026-05-25", text: "Tamil Nadu Transport Minister ordered the mandatory installation of Vehicle Location Tracking Devices (VLTDs) in all public vehicles across the state to enhance passenger safety.", source: "Source: ETAuto / Times of India", color: "#00C9A7" },
  { id: 20260525004, date: "May 25, 2026", dateValue: "2026-05-25", text: "CM Vijay amends Tamil Nadu Cinemas (Regulation) Rules, 1957 — all theatres may now screen five shows per day for newly released Tamil films in their first seven days. Five daily shows also permitted on weekends, public holidays, and local festival days without requiring separate government or police approval.", source: "Source: The Statesman / India Today / Moneycontrol", color: "#FFB800" },
  {
    "id": 20260526003,
    "date": "May 26, 2026",
    "dateValue": "2026-05-26",
    "text": "CM Joseph Vijay heads to Delhi for his first official visit as Chief Minister. Scheduled to meet PM Narendra Modi to discuss state funds, welfare schemes, and Cauvery water dispute.",
    "source": "Source: Recent news updates",
    "color": "#FF0000",
    "highlight": true
  },
  {
    "id": 20260526002,
    "date": "May 26, 2026",
    "dateValue": "2026-05-26",
    "text": "Natural Resources Minister T.K. Prabhu orders immediate closure of multiple stone quarries violating rules. Over 40 quarries (including 18 in Tenkasi and 23 in Virudhunagar) temporarily shut down after inspections and drone surveys revealed excess mining and illegal operations.",
    "source": "Source: The New Indian Express, Polimer News",
    "color": "#FF4500",
    "highlight": false
  },
  {
    "id": 20260526001,
    "date": "May 26, 2026",
    "dateValue": "2026-05-26",
    "text": "Minister T.K. Prabhu vows zero tolerance for corruption in the Natural Resources department and promises public accessibility. He initiates a full statewide audit of over 2,000 quarries to curb illegal mining.",
    "source": "Source: The Hindu",
    "color": "#FF4500",
    "highlight": false
  },
  { id: 20260527001, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay arrives in New Delhi for his first official visit as Chief Minister — meets PM Narendra Modi at 4:30 PM and presents a state memorandum covering pending central funds for welfare schemes, infrastructure project clearances, Cauvery water dispute, and request to reject Karnataka's Mekedatu dam DPR. Also scheduled to call on President Droupadi Murmu and meet Congress leadership.", source: "Source: The Print / Hindustan Times / ETV Bharat / CMO", color: "#1A73E8", highlight: true },
  { id: 20260527002, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay writes to PM Modi urging rejection of Karnataka's Detailed Project Report (DPR) for the Mekedatu dam — calls it a 'clear violation' of Supreme Court judgments protecting Tamil Nadu's Cauvery water rights.", source: "Source: New Indian Express / Times of India", color: "#FF4757" },
  { id: 20260527003, date: "May 27, 2026", dateValue: "2026-05-27", text: "4 AIADMK MLAs — K. Maragatham, D. Jayakumar, V. Sathyabama, and Esakki Subaya — formally resign from the Assembly and join TVK. AIADMK's strength falls to 43 seats. EPS petitions Speaker to reject resignations citing pending anti-defection proceedings; DMK alleges horse-trading.", source: "Source: News18 / The Hindu Business Line / ABP Live / CNBCTV18", color: "#FFB800" },
  { id: 20260527004, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay orders swift, stringent police action in sexual assault cases following public outrage over the Coimbatore minor's case — directs DGP to ensure fast-track investigation and prosecution in all such cases across Tamil Nadu.", source: "Source: Rediff News / CMO Press Release", color: "#FF4757" },
  { id: 20260527005, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay announces crop loan waiver up to ₹50,000 for small and marginal farmers who borrowed from cooperative banks between May 2025 and February 2026 — over 14.22 lakh farmers to benefit; state exchequer to absorb ₹2,044 crore.", source: "Source: Deccan Chronicle / Daily Prabhat", color: "#00C9A7" },
  { id: 20260527006, date: "May 27, 2026", dateValue: "2026-05-27", text: "Chief Minister Vijay received at Tamil Nadu House in New Delhi by senior officials and accorded a ceremonial guard of honour ahead of his official meetings with PM Modi, President Murmu, and Union Ministers.", source: "Source: CMO Press Release", color: "#FF6B00", highlight: true },
  { id: 20260527007, date: "May 27, 2026", dateValue: "2026-05-27", text: "Chief Minister Vijay extends greetings to the people of Tamil Nadu on the occasion of Bakrid (Eid al-Adha).", source: "Source: CMO Press Release No. 107", color: "#00C9A7" },
  { id: 20260527008, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for AI, Information Technology and Digital Services R. Kumar inspected operations of the TACTV (Tamil Arasu Cable TV) head control room in Chennai.", source: "Source: CMO Press Release", color: "#7C3AED" },
  { id: 20260527009, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for Rural Development and Water Resources chaired a review meeting on key schemes implemented by the Rural Development and Panchayat Raj Department.", source: "Source: CMO Press Release No. 112", color: "#00C9A7" },
  { id: 20260527010, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for Energy Resources and Law chaired a review meeting on Law department activities.", source: "Source: CMO Press Release No. 111", color: "#FF4757" },
  { id: 20260527011, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for Tourism chaired a review meeting on Tourism Department and Tamil Nadu Tourism Development Corporation (TTDC) activities.", source: "Source: CMO Press Release No. 110", color: "#00C9A7" },
  { id: 20260527012, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for School Education, Tamil Development, Information and Publicity inspected construction works of the Bharat Scouts and Guides Headquarters building in Chennai, and appreciated the talents of students in Cuddalore district.", source: "Source: CMO Press Release No. 109", color: "#FFB800" },
  { id: 20260527013, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for Milk and Dairy Development chaired a review meeting on department activities and schemes.", source: "Source: CMO Press Release No. 108", color: "#FFB800" },
  { id: 20260527014, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for Public Works and Sports Development provided financial assistance to chess player Vaishali to participate in International Chess Tournaments.", source: "Source: CMO Press Release No. 106", color: "#FF4757" },
  { id: 20260527015, date: "May 27, 2026", dateValue: "2026-05-27", text: "Minister for Natural Resources T.K. Prabhu personally inspected quarry sites at Puliyooran village in Aruppukottai taluk, Virudhunagar district, continuing the government's crackdown on illegal mining operations.", source: "Source: CMO Press Release No. 105", color: "#FF4500" },
  { id: 20260527016, date: "May 27, 2026", dateValue: "2026-05-27", text: "In his meeting with PM Modi, CM Vijay urged the Centre to officially clarify that Tamil Thai Vazhthu may be rendered first — before Vande Mataram — at all State government events, resolving a long-standing protocol dispute.", source: "Source: New Indian Express", color: "#FFB800" },
  { id: 20260527017, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay raises plight of Tamil Nadu fishermen with PM Modi — 12 Sri Lanka Navy arrest incidents reported in 2026 alone, with 58 fishermen currently in custody and 266 fishing boats seized. Vijay urged the Centre to press Sri Lanka for their immediate release.", source: "Source: New Indian Express", color: "#FF4757" },
  { id: 20260527018, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay pitches Tamil Nadu as home for two major DRDO defence projects — the Centre for Airborne Systems (CABS) and the Advanced Medium Combat Aircraft (AMCA) Design and Development Centre — during his meeting with PM Modi. Discussions on both facilities have been ongoing for several years.", source: "Source: New Indian Express / Republic World", color: "#1A73E8" },
  { id: 20260527019, date: "May 27, 2026", dateValue: "2026-05-27", text: "CM Vijay directly raises Mekedatu dam issue with PM Modi — calls Karnataka Deputy CM's Bhoomi Pooja announcement for the proposed Cauvery reservoir a violation of the Cauvery Water Disputes Tribunal's final award and the Supreme Court's judgment. Urges Union government not to permit the project without consent of Tamil Nadu, Kerala and Puducherry.", source: "Source: New Indian Express / The Hindu Business Line", color: "#FF4757" },
  { id: 20260528001, date: "May 28, 2026", dateValue: "2026-05-28", text: "CM Vijay concludes his maiden official Delhi visit and returns to Chennai — meetings with PM Modi and FM Nirmala Sitharaman held successfully; planned meeting with Sonia and Rahul Gandhi deferred due to scheduling constraints.", source: "Source: India Today / Deccan Chronicle", color: "#1A73E8" },
  { id: 20260528002, date: "May 28, 2026", dateValue: "2026-05-28", text: "Tamil Nadu issues fresh heatwave advisory as temperatures cross 40°C in multiple districts — Chennai recorded 41.1°C. Government increases health facilities at urban primary health centres; vulnerable groups advised to take precautions and stay indoors during peak hours.", source: "Source: New Indian Express", color: "#FF4757" },
  { id: 20260528003, date: "May 28, 2026", dateValue: "2026-05-28", text: "TN Assembly Speaker J.C.D. Prabhakar reviews formal representations from both AIADMK factions following their May 27 truce — EPS and Velumani camps have withdrawn disqualification petitions against each other&apos;s MLAs and declared party unity restored. Speaker&apos;s official decision awaited.", source: "Source: The Hindu / Newspointapp", color: "#FFB800" },
  { id: 20260528004, date: "May 28, 2026", dateValue: "2026-05-28", text: "On World Hunger Day (May 28), CM Vijay orders TVK district secretaries and legislators to distribute free, high-quality meals to at least 3,000 underprivileged people in each of Tamil Nadu's 234 assembly constituencies — over 7 lakh meals served statewide under the pledge that no one in TN goes to sleep hungry.", source: "Source: Athirvu News / ABP Tamil", color: "#00C9A7" },
  { id: 20260529001, date: "May 29, 2026", dateValue: "2026-05-29", text: "Chief Minister Vijay met with top executives from Mahindra & Mahindra and Saint-Gobain India at the Secretariat to discuss industrial expansion and new investment opportunities in Tamil Nadu.", source: "Source: CMO Press Release", color: "#00C9A7", highlight: true },
  { id: 20260529002, date: "May 29, 2026", dateValue: "2026-05-29", text: "Minister for AI and IT R. Kumar chaired a high-level review of the iTNT Hub and Tamil Nadu Virtual Academy, focusing on scaling the state's startup ecosystem and digital education initiatives.", source: "Source: CMO Press Release", color: "#7C3AED" },
  { id: 20260529003, date: "May 29, 2026", dateValue: "2026-05-29", text: "Transport Minister announced free bus travel for all school students from the day of school reopening for the 2026-27 academic year.", source: "Source: CMO Press Release", color: "#FFB800" },
  { id: 20260529004, date: "May 29, 2026", dateValue: "2026-05-29", text: "Agriculture Minister addressed the National Agriculture Conference in New Delhi, highlighting Tamil Nadu's strategies for the 2026 Kharif season and water management.", source: "Source: CMO Press Release", color: "#00C9A7" },
  { id: 20260529005, date: "May 29, 2026", dateValue: "2026-05-29", text: "Minister for Natural Resources T.K. Prabhu ordered a statewide crackdown on illegal mining following drone-based surveys revealing violations in multiple districts.", source: "Source: CMO Press Release", color: "#FF4500" },
  { id: 20260530001, date: "May 30, 2026", dateValue: "2026-05-30", text: "Water Resources Department ordered the release of water from Papanasam, Servalar, Manimuthar, and Kanniyakumari district dams for the benefit of farmers during the irrigation season.", source: "Source: CMO Press Release", color: "#FF6B00" },
  { id: 20260530002, date: "May 30, 2026", dateValue: "2026-05-30", text: "Chief Minister Vijay expressed profound grief and extended condolences to actor Ajith Kumar on the passing of his mother, Tmt Mohini Ammaiyar.", source: "Source: CMO Press Release", color: "#FF4757" },
  { id: 20260531001, date: "May 31, 2026", dateValue: "2026-05-31", text: "Chief Minister Vijay scheduled to visit Tiruchirappalli on June 1 for his first public address since assuming office, to thank voters for his election victory.", source: "Source: The Hindu BusinessLine / Times of India", color: "#1A73E8", highlight: true },
  {
    id: 20260601001,
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    text: "CM Vijay paid floral tributes to freedom fighter Anjalai Ammal on her 137th birth anniversary.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20260601002,
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    text: "CM Vijay congratulated Tmt. Venkita Subramani Mohana on her appointment as Supreme Court Judge via social media.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20260601003,
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    text: "Thayumanavar Scheme: Doorstep delivery of PDS commodities announced for June 2nd and 3rd for eligible beneficiaries.",
    source: "Source: TN Government Press Release",
    color: "#00C9A7"
  },
  {
    id: 20260601004,
    date: "June 01, 2026",
    dateValue: "2026-06-01",
    text: "Higher Education Minister announced 3,570 new seats and three new courses in Polytechnic Colleges for the 2026-27 academic year.",
    source: "Source: CMO Press Release",
    color: "#FFB800"
  },
  {
    id: 20260602001,
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    text: "CM Vijay signs MoU with Union Government for Jal Jeevan Mission 2.0; ₹2,177.27 crore allocated for TN water infrastructure.",
    source: "Source: The Hindu / CMO",
    color: "#00C9A7"
  },
  {
    id: 20260602003,
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    text: "Member of Parliament P. Chidambaram and GOC Dakshin Bharat Area called on CM Vijay at the Secretariat.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260602004,
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    text: "Minister Aadhav Arjuna met Union Minister Nitin Gadkari in Delhi to present TN's road infrastructure proposals.",
    source: "Source: CMO Press Release",
    color: "#FF4757"
  },
  {
    id: 20260602005,
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    text: "CM Vijay extended birthday greetings to Isaignani Ilaiyaraaja on his 83rd birthday.",
    source: "Source: Official CMO Statement",
    color: "#00C9A7"
  },
  {
    id: 20260602002,
    date: "June 02, 2026",
    dateValue: "2026-06-02",
    text: "CM Vijay in Tiruchy: 'Graft-free administration is our priority; we will achieve it step by step.' Attacks DMK on corruption.",
    source: "Source: New Indian Express",
    color: "#FF6B00"
  },
  {
    id: 20260603001,
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    text: "103rd Birth Anniversary of Kalaignar: TN Govt pays floral tributes at Marina memorial.",
    source: "Source: CMO Press Release",
    color: "#FFB800"
  },
  {
    id: 20260603002,
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    text: "MD & CEO of Hyundai Motor India called on CM Vijay at the Secretariat — investment and automotive sector growth discussed.",
    source: "Source: CMO Press Release",
    color: "#FF6B00",
    highlight: true
  },
  {
    id: 20260603003,
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    text: "Representatives of Leap Green Energy and Brookfield Asset Management met CM Vijay to discuss renewable energy projects.",
    source: "Source: CMO Press Release",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260603004,
    date: "June 03, 2026",
    dateValue: "2026-06-03",
    text: "CM Vijay met with representatives of industrial bodies (CODISSIA, CDIIC) and real estate associations (CREDAI).",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260604001,
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    text: "CM Vijay greets students on school reopening day (2026–27 academic year) — 'Education is the power that will brighten your future. Nurture lofty dreams, and work hard accordingly.'",
    source: "Source: CMO Press Release No. 166",
    color: "#FFB800"
  },
  {
    id: 20260604002,
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    text: "Chairman and Managing Director of Thiagarajar Mills called on CM Vijay at the Secretariat to discuss the textile sector's growth and opportunities in Tamil Nadu.",
    source: "Source: CMO Press Release",
    color: "#FF6B00",
    highlight: true
  },
  {
    id: 20260604003,
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    text: "Director of IIT and faculty members called on CM Vijay to discuss academic collaboration and research partnerships with the state government.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260604004,
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    text: "Labour Welfare Ministers visited injured workers at Rajalakshmi Medical College Hospital and inspected Hyundai&apos;s Irungattukottai facility in Kanchipuram district.",
    source: "Source: CMO Press Release",
    color: "#00C9A7"
  },
  {
    id: 20260604005,
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    text: "Social Welfare Minister inspects the Chief Minister&apos;s Breakfast Scheme implementation at schools in Aminjikarai and Subbarayan Street, Chennai — quality and reach reviewed.",
    source: "Source: CMO Press Release No. 168",
    color: "#00C9A7"
  },
  {
    id: 20260604006,
    date: "June 04, 2026",
    dateValue: "2026-06-04",
    text: "🏭 MAJOR INVESTMENT: CM Vijay witnesses landmark MoU signing with Larsen &amp; Toubro (L&amp;T) — ₹18,600 crore investment across 3 projects: ₹15,000 cr AI Data Centre (Kancheepuram), ₹2,500 cr Electronics Manufacturing (Coimbatore), ₹1,100 cr Shipyard Expansion (Kattupalli). ~8,200 jobs to be created. First major industrial MoU of the Vijay government.",
    source: "Source: The Hindu / New Indian Express / CMO Press Release No. 167",
    color: "#FF6B00",
    highlight: true
  },
  {
    id: 20260605001,
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    text: "🏛️ FIRST CABINET MEETING: CM Joseph Vijay chairs his first cabinet meeting, releasing the 'Vetri Tamizhagam Vision Document' consisting of 436 specific development projects across 35 departments. Structured into 10 pillars based on the Tirukkural, the document outlines concrete action plans with strict timelines.",
    source: "Source: The Hindu / The News Minute / CMO Press Release",
    color: "#FF6B00",
    highlight: true
  },
  {
    id: 20260605002,
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    text: "💊 DRUG-FREE STATE: Prohibition & Excise Minister K. Vignesh announces the sealing of over 700 shops selling illicit substances illegally as the government intensifies enforcement to eliminate narcotics and banned gutka.",
    source: "Source: CMO Press Release / DT Next",
    color: "#00C9A7"
  },
  {
    id: 20260606001,
    date: "June 06, 2026",
    dateValue: "2026-06-06",
    text: "🤝 POLITICAL REALIGNMENT: Over 300 members and leaders from AIADMK officially join Chief Minister Vijay's party, the Tamilaga Vettri Kazhagam (TVK), extending full support to the ruling coalition.",
    source: "Source: Economic Times / ABP Live",
    color: "#FFB800"
  },
  {
    id: 20260607001,
    date: "June 07, 2026",
    dateValue: "2026-06-07",
    text: "📄 ONLINE DOCUMENT SERVICES: Commercial Taxes & Registration Department launches 'Anywhere Registration' system to enable 24/7 online property deed, mortgage, and Housing Board document registration, eliminating the need for physical sub-registrar office visits.",
    source: "Source: The Hindu BusinessLine / Times of India",
    color: "#1A73E8"
  },
  {
    id: 20260607002,
    date: "June 07, 2026",
    dateValue: "2026-06-07",
    text: "⚽ SPORTS IN SCHOOLS: School Education Department issues G.O. mandating compulsory physical education periods for classes 6 to 12 across all schools, forbidding substitution of PE classes with academic subjects.",
    source: "Source: Mathrubhumi English / Jagran Josh",
    color: "#00C9A7"
  },
  {
    id: 20260607003,
    date: "June 07, 2026",
    dateValue: "2026-06-07",
    text: "🍺 TASMAC REFORM: Prohibition & Excise Department imposes additional levy on liquor and beer manufacturers to raise state revenue and plug financial leakages in the TASMAC retail chain.",
    source: "Source: DT Next / Times of India",
    color: "#FF4757"
  },
  {
    id: 20260607004,
    date: "June 07, 2026",
    dateValue: "2026-06-07",
    text: "📋 GOVERNANCE MONITORING: New guidelines issued for district in-charge Ministers, detailing responsibilities to collaborate closely with collectors and ensure efficient project implementation.",
    source: "Source: DT Next",
    color: "#1A73E8"
  },
  {
    id: 20260609012,
    date: "June 09, 2026",
    dateValue: "2026-06-09",
    text: "🏛️ AIADMK DISQUALIFICATION CASE: Tamil Nadu Assembly Speaker J.C.D. Prabhakar dropped disqualification proceedings against 21 AIADMK MLAs after party general secretary Edappadi K. Palaniswami formally condoned their actions, resolving the defection crisis.",
    source: "Source: The Hindu",
    color: "#FFB800"
  },
  {
    id: 20260610001,
    date: "June 10, 2026",
    dateValue: "2026-06-10",
    text: "🎯 NITI AAYOG SUMMIT: CM Vijay departed for New Delhi on a three-day official visit to attend the NITI Aayog Governing Council meeting and hold critical discussions with national leaders including the President, Home Minister, and Finance Minister.",
    source: "Source: News18 / CMO",
    color: "#1A73E8",
    highlight: true
  },
  {
    id: 20260610002,
    date: "June 10, 2026",
    dateValue: "2026-06-10",
    text: "🤔 OPPOSITION CRITICISM: DMK president M.K. Stalin stated that the TVK-led government is currently in power due to the benevolence of the DMK-led alliance, claiming it relies on opposition cooperation to maintain stability.",
    source: "Source: Economic Times",
    color: "#FF4757"
  },
  {
    id: 20260610003,
    date: "June 10, 2026",
    dateValue: "2026-06-10",
    text: "⚡ POLITICAL SKEPTICISM: DMK chief Stalin claims the TVK government may not survive beyond three months, citing political instability and coalition tensions in the ruling alliance.",
    source: "Source: The New Indian Express",
    color: "#FF4757"
  },
  {
    id: 20260609013,
    date: "June 09, 2026",
    dateValue: "2026-06-09",
    text: "🔄 POLITICAL REALIGNMENT: Over 300 AIADMK members, including former ministers and multiple ex-MLAs, formally joined the Tamilaga Vettri Kazhagam (TVK), significantly strengthening CM Vijay's political position in the Assembly.",
    source: "Source: Economic Times / Times of India",
    color: "#FFB800"
  },
  {
    id: 20260605001,
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    text: "⚠️ GOVERNANCE CONCERNS: Vikatan report reveals that CM Vijay maintains a working style of ignoring coalition allies while being surrounded by a close coterie, raising concerns about inclusive coalition governance.",
    source: "Source: The Commune / Vikatan",
    color: "#FF4757"
  },
  {
    id: 20260605002,
    date: "June 05, 2026",
    dateValue: "2026-06-05",
    text: "🚪 BJP LEADERSHIP CHANGE: K. Annamalai, serving as Tamil Nadu BJP president, resigned from the position amid political developments in the state.",
    source: "Source: India TV News",
    color: "#FFB800"
  },
  {
    id: 20260616001,
    date: "June 16, 2026",
    dateValue: "2026-06-16",
    text: "📄 FINANCIAL WHITE PAPER: Finance Minister N Marie Wilson releases Tamil Nadu Financial White Paper — direct debt nearly ₹10 lakh crore (doubled in 5 years), revenue deficit ₹78,324 crore (record high), total liabilities ₹13.18 lakh crore including off-budget borrowings. 22.8 paise of every rupee earned goes to interest payments. Fulfils CM Vijay's campaign promise.",
    source: "Source: India TV News / The Federal / CMO",
    color: "#FFB800",
    highlight: true
  },
  {
    id: 20260618001,
    date: "June 18, 2026",
    dateValue: "2026-06-18",
    text: "🏛️ 2ND ASSEMBLY SESSION OPENS: Governor Rajendra Arlekar delivers policy address — two-language policy reaffirmed, Social Justice Survey after Union caste enumeration announced, Financial White Paper tabled, river-interlinking projects announced. DMK protesters enter with black badges over law &amp; order concerns.",
    source: "Source: ANI / WebNewsWire / New Kerala",
    color: "#1A73E8"
  },
  {
    id: 20260622001,
    date: "June 22, 2026",
    dateValue: "2026-06-22",
    text: "💍 GOLD RING SCHEME: GO issued for Thaimaaman Thanga Mothira Thittam — every newborn in TN government hospitals receives a 1-gram gold ring. Annual budget: ₹755.83 crore. Effective June 22, 2026; formal launch by CM Vijay on September 15 (Perarignar Anna's birth anniversary). Fulfils TVK's pre-poll promise.",
    source: "Source: The Print / DT Next",
    color: "#FFB800",
    highlight: true
  },
  {
    id: 20260624001,
    date: "June 24, 2026",
    dateValue: "2026-06-24",
    text: "⚡ TNEB MEGA RECRUITMENT: Energy Minister CTR Nirmal Kumar announces 20,449 TNEB vacancies in Assembly — 15,058 new posts (AEs, Technical Assistants, MPFAs across TANTRANSCO: 7,851; TANGEDCO: 3,075; TNGECL: 1,420) + 5,391 pending Gangman appointments from 2021. Notification expected July 2026. CM also distributes AE appointment orders and flags off 300 new state transport buses.",
    source: "Source: NewSX / ProKerala / CMO Press Release",
    color: "#FF6B00",
    highlight: true
  },
  {
    id: 20260625001,
    date: "June 25, 2026",
    dateValue: "2026-06-25",
    text: "⚡ TNEB WHITE PAPER RELEASED: Energy Minister CTR Nirmal Kumar reveals TNEB white paper — power sector debt ₹2,47,130 crore (77.6% of all TN PSU debt). No electricity tariff hike for 2026. Free electricity for farmers continues. Smart meters to be installed in all government buildings.",
    source: "Source: ANI / The News Minute / New Kerala",
    color: "#FF6B00"
  },
  {
    id: 20260625002,
    date: "June 25, 2026",
    dateValue: "2026-06-25",
    text: "CM Vijay writes to PM Modi opposing NLC India Limited divestment, seeking protection of workers' employment and Tamil Nadu's coal supply security.",
    source: "Source: CMO Press Release",
    color: "#FF4757"
  },
  {
    id: 20260626001,
    date: "June 26, 2026",
    dateValue: "2026-06-26",
    text: "International Day Against Drug Abuse: CM Vijay flags off the 'Start Run, Stop Drugs' anti-drug awareness run and awards the Chief Minister's Police Medal 2026 for outstanding work in eradicating drug production and illicit trafficking.",
    source: "Source: CMO Press Release",
    color: "#FF4757"
  },
  {
    id: 20260629001,
    date: "June 29, 2026",
    dateValue: "2026-06-29",
    text: "CM Vijay chairs the two-day conference of District Collectors, Police Officers and Forest Officers (June 29-30). Awards presented for Best District Collector, Best Commissioner of Police, excellence in all 20 health indicators, crime control, and Green Awards for environmental protection.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260701001,
    date: "July 1, 2026",
    dateValue: "2026-07-01",
    text: "CM Vijay writes to PM Modi raising concerns over the Centre's new Viksit Bharat - Guarantee for Rozgar and Ajeevika Mission (Gramin) scheme, effective July 1 — warns its revised funding pattern would impose an additional burden of over ₹5,000 crore on Tamil Nadu.",
    source: "Source: The South First / CMO D.O. Letter",
    color: "#FF4757"
  },
  {
    id: 20260707001,
    date: "July 7, 2026",
    dateValue: "2026-07-07",
    text: "Hitachi Energy signs ₹1,000 crore MoU with Tamil Nadu in CM Vijay's presence — expansion of its Global Technology and Innovation Centre at Porur and manufacturing facility at Chengalpattu for semiconductor-based HVDC conversion equipment; about 1,000 high-skilled technology jobs over 3-5 years.",
    source: "Source: The Print / Deccan Herald",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260709001,
    date: "July 9, 2026",
    dateValue: "2026-07-09",
    text: "Vikram Solar signs MoU for a ₹15,037 crore Battery Energy Storage Systems (BESS) manufacturing facility at SIPCOT Gangaikondan, Tirunelveli — around 2,670 jobs, one of TN's largest advanced energy-storage investments. TNEB Ltd also signs MoU with IIT Madras for adoption of advanced technologies.",
    source: "Source: SolarQuarter / Energetica India",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260710001,
    date: "July 10, 2026",
    dateValue: "2026-07-10",
    text: "CM Vijay makes his first visit to Karur since the September 27 crowd crush — hands over compassionate appointment orders to 31 legal heirs of the victims and lays the foundation stone for Evervan Kothari Footwear's ₹850 crore phase II non-leather footwear plant (Adidas) at Manavasi, expected to employ about 6,750 people.",
    source: "Source: Business Today / The South First",
    color: "#FF6B00",
    highlight: true
  },
  {
    id: 20260713001,
    date: "July 13, 2026",
    dateValue: "2026-07-13",
    text: "TVK government to give final approval to key budget proposals at a Cabinet meeting chaired by CM Vijay on July 16; the first full Budget 2026-27 is expected to be presented in the Assembly in the first week of August. Pre-budget consultations with sector representatives held July 14.",
    source: "Source: New Kerala / ProKerala",
    color: "#FFB800"
  },
  {
    id: 20260714001,
    date: "July 14, 2026",
    dateValue: "2026-07-14",
    text: "CM Vijay launches the Nalam TN digital health platform with the NalamAI WhatsApp chatbot for OP booking, lab reports and prescriptions — unveils ₹139 crore healthcare projects and distributes appointment orders to 2,144 healthcare personnel.",
    source: "Source: ETV Bharat / News Today",
    color: "#00C9A7"
  },
  {
    id: 20260715001,
    date: "July 15, 2026",
    dateValue: "2026-07-15",
    text: "Kerala Home Minister calls on CM Vijay in Chennai — Tamil Nadu and Kerala hold discussions on joint measures to prevent inter-state drug trafficking. CM also pays floral tributes to Perunthalaivar Kamarajar on his 124th birth anniversary.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260716001,
    date: "July 16, 2026",
    dateValue: "2026-07-16",
    text: "CM Vijay chairs the second Cabinet meeting to finalize Budget 2026-27 proposals — warns ministers against corruption and publicity-seeking 'reel' gimmicks. Separately, Greater Chennai Corporation suspends six officials over bribery and tender-fraud allegations.",
    source: "Source: The Week / Prokerala",
    color: "#FF4757"
  },
  {
    id: 20260720001,
    date: "July 20, 2026",
    dateValue: "2026-07-20",
    text: "Ford Motor Company delegation, led by VP Mathew Godlewski, meets CM Vijay — confirms it will resume engine production at its idle Maraimalainagar plant (dormant since 2021) with a ₹3,250 crore investment, creating about 600 jobs.",
    source: "Source: NewsToday / ETV Bharat",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260730001,
    date: "July 30, 2026",
    dateValue: "2026-07-30",
    text: "CM Vijay witnesses four global MoU signings via Guidance Tamil Nadu: Chubb (Swiss insurer, first India GCC, ~220 jobs), Nordex (German wind-turbine maker, first India GCC, ~1,000 jobs), MotiveLink (South Korean auto-components, ₹300 crore plant at SIPCOT Pillaipakkam, ~1,500 jobs), and the University of Western Australia's first India campus in Velachery, Chennai (₹125 crore).",
    source: "Source: Business Standard / SiliconIndia",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260805001,
    date: "August 5, 2026",
    dateValue: "2026-08-05",
    text: "Finance Minister N. Marie Wilson presents the TVK government's maiden Budget 2026-27 in the Assembly: ₹3,50,766 crore total receipts, ₹4,72,585 crore disbursements, fiscal deficit ₹1,21,819 crore (~3% of GSDP). Key allocations: School Education ₹44,527 cr, Health ₹23,357 cr, Social Welfare ₹9,818 cr. The promised ₹2,500/month women's cash aid, free LPG cylinders and ₹3,000 senior pension are not funded; 'Annanin Seer' (gold + silk saree for women, ₹812 cr) is funded instead. DMK and AIADMK both criticised the budget; Congress (coalition partner) welcomed it.",
    source: "Source: DT Next / ANI / Deccan Chronicle",
    color: "#FFB800",
    highlight: true
  },
  {
    id: 20260806001,
    date: "August 6, 2026",
    dateValue: "2026-08-06",
    text: "Agriculture Minister R. Vinoth presents the Agriculture Budget 2026-27 — includes a ₹5,932 crore cooperative crop loan waiver for 14.43 lakh farmers, short of the manifesto's full waiver pledge.",
    source: "Source: DT Next",
    color: "#FFB800"
  },
  {
    id: 20260810001,
    date: "August 10, 2026",
    dateValue: "2026-08-10",
    text: "CM Vijay moves a Government Resolution, unanimously adopted by the Assembly, making 'Tamil Thai Vazhthu' mandatory as the first item at all government functions, educational institutions and PSUs across Tamil Nadu.",
    source: "Source: Deccan Herald / Business Standard",
    color: "#1A73E8"
  },
  {
    id: 20260811001,
    date: "August 11, 2026",
    dateValue: "2026-08-11",
    text: "Assembly unanimously adopts two resolutions: urging the Centre to abolish NEET for UG medical admissions in favour of Class 12 marks (moved by Health Minister K. Arunraaj), and opposing the proposed Foreign Contribution (Regulation) Amendment Bill, 2026 (moved by Minister Rajmohan).",
    source: "Source: Organiser / The Hans India",
    color: "#1A73E8"
  },
  {
    id: 20260813001,
    date: "August 13, 2026",
    dateValue: "2026-08-13",
    text: "CM Vijay inaugurates the 'Vetri Tamil Nadu Investors Conclave 2026' at ITC Grand Chola, Chennai, marking the government's self-declared 'first 100 days' milestone — announces cumulative investment commitments of ₹1,02,514 crore across 104 MoUs, projected to create 1.21 lakh jobs. Largest sectors: data centres (₹26,417 cr), automobile (₹17,073 cr), renewable energy (₹15,787 cr). Opposition (DMK) and analysts have questioned the figure, alleging many MoUs are pre-existing projects re-announced as new.",
    source: "Source: ANI / The Tribune / ThePrint",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260817001,
    date: "August 17, 2026",
    dateValue: "2026-08-17",
    text: "Day 100 of the government: CM Vijay enhances the cooperative crop-loan waiver under Rule 110 — loans up to ₹75,000 are now fully waived (₹953.06 crore additional cost), taking the total waiver to about ₹6,220 crore for ~13.34 lakh farmers. He also makes 'presenceless' online registration mandatory for first-sale documents of plots and flats, and releases the '100-Day Achievements' souvenir.",
    source: "Source: CMO Press Release / The News Minute",
    color: "#FFB800"
  },
  {
    id: 20260819001,
    date: "August 19, 2026",
    dateValue: "2026-08-19",
    text: "Rule 110 in the Assembly: CM's Comprehensive Health Insurance cover raised from ₹5 lakh to ₹25 lakh a year (a manifesto promise); ₹300 crore, 400-bed super-speciality hospital at Perambur; ₹673.44 crore CM's Cancer Care Mission; milk procurement price raised from ₹38 to ₹41 per litre for 3.16 lakh+ producers; vehicles and allowances for MLAs.",
    source: "Source: CMO Press Release / DT Next",
    color: "#1A73E8"
  },
  {
    id: 20260820001,
    date: "August 20, 2026",
    dateValue: "2026-08-20",
    text: "CM Vijay hosts the 31st Southern Zonal Council meeting at Mahabalipuram, chaired by Union Home Minister Amit Shah, with the Chief Ministers of Andhra Pradesh, Karnataka and Kerala, Telangana's Deputy CM and the Lt. Governors of Puducherry and Andaman & Nicobar.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20260824001,
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    text: "Rule 110: 'Annapoorani Super Six' — cost of 3 LPG cylinders a year reimbursed to women family heads' bank accounts, for ~1.30 crore families with annual income up to ₹2.5 lakh, from Pongal 2027 (~₹4,000 crore/yr; the manifesto pledged 6). Also 'Vettri Payanam': women's free bus travel extended to Express, LSS, Deluxe and mofussil government buses from October 2 (~₹6,000 crore/yr).",
    source: "Source: CMO Press Release / DT Next",
    color: "#FF6B00"
  },
  {
    id: 20260824002,
    date: "August 24, 2026",
    dateValue: "2026-08-24",
    text: "CM Vijay withdraws the Parandur greenfield airport project opposed by villagers of the 12 affected villages; alternative sites avoiding farmland and homes will be studied, and a new Terminal-5 (20 million passengers/yr) is planned at Chennai airport with AAI. Parandur protest committee members and farmers thank the CM the next day.",
    source: "Source: CMO Press Release / DT Next",
    color: "#00C9A7"
  },
  {
    id: 20260831001,
    date: "August 31, 2026",
    dateValue: "2026-08-31",
    text: "Rule 110: ₹33,066 crore Transmission Improvement Scheme (196 new substations, 15,000 km of lines); ₹20,800 crore, 1,600 MW supercritical thermal plant at Thoothukudi under PPP; ₹175 crore SIPCOT Semiconductor & Electronics Park at Mathuramangalam, Kancheepuram (~₹2,000 crore investment and ~5,000 jobs expected); ₹400 crore Coimbatore FinTech Hub.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260902001,
    date: "September 2, 2026",
    dateValue: "2026-09-02",
    text: "Rule 110: ₹4,800 crore drinking-water package including a 400 MLD desalination plant at Minjur and 24-hour supply in Avadi; cases against farmers and teachers over peaceful protests (May 2021 – April 2026) to be withdrawn; driving licences and vehicle RCs made digitally downloadable.",
    source: "Source: CMO Press Release / Open Magazine",
    color: "#1A73E8"
  },
  {
    id: 20260903001,
    date: "September 3, 2026",
    dateValue: "2026-09-03",
    text: "CM Vijay moves a Government Resolution urging the Union Government to recognise Tamil as the primary court language of the Madras High Court. Under Rule 110 he also announces a world-class 'Tamil Nadu Olympic City' in Chennai, a 'Motor Sports City', and a new Legislative Assembly–Secretariat complex.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20260908001,
    date: "September 8, 2026",
    dateValue: "2026-09-08",
    text: "Budget Session adjourned sine die after 21 sittings (Aug 5 – Sep 8): 13 Bills taken up, including the Private Universities (Amendment) Bill passed on the final day despite objections from the CPI(M), CPI and PMK; CM Vijay made 17 Rule 110 statements. On the last day DMK MLAs were evicted by marshals after the Speaker refused to expunge the CM's remarks.",
    source: "Source: Deccan Chronicle / PTI / NewsToday",
    color: "#1A73E8"
  },
  {
    id: 20260914001,
    date: "September 14, 2026",
    dateValue: "2026-09-14",
    text: "CM Vijay's UK investment visit: in London, MoUs and an LoI worth over ₹15,300 crore and 10,000+ jobs are signed via Guidance Tamil Nadu — Samvardhana Motherson (~₹11,000 crore, ~7,000 jobs), Wilson Power Solutions (₹300 crore, Tiruvallur), Sigma Technology and EY GCCs, and a ₹3,000 crore LoI from a European auto-components maker. Ashok Leyland's Dheeraj Hinduja and Finolex's Prakash Chhabria also call on the CM.",
    source: "Source: CMO Press Release / National Herald",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260918001,
    date: "September 18, 2026",
    dateValue: "2026-09-18",
    text: "Walgreens India signs an MoU in CM Vijay's presence for its first Global Capability Centre in India, at DLF Downtown Taramani on Chennai's OMR GCC corridor — 250 high-value jobs in year one, with expansion planned.",
    source: "Source: CMO Press Release",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260921001,
    date: "September 21, 2026",
    dateValue: "2026-09-21",
    text: "Starbucks signs an MoU with Guidance Tamil Nadu in CM Vijay's presence to set up its first Global Capability Centre in India, in Chennai, employing 800 tech professionals.",
    source: "Source: CMO Press Release",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20260922001,
    date: "September 22, 2026",
    dateValue: "2026-09-22",
    text: "CM Vijay extends the Perunthalaivar Kamarajar Breakfast Scheme to classes 6–8 at Thiruvanmiyur — adding ~15.30 lakh students in 7,537 government and aided schools (₹217.63 crore this year); the scheme now covers ~34.64 lakh students of classes 1–8 in 44,984 schools.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20260928001,
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    text: "CM Vijay launches the Thaimaman Thanga Mothiram scheme at Government Rajaji Hospital, Madurai — a 1-gram gold ring for every baby born in a government hospital since June 22, 2026 (~1.07 lakh babies so far, ~4.41 lakh a year; ₹755.83 crore allocated).",
    source: "Source: CMO Press Release",
    color: "#FFB800"
  },
  {
    id: 20260928002,
    date: "September 28, 2026",
    dateValue: "2026-09-28",
    text: "Madras High Court rejects DMK's K.R. Periakaruppan's election petition and upholds TVK MLA Seenivasa Sethupathi's one-vote win in Tiruppattur (83,375 vs 83,374). The Supreme Court admits his appeal on November 6 and orders the election records preserved.",
    source: "Source: The News Minute / LiveLaw",
    color: "#1A73E8"
  },
  {
    id: 20261002001,
    date: "October 2, 2026",
    dateValue: "2026-10-02",
    text: "'Vettri Payanam' launched on Gandhi Jayanti — CM Vijay rides an MTC bus to kick off expanded free travel for women on about 12,690 government buses, including Express, Deluxe and mofussil services.",
    source: "Source: DT Next",
    color: "#FF6B00"
  },
  {
    id: 20261009001,
    date: "October 9, 2026",
    dateValue: "2026-10-09",
    text: "TVK wins both Assembly by-elections held on October 6, with the DMK second in each: P. Sathyabama in Dharapuram (margin 9,471) and K. Maragatham Kumaravel in Madurantakam. Both had resigned as AIADMK MLAs in May to join TVK; TVK's strength rises to 110. The new MLAs call on the CM on October 12.",
    source: "Source: All India Radio / The News Minute",
    color: "#1A73E8"
  },
  {
    id: 20261011001,
    date: "October 11, 2026",
    dateValue: "2026-10-11",
    text: "CM Vijay receives Prime Minister Narendra Modi at Chennai Airport and sees him off after his visit to Chennai.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261012001,
    date: "October 12, 2026",
    dateValue: "2026-10-12",
    text: "Rajendra Vishwanath Arlekar — holding Tamil Nadu as additional charge since March 2026 — is appointed full-time Governor of Tamil Nadu; he formally assumes charge at Lok Bhavan, Chennai on October 15 and meets CM Vijay the same day.",
    source: "Source: DT Next / UNI",
    color: "#64a8ff"
  },
  {
    id: 20261013001,
    date: "October 13, 2026",
    dateValue: "2026-10-13",
    text: "CM Vijay visits Vijayawada for talks with Andhra Pradesh CM N. Chandrababu Naidu on the Godavari–Cauvery link project and the release of additional Krishna water for Chennai. Separately, the Madras High Court upholds the Speaker's acceptance of six AIADMK MLAs' resignations and gives him two months to decide the related disqualification petitions.",
    source: "Source: CMO Press Release / DT Next",
    color: "#1A73E8"
  },
  {
    id: 20261015001,
    date: "October 15, 2026",
    dateValue: "2026-10-15",
    text: "Investment day in Chennai: CM Vijay holds bilateral talks with a Singapore delegation led by Deputy PM Gan Kim Yong, inaugurates CapitaLand Data Centre Chennai 01 at Ambattur, releases the Tamil Nadu Semiconductor Ecosystem Plan (state incentives on top of India Semiconductor Mission support), and meets JSW Group chairman Sajjan Jindal.",
    source: "Source: CMO Press Release",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20261016001,
    date: "October 16, 2026",
    dateValue: "2026-10-16",
    text: "In Coimbatore, CM Vijay inaugurates the ₹301.71 crore 'Periyar Arivulagam' mega library and science centre and 89 completed projects worth ₹408.25 crore, and distributes ₹34.72 crore of welfare assistance to 9,343 beneficiaries.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261026001,
    date: "October 26, 2026",
    dateValue: "2026-10-26",
    text: "Former DMK minister Anbil Mahesh is arrested by Chennai police after the Madras High Court denies him anticipatory bail, in a case over the alleged collection of more than ₹100 crore from private schools.",
    source: "Source: The News Minute",
    color: "#FF4757"
  },
  {
    id: 20261027001,
    date: "October 27, 2026",
    dateValue: "2026-10-27",
    text: "Bonus and ex gratia of up to 20% ordered for Category C and D employees of state PSUs for 2025-26 — ₹367.20 crore for 2,60,497 workers (₹8,400–₹16,800 each).",
    source: "Source: CMO Press Release",
    color: "#FFB800"
  },
  {
    id: 20261031001,
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    text: "Dearness Allowance raised from 60% to 63% with effect from July 1, 2026 for ~16 lakh government employees, teachers and pensioners (₹1,858 crore a year). The government also orders withdrawal of 65 criminal cases against ~1,800 anti-NEET protesters.",
    source: "Source: CMO Press Release",
    color: "#FFB800"
  },
  {
    id: 20261031002,
    date: "October 31, 2026",
    dateValue: "2026-10-31",
    text: "After 17 prisoners escaped Theni District Jail on October 26 (all recaptured), the deputy jailor is suspended and a superintendent transferred; on November 2 the CM constitutes a high-level committee under former DGP J.K. Tripathy to review prison security statewide.",
    source: "Source: CMO Press Release",
    color: "#FF4757"
  },
  {
    id: 20261101001,
    date: "November 1, 2026",
    dateValue: "2026-11-01",
    text: "GOs issued for 26 new POCSO special courts (₹46.59 crore; 52 in total) and 4 new NDPS Act special courts under the Drug-Free Tamil Nadu drive.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261107001,
    date: "November 7, 2026",
    dateValue: "2026-11-07",
    text: "CM Vijay orders implementation of the ₹2,000 crore Vetri Laptop Scheme for first- and second-year students of government and aided colleges, polytechnics and ITIs, and writes to the PM opposing any Union inspection or clearance for Karnataka's Mekedatu dam.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261109001,
    date: "November 9, 2026",
    dateValue: "2026-11-09",
    text: "1,000 new air-conditioned electric buses ordered for Chennai MTC under the gross-cost-contract model, with ₹500 crore for depot infrastructure; ₹17.99 crore approved for vehicle tracking and panic buttons in state transport buses.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261112001,
    date: "November 12, 2026",
    dateValue: "2026-11-12",
    text: "CM Vijay approves 6,157 apartments in 9 TNUHDB project areas across Chennai at ₹1,401.75 crore, replacing dilapidated tenements and adding EWS housing.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261116001,
    date: "November 16, 2026",
    dateValue: "2026-11-16",
    text: "Following the CM's September 2 Rule 110 announcement, 600 cases filed between May 2021 and April 2026 over peaceful protests are withdrawn, discharging over 92,000 farmers and teachers.",
    source: "Source: CMO Press Release",
    color: "#00C9A7"
  },
  {
    id: 20261117001,
    date: "November 17, 2026",
    dateValue: "2026-11-17",
    text: "Guidelines issued for the ₹812 crore 'Annan Seer' scheme for brides: bride's family income up to ₹2.5 lakh a year and name on a PDS ration card; applications via e-Sevai centres from 60 days before the wedding.",
    source: "Source: CMO Press Release",
    color: "#FFB800"
  },
  {
    id: 20261119001,
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    text: "Renault Group CEO François Provost and delegation call on CM Vijay at the Secretariat; the CM urges Renault to keep increasing its investment in Tamil Nadu.",
    source: "Source: CMO Press Release",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20261119002,
    date: "November 19, 2026",
    dateValue: "2026-11-19",
    text: "TVK MLA V.S. Babu of Kolathur — who defeated M.K. Stalin in May — passes away after illness; the Kolathur seat falls vacant.",
    source: "Source: The News Minute",
    color: "#FFB800"
  },
  {
    id: 20261125001,
    date: "November 25, 2026",
    dateValue: "2026-11-25",
    text: "Second Vetri Tamil Nadu investment conclave: 78 MoUs worth ₹58,214 crore projected to create 65,786 jobs, plus foundation stones for 15 projects (₹7,925 crore) and 6 projects opened. Government's 200-day total: ~₹1.73 lakh crore across 190 MoUs, 1,98,557 jobs projected (MoU commitments, not jobs created).",
    source: "Source: CMO Press Release / DT Next",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20261126001,
    date: "November 26, 2026",
    dateValue: "2026-11-26",
    text: "For the first time, 15 days' paternity leave for male Tamil Nadu government employees — GO issued.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261127001,
    date: "November 27, 2026",
    dateValue: "2026-11-27",
    text: "CM reviews a below-normal North East monsoon: rainfall 20% below normal, deficits in 22 districts, dam storage at 32.9%. Crop-loss enumeration (relief where loss exceeds 33%), minister teams to affected districts and a summer-2027 drinking-water plan ordered.",
    source: "Source: CMO Press Release",
    color: "#FF4757"
  },
  {
    id: 20261128001,
    date: "November 28, 2026",
    dateValue: "2026-11-28",
    text: "Thiruparankundram row: after the Supreme Court issued contempt notices to the Chief Secretary, DGP and HR&CE officials on November 27, the Karthigai Deepam is lit at the hill's Deepathoon pillar under CRPF security; the state had sought a review of the court's order.",
    source: "Source: The Federal / Business Today",
    color: "#FF4757"
  },
  {
    id: 20261130001,
    date: "November 30, 2026",
    dateValue: "2026-11-30",
    text: "Intuitive signs an MoU in CM Vijay's presence for its first India manufacturing facility at SIPCOT Medical Devices Park, Oragadam — over ₹820 crore over five years, initially making da Vinci 5 robotic surgical systems.",
    source: "Source: CMO Press Release",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20261201001,
    date: "December 1, 2026",
    dateValue: "2026-12-01",
    text: "CM Vijay launches the Chief Minister's Elderly Health Insurance Scheme at Tiruchirappalli — cashless treatment for ~38 lakh people aged 70+ with no income ceiling, covering 2,054 procedures at 2,168 hospitals. He also inaugurates 55 projects worth ₹224.65 crore in the city.",
    source: "Source: CMO Press Release",
    color: "#00C9A7"
  },
  {
    id: 20261207001,
    date: "December 7, 2026",
    dateValue: "2026-12-07",
    text: "CM Vijay issues appointment orders to 1,061 people across departments, including 341 surveyors, 142 teachers, 358 compassionate appointees and 15 sportspersons under the 3% sports quota.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261208001,
    date: "December 8, 2026",
    dateValue: "2026-12-08",
    text: "CM Vijay arrives in Norway as a special guest of the Norwegian Nobel Committee for the 2026 Nobel Peace Prize ceremony honouring Tamil Nadu-origin Navanethem Pillay; he visits the Norwegian Parliament (Storting) on December 9.",
    source: "Source: CMO Press Release",
    color: "#64a8ff"
  },
  {
    id: 20261212001,
    date: "December 12, 2026",
    dateValue: "2026-12-12",
    text: "Vetri Veedu housing: unit cost raised to ₹5 lakh per house on the CM's orders, with 70,000 houses targeted this financial year at ₹3,500 crore. A GO amending the scheme rules lets eligible families missed in earlier surveys be included; bribery complaints can be made at police stations or Collectorates.",
    source: "Source: Govt of TN Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261212002,
    date: "December 12, 2026",
    dateValue: "2026-12-12",
    text: "Speaker J.C.D. Prabhakar dismisses AIADMK leader Edappadi K. Palaniswami's petition to disqualify four former AIADMK MLAs — S. Jayakumar, Maragatham Kumaravel, P. Sathyabama and Esakki Subbaiah — who backed the government in the May 13 trust vote and later joined TVK, ruling within the Madras High Court's two-month deadline.",
    source: "Source: UNI / Dynamite News",
    color: "#1A73E8"
  },
  {
    id: 20261215001,
    date: "December 15, 2026",
    dateValue: "2026-12-15",
    text: "Thiruparankundram contempt case: the Supreme Court rejects Tamil Nadu officials' explanations as 'passing the buck', orders their call, WhatsApp and email records to be preserved, and directs the Chief Secretary, DGP and other noticees to appear in person on January 11, 2027.",
    source: "Source: Verdictum / Indian Masterminds",
    color: "#FF4757"
  },
  {
    id: 20261216001,
    date: "December 16, 2026",
    dateValue: "2026-12-16",
    text: "CM Vijay launches 30 more services under the 'SimpleGov' initiative — including 12 SIPCOT NOCs, Legal Metrology and fertiliser licences, clinical-establishment registrations and three pension schemes for destitute widows, deserted and unmarried women — and receives President Droupadi Murmu at Chennai Airport.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261217001,
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    text: "CM Vijay hands over government SUVs to 75 MLAs (of 123 who opted in) for constituency work, implementing his August 19 Rule 110 announcement; all DMK MLAs, the Left parties and two PMK MLAs declined the vehicles.",
    source: "Source: CMO Press Release / The News Minute",
    color: "#1A73E8"
  },
  {
    id: 20261217002,
    date: "December 17, 2026",
    dateValue: "2026-12-17",
    text: "Supreme Court issues notice on the AIADMK whip's appeal against the Madras High Court verdict upholding the Speaker's acceptance of the resignations of six AIADMK MLAs who backed the TVK government; no stay granted.",
    source: "Source: LiveLaw / Bar & Bench",
    color: "#1A73E8"
  },
  {
    id: 20261218001,
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    text: "In the Nilgiris, CM Vijay opens 20 projects worth ₹49.72 crore, lays foundations for 40 worth ₹62.35 crore and gives ₹55.87 crore of aid to 2,760 beneficiaries; at the Irular hamlet of Sundapatti he hands out Vetri Veedu house-construction orders.",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
  {
    id: 20261218002,
    date: "December 18, 2026",
    dateValue: "2026-12-18",
    text: "Madras High Court: a full bench holds that using temple funds to pay HR&CE department staff is a 'colourable exercise' and that the levy of up to 12% lacks legal authority; separately, the first bench issues notice on DMK MLA T.R.B. Rajaa's petition challenging the scrapping of the Parandur airport project, listed for January.",
    source: "Source: DT Next / LiveLaw",
    color: "#FF4757"
  },
  {
    id: 20261219001,
    date: "December 19, 2026",
    dateValue: "2026-12-19",
    text: "CM Vijay inspects the breakthrough of tunnel boring machine 'Peacock' at Boat Club after a 1,898 m drive from Panagal Park on Corridor 4 of Chennai Metro Phase II — the project's 31st TBM breakthrough.",
    source: "Source: CMO Press Release",
    color: "#1A73E8"
  },
  {
    id: 20261221001,
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    text: "Mekedatu: after the National Board for Wildlife standing committee recommended letting Karnataka drill 20 survey boreholes in the Cauvery Wildlife Sanctuary, CM Vijay writes to PM Modi urging its cancellation, citing the Cauvery Tribunal award and the 2018 Supreme Court judgment, and calls an all-party meeting for December 28; the DMK says it will attend.",
    source: "Source: CMO Press Release / DT Next",
    color: "#FF4757"
  },
  {
    id: 20261221002,
    date: "December 21, 2026",
    dateValue: "2026-12-21",
    text: "₹12.34 crore sanctioned to 64 startups: ₹7 crore to 51 under TANSEED's 8th edition (20 women-led, from 17 districts) and ₹5.34 crore to 13 under the Tamil Nadu Space Tech Fund, including Agnikul Cosmos and Hather Rockets.",
    source: "Source: CMO Press Release",
    color: "#00C9A7"
  },
  {
    id: 20261222001,
    date: "December 22, 2026",
    dateValue: "2026-12-22",
    text: "DVAC registers a ₹10.19 crore disproportionate-assets case against former DMK minister R. Sakkarapani and his wife, with searches at 26 locations; M.K. Stalin calls it political vendetta.",
    source: "Source: DT Next",
    color: "#FF4757"
  },
  {
    id: 20261223001,
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    text: "Government declares 24 districts drought-affected after a weak North East monsoon (rainfall 24% below normal) and releases ₹1,000 crore as first-phase relief for drinking water, fodder, water-body restoration, crop-loss relief and loan conversion. A summer plan adds 1,008 MLD of drinking water a day; a ministers' committee is inspecting crops in the Delta and southern districts.",
    source: "Source: CMO Press Release",
    color: "#FF4757"
  },
  {
    id: 20261223002,
    date: "December 23, 2026",
    dateValue: "2026-12-23",
    text: "FIDE's Viswanathan Anand calls on CM Vijay: Chennai will host the opening leg of the Total Chess World Championship Tour, created by Norway Chess, in March 2027 and for its first three years (2027–2029).",
    source: "Source: CMO Press Release",
    color: "#64a8ff"
  },
  {
    id: 20261224001,
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    text: "Fourth Cabinet meeting approves 17 industrial projects worth ₹97,060.13 crore creating 40,335 jobs, with ₹54,783.64 crore of incentives, across Coimbatore, Krishnagiri, Chennai, Kancheepuram, Tiruvallur, Tirunelveli, Salem and backward districts. MoUs signed since May now total ₹1,73,851.91 crore and 1,99,024 projected jobs. The Cabinet also ratifies the cancellation of the Parandur airport project.",
    source: "Source: CMO Press Release / The Federal",
    color: "#00C9A7",
    highlight: true
  },
  {
    id: 20261224002,
    date: "December 24, 2026",
    dateValue: "2026-12-24",
    text: "₹476.43 crore sanctioned to settle 3,448 pending motor-accident compensation cases of the state transport corporations; CM Vijay also opens ₹167.14 crore hostels for Madras Medical College postgraduates (614 students) and Government Dental College students (376).",
    source: "Source: CMO Press Release",
    color: "#FF6B00"
  },
];
