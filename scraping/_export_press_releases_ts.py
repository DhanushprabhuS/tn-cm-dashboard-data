"""
_export_press_releases_ts.py — One-shot: read the now-correct Firestore
`pressReleases` docs for 2026-07-14..2026-08-13 (authoritative, already
deduped/sequenced by sync_press_releases_aug13.py) and append them to
pressReleases.ts in one clean pass. Avoids re-deriving ids from the raw
scrape JSON a second time (source of the earlier sequencing bug).
"""

import json
import os
import sys

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

import firebase_admin
from firebase_admin import credentials, firestore
import google.cloud.firestore_v1 as fs1

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.join(SCRIPT_DIR, "..")
TS_PATH = os.path.join(REPO_ROOT, "pressReleases.ts")
CRED_PATH = os.path.join(REPO_ROOT, "cmotn-71d74-firebase-adminsdk-fbsvc-3819210b41.json")


def ts_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


def main():
    with open(CRED_PATH, encoding="utf-8-sig") as f:
        cred_data = json.loads(f.read().replace("\xa0", " "))
    if not firebase_admin._apps:
        firebase_admin.initialize_app(credentials.Certificate(cred_data))
    db = firestore.client()
    FieldPath = fs1.field_path.FieldPath

    docs = list(
        db.collection("pressReleases")
        .order_by(FieldPath.document_id())
        .start_at(["20260714000"])
        .end_at(["20260813999"])
        .stream()
    )
    print(f"Fetched {len(docs)} docs from Firestore for 2026-07-14..2026-08-13")

    lines = []
    for d in docs:
        e = d.to_dict()
        lines.append("  {")
        lines.append(f"    id: {e['id']},")
        dept_arr = ", ".join(f'"{ts_escape(x)}"' for x in e.get("dept", []))
        lines.append(f"    dept: [{dept_arr}],")
        lines.append(f'    date: "{ts_escape(e["date"])}",')
        lines.append(f'    dateValue: "{e["dateValue"]}",')
        lines.append(f'    title: "{ts_escape(e["title"])}",')
        lines.append(f'    summary: "{ts_escape(e["summary"])}",')
        img_arr = ", ".join(f'"{ts_escape(u)}"' for u in e.get("imageUrls", []))
        lines.append(f"    imageUrls: [{img_arr}],")
        pdf_arr = ", ".join(f'"{ts_escape(u)}"' for u in e.get("pdfUrls", []))
        pdf_line = f"    pdfUrls: [{pdf_arr}]"
        if e.get("highlight"):
            pdf_line += ",\n    highlight: true"
        lines.append(pdf_line)
        lines.append("  },")
    snippet = "\n".join(lines)

    with open(TS_PATH, encoding="utf-8") as f:
        ts_content = f.read()
    assert ts_content.rstrip().endswith("];")
    body = ts_content.rstrip()[: -len("];")].rstrip()
    if docs and not body.endswith(","):
        body += ","
    ts_content = body + "\n" + snippet + "\n];\n"
    with open(TS_PATH, "w", encoding="utf-8") as f:
        f.write(ts_content)
    print(f"Wrote {len(docs)} entries to {TS_PATH}")


if __name__ == "__main__":
    main()
