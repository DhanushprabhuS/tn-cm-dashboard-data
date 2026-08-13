"""
update_aug13.py — Batch update Firestore with verified Jul 16 - Aug 13, 2026
announcements, closing out the gap left after update_july15.py (which already
covered Jun 26 - Jul 15 and was confirmed already applied to Firestore).

Updates:
  1. manifesto         — Budget 2026-27 status changes (women's aid/LPG/pension
                          NOT funded; crop loan waiver partially funded; jobs
                          progress from Aug 13 Investors' Conclave)
  2. schemes           — Nalam TN (re-applied to stay in sync with .ts; already
                          live in Firestore from update_july15.py) + 3 new
                          Budget 2026-27 schemes (Annanin Seer, Milch Cow
                          Revival, SIPCOT parks)
  3. assemblyCalendar   — delete the two now-resolved "upcoming budget" entries
                          (20260601001, 20260700001) — budget has been presented,
                          now logged in assemblyLog instead (AGENT_SKILL.md rule)
  4. assemblyLog        — 4 new Budget Session days (Aug 5, 6, 10, 11)
  5. newsFeed           — Jul 16 - Aug 13 entries (Jun 26 - Jul 15 already live)
  6. ticker             — Jul 16 - Aug 13 entries + budget ticker item updated
                          to reflect the actual Aug 5 presentation

Sources: see conversation research — DT Next, ANI, Business Standard, Deccan
Chronicle/Herald, The Tribune, ThePrint, Organiser, NewsToday, ETV Bharat,
The Week, Prokerala, SiliconIndia (all Jul 16 - Aug 13, 2026 dated).
"""

import json
import os
import sys

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

import firebase_admin
from firebase_admin import credentials, firestore

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
CRED_PATH = os.path.join(SCRIPT_DIR, "..", "cmotn-71d74-firebase-adminsdk-fbsvc-3819210b41.json")

with open(CRED_PATH, encoding="utf-8-sig") as f:
    cred_data = json.loads(f.read().replace("\xa0", " "))

if not firebase_admin._apps:
    firebase_admin.initialize_app(credentials.Certificate(cred_data))
db = firestore.client()


def batch_set(collection: str, docs: list):
    CHUNK = 400
    for i in range(0, len(docs), CHUNK):
        batch = db.batch()
        for doc_id, data in docs[i:i + CHUNK]:
            batch.set(db.collection(collection).document(doc_id), data)
        batch.commit()
        print(f"  set {collection}: committed {min(i + CHUNK, len(docs))}/{len(docs)}")


def batch_update(collection: str, updates: list):
    CHUNK = 400
    for i in range(0, len(updates), CHUNK):
        batch = db.batch()
        for doc_id, data in updates[i:i + CHUNK]:
            batch.update(db.collection(collection).document(doc_id), data)
        batch.commit()
        print(f"  update {collection}: committed {min(i + CHUNK, len(updates))}/{len(updates)}")


def batch_delete(collection: str, doc_ids: list):
    CHUNK = 400
    for i in range(0, len(doc_ids), CHUNK):
        batch = db.batch()
        for doc_id in doc_ids[i:i + CHUNK]:
            batch.delete(db.collection(collection).document(doc_id))
        batch.commit()
        print(f"  delete {collection}: committed {min(i + CHUNK, len(doc_ids))}/{len(doc_ids)}")


# ══════════════════════════════════════════════════════════════════════════════
# 1. MANIFESTO
# ══════════════════════════════════════════════════════════════════════════════
print("\n[1/6] Updating manifesto...")

manifesto_updates = [
    ("20260510003", {
        "status": "⏳ NOT funded in Budget 2026-27 (Aug 5) — 'Annanin Seer' gold/saree scheme (₹812 cr) funded instead",
        "progress": "5%",
    }),
    ("20260510004", {
        "status": "⏳ Pending — not included in Budget 2026-27 (Aug 5)",
        "progress": "5%",
    }),
    ("20260510005", {
        "status": "⏳ In Progress — TNEB 20,449 notification still pending as of Aug 13; 2,144 health staff appointed Jul 14",
        "progress": "12%",
    }),
    ("20260510008", {
        "status": "⏳ Pending — not included in Budget 2026-27 (Aug 5)",
        "progress": "5%",
    }),
    ("20260510009", {
        "status": "⏳ Budget 2026-27: ₹5,932 cr waiver for 14.43L farmers — Aug 5",
        "progress": "70%",
    }),
    ("20260604001", {
        "status": "⏳ In Progress — Vetri Thamizhagam Vision announced; formal Authority Act not yet passed as of Aug 13",
    }),
    ("20260604002", {
        "status": "⏳ In Progress — Aug 13 Investors' Conclave: ₹1.02L cr / 104 MoUs project 1.21 lakh jobs (Ford, Chubb, Nordex, MotiveLink & others)",
        "progress": "15%",
    }),
]
batch_update("manifesto", manifesto_updates)


# ══════════════════════════════════════════════════════════════════════════════
# 2. SCHEMES
# ══════════════════════════════════════════════════════════════════════════════
print("\n[2/6] Updating schemes...")

schemes_new = [
    ("20260805001", {
        "id": "20260805001",
        "tag": "BUDGET · AUG 5",
        "name": "🎀 Annanin Seer — Women's Welfare Scheme",
        "status": "PENDING", "statusClass": "pending",
        "desc": (
            "Announced in Budget 2026-27 as the funded alternative to the manifesto's pledged "
            "₹2,500/month cash aid for women — provides a set of gold and silk sarees instead of "
            "a monthly cash transfer. Budget allocation: ₹812 crore. Implementation GO yet to be "
            "issued as of August 13, 2026."
        ),
        "date": "Announced: August 5, 2026 · Budget 2026-27",
        "dateValue": "2026-08-05",
        "color": "#FFB800",
    }),
    ("20260805002", {
        "id": "20260805002",
        "tag": "BUDGET · AUG 5",
        "name": "🐄 Free Milch Cow Revival Scheme",
        "status": "PENDING", "statusClass": "pending",
        "desc": (
            "Budget 2026-27 scheme to revive free milch-cow distribution for rural women, "
            "targeting about 10,000 women per year. Budget allocation: ₹57 crore. Implementation "
            "GO yet to be issued as of August 13, 2026."
        ),
        "date": "Announced: August 5, 2026 · Budget 2026-27",
        "dateValue": "2026-08-05",
        "color": "#FFB800",
    }),
    ("20260805003", {
        "id": "20260805003",
        "tag": "BUDGET · AUG 5",
        "name": "🏭 New SIPCOT Industrial Parks",
        "status": "PENDING", "statusClass": "pending",
        "desc": (
            "Budget 2026-27 commitment to develop new SIPCOT industrial parks over five years to "
            "expand manufacturing capacity and attract investment across districts. Budget "
            "allocation: ₹3,200 crore over 5 years."
        ),
        "date": "Announced: August 5, 2026 · Budget 2026-27",
        "dateValue": "2026-08-05",
        "color": "#1A73E8",
    }),
]
batch_set("schemes", schemes_new)


# ══════════════════════════════════════════════════════════════════════════════
# 3. ASSEMBLY CALENDAR — remove resolved "upcoming budget" placeholders
# ══════════════════════════════════════════════════════════════════════════════
print("\n[3/6] Cleaning up assemblyCalendar (budget now presented, logged in assemblyLog)...")

batch_delete("assemblyCalendar", ["20260601001", "20260700001"])


# ══════════════════════════════════════════════════════════════════════════════
# 4. ASSEMBLY LOG — Budget Session days
# ══════════════════════════════════════════════════════════════════════════════
print("\n[4/6] Updating assemblyLog...")

assembly_log_new = [
    ("20260805001", {
        "id": "20260805001",
        "date": "August 5, 2026",
        "dateValue": "2026-08-05",
        "dayNum": 5,
        "month": "August 2026",
        "badgeLabel": "Day 14",
        "badgeClass": "",
        "title": "💰 Budget Session Opens — Maiden Budget 2026-27 Presented",
        "highlights": [
            "Budget Session convened; runs 20 sessional days to <strong>September 8, 2026</strong>, with four days set aside for general discussion on the budget.",
            "<strong>Finance Minister N. Marie Wilson</strong> presented the TVK government&apos;s maiden Budget 2026-27: total receipts <strong>₹3,50,766 crore</strong>, total disbursements <strong>₹4,72,585 crore</strong>, fiscal deficit <strong>₹1,21,819 crore</strong> (~3% of GSDP), revenue deficit ₹55,775 crore.",
            "Key allocations: School Education ₹44,527 cr, Higher Education ₹8,393 cr, Health &amp; Family Welfare ₹23,357 cr, Social Welfare &amp; Women Empowerment ₹9,818 cr.",
            "The manifesto&apos;s ₹2,500/month women&apos;s cash aid, 6 free LPG cylinders/year, and ₹3,000 senior pension were <strong>not funded</strong>; &apos;Annanin Seer&apos; (gold + silk saree for women, ₹812 cr) and &apos;Thaimaman&apos; gold-ring scheme (₹560 cr) were funded instead.",
            "<strong>M.K. Stalin (DMK)</strong> called it a &apos;waste waste&apos; budget; <strong>Udhayanidhi Stalin</strong> (Leader of Opposition) called it &apos;zero value,&apos; accusing the government of renaming DMK-era schemes; <strong>Edappadi K. Palaniswami (AIADMK)</strong> gave it &apos;zero&apos; marks, alleging ₹20,000 crore in fresh loans taken in the government&apos;s first 85 days.",
            "<strong>Manickam Tagore</strong> (TNCC president, coalition partner) welcomed the budget, praising its job-creation and investment focus.",
            "Leader of Opposition <strong>Udhayanidhi Stalin was arrested a day earlier (Aug 4)</strong> over remarks at a Thanjavur Cauvery-protest event and released the same day.",
        ],
    }),
    ("20260806001", {
        "id": "20260806001",
        "date": "August 6, 2026",
        "dateValue": "2026-08-06",
        "dayNum": 6,
        "month": "August 2026",
        "badgeLabel": "Day 15",
        "badgeClass": "",
        "title": "🌾 Agriculture Budget 2026-27 Presented",
        "highlights": [
            "<strong>Agriculture Minister R. Vinoth</strong> presented the Agriculture Budget 2026-27, including a <strong>₹5,932 crore cooperative crop loan waiver for 14.43 lakh farmers</strong> — short of the manifesto&apos;s pledge of a full waiver for small and marginal farmers.",
            "New SIPCOT industrial parks (₹3,200 crore over 5 years) and an NRT (diaspora) Investment Desk were also detailed as part of the government&apos;s broader investment push.",
            "CM Vijay publicly congratulated Finance Minister N. Marie Wilson and Agriculture Minister R. Vinoth on presenting the 2026-27 budgets.",
        ],
    }),
    ("20260810001", {
        "id": "20260810001",
        "date": "August 10, 2026",
        "dateValue": "2026-08-10",
        "dayNum": 10,
        "month": "August 2026",
        "badgeLabel": "Day 16",
        "badgeClass": "",
        "title": "🎵 Tamil Thai Vazhthu Made Mandatory — Unanimous Resolution",
        "highlights": [
            "<strong>CM Vijay</strong> moved a Government Resolution making <em>'Tamil Thai Vazhthu'</em> the mandatory first item at all government functions, educational institutions, and PSUs across Tamil Nadu.",
            "Resolution <strong>unanimously adopted by voice vote</strong> — DMK, AIADMK and all other parties supported it, a rare moment of cross-party unity.",
            "CM Vijay publicly thanked all parties for the unanimous adoption.",
        ],
    }),
    ("20260811001", {
        "id": "20260811001",
        "date": "August 11, 2026",
        "dateValue": "2026-08-11",
        "dayNum": 11,
        "month": "August 2026",
        "badgeLabel": "Day 17",
        "badgeClass": "",
        "title": "📜 Twin Resolutions — NEET Abolition & Opposing FCRA Amendment",
        "highlights": [
            "Assembly <strong>unanimously adopted</strong> a resolution moved by Health Minister <strong>K. Arunraaj</strong> urging the Centre to abolish NEET for UG medical admissions in favour of Class 12 marks; only the lone BJP MLA walked out.",
            "Assembly also <strong>unanimously adopted</strong> a resolution moved by Minister <strong>Rajmohan</strong> opposing the proposed Foreign Contribution (Regulation) Amendment Bill, 2026, following a meeting between Christian and Muslim community leaders and CM Vijay the day before.",
        ],
    }),
]
batch_set("assemblyLog", assembly_log_new)


# ══════════════════════════════════════════════════════════════════════════════
# 5. NEWS FEED — Jul 16 - Aug 13 (Jun 26 - Jul 15 already live from update_july15.py)
# ══════════════════════════════════════════════════════════════════════════════
print("\n[5/6] Updating newsFeed...")

news_new = [
    ("20260716001", {
        "id": "20260716001",
        "date": "July 16, 2026",
        "dateValue": "2026-07-16",
        "text": "CM Vijay chairs the second Cabinet meeting to finalize Budget 2026-27 proposals — warns ministers against corruption and publicity-seeking 'reel' gimmicks. Separately, Greater Chennai Corporation suspends six officials over bribery and tender-fraud allegations.",
        "source": "Source: The Week / Prokerala",
        "color": "#FF4757",
    }),
    ("20260720001", {
        "id": "20260720001",
        "date": "July 20, 2026",
        "dateValue": "2026-07-20",
        "text": "Ford Motor Company delegation, led by VP Mathew Godlewski, meets CM Vijay — confirms it will resume engine production at its idle Maraimalainagar plant (dormant since 2021) with a ₹3,250 crore investment, creating about 600 jobs.",
        "source": "Source: NewsToday / ETV Bharat",
        "color": "#00C9A7",
        "highlight": True,
    }),
    ("20260730001", {
        "id": "20260730001",
        "date": "July 30, 2026",
        "dateValue": "2026-07-30",
        "text": "CM Vijay witnesses four global MoU signings via Guidance Tamil Nadu: Chubb (Swiss insurer, first India GCC, ~220 jobs), Nordex (German wind-turbine maker, first India GCC, ~1,000 jobs), MotiveLink (South Korean auto-components, ₹300 crore plant at SIPCOT Pillaipakkam, ~1,500 jobs), and the University of Western Australia's first India campus in Velachery, Chennai (₹125 crore).",
        "source": "Source: Business Standard / SiliconIndia",
        "color": "#00C9A7",
        "highlight": True,
    }),
    ("20260805001", {
        "id": "20260805001",
        "date": "August 5, 2026",
        "dateValue": "2026-08-05",
        "text": "Finance Minister N. Marie Wilson presents the TVK government's maiden Budget 2026-27 in the Assembly: ₹3,50,766 crore total receipts, ₹4,72,585 crore disbursements, fiscal deficit ₹1,21,819 crore (~3% of GSDP). Key allocations: School Education ₹44,527 cr, Health ₹23,357 cr, Social Welfare ₹9,818 cr. The promised ₹2,500/month women's cash aid, free LPG cylinders and ₹3,000 senior pension are not funded; 'Annanin Seer' (gold + silk saree for women, ₹812 cr) is funded instead. DMK and AIADMK both criticised the budget; Congress (coalition partner) welcomed it.",
        "source": "Source: DT Next / ANI / Deccan Chronicle",
        "color": "#FFB800",
        "highlight": True,
    }),
    ("20260806001", {
        "id": "20260806001",
        "date": "August 6, 2026",
        "dateValue": "2026-08-06",
        "text": "Agriculture Minister R. Vinoth presents the Agriculture Budget 2026-27 — includes a ₹5,932 crore cooperative crop loan waiver for 14.43 lakh farmers, short of the manifesto's full waiver pledge.",
        "source": "Source: DT Next",
        "color": "#FFB800",
    }),
    ("20260810001", {
        "id": "20260810001",
        "date": "August 10, 2026",
        "dateValue": "2026-08-10",
        "text": "CM Vijay moves a Government Resolution, unanimously adopted by the Assembly, making 'Tamil Thai Vazhthu' mandatory as the first item at all government functions, educational institutions and PSUs across Tamil Nadu.",
        "source": "Source: Deccan Herald / Business Standard",
        "color": "#1A73E8",
    }),
    ("20260811001", {
        "id": "20260811001",
        "date": "August 11, 2026",
        "dateValue": "2026-08-11",
        "text": "Assembly unanimously adopts two resolutions: urging the Centre to abolish NEET for UG medical admissions in favour of Class 12 marks (moved by Health Minister K. Arunraaj), and opposing the proposed Foreign Contribution (Regulation) Amendment Bill, 2026 (moved by Minister Rajmohan).",
        "source": "Source: Organiser / The Hans India",
        "color": "#1A73E8",
    }),
    ("20260813001", {
        "id": "20260813001",
        "date": "August 13, 2026",
        "dateValue": "2026-08-13",
        "text": "CM Vijay inaugurates the 'Vetri Tamil Nadu Investors Conclave 2026' at ITC Grand Chola, Chennai, marking the government's self-declared 'first 100 days' milestone — announces cumulative investment commitments of ₹1,02,514 crore across 104 MoUs, projected to create 1.21 lakh jobs. Largest sectors: data centres (₹26,417 cr), automobile (₹17,073 cr), renewable energy (₹15,787 cr). Opposition (DMK) and analysts have questioned the figure, alleging many MoUs are pre-existing projects re-announced as new.",
        "source": "Source: ANI / The Tribune / ThePrint",
        "color": "#00C9A7",
        "highlight": True,
    }),
]
batch_set("newsFeed", news_new)


# ══════════════════════════════════════════════════════════════════════════════
# 6. TICKER — Jul 16 - Aug 13 + budget item correction
# ══════════════════════════════════════════════════════════════════════════════
print("\n[6/6] Updating ticker...")

ticker_new = [
    ("20260720001", {"id": "20260720001", "tag": "INVESTMENT", "tagIcon": "🚗", "text": "Ford Motor to restart Maraimalainagar engine plant — ₹3,250 cr investment, ~600 jobs"}),
    ("20260730001", {"id": "20260730001", "tag": "INVESTMENT", "tagIcon": "🌐", "text": "4 global MoUs signed: Chubb & Nordex GCCs, MotiveLink ₹300 cr plant, Univ. of Western Australia's first India campus in Chennai"}),
    ("20260805002", {"id": "20260805002", "tag": "BUDGET", "tagIcon": "💰", "text": "Budget 2026-27: ₹2,500/mo women's aid, free LPG & senior pension NOT funded — 'Annanin Seer' gold/saree scheme (₹812 cr) instead"}),
    ("20260806001", {"id": "20260806001", "tag": "FARMERS", "tagIcon": "🌾", "text": "Agriculture Budget: ₹5,932 cr cooperative crop loan waiver for 14.43 lakh farmers"}),
    ("20260810001", {"id": "20260810001", "tag": "ASSEMBLY", "tagIcon": "🏛️", "text": "Assembly unanimously mandates 'Tamil Thai Vazhthu' at the start of all govt functions, schools and PSUs statewide"}),
    ("20260813001", {"id": "20260813001", "tag": "INVESTMENT", "tagIcon": "🏆", "text": "100 Days: Vetri TN Investors Conclave nets ₹1,02,514 cr across 104 MoUs, ~1.21 lakh jobs projected — govt-claimed figure, disputed by opposition"}),
]
batch_set("ticker", ticker_new)

ticker_updates = [
    ("20260700001", {
        "tag": "BUDGET",
        "text": "Budget 2026-27 presented Aug 5 by FM N Marie Wilson — ₹4.72L cr disbursements, fiscal deficit ₹1.22L cr",
    }),
]
batch_update("ticker", ticker_updates)


print("\n✅ All updates committed successfully.")
print("   Collections updated: manifesto, schemes, assemblyCalendar (deletes), assemblyLog, newsFeed, ticker")
