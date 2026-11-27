"""Build a Social Planner CSV for one client: 30 days of done-for-you posts plus every holiday
in the next 12 months, with the client's details filled in.

Usage (from this folder):
  python build_client_csv.py --business "Glass City Roofing" --owner "Mike" --city "Toledo" \
      --trade "roofing" --service1 "Roof Replacement" --service2 "Roof Repair" \
      --service3 "Gutters" --booking "https://example.com/book" --phone "(419) 555-0100" \
      --start 2026-12-01

Writes <business-slug>-social.csv (upload file) and <business-slug>-photo-list.csv (what photo
to attach to each post). Social Planner > Upload CSV. The CSV columns match the planner's basic
sample file. If the planner's sample columns ever change, edit COLUMNS below.
"""
import argparse
import csv
import re
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from posts import EVERGREEN, HOLIDAYS  # noqa: E402

COLUMNS = ["postAtSpecificTime (YYYY-MM-DD HH:mm:ss)", "content", "link (OGmetaUrl)", "imageUrls", "gifUrl", "videoUrls"]
POST_TIME = "10:00:00"


def nth_weekday(year, month, weekday, n):
    """n-th weekday (Mon=0) of a month; n=-1 means the last one."""
    if n > 0:
        d = date(year, month, 1)
        d += timedelta(days=(weekday - d.weekday()) % 7)
        return d + timedelta(weeks=n - 1)
    d = date(year + (month == 12), month % 12 + 1, 1) - timedelta(days=1)
    return d - timedelta(days=(d.weekday() - weekday) % 7)


def easter(year):
    a, b, c = year % 19, year // 100, year % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    month = (h + l - 7 * m + 114) // 31
    day = (h + l - 7 * m + 114) % 31 + 1
    return date(year, month, day)


def holiday_date(rule, year):
    kind = rule[0]
    if kind == "fixed":
        return date(year, rule[1], rule[2])
    if kind == "nth":
        return nth_weekday(year, rule[1], rule[2], rule[3])
    if kind == "easter":
        return easter(year)
    if kind == "after_thanksgiving":
        return nth_weekday(year, 11, 3, 4) + timedelta(days=rule[1])
    raise ValueError(rule)


def fill(text, v):
    for key, val in v.items():
        text = text.replace("{" + key + "}", val)
    left = re.findall(r"\{[a-z0-9_]+\}", text)
    if left:
        raise SystemExit(f"Unfilled placeholder(s) {left} in: {text[:60]}")
    return text


def main():
    p = argparse.ArgumentParser()
    for name in ["business", "owner", "city", "trade", "service1", "service2", "service3", "booking", "phone"]:
        p.add_argument(f"--{name}", required=True)
    p.add_argument("--start", required=True, help="First post date, YYYY-MM-DD")
    p.add_argument("--no-holidays", action="store_true")
    a = p.parse_args()
    v = {k: getattr(a, k) for k in ["business", "owner", "city", "trade", "service1", "service2", "service3", "booking", "phone"]}
    start = datetime.strptime(a.start, "%Y-%m-%d").date()
    end = start + timedelta(days=365)

    rows = []  # (date, content, photo idea)
    for i, (text, photo) in enumerate(EVERGREEN):
        rows.append((start + timedelta(days=i), fill(text, v), photo))

    if not a.no_holidays:
        for year in (start.year, start.year + 1):
            for name, rule, text, photo in HOLIDAYS:
                d = holiday_date(rule, year)
                if start <= d < end:
                    rows.append((d, fill(text, v), f"{name}: {photo}"))

    # A holiday that lands on an evergreen day replaces that day's evergreen post (the evergreen
    # post moves to the end of the 30-day run so nothing is lost).
    by_day = {}
    bumped = []
    for d, text, photo in rows:
        if d in by_day and "Holiday" not in by_day[d][2]:
            bumped.append(by_day[d])
        by_day[d] = (d, text, photo if ":" not in photo else "Holiday | " + photo)
    next_free = start + timedelta(days=len(EVERGREEN))
    for _, text, photo in bumped:
        while next_free in by_day:
            next_free += timedelta(days=1)
        by_day[next_free] = (next_free, text, photo)

    slug = re.sub(r"[^a-z0-9]+", "-", a.business.lower()).strip("-")
    final = sorted(by_day.values())
    with open(f"{slug}-social.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(COLUMNS)
        for d, text, _ in final:
            w.writerow([f"{d.isoformat()} {POST_TIME}", text, "", "", "", ""])
    with open(f"{slug}-photo-list.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["date", "photo to attach", "post starts with"])
        for d, text, photo in final:
            w.writerow([d.isoformat(), photo, text[:60]])
    print(f"Wrote {len(final)} posts to {slug}-social.csv and the photo list to {slug}-photo-list.csv")


if __name__ == "__main__":
    main()
