# How to update the 12-month ad reports

All numbers on the **Ad reports** page (`ad-reports.html`) come from one file:
`assets/data/ad-reports.json`.

The file starts with **sample numbers** so you can see the design. Sample reports are
hidden from visitors. Each report appears on the public site only after you put in the
real figures and switch it to verified.

## See every report, including the samples

Add `?preview` to the address:

`https://md-nayim-islam-portfolio.vercel.app/ad-reports.html?preview`

Sample reports show a yellow **Sample data** label in preview mode.

## Edit a report on GitHub

1. Open `assets/data/ad-reports.json` on GitHub and click the pencil icon (Edit).
2. Find the brand by `"name"` and then the platform: `"google"`, `"meta"` or `"tiktok"`.
3. Change the twelve month lines to the real figures from the platform's monthly report.
   Each line looks like this:

   ```json
   { "month": "2025-12", "spend": 6619.32, "impressions": 21109, "clicks": 1021, "conversions": 33, "revenue": 19111.03 }
   ```

   | Field | What to enter |
   |---|---|
   | `spend` | Amount spent / cost that month, in pounds (no £ sign, no commas) |
   | `impressions` | Impressions |
   | `clicks` | Clicks (Google), link clicks (Meta) or clicks (TikTok) |
   | `conversions` | Sales / results / conversions |
   | `revenue` | Conversion value or purchase value, in pounds |

   CTR, CPC, cost per result and ROAS are worked out automatically.
4. You can also change `"account"` and `"campaign"` to the real account and campaign names,
   and `"result"` (per brand) to the result name, such as `"Purchases"` or `"Assessment bookings"`.
5. When every month of that report is real, change `"verified": false` to `"verified": true`.
6. Click **Commit changes**.

As soon as one report is verified, the "12-month ad reports" button appears on the homepage
in the Results section, and that report becomes visible on the Ad reports page.

## Rules that keep the file working

- Keep the quotes, commas and brackets exactly as they are. Only change the numbers and names.
- Use plain numbers: `6619.32`, not `£6,619.32`.
- To remove a platform a brand did not use, delete that whole `"google": { ... }` block,
  including the comma that separates it from the next block.
- If the page shows "The reports could not be loaded", a comma or bracket is missing.
  Paste the file into a JSON checker such as jsonlint.com to find the line.

---

# Website analytics (Google Analytics 4 and Microsoft Clarity)

The **Google Analytics & Clarity** section of the Tracking page (`tracking.html`) reads
`assets/data/analytics.json`. It works the same way as the ad reports:

- Each brand has a `"ga4"` block and a `"clarity"` block, each with `"verified": false`.
- While nothing is verified, the whole section is hidden from visitors.
- Preview everything at `tracking.html?preview#analytics`.

**Google Analytics 4** (Reports → Acquisition / Engagement, one month at a time):

| Field | Where to find it in GA4 |
|---|---|
| `users` | Active users |
| `newUsers` | New users |
| `sessions` | Sessions |
| `engagedSessions` | Engaged sessions |
| `keyEvents` | Key events |
| `avgEngagementSec` | Average engagement time, in seconds |

The `"channels"` list is the year's Sessions and Key events by *Session primary channel group*.

**Microsoft Clarity** (Dashboard, one month at a time):

| Field | Clarity metric |
|---|---|
| `sessions` | Sessions |
| `pagesPerSession` | Pages per session |
| `scrollDepth` | Scroll depth (%) |
| `activeTimeSec` | Active time, in seconds |
| `deadClicks`, `rageClicks`, `quickBacks`, `excessiveScroll` | The % of sessions shown for each insight |

`"devices"` is the share of sessions by device (Mobile, Desktop, Tablet).

# Lead tracking and conversion data

`assets/data/tracking.json` holds the real lead tracker, Meta Conversions API and Google Ads
conversion figures. It contains **counts only**. Never add names, emails, phone numbers or notes.
