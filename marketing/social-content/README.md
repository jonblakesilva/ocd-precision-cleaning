# Social Content Kit: 30 Days of Posts Plus Holidays

One command makes a ready-to-upload social media calendar for your business:

- **30 everyday posts**, one a day starting on the date you choose.
- **24 holidays and season starts** over the following 12 months. The dates are worked out automatically each year, so Easter, Thanksgiving and the rest are always right.

You also get a photo list that says which photo to attach to each post. Real photos of your crew and your jobs work best.

## Make the files (2 minutes)

You need Python 3 (free, no extra packages). From this folder, run one command with your own details:

```
python build_client_csv.py --business "Glass City Roofing" --owner "Mike" --city "Toledo" --trade "roofing" --service1 "Roof Replacement" --service2 "Roof Repair" --service3 "Gutters" --booking "https://your-booking-link" --phone "(419) 555-0100" --start 2026-12-01
```

Tip: use the same values as `src/config/business.ts` (business name, city, phone, `bookingUrl`).

You get two files in this folder:

- `<business>-social.csv`: the upload file. Posts go out at 10:00 AM.
- `<business>-photo-list.csv`: which photo to attach to each post.

Do not want the holidays? Add `--no-holidays`. Want to drop only some? Delete those rows before uploading.

## Upload

1. Open your CRM and go to its **Social Planner**, then choose the CSV upload option.
2. Download the planner's sample CSV once and check that its column headers match the first row of your file. If they differ, update `COLUMNS` in `build_client_csv.py` and run it again.
3. Upload the file, pick your connected Facebook, Instagram and Google accounts, and attach photos from the photo list.
4. Review the calendar, then approve.

The planner will not save posts until your social accounts are connected, so connect them first.

## Edit the posts

All post text lives in `posts.py`. Rules for the copy:

- Keep it short and local, with no prices or claims you cannot back up.
- No em dashes.
- Placeholders you can use: `{business}` `{owner}` `{city}` `{trade}` `{service1}` `{service2}` `{service3}` `{booking}` `{phone}`.

The generated CSV files are for one business only. Do not commit them to the template.
