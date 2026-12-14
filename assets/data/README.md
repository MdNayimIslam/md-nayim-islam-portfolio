# Campaign reports

Both Results and Ad reports load the same aggregate snapshots from `ad-reports.json`
through `ad-reports.js`. Publish only verified figures. Keep the source and reporting
period with each snapshot. Do not add personal records, access keys or account IDs.

- Google monthly summaries pair the account total with a campaign subset. Never add those columns together.
- Online Dermatologist uses click dates and unrounded daily costs for days with impressions.
- Meta cost per lead uses Facebook spend divided by Facebook leads. Other placements contribute only to the all-placement count.
- TikTok rows cover campaigns with delivery in the stated month. Conversions do not establish paid bookings.

When refreshing snapshots, bump the data URL in the shared script and the script version in both pages. Recheck static case studies and highlight cards against the new reporting periods.

# Website analytics (Google Analytics 4 and Microsoft Clarity)

The **Google Analytics & Clarity** section of the Tracking page (`tracking.html`) reads
`assets/data/analytics.json`.

- Each brand has a `"ga4"` block and a `"clarity"` block, each with `"verified": false`.
- Only verified reports or explicitly illustrative examples are displayed at `tracking.html#analytics`.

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
