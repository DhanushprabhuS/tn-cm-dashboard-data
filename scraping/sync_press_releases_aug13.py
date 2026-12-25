"""
sync_press_releases_aug13.py — Sync scraped tn.gov.in press releases (Jul 14 - Aug 13,
2026) into both pressReleases.ts (local source-of-truth) and the Firestore
`pressReleases` collection, in a single pass so IDs stay identical in both places.

Background: the daily GitHub Actions scrape (scraping/daily_pipeline.py) kept
Firestore's `pressReleases` collection current only through July 15, 2026 (last
doc id 20260715009) before it stopped picking up new releases. pressReleases.ts
itself was last synced through June 11, 2026 (id 20260611011). This script reads
scraping/results_jul14_aug13.json (already scraped via press_release_script.py)
and backfills both, skipping any title already present in Firestore for
Jul 14/15 to avoid duplicating what the cron already wrote.

Summaries are mechanically derived from titles (Honble -> The) since 264 releases
at real-source granularity is impractical to hand-summarize; dept strings are
mapped to the standardized labels in AGENT_SKILL.md.
"""

import json
import os
import re
import sys

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

import firebase_admin
from firebase_admin import credentials, firestore

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.join(SCRIPT_DIR, "..")
RESULTS_PATH = os.path.join(SCRIPT_DIR, "results_jul14_aug13.json")
TS_PATH = os.path.join(REPO_ROOT, "pressReleases.ts")
CRED_PATH = os.path.join(REPO_ROOT, "cmotn-71d74-firebase-adminsdk-fbsvc-3819210b41.json")

DEPT_MAP = {
    "CMO": "CMO",
    "General": "Govt of TN",
    "Education": "School Education Dept",
    "Water Resources": "Water Resources Dept",
    "Food and Civil Supplies": "Food and Civil Supplies Dept",
    "Revenue": "Revenue Dept",
    "Labour": "Labour Dept",
    "Public Works": "PWD",
    "Health": "Health Dept",
    "Housing": "Housing Dept",
    "Co-operation": "Co-operation Dept",
    "Forests": "Forests Dept",
    "Adi Dravidar and Tribal Welfare": "Adi Dravidar and Tribal Welfare Dept",
    "Information and Publicity": "Tamil Development & Info Dept",
    "Agriculture": "Agriculture Dept",
    "Energy": "Energy Dept",
}

# Links of releases confirmed (via research) to be major investor/industrial/
# budget-milestone events -> highlight: true
HIGHLIGHT_LINKS = {
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr200726_426.pdf",  # Ford
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr300726_465.pdf",  # 4 global MoUs
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826a.jpg",     # FM calls on CM pre-budget
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr050826b.jpg",     # Budget presented
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr060826b.jpg",     # Agri budget presented
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr100826a.jpg",     # Tamil Thai Vazhthu resolution
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826i.jpg",     # Investors Conclave
    "https://cms.tn.gov.in/cms_migrated/document/press_release/pr130826j.jpg",     # Investors Conclave
}


def ts_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


def make_summary(title: str) -> str:
    s = re.sub(r"\bHonble\b", "The", title)
    s = re.sub(r"\s+", " ", s).strip()
    if not s.endswith((".", "!", "?")):
        s += "."
    return s


def month_date(date_value: str) -> str:
    from datetime import datetime
    d = datetime.strptime(date_value, "%Y-%m-%d")
    return d.strftime("%B %d, %Y").replace(" 0", " ")


def main():
    with open(RESULTS_PATH, encoding="utf-8") as f:
        data = json.load(f)
    releases = data["press_releases"]

    with open(CRED_PATH, encoding="utf-8-sig") as f:
        cred_data = json.loads(f.read().replace(" ", " "))
    if not firebase_admin._apps:
        firebase_admin.initialize_app(credentials.Certificate(cred_data))
    db = firestore.client()

    # For every date in range, find existing titles (dedup) AND the highest existing
    # sequence number already used (so new ids continue after it, never collide) —
    # mirrors upload_to_firestore.py's get_max_seq_for_date, since the daily cron
    # already populated Jul 14/15 partially before this backfill.
    all_dates = sorted({r["parsed_date"] for r in releases})
    existing_titles_by_date = {}
    seq_by_date = {}
    for date_str in all_dates:
        docs = list(db.collection("pressReleases").where("dateValue", "==", date_str).stream())
        existing_titles_by_date[date_str] = {d.to_dict().get("title", "").strip() for d in docs}
        max_seq = 0
        prefix = date_str.replace("-", "")
        for d in docs:
            if d.id.startswith(prefix) and len(d.id) == len(prefix) + 3:
                try:
                    max_seq = max(max_seq, int(d.id[len(prefix):]))
                except ValueError:
                    pass
        seq_by_date[date_str] = max_seq
        if docs:
            print(f"  {date_str}: {len(docs)} existing, max seq {max_seq:03d}")

    new_docs = []  # (doc_id, data)
    skipped = 0

    for r in releases:
        date_value = r["parsed_date"]
        title = r["title"].strip()
        if title in existing_titles_by_date.get(date_value, set()):
            skipped += 1
            continue

        seq_by_date[date_value] = seq_by_date.get(date_value, 0) + 1
        doc_id = f"{date_value.replace('-', '')}{seq_by_date[date_value]:03d}"

        raw_dept = r.get("dept", "General")
        dept = DEPT_MAP.get(raw_dept, "Govt of TN")

        images = list(dict.fromkeys(r["all_links"].get("images", [])))
        pdfs = list(dict.fromkeys(r["all_links"].get("pdfs", [])))

        entry = {
            "id": int(doc_id),
            "dept": [dept],
            "date": month_date(date_value),
            "dateValue": date_value,
            "title": title,
            "summary": make_summary(title),
            "imageUrls": images,
            "pdfUrls": pdfs,
        }
        if r.get("primary_link") in HIGHLIGHT_LINKS:
            entry["highlight"] = True

        new_docs.append((doc_id, entry))

    print(f"Skipped {skipped} already-present Jul 14/15 releases; {len(new_docs)} new entries to add.")

    # ---- Write to pressReleases.ts ----
    lines = []
    for doc_id, e in new_docs:
        lines.append("  {")
        lines.append(f"    id: {e['id']},")
        dept_arr = ", ".join(f'"{ts_escape(d)}"' for d in e["dept"])
        lines.append(f"    dept: [{dept_arr}],")
        lines.append(f'    date: "{ts_escape(e["date"])}",')
        lines.append(f'    dateValue: "{e["dateValue"]}",')
        lines.append(f'    title: "{ts_escape(e["title"])}",')
        lines.append(f'    summary: "{ts_escape(e["summary"])}",')
        img_arr = ", ".join(f'"{ts_escape(u)}"' for u in e["imageUrls"])
        lines.append(f"    imageUrls: [{img_arr}],")
        pdf_arr = ", ".join(f'"{ts_escape(u)}"' for u in e["pdfUrls"])
        pdf_line = f"    pdfUrls: [{pdf_arr}]" + (",\n    highlight: true" if e.get("highlight") else "")
        lines.append(pdf_line)
        lines.append("  },")
    snippet = "\n".join(lines)

    with open(TS_PATH, encoding="utf-8") as f:
        ts_content = f.read()
    assert ts_content.rstrip().endswith("];")
    body = ts_content.rstrip()[: -len("];")].rstrip()
    if new_docs and not body.endswith(","):
        body += ","
    ts_content = body + "\n" + snippet + "\n];\n"
    with open(TS_PATH, "w", encoding="utf-8") as f:
        f.write(ts_content)
    print(f"Appended {len(new_docs)} entries to {TS_PATH}")

    # ---- Push to Firestore ----
    CHUNK = 400
    for i in range(0, len(new_docs), CHUNK):
        batch = db.batch()
        for doc_id, e in new_docs[i:i + CHUNK]:
            batch.set(db.collection("pressReleases").document(doc_id), e)
        batch.commit()
        print(f"  Firestore pressReleases: committed {min(i + CHUNK, len(new_docs))}/{len(new_docs)}")

    print("Done.")


if __name__ == "__main__":
    main()
