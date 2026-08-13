"""
update_july15.py — Batch update Firestore with verified Jun 26 – Jul 15, 2026 announcements.

Updates:
  1. manifesto    — Government Jobs progress (2,144 health staff appointed),
                    10 Lakh Jobs progress (Hitachi / Vikram Solar / Kothari MoU jobs)
  2. schemes      — Nalam TN Digital Health Platform (new)
  3. assemblyCalendar — Budget 2026-27 entry updated (Cabinet Jul 16, Assembly early Aug)
  4. newsFeed     — Jun 26 – Jul 15 entries
  5. ticker       — New ticker items + budget ticker updated

No assemblyLog changes: First Session closed June 23, 2026; no sittings in this window.
Next sitting is the Budget Session expected early August 2026.

Sources:
  - Anti-drug run + CM Police Medal:  Jun 26 — CMO press releases (tn.gov.in)
  - District Collectors Conference:   Jun 29-30 — CMO press releases (tn.gov.in)
  - VB-G RAM G letter to PM:          Jul 1 — The South First / CMO D.O. letter
  - Hitachi Energy MoU ₹1,000 cr:     Jul 7 — The Print / Deccan Herald / Energetica India
  - NalamAI WhatsApp chatbot:         Jul 8 — Digital Health News / Health Dept release
  - Vikram Solar BESS MoU ₹15,037 cr: Jul 9 — SolarQuarter / Energetica India
  - Karur visit + Kothari ₹850 cr:    Jul 10 — Business Today / The South First / Trinity Mirror
  - Budget Cabinet Jul 16, early Aug: Jul 13 — New Kerala / ProKerala / IANS
  - Nalam TN launch + 2,144 staff:    Jul 14 — ETV Bharat / News Today / Trinity Mirror
  - TN-Kerala anti-drug talks:        Jul 15 — CMO press releases (tn.gov.in)
"""

import json
import os
import sys

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

import firebase_admin
from firebase_admin import credentials, firestore

# ── Firebase init ─────────────────────────────────────────────────────────────
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
CRED_PATH = os.path.join(SCRIPT_DIR, "..", "cmotn-71d74-firebase-adminsdk-fbsvc-3819210b41.json")

with open(CRED_PATH, encoding="utf-8-sig") as f:
    cred_data = json.loads(f.read().replace(" ", " "))

if not firebase_admin._apps:
    firebase_admin.initialize_app(credentials.Certificate(cred_data))
db = firestore.client()


def batch_set(collection: str, docs: list[tuple[str, dict]]):
    CHUNK = 400
    for i in range(0, len(docs), CHUNK):
        batch = db.batch()
        for doc_id, data in docs[i:i+CHUNK]:
            batch.set(db.collection(collection).document(doc_id), data)
        batch.commit()
        print(f"  ✓ {collection}: committed {min(i+CHUNK, len(docs))}/{len(docs)}")


def batch_update(collection: str, updates: list[tuple[str, dict]]):
    CHUNK = 400
    for i in range(0, len(updates), CHUNK):
        batch = db.batch()
        for doc_id, data in updates[i:i+CHUNK]:
            batch.update(db.collection(collection).document(doc_id), data)
        batch.commit()
        print(f"  ✓ {collection}: updated {min(i+CHUNK, len(updates))}/{len(updates)}")


# ══════════════════════════════════════════════════════════════════════════════
# 1. MANIFESTO
# ══════════════════════════════════════════════════════════════════════════════
print("\n[1/5] Updating manifesto…")

manifesto_updates = [
    # Government Jobs (5 Lakh): TNEB notification still due in July; meanwhile CM
    # distributed appointment orders to 2,144 healthcare personnel on Jul 14.
    ("20260510005", {
        "status": "⏳ In Progress — TNEB 20,449 notification due Jul; 2,144 health staff appointed Jul 14",
        "progress": "10%",
    }),
    # 10 Lakh New Jobs in 5 Years: July investment MoUs/foundations announced
    # Hitachi 1,000 + Vikram Solar 2,670 + Evervan Kothari 6,750 = 10,420 jobs.
    ("20260604002", {
        "status": "⏳ In Progress — Jul MoUs: Hitachi 1,000 + Vikram Solar 2,670 + Kothari 6,750 jobs",
        "progress": "8%",
    }),
]
batch_update("manifesto", manifesto_updates)


# ══════════════════════════════════════════════════════════════════════════════
# 2. SCHEMES
# ══════════════════════════════════════════════════════════════════════════════
print("\n[2/5] Updating schemes…")

schemes_new = [
    ("20260714001", {
        "id": "20260714001",
        "tag": "LAUNCH · JUL 14",
        "name": "🩺 Nalam TN — Digital Health Platform",
        "status": "ACTIVE",
        "statusClass": "",
        "desc": (
            "CM Vijay launched the Nalam TN digital health platform on July 14, 2026, alongside "
            "healthcare projects worth ₹139 crore and appointment orders for 2,144 healthcare "
            "personnel (Assistant Medical Officers and Health Inspectors Grade II). "
            "Its core component, the NalamAI conversational WhatsApp chatbot (launched July 8 at "
            "Rajiv Gandhi Government General Hospital; save 96192 22999 and send 'Hi'), offers "
            "outpatient appointment booking, self-registration, doctors' prescriptions, laboratory "
            "test reports, and a locator for nearby government hospitals and health centres — "
            "in Tamil and English. First phase covers 22 districts, strengthening digital "
            "healthcare delivery across Tamil Nadu."
        ),
        "date": "Launched: July 14, 2026 · Health & Family Welfare Department",
        "dateValue": "2026-07-14",
        "color": "#00C9A7",
    }),
]
batch_set("schemes", schemes_new)


# ══════════════════════════════════════════════════════════════════════════════
# 3. ASSEMBLY CALENDAR
# ══════════════════════════════════════════════════════════════════════════════
print("\n[3/5] Updating assemblyCalendar…")

assembly_cal_updates = [
    # Budget placeholder: was "Expected: July 2026" — Cabinet clears proposals
    # Jul 16; presentation in the Assembly expected first week of August.
    ("20260700001", {
        "date": "Expected: Early August 2026",
        "desc": (
            "Vijay government's first full annual budget. Cabinet chaired by CM Vijay meets "
            "on July 16, 2026 to give final approval to key budget proposals; presentation in "
            "the Assembly is expected in the first week of August. Pre-budget consultations "
            "with representatives of various sectors were held on July 14. Expected focus: "
            "welfare scheme funding (₹2,500/month for women, LPG cylinders, pensions), jobs, "
            "agriculture, health, education, investments, and debt management following the "
            "Financial White Paper."
        ),
    }),
]
batch_update("assemblyCalendar", assembly_cal_updates)


# ══════════════════════════════════════════════════════════════════════════════
# 4. NEWS FEED
# ══════════════════════════════════════════════════════════════════════════════
print("\n[4/5] Updating newsFeed…")

news_new = [
    ("20260626001", {
        "id": "20260626001",
        "date": "June 26, 2026",
        "dateValue": "2026-06-26",
        "text": (
            "International Day Against Drug Abuse: CM Vijay flags off the 'Start Run, Stop Drugs' "
            "anti-drug awareness run and awards the Chief Minister's Police Medal 2026 for "
            "outstanding work in eradicating drug production and illicit trafficking."
        ),
        "source": "Source: CMO Press Release",
        "color": "#FF4757",
    }),
    ("20260629001", {
        "id": "20260629001",
        "date": "June 29, 2026",
        "dateValue": "2026-06-29",
        "text": (
            "CM Vijay chairs the two-day conference of District Collectors, Police Officers and "
            "Forest Officers (June 29-30). Awards presented for Best District Collector, Best "
            "Commissioner of Police, excellence in all 20 health indicators, crime control, and "
            "Green Awards for environmental protection."
        ),
        "source": "Source: CMO Press Release",
        "color": "#1A73E8",
    }),
    ("20260701001", {
        "id": "20260701001",
        "date": "July 1, 2026",
        "dateValue": "2026-07-01",
        "text": (
            "CM Vijay writes to PM Modi raising concerns over the Centre's new Viksit Bharat - "
            "Guarantee for Rozgar and Ajeevika Mission (Gramin) scheme, effective July 1 — warns "
            "its revised funding pattern would impose an additional burden of over ₹5,000 crore "
            "on Tamil Nadu."
        ),
        "source": "Source: The South First / CMO D.O. Letter",
        "color": "#FF4757",
    }),
    ("20260707001", {
        "id": "20260707001",
        "date": "July 7, 2026",
        "dateValue": "2026-07-07",
        "text": (
            "Hitachi Energy signs ₹1,000 crore MoU with Tamil Nadu in CM Vijay's presence — "
            "expansion of its Global Technology and Innovation Centre at Porur and manufacturing "
            "facility at Chengalpattu for semiconductor-based HVDC conversion equipment; about "
            "1,000 high-skilled technology jobs over 3-5 years."
        ),
        "source": "Source: The Print / Deccan Herald",
        "color": "#00C9A7",
        "highlight": True,
    }),
    ("20260709001", {
        "id": "20260709001",
        "date": "July 9, 2026",
        "dateValue": "2026-07-09",
        "text": (
            "Vikram Solar signs MoU for a ₹15,037 crore Battery Energy Storage Systems (BESS) "
            "manufacturing facility at SIPCOT Gangaikondan, Tirunelveli — around 2,670 jobs, one "
            "of TN's largest advanced energy-storage investments. TNEB Ltd also signs MoU with "
            "IIT Madras for adoption of advanced technologies."
        ),
        "source": "Source: SolarQuarter / Energetica India",
        "color": "#00C9A7",
        "highlight": True,
    }),
    ("20260710001", {
        "id": "20260710001",
        "date": "July 10, 2026",
        "dateValue": "2026-07-10",
        "text": (
            "CM Vijay makes his first visit to Karur since the September 27 crowd crush — hands "
            "over compassionate appointment orders to 31 legal heirs of the victims and lays the "
            "foundation stone for Evervan Kothari Footwear's ₹850 crore phase II non-leather "
            "footwear plant (Adidas) at Manavasi, expected to employ about 6,750 people."
        ),
        "source": "Source: Business Today / The South First",
        "color": "#FF6B00",
        "highlight": True,
    }),
    ("20260713001", {
        "id": "20260713001",
        "date": "July 13, 2026",
        "dateValue": "2026-07-13",
        "text": (
            "TVK government to give final approval to key budget proposals at a Cabinet meeting "
            "chaired by CM Vijay on July 16; the first full Budget 2026-27 is expected to be "
            "presented in the Assembly in the first week of August. Pre-budget consultations with "
            "sector representatives held July 14."
        ),
        "source": "Source: New Kerala / ProKerala",
        "color": "#FFB800",
    }),
    ("20260714001", {
        "id": "20260714001",
        "date": "July 14, 2026",
        "dateValue": "2026-07-14",
        "text": (
            "CM Vijay launches the Nalam TN digital health platform with the NalamAI WhatsApp "
            "chatbot for OP booking, lab reports and prescriptions — unveils ₹139 crore healthcare "
            "projects and distributes appointment orders to 2,144 healthcare personnel."
        ),
        "source": "Source: ETV Bharat / News Today",
        "color": "#00C9A7",
    }),
    ("20260715001", {
        "id": "20260715001",
        "date": "July 15, 2026",
        "dateValue": "2026-07-15",
        "text": (
            "Kerala Home Minister calls on CM Vijay in Chennai — Tamil Nadu and Kerala hold "
            "discussions on joint measures to prevent inter-state drug trafficking. CM also pays "
            "floral tributes to Perunthalaivar Kamarajar on his 124th birth anniversary."
        ),
        "source": "Source: CMO Press Release",
        "color": "#1A73E8",
    }),
]
batch_set("newsFeed", news_new)


# ══════════════════════════════════════════════════════════════════════════════
# 5. TICKER
# ══════════════════════════════════════════════════════════════════════════════
print("\n[5/5] Updating ticker…")

ticker_new = [
    ("20260707001", {
        "id": "20260707001",
        "tag": "INVESTMENT",
        "tagIcon": "⚡",
        "text": "Hitachi Energy signs ₹1,000 cr MoU — HVDC tech and manufacturing expansion in Chennai and Chengalpattu, 1,000 high-tech jobs",
    }),
    ("20260709001", {
        "id": "20260709001",
        "tag": "INVESTMENT",
        "tagIcon": "🔋",
        "text": "Vikram Solar to build ₹15,037 cr BESS plant at SIPCOT Gangaikondan, Tirunelveli — 2,670 jobs, TN's largest energy-storage investment",
    }),
    ("20260710001", {
        "id": "20260710001",
        "tag": "KARUR",
        "tagIcon": "🏭",
        "text": "CM Vijay in Karur: ₹850 cr Adidas footwear plant phase II foundation laid — job orders handed to 31 families of crush victims",
    }),
    ("20260714001", {
        "id": "20260714001",
        "tag": "HEALTH",
        "tagIcon": "🩺",
        "text": "Nalam TN digital health platform launched — NalamAI WhatsApp chatbot for OP booking; ₹139 cr projects, 2,144 health staff appointed",
    }),
]
batch_set("ticker", ticker_new)

# Update the standing budget ticker item with the confirmed timeline
ticker_updates = [
    ("20260700001", {
        "text": "Budget 2026-27: Cabinet clears proposals Jul 16 — first full Vijay govt budget expected in Assembly early August",
    }),
]
batch_update("ticker", ticker_updates)


print("\n✅ All updates committed successfully.")
print("   Collections updated: manifesto, schemes, assemblyCalendar, newsFeed, ticker")
