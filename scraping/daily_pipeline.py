"""
daily_pipeline.py — Daily tn.gov.in press-release sync (run by GitHub Actions at 7 PM IST,
see .github/workflows/daily-scrape.yml).

Scrapes a rolling window (default: today and the 3 days before it, in IST) from the
month archive(s) and the live press-release page, then hands the releases to
sync_press_releases.sync(), which writes the new ones to the Firestore `pressReleases`
collection AND appends them to pressReleases.ts with YYYYMMDD### ids. Releases already in
Firestore (same date + title) are skipped, so overlapping windows are safe and a missed
day is picked up by the next run.

Usage:
  python daily_pipeline.py                              # today + previous 3 days (IST)
  python daily_pipeline.py --days 7                     # today + previous 7 days
  python daily_pipeline.py --date 2026-12-24            # one day
  python daily_pipeline.py --start 2026-12-01 --end 2026-12-24
  python daily_pipeline.py --dry-run                    # scrape + preview, write nothing

Credentials: FIREBASE_SA_KEY env var (CI) or the local key file — see
sync_press_releases.get_db().

Exits non-zero when tn.gov.in cannot be fetched, so a failed scrape shows up as a failed
workflow run instead of a silent success.
"""

import argparse
import base64
import os
import sys
import time
from datetime import date, datetime, timedelta, timezone

import requests
from bs4 import BeautifulSoup

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from press_release_script import extract_press_release, parse_site_date  # noqa: E402
from sync_press_releases import sync  # noqa: E402

IST = timezone(timedelta(hours=5, minutes=30))
LIVE_URL = "https://www.tn.gov.in/press_release.php"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "en-IN,en;q=0.9",
}
TIMEOUT = (20, 90)          # (connect, read) seconds — the site is slow
RETRY_WAITS = [15, 45, 90]  # seconds to wait before each retry


def archive_url(year: int, month: int) -> str:
    m = base64.b64encode(f"{month:02d}".encode()).decode()
    y = base64.b64encode(str(year).encode()).decode()
    return f"https://www.tn.gov.in/press_release_archieves.php?field_press_month_value={m}&field_press_date_value={y}"


def fetch(session: requests.Session, url: str) -> bytes:
    """GET with retries; raises the last error if every attempt fails."""
    last = None
    for attempt in range(len(RETRY_WAITS) + 1):
        try:
            resp = session.get(url, headers=HEADERS, timeout=TIMEOUT)
            resp.raise_for_status()
            return resp.content
        except requests.RequestException as e:
            last = e
            print(f"    attempt {attempt + 1} failed: {e}")
            if attempt < len(RETRY_WAITS):
                time.sleep(RETRY_WAITS[attempt])
    raise last


def releases_in_window(html: bytes, start: date, end: date) -> list:
    soup = BeautifulSoup(html, "html.parser")
    out = []
    for item in soup.find_all("li", class_="pr-list-group-item"):
        span = item.find("span", class_="tag-label")
        if not span:
            continue
        item_dt = parse_site_date(span.get_text(strip=True))
        if item_dt is None or not (start <= item_dt.date() <= end):
            continue
        pr = extract_press_release(item, item_dt.strftime("%B %d ,%Y"))
        pr["parsed_date"] = item_dt.strftime("%Y-%m-%d")
        out.append(pr)
    return out


def months_between(start: date, end: date) -> list:
    months, cur = [], date(start.year, start.month, 1)
    while cur <= end:
        months.append((cur.year, cur.month))
        cur = date(cur.year + (cur.month == 12), cur.month % 12 + 1, 1)
    return months


def scrape(start: date, end: date, today: date) -> tuple:
    """Returns (releases, failed_urls). Archives first, then the live page (it carries
    the newest releases, which may not be in the month archive yet)."""
    urls = [archive_url(y, m) for y, m in months_between(start, end)]
    if end >= today - timedelta(days=7):
        urls.append(LIVE_URL)

    session = requests.Session()
    releases, failed = [], []
    for url in urls:
        print(f"  Fetching {url}")
        try:
            found = releases_in_window(fetch(session, url), start, end)
        except requests.RequestException:
            failed.append(url)
            continue
        print(f"    {len(found)} releases in window")
        releases += found
    # Stable sort: keeps the site's order within a day, as the backfills did.
    releases.sort(key=lambda r: r["parsed_date"])
    return releases, failed


def main():
    ap = argparse.ArgumentParser(description="Scrape tn.gov.in press releases and sync Firestore + pressReleases.ts")
    ap.add_argument("--days", type=int, default=3, help="also re-check this many days before --end (default 3)")
    ap.add_argument("--date", help="scrape a single day, YYYY-MM-DD")
    ap.add_argument("--start", help="window start, YYYY-MM-DD")
    ap.add_argument("--end", help="window end, YYYY-MM-DD (default: today in IST)")
    ap.add_argument("--dry-run", action="store_true", help="scrape and preview; write nothing")
    args = ap.parse_args()

    parse = lambda s: datetime.strptime(s.strip(), "%Y-%m-%d").date()  # noqa: E731
    today = datetime.now(IST).date()
    if args.date:
        start = end = parse(args.date)
    else:
        end = parse(args.end) if args.end else today
        start = parse(args.start) if args.start else end - timedelta(days=args.days)
    if start > end:
        sys.exit(f"start {start} is after end {end}")

    print(f"=== TN press releases {start} .. {end} (today IST: {today}) ===")
    print("[1/2] Scraping tn.gov.in")
    releases, failed = scrape(start, end, today)
    print(f"  {len(releases)} listings found")

    if failed and not releases:
        print(f"ERROR: could not fetch tn.gov.in ({len(failed)} page(s)); nothing synced.")
        sys.exit(2)

    print("[2/2] Syncing Firestore + pressReleases.ts")
    new = sync(releases, dry_run=args.dry_run)
    for e in new:
        print(f"  + {e['id']}{' [highlight]' if e.get('highlight') else ''} {e['title'][:100]}")

    if failed:
        print(f"ERROR: {len(failed)} page(s) could not be fetched: {failed}")
        sys.exit(1)
    print("Done.")


if __name__ == "__main__":
    main()
