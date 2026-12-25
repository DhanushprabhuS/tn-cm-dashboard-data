"""
sync_press_releases.py — Write scraped tn.gov.in press releases into BOTH the Firestore
`pressReleases` collection and pressReleases.ts, in a single pass so ids are identical
in both places. Used by the daily pipeline (daily_pipeline.py) and for backfills.

Backfill usage (from a scrape saved by press_release_script.py --start-date ...):
  python sync_press_releases.py --dry-run          # preview, writes nothing
  python sync_press_releases.py                    # Aug 14 - Dec 12, 2026 backfill files
  python sync_press_releases.py --results results_dec12_dec25.json \
         --summaries summaries_dec12_dec25.json    # any later scrape

Safe to re-run: releases whose (dateValue, title) already exist in Firestore are
skipped, new ids continue after the highest sequence already used for that date, and
ids already present in pressReleases.ts are not appended twice.

Summaries: taken from a summaries JSON (keyed by primary link, written from the official
release documents) when given, otherwise derived from the title.

Credentials: FIREBASE_SA_KEY env var (service-account JSON, as set in GitHub Actions)
or the local ../cmotn-71d74-firebase-adminsdk-fbsvc-3819210b41.json file.

History: created as sync_press_releases_dec12.py for the Aug 14 - Dec 12, 2026 backfill
(after sync_press_releases_aug13.py); renamed when the daily pipeline started reusing it.
"""

import argparse
import json
import os
import re
import sys
from datetime import datetime

if sys.stdout.encoding and sys.stdout.encoding.lower() != "utf-8":
    sys.stdout.reconfigure(encoding="utf-8")

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.join(SCRIPT_DIR, "..")
RESULTS_PATH = os.path.join(SCRIPT_DIR, "results_aug14_dec12.json")
SUMMARIES_PATH = os.path.join(SCRIPT_DIR, "summaries_aug14_dec12.json")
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
    "Electricity": "Energy Dept",
}

# Major industrial / corporate / foreign-investor meetings and investment events with
# the Chief Minister -> highlight: true (README rule 6). Matched on (dateValue, title
# substring) so both language versions of a release are covered.
HIGHLIGHTS = [
    ("2026-09-10", "visited the United Kingdom to facilitate investments"),
    ("2026-09-14", "European Auto Components Manufacturer"),
    ("2026-09-14", "Ashok Leyland, Finolex Industries"),
    ("2026-09-14", "MoU signed with Wilson Power Solutions"),
    ("2026-09-14", "two MoUs signed to establish and expand Global Capability Centres"),
    ("2026-09-14", "Samvardhana Motherson"),
    ("2026-09-15", "MoUs signed with leading Global Companies"),
    ("2026-09-17", "visited the United Kingdom to promote investments"),
    ("2026-09-18", "Walgreens India"),
    ("2026-09-21", "Starbucks Coffee"),
    ("2026-10-15", "Sajjan Jindal"),
    ("2026-10-15", "bilateral talks with Singapore delegation"),
    ("2026-10-15", "CapitaLand Data Center"),
    ("2026-10-15", "Semiconductor Ecosystem Plan"),
    ("2026-10-27", "United Parcel Service"),
    ("2026-10-28", "Schneider Electric"),
    ("2026-11-18", "Confederation of Indian Industry"),
    ("2026-11-19", "Renault Group CEO"),
    ("2026-11-23", "NLC India Limited"),
    ("2026-11-23", "Hong Fu Company"),
    ("2026-11-24", "Federation of Automobile Dealers"),
    ("2026-11-25", "Vetri Tamil Nadu Investment and Implementation Conference"),
    ("2026-11-30", "MoU Signing with Intuitive"),
    ("2026-12-04", "Cheyyar SEZ Developers"),
    ("2026-12-21", "Naruvi Hospitals Chairman and Managing Director"),
    ("2026-12-24", "new industrial investment projects with an outlay"),
]


def ts_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


HONBLE = r"Ho[’'`]?n[’'`]?ble"


def make_summary(title: str) -> str:
    """Title -> sentence. Replaces the honorific without leaving 'the The ...'."""
    s = re.sub(r"\s+", " ", title).strip()
    s = re.sub(rf"\bThe {HONBLE}\b\s*", "The ", s)
    s = re.sub(rf"\bthe {HONBLE}\b\s*", "the ", s)
    s = re.sub(rf"^{HONBLE}\b\s*", "The ", s)
    s = re.sub(rf"\b{HONBLE}\b\s*", "the ", s)
    s = re.sub(r"\s+-\s*$", "", s)
    if not s.endswith((".", "!", "?")):
        s += "."
    return s


def human_date(date_value: str) -> str:
    d = datetime.strptime(date_value, "%Y-%m-%d")
    return f"{d.strftime('%B')} {d.day}, {d.year}"


def primary_link(r: dict) -> str:
    links = r["all_links"]
    return (links.get("pdfs") or [None])[0] or links.get("main") or (links.get("images") or [""])[0]


def merge_duplicates(releases: list) -> list:
    """The archive sometimes lists one release twice (same date + title) with different
    attachments. Collapse them into one entry carrying the union of links."""
    merged, index = [], {}
    for r in releases:
        key = (r["parsed_date"], r["title"].strip())
        if key in index:
            tgt = merged[index[key]]["all_links"]
            for kind in ("images", "pdfs"):
                tgt[kind] = list(dict.fromkeys(tgt.get(kind, []) + r["all_links"].get(kind, [])))
            continue
        index[key] = len(merged)
        merged.append(json.loads(json.dumps(r)))
    return merged


# For unattended daily runs: CMO releases whose title reads like an investment /
# corporate meeting. Tuned on Aug 14 - Dec 24, 2026: matches 26 of the 27 hand-picked
# highlights above with 1 false positive (an industrial-estate inauguration).
AUTO_HIGHLIGHT = re.compile(
    r"\b(?:MoUs?|invest(?:s|ed|ing|ments?|ors?)?|Global Capability Centres?|CEO"
    r"|Chairman and Managing Director|Industry|Industries|data cent(?:er|re))\b"
    r"|\b(?:meets?|called on|visits?)\b.*\b(?:Company|Limited|Ltd|Inc|Corporation|Group|executives)\b",
    re.I,
)


def is_highlight(date_value: str, title: str, dept: str = None) -> bool:
    if any(date_value == d and frag.lower() in title.lower() for d, frag in HIGHLIGHTS):
        return True
    return dept == "CMO" and bool(AUTO_HIGHLIGHT.search(title))


def to_ts(e: dict) -> str:
    lines = ["  {", f"    id: {e['id']},"]
    lines.append("    dept: [" + ", ".join(f'"{ts_escape(x)}"' for x in e["dept"]) + "],")
    lines.append(f'    date: "{ts_escape(e["date"])}",')
    lines.append(f'    dateValue: "{e["dateValue"]}",')
    lines.append(f'    title: "{ts_escape(e["title"])}",')
    lines.append(f'    summary: "{ts_escape(e["summary"])}",')
    lines.append("    imageUrls: [" + ", ".join(f'"{ts_escape(u)}"' for u in e["imageUrls"]) + "],")
    pdf = "    pdfUrls: [" + ", ".join(f'"{ts_escape(u)}"' for u in e["pdfUrls"]) + "]"
    if e.get("highlight"):
        pdf += ",\n    highlight: true"
    lines += [pdf, "  },"]
    return "\n".join(lines)


def get_db():
    """Firestore client from FIREBASE_SA_KEY (CI) or the local key file. The local key
    file is indented with non-breaking spaces (U+00A0), which JSON rejects, so they are
    normalised in both cases in case the secret was pasted from that file."""
    import firebase_admin
    from firebase_admin import credentials, firestore

    raw = (os.environ.get("FIREBASE_SA_KEY") or "").strip()
    if not raw:
        if not os.path.exists(CRED_PATH):
            sys.exit("No Firebase credentials: set the FIREBASE_SA_KEY secret/env var "
                     f"or place the service-account file at {CRED_PATH}")
        with open(CRED_PATH, encoding="utf-8-sig") as f:
            raw = f.read()
    raw = raw.lstrip("\ufeff")
    if not raw.startswith("{"):  # tolerate a base64-encoded secret
        import base64
        raw = base64.b64decode(raw).decode("utf-8-sig")
    cred_data = json.loads(raw.replace("\xa0", " "))
    if not firebase_admin._apps:
        firebase_admin.initialize_app(credentials.Certificate(cred_data))
    return firestore.client()


def sync(raw_releases: list, summaries: dict = None, dry_run: bool = False, db=None, ts_path: str = TS_PATH) -> list:
    """Create dashboard-schema docs for releases not yet in Firestore, write them to
    Firestore and append them to pressReleases.ts. Returns the list of new entries."""
    summaries = summaries or {}
    releases = merge_duplicates(raw_releases)
    print(f"{len(raw_releases)} scraped releases -> {len(releases)} after merging duplicate listings")
    if not releases:
        return []
    db = db or get_db()

    # Existing titles (dedup) and highest sequence per date already in Firestore.
    existing_titles, seq = {}, {}
    for date_value in sorted({r["parsed_date"] for r in releases}):
        docs = list(db.collection("pressReleases").where("dateValue", "==", date_value).stream())
        existing_titles[date_value] = {(d.to_dict().get("title") or "").strip() for d in docs}
        prefix = date_value.replace("-", "")
        seq[date_value] = max(
            [int(d.id[len(prefix):]) for d in docs
             if d.id.startswith(prefix) and len(d.id) == len(prefix) + 3 and d.id[len(prefix):].isdigit()],
            default=0,
        )

    new_docs, skipped, used_summaries = [], 0, 0
    for r in releases:
        date_value, title = r["parsed_date"], r["title"].strip()
        if title in existing_titles[date_value]:
            skipped += 1
            continue
        existing_titles[date_value].add(title)
        seq[date_value] += 1
        doc_id = f"{date_value.replace('-', '')}{seq[date_value]:03d}"

        link = primary_link(r)
        summary = summaries.get(link)
        if summary:
            used_summaries += 1
        entry = {
            "id": int(doc_id),
            "dept": [DEPT_MAP.get(r.get("dept", "General"), "Govt of TN")],
            "date": human_date(date_value),
            "dateValue": date_value,
            "title": title,
            "summary": summary or make_summary(title),
            "imageUrls": list(dict.fromkeys(r["all_links"].get("images", []))),
            "pdfUrls": list(dict.fromkeys(r["all_links"].get("pdfs", []))),
        }
        if is_highlight(date_value, title, r.get("dept")):
            entry["highlight"] = True
        new_docs.append((doc_id, entry))

    n_hl = sum(1 for _, e in new_docs if e.get("highlight"))
    print(f"Skipped {skipped} already in Firestore; {len(new_docs)} new "
          f"({n_hl} highlighted, {used_summaries} with document-based summaries)")
    if new_docs:
        print(f"  id range: {new_docs[0][0]} .. {new_docs[-1][0]}")
    in_range = {e["dateValue"] for _, e in new_docs}
    unmatched = [h for h in HIGHLIGHTS if h[0] in in_range and not any(is_highlight(h[0], e["title"]) and e["dateValue"] == h[0] for _, e in new_docs)]
    if unmatched and new_docs:
        print(f"  WARNING highlight patterns with no match: {unmatched}")

    if dry_run:
        for doc_id, e in new_docs[:3] + new_docs[-2:]:
            print(json.dumps(e, ensure_ascii=False)[:300])
        print("Dry run — nothing written.")
        return [e for _, e in new_docs]

    # ---- Firestore ----
    CHUNK = 400
    for i in range(0, len(new_docs), CHUNK):
        batch = db.batch()
        for doc_id, e in new_docs[i:i + CHUNK]:
            batch.set(db.collection("pressReleases").document(doc_id), e)
        batch.commit()
        print(f"  Firestore pressReleases: committed {min(i + CHUNK, len(new_docs))}/{len(new_docs)}")

    # ---- pressReleases.ts (append only, never duplicate an id) ----
    with open(ts_path, encoding="utf-8") as f:
        ts_content = f.read()
    ts_ids = set(re.findall(r"^\s*id:\s*(\d+)", ts_content, re.M))
    to_append = [e for doc_id, e in new_docs if doc_id not in ts_ids]
    if to_append:
        assert ts_content.rstrip().endswith("];")
        body = ts_content.rstrip()[: -len("];")].rstrip()
        if not body.endswith(","):
            body += ","
        ts_content = body + "\n" + "\n".join(to_ts(e) for e in to_append) + "\n];\n"
        with open(ts_path, "w", encoding="utf-8") as f:
            f.write(ts_content)
    print(f"Appended {len(to_append)} entries to pressReleases.ts")
    return [e for _, e in new_docs]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="preview only; write nothing")
    ap.add_argument("--results", default=RESULTS_PATH, help="scrape JSON (relative to scraping/)")
    ap.add_argument("--summaries", default=SUMMARIES_PATH, help="link->summary JSON (relative to scraping/)")
    args = ap.parse_args()

    with open(os.path.join(SCRIPT_DIR, args.results), encoding="utf-8") as f:
        raw = json.load(f)["press_releases"]
    summaries = {}
    summaries_path = os.path.join(SCRIPT_DIR, args.summaries)
    if os.path.exists(summaries_path):
        with open(summaries_path, encoding="utf-8") as f:
            summaries = json.load(f)
        print(f"Loaded {len(summaries)} document-based summaries")
    sync(raw, summaries, dry_run=args.dry_run)
    print("Done.")


if __name__ == "__main__":
    main()
