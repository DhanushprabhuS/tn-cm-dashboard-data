/**
 * assemblyCalendar.ts — Upcoming Assembly calendar & legislative milestones.
 *
 * HOW TO UPDATE:
 *   - Append new entries at the bottom with a new id (YYYYMMDD###).
 *   - date: descriptive expected date string e.g. "Expected: June–July 2026"
 *   - borderColor: optional CSS color for the card border accent (default omit).
 *     Use "rgba(255,71,87,0.2)" for urgent/legal items (red tint).
 */

export interface CalendarItem {
  id: number;          // YYYYMMDD### — earliest expected date
  icon: string;
  date: string;        // Display string e.g. "Expected: June–July 2026"
  title: string;
  desc: string;
  borderColor?: string; // Optional border override e.g. "rgba(255,71,87,0.2)"
}

export const assemblyCalendar: CalendarItem[] = [
  {
    id: 20260510005,
    icon: "📄",
    date: "Published: June 16, 2026",
    title: "Financial White Paper — Published",
    desc: "Finance Minister N Marie Wilson tabled the Financial White Paper on June 16, 2026 — exposing ₹10 lakh crore direct debt, ₹78,324 crore revenue deficit, and ₹13.18 lakh crore total liabilities (incl. off-budget) inherited from the DMK government.",
  },
  {
    id: 20260800001,
    icon: "🏥",
    date: "Announced: Aug 19, 2026 · Rollout pending",
    title: "₹25 Lakh Health Insurance — Rollout Pending",
    desc: "CM Vijay announced under Rule 110 on August 19, 2026 that the CM's Comprehensive Health Insurance cover rises from ₹5 lakh to ₹25 lakh a year. Per the October 2026 insurer tender, the insurer covers up to ₹5 lakh and a state corpus fund pays the rest. Being implemented through the scheme — no separate bill introduced; rollout date not announced as of December 12, 2026.",
  },
  {
    id: 20260513002,
    icon: "⚖️",
    date: "Watch: Supreme Court appeal",
    title: "Tiruppattur Constituency Case",
    desc: "The Supreme Court stayed the Madras HC restraint on TVK MLA Seenivasa Sethupathi on May 13, 2026. On September 28 the High Court rejected DMK's K.R. Periakaruppan's election petition, upholding the one-vote win (83,375 vs 83,374); on November 6 the Supreme Court admitted his appeal and ordered the election records preserved. Pending.",
    borderColor: "rgba(255,71,87,0.2)",
  },
  {
    id: 20260623001,
    icon: "✅",
    date: "Closed: June 23, 2026",
    title: "First Session Closed — 13 Days, 13 Bills",
    desc: "The First Session of the 17th Tamil Nadu Legislative Assembly concluded on June 23, 2026 after 13 sitting days (May 11 – June 23). Key milestones: Trust Vote passed (Day 3), unanimous Mekedatu resolution (June 19), CM Vijay's maiden full floor speech (June 23). 13 bills introduced · 629 questions listed · 245 papers laid · 228 members participated.",
  },
  {
    id: 20261119001,
    icon: "🗳️",
    date: "Due: by May 2027",
    title: "Kolathur By-election",
    desc: "Kolathur fell vacant when TVK MLA V.S. Babu — who defeated M.K. Stalin in May 2026 — died on November 19, 2026. A by-election must be held within six months; no schedule announced as of December 25, 2026.",
  },
  {
    id: 20270101001,
    icon: "🏛️",
    date: "Expected: January 2027",
    title: "Next Assembly Session — Governor's Address",
    desc: "No sitting since the Budget Session was adjourned sine die on September 8, 2026. The Cabinet reportedly discussed a January 2027 session opening with the Governor's address at its December 24 meeting; it is expected to take up ratification of the 132nd Constitutional Amendment (delimitation). Dates not notified as of December 25; the House must be convened by March 2027.",
  },
  {
    id: 20261228001,
    icon: "💧",
    date: "December 28, 2026 · 11 AM, Kalaivanar Arangam",
    title: "All-Party Meeting on Mekedatu",
    desc: "CM Vijay will chair a meeting of all legislature parties on Karnataka's Mekedatu dam after the National Board for Wildlife recommended allowing Karnataka to conduct borehole surveys at the site. Tamil Nadu has asked the PM to have the clearance cancelled; the DMK has said it will attend. Traders' associations have called a statewide bandh on December 29 over Mekedatu and Andhra Pradesh's Palar check dams.",
  },
  {
    id: 20270111001,
    icon: "⚖️",
    date: "Watch: Supreme Court — January 11, 2027, 2 PM",
    title: "Thiruparankundram Contempt Hearing",
    desc: "The Supreme Court ordered the Chief Secretary, DGP and other noticed officials to appear in person over the Karthigai Deepam lighting at Thiruparankundram's Deepathoon pillar, after rejecting their explanations on December 15, 2026. No contempt finding yet.",
    borderColor: "rgba(255,71,87,0.2)",
  },
];
