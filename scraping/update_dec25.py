"""
update_dec25.py — Dec 12 - Dec 25, 2026 update for the non-press-release domains, written
to BOTH Firestore and the .ts files from one definition (same approach and writers as
update_dec12.py). Press releases for the same window: sync_press_releases.py
--results results_dec12_dec25.json --summaries summaries_dec12_dec25.json.

Also fixes assemblyLog titles: titles are plain text (hand-written ones read
"Speaker & Deputy Speaker Election"), but update_aug13.py / update_dec12.py stored some
with HTML entities (&amp; / &apos;) in the .ts files. Only `highlights` are HTML.

Usage:
  python update_dec25.py --dry-run
  python update_dec25.py

Sources: official tn.gov.in / cms.tn.gov.in releases for Dec 12 - 24, 2026
(results_dec12_dec25.json, summaries_dec12_dec25.json) and the news reports named in
each item's `source` field.
"""

import argparse
import html
import json
import os
import re
import sys

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from update_dec12 import (  # noqa: E402  (shared writers / formatters)
    CRED_PATH, REPO, append_ts, update_ts, fmt_news, fmt_ticker, fmt_scheme, fmt_calendar, human_date,
)

CMO = "Source: CMO Press Release"
GOV = "Source: Govt of TN Press Release"

# ══════════════════════════════════════════════════════════════════════════════
# NEWS FEED
# ══════════════════════════════════════════════════════════════════════════════
NEWS = [
    (20261212001, "2026-12-12", "Vetri Veedu housing: unit cost raised to ₹5 lakh per house on the CM's orders, with 70,000 houses targeted this financial year at ₹3,500 crore. A GO amending the scheme rules lets eligible families missed in earlier surveys be included; bribery complaints can be made at police stations or Collectorates.", GOV, "#FF6B00"),
    (20261212002, "2026-12-12", "Speaker J.C.D. Prabhakar dismisses AIADMK leader Edappadi K. Palaniswami's petition to disqualify four former AIADMK MLAs — S. Jayakumar, Maragatham Kumaravel, P. Sathyabama and Esakki Subbaiah — who backed the government in the May 13 trust vote and later joined TVK, ruling within the Madras High Court's two-month deadline.", "Source: UNI / Dynamite News", "#1A73E8"),
    (20261215001, "2026-12-15", "Thiruparankundram contempt case: the Supreme Court rejects Tamil Nadu officials' explanations as 'passing the buck', orders their call, WhatsApp and email records to be preserved, and directs the Chief Secretary, DGP and other noticees to appear in person on January 11, 2027.", "Source: Verdictum / Indian Masterminds", "#FF4757"),
    (20261216001, "2026-12-16", "CM Vijay launches 30 more services under the 'SimpleGov' initiative — including 12 SIPCOT NOCs, Legal Metrology and fertiliser licences, clinical-establishment registrations and three pension schemes for destitute widows, deserted and unmarried women — and receives President Droupadi Murmu at Chennai Airport.", CMO, "#FF6B00"),
    (20261217001, "2026-12-17", "CM Vijay hands over government SUVs to 75 MLAs (of 123 who opted in) for constituency work, implementing his August 19 Rule 110 announcement; all DMK MLAs, the Left parties and two PMK MLAs declined the vehicles.", f"{CMO} / The News Minute", "#1A73E8"),
    (20261217002, "2026-12-17", "Supreme Court issues notice on the AIADMK whip's appeal against the Madras High Court verdict upholding the Speaker's acceptance of the resignations of six AIADMK MLAs who backed the TVK government; no stay granted.", "Source: LiveLaw / Bar & Bench", "#1A73E8"),
    (20261218001, "2026-12-18", "In the Nilgiris, CM Vijay opens 20 projects worth ₹49.72 crore, lays foundations for 40 worth ₹62.35 crore and gives ₹55.87 crore of aid to 2,760 beneficiaries; at the Irular hamlet of Sundapatti he hands out Vetri Veedu house-construction orders.", CMO, "#FF6B00"),
    (20261218002, "2026-12-18", "Madras High Court: a full bench holds that using temple funds to pay HR&CE department staff is a 'colourable exercise' and that the levy of up to 12% lacks legal authority; separately, the first bench issues notice on DMK MLA T.R.B. Rajaa's petition challenging the scrapping of the Parandur airport project, listed for January.", "Source: DT Next / LiveLaw", "#FF4757"),
    (20261219001, "2026-12-19", "CM Vijay inspects the breakthrough of tunnel boring machine 'Peacock' at Boat Club after a 1,898 m drive from Panagal Park on Corridor 4 of Chennai Metro Phase II — the project's 31st TBM breakthrough.", CMO, "#1A73E8"),
    (20261221001, "2026-12-21", "Mekedatu: after the National Board for Wildlife standing committee recommended letting Karnataka drill 20 survey boreholes in the Cauvery Wildlife Sanctuary, CM Vijay writes to PM Modi urging its cancellation, citing the Cauvery Tribunal award and the 2018 Supreme Court judgment, and calls an all-party meeting for December 28; the DMK says it will attend.", f"{CMO} / DT Next", "#FF4757"),
    (20261221002, "2026-12-21", "₹12.34 crore sanctioned to 64 startups: ₹7 crore to 51 under TANSEED's 8th edition (20 women-led, from 17 districts) and ₹5.34 crore to 13 under the Tamil Nadu Space Tech Fund, including Agnikul Cosmos and Hather Rockets.", CMO, "#00C9A7"),
    (20261222001, "2026-12-22", "DVAC registers a ₹10.19 crore disproportionate-assets case against former DMK minister R. Sakkarapani and his wife, with searches at 26 locations; M.K. Stalin calls it political vendetta.", "Source: DT Next", "#FF4757"),
    (20261223001, "2026-12-23", "Government declares 24 districts drought-affected after a weak North East monsoon (rainfall 24% below normal) and releases ₹1,000 crore as first-phase relief for drinking water, fodder, water-body restoration, crop-loss relief and loan conversion. A summer plan adds 1,008 MLD of drinking water a day; a ministers' committee is inspecting crops in the Delta and southern districts.", CMO, "#FF4757"),
    (20261223002, "2026-12-23", "FIDE's Viswanathan Anand calls on CM Vijay: Chennai will host the opening leg of the Total Chess World Championship Tour, created by Norway Chess, in March 2027 and for its first three years (2027–2029).", CMO, "#64a8ff"),
    (20261224001, "2026-12-24", "Fourth Cabinet meeting approves 17 industrial projects worth ₹97,060.13 crore creating 40,335 jobs, with ₹54,783.64 crore of incentives, across Coimbatore, Krishnagiri, Chennai, Kancheepuram, Tiruvallur, Tirunelveli, Salem and backward districts. MoUs signed since May now total ₹1,73,851.91 crore and 1,99,024 projected jobs. The Cabinet also ratifies the cancellation of the Parandur airport project.", f"{CMO} / The Federal", "#00C9A7", True),
    (20261224002, "2026-12-24", "₹476.43 crore sanctioned to settle 3,448 pending motor-accident compensation cases of the state transport corporations; CM Vijay also opens ₹167.14 crore hostels for Madras Medical College postgraduates (614 students) and Government Dental College students (376).", CMO, "#FF6B00"),
]

TICKER = [
    (20261212002, "ASSEMBLY", "🏛️", "Speaker rejects AIADMK plea to disqualify 4 ex-AIADMK MLAs who joined TVK"),
    (20261215001, "COURT", "⚖️", "Thiruparankundram contempt: SC orders Chief Secretary & DGP to appear in person on Jan 11"),
    (20261219001, "METRO", "🚇", "Chennai Metro Phase II: TBM 'Peacock' breaks through at Boat Club — 31st tunnel breakthrough"),
    (20261221001, "CAUVERY", "💧", "Mekedatu: CM asks PM to cancel wildlife-board clearance for Karnataka survey; all-party meet Dec 28"),
    (20261223001, "DROUGHT", "🌾", "24 districts declared drought-affected — ₹1,000 cr first-phase relief released"),
    (20261224001, "INVESTMENT", "🏭", "Cabinet clears 17 industrial projects worth ₹97,060 cr, 40,335 jobs"),
]

SCHEMES_NEW = [
    dict(id=20261212001, tag="ORDER · DEC 12", name="🏠 Vetri Veedu — ₹5 Lakh Rural Housing",
         status="ACTIVE", statusClass="",
         desc="Unit cost under the Vetri Veedu housing scheme raised to ₹5 lakh per house on the Chief Minister's orders, with a target of 70,000 houses at ₹3,500 crore in 2026-27. A GO amending the scheme rules allows eligible families left out of earlier surveys to be included. Complaints of bribery can be lodged at police stations or Collectorates. House-construction work orders were handed out in the Nilgiris on December 18, 2026.",
         date="Order: December 12, 2026 · Rural Development Department", dateValue="2026-12-12", color="#FF6B00"),
]

SCHEMES_UPDATE = {}

MANIFESTO_UPDATE = {
    20260510003: dict(status="⏳ Pending — women still receive ₹1,000/mo as of Dec 25; no GO or date for the ₹2,500 hike"),
    20260510004: dict(status="⏳ Announced Aug 24 — 'Annapoorani Super Six': 3 free cylinders/yr for ~1.3 cr families from Pongal 2027 (manifesto: 6); GO not issued as of Dec 25"),
    20260604001: dict(status="⏳ Proposal only — no Authority Act passed as of Dec 25 (separate TN Investment Promotion Commission set up Nov 3)"),
    20260604002: dict(status="⏳ In Progress — MoUs since May: ₹1,73,852 cr, 1,99,024 jobs projected; Cabinet cleared 17 projects worth ₹97,060 cr (Dec 24)", progress="20%"),
}

CALENDAR_NEW = [
    dict(id=20261228001, icon="💧", date="December 28, 2026 · 11 AM, Kalaivanar Arangam",
         title="All-Party Meeting on Mekedatu",
         desc="CM Vijay will chair a meeting of all legislature parties on Karnataka's Mekedatu dam after the National Board for Wildlife recommended allowing Karnataka to conduct borehole surveys at the site. Tamil Nadu has asked the PM to have the clearance cancelled; the DMK has said it will attend. Traders' associations have called a statewide bandh on December 29 over Mekedatu and Andhra Pradesh's Palar check dams."),
    dict(id=20270111001, icon="⚖️", date="Watch: Supreme Court — January 11, 2027, 2 PM",
         title="Thiruparankundram Contempt Hearing",
         desc="The Supreme Court ordered the Chief Secretary, DGP and other noticed officials to appear in person over the Karthigai Deepam lighting at Thiruparankundram's Deepathoon pillar, after rejecting their explanations on December 15, 2026. No contempt finding yet.",
         borderColor="rgba(255,71,87,0.2)"),
]

CALENDAR_UPDATE = {
    20270101001: dict(desc="No sitting since the Budget Session was adjourned sine die on September 8, 2026. The Cabinet reportedly discussed a January 2027 session opening with the Governor's address at its December 24 meeting; it is expected to take up ratification of the 132nd Constitutional Amendment (delimitation). Dates not notified as of December 25; the House must be convened by March 2027."),
    20261119001: dict(desc="Kolathur fell vacant when TVK MLA V.S. Babu — who defeated M.K. Stalin in May 2026 — died on November 19, 2026. A by-election must be held within six months; no schedule announced as of December 25, 2026."),
}


def assembly_title_fixes(ts_path):
    """{id: plain title} for every assemblyLog entry whose .ts title holds HTML entities."""
    content = open(ts_path, encoding="utf-8").read()
    fixes = {}
    for m in re.finditer(r"\bid:\s*(\d+),.*?\btitle:\s*(\"(?:[^\"\\]|\\.)*\")", content, re.S):
        title = json.loads(m.group(2))
        if html.unescape(title) != title:
            fixes[int(m.group(1))] = html.unescape(title)
    return fixes


def news_docs():
    out = []
    for row in NEWS:
        nid, dv, text, source, color = row[:5]
        assert str(nid)[:8] == dv.replace("-", ""), nid
        d = dict(id=nid, date=human_date(dv), dateValue=dv, text=text, source=source, color=color)
        if len(row) > 5 and row[5]:
            d["highlight"] = True
        out.append(d)
    return out


def ticker_docs():
    return [dict(id=i, tag=t, tagIcon=ic, text=tx) for i, t, ic, tx in TICKER]


def write_ts(base, news, ticker, title_fixes):
    p = lambda f: os.path.join(base, f)
    print("newsFeed.ts +", append_ts(p("newsFeed.ts"), [fmt_news(d) for d in news], [d["id"] for d in news]))
    print("ticker.ts +", append_ts(p("ticker.ts"), [fmt_ticker(d) for d in ticker], [d["id"] for d in ticker]))
    print("schemes.ts +", append_ts(p("schemes.ts"), [fmt_scheme(d) for d in SCHEMES_NEW], [d["id"] for d in SCHEMES_NEW]))
    print("assemblyCalendar.ts +", append_ts(p("assemblyCalendar.ts"), [fmt_calendar(d) for d in CALENDAR_NEW], [d["id"] for d in CALENDAR_NEW]))
    for i, f in SCHEMES_UPDATE.items():
        update_ts(p("schemes.ts"), i, f)
    for i, f in MANIFESTO_UPDATE.items():
        update_ts(p("manifesto.ts"), i, f)
    for i, f in CALENDAR_UPDATE.items():
        update_ts(p("assemblyCalendar.ts"), i, f)
    for i, t in title_fixes.items():
        update_ts(p("assemblyLog.ts"), i, {"title": t})
    print(f"assemblyLog.ts titles fixed: {len(title_fixes)}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    news, ticker = news_docs(), ticker_docs()
    title_fixes = assembly_title_fixes(os.path.join(REPO, "assemblyLog.ts"))
    print(f"newsFeed +{len(news)} | ticker +{len(ticker)} | schemes +{len(SCHEMES_NEW)} ~{len(SCHEMES_UPDATE)} | "
          f"manifesto ~{len(MANIFESTO_UPDATE)} | assemblyCalendar +{len(CALENDAR_NEW)} ~{len(CALENDAR_UPDATE)} | "
          f"assemblyLog title fixes {len(title_fixes)}")

    import firebase_admin
    from firebase_admin import credentials, firestore
    with open(CRED_PATH, encoding="utf-8-sig") as f:
        cred = json.loads(f.read().replace("\xa0", " "))
    if not firebase_admin._apps:
        firebase_admin.initialize_app(credentials.Certificate(cred))
    db = firestore.client()

    def existing(col, ids):
        return {int(s.id): s.to_dict() for s in db.get_all([db.collection(col).document(str(i)) for i in ids]) if s.exists}

    new_sets = [("newsFeed", news, "text"), ("ticker", ticker, "text"), ("schemes", SCHEMES_NEW, "name"),
                ("assemblyCalendar", CALENDAR_NEW, "title")]
    for col, docs, key in new_sets:
        clash = [i for i, d in existing(col, [x["id"] for x in docs]).items()
                 if d.get(key) != next(x[key] for x in docs if x["id"] == i)]
        if clash:
            raise SystemExit(f"ABORT: {col} ids already used by different docs: {sorted(clash)}")
    updates = [("schemes", SCHEMES_UPDATE), ("manifesto", MANIFESTO_UPDATE), ("assemblyCalendar", CALENDAR_UPDATE),
               ("assemblyLog", {i: {"title": t} for i, t in title_fixes.items()})]
    for col, upd in updates:
        missing = set(upd) - set(existing(col, list(upd)))
        if missing:
            raise SystemExit(f"ABORT: {col} docs to update not found: {sorted(missing)}")
    print("Pre-flight OK (no id clashes, all update targets exist).")
    if args.dry_run:
        for i, t in title_fixes.items():
            print(f"  title fix {i}: {t}")
        print("Dry run — nothing written.")
        return

    batch, n = db.batch(), 0
    for col, docs, _ in new_sets:
        for d in docs:
            batch.set(db.collection(col).document(str(d["id"])), d); n += 1
    for col, upd in updates:
        for i, fields in upd.items():
            batch.update(db.collection(col).document(str(i)), fields); n += 1
    assert n < 500
    batch.commit()
    print(f"Firestore: committed {n} writes in one batch.")
    write_ts(REPO, news, ticker, title_fixes)
    print("Done.")


if __name__ == "__main__":
    main()
