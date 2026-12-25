/**
 * manifesto.ts — TVK Manifesto Promise Tracker.
 *
 * HOW TO UPDATE:
 *   - When a promise is implemented, update:
 *       status: "✅ Implemented — [Month DD]"
 *       progress: "100%"
 *       color: "var(--saffron)"
 *   - progress: CSS percentage string e.g. "5%" | "50%" | "100%"
 *   - color: "var(--saffron)" for implemented, "var(--gold)" for pending
 */

export interface ManifestoPromise {
  id: number;       // YYYYMMDD### — date promise was made / confirmed
  icon: string;
  title: string;
  amount: string;
  status: string;   // "✅ Implemented — May 10" | "⏳ Pending implementation"
  progress: string; // CSS % e.g. "100%" | "5%"
  color: string;    // "var(--saffron)" | "var(--gold)"
}

export const manifesto: ManifestoPromise[] = [
  { id: 20260510001, icon: "⚡",  title: "Free Electricity",       amount: "200 Units",    status: "✅ Implemented — May 10",       progress: "100%", color: "var(--saffron)" },
  { id: 20260510002, icon: "👮‍♀️", title: "Women Safety Force",    amount: "Singa Pen",    status: "✅ Established — May 10",       progress: "100%", color: "var(--saffron)" },
  { id: 20260510003, icon: "💰",  title: "Women Monthly Aid",      amount: "₹2,500/mo",    status: "⏳ Pending — women still receive ₹1,000/mo as of Dec 25; no GO or date for the ₹2,500 hike", progress: "5%",   color: "var(--gold)"    },
  { id: 20260510004, icon: "🍳",  title: "Free LPG Cylinders",     amount: "6 / Year",     status: "⏳ Announced Aug 24 — 'Annapoorani Super Six': 3 free cylinders/yr for ~1.3 cr families from Pongal 2027 (manifesto: 6); GO not issued as of Dec 25", progress: "30%",   color: "var(--gold)"    },
  { id: 20260510005, icon: "💼",  title: "Government Jobs",        amount: "5 Lakh",       status: "⏳ In Progress — TNPSC Group 4 (6,574 posts) notified Oct; 8,000 field-assistant posts approved; 1,061 appointments Dec 7; no cumulative total published", progress: "12%",   color: "var(--gold)"    },
  { id: 20260510006, icon: "🏥",  title: "Family Health Insurance",amount: "₹25 Lakh",     status: "⏳ Announced Aug 19 — CM health insurance cover ₹5L → ₹25L; insurer tender issued Oct, rollout pending", progress: "40%",   color: "var(--gold)"    },
  { id: 20260510007, icon: "🎓",  title: "Education Dropout Aid",  amount: "₹15,000/yr",   status: "⏳ Pending implementation",     progress: "5%",   color: "var(--gold)"    },
  { id: 20260510008, icon: "👴",  title: "Senior Citizen Pension", amount: "₹3,000/mo",    status: "⏳ Pending — not included in Budget 2026-27 (Aug 5)", progress: "5%",   color: "var(--gold)"    },
  { id: 20260510009, icon: "🌾",  title: "Crop Loan Waiver",       amount: "Small Farmers", status: "⏳ Enhanced Aug 17 — loans up to ₹75,000 fully waived; total ~₹6,220 cr for ~13.34L farmers",            progress: "80%",   color: "var(--gold)"    },
  { id: 20260521001, icon: "🤖",  title: "AI & IT Department",     amount: "Dedicated Ministry", status: "✅ Established — May 21",   progress: "100%", color: "var(--saffron)" },
  { id: 20260604001, icon: "🏦",  title: "TNSIA — Strategic Investment Authority", amount: "Rs. 50,000 Crore", status: "⏳ Proposal only — no Authority Act passed as of Dec 25 (separate TN Investment Promotion Commission set up Nov 3)", progress: "20%", color: "var(--gold)" },
  { id: 20260604002, icon: "💼",  title: "10 Lakh New Jobs in 5 Years", amount: "10 Lakh Jobs",  status: "⏳ In Progress — MoUs since May: ₹1,73,852 cr, 1,99,024 jobs projected; Cabinet cleared 17 projects worth ₹97,060 cr (Dec 24)",  progress: "20%",  color: "var(--gold)" },
  { id: 20260607001, icon: "📋",  title: "Anywhere Registration System", amount: "24/7 Online", status: "✅ Implemented — Jun 07", progress: "100%", color: "var(--saffron)" },
  { id: 20260608001, icon: "💧",  title: "24x7 Drinking Water Supply", amount: "5-Year Plan", status: "⏳ In Progress — Sep 2: ₹4,800 cr water package incl. 400 MLD Minjur desalination plant, 24-hr supply in Avadi", progress: "20%", color: "var(--gold)" },
  { id: 20260616001, icon: "📄",  title: "State Financial White Paper", amount: "Published",    status: "✅ Published — Jun 16",                          progress: "100%", color: "var(--saffron)" },
  { id: 20260622001, icon: "💍",  title: "Thaimaaman Gold Ring for Newborns", amount: "1g Gold Ring", status: "✅ Launched — Sep 28",                   progress: "100%", color: "var(--saffron)" },
];
