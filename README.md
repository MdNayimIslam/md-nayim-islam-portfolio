# Md Nayim Islam Portfolio

Personal portfolio of Md Nayim Islam: client websites, paid media (Google, Meta and TikTok Ads), campaign creative, products and data science work.

Live: https://md-nayim-islam-portfolio.vercel.app

## Pages

- `index.html`: home: services, client case studies, ad results, products, experience, education, skills, awards and contact
- `demos.html`: video and image creative library with a filterable grid and media viewer
- `booking-demo.html`: interactive sample of the BSc hotel booking project

## Stack

Plain HTML, CSS and JavaScript with no build step. Vercel serves the project root (`vercel.json`). Fonts: Inter Tight, Instrument Serif and JetBrains Mono, self-hosted in `assets/fonts`.

## Local preview

```sh
python3 -m http.server 8107
```

Then open http://localhost:8107.

## Content notes

- Campaign figures come from dated Google Ads summaries, Google Ads account data and a Meta notification, and describe only the named campaigns and periods.
- `assets/trailers/`: a 24-second trailer per client site plus a 30-second portfolio showreel, animated in each client's brand colours (kinetic type, colour wipes, pop-up fact cards). `hero-loop.mp4` is a silent 8-second cut of the showreel for the hero card. Facts and prices on screen were taken from each live site in December 2026; the soundtracks are synthesised.
- The homepage shows four favourites in the Creative studio section; the full library of 44 concept ads, explainers and intros lives on `demos.html` (open it pre-filtered with `demos.html#concept` or `#animation`).
- `assets/explainers/`: a 34-second service explainer animation per client, built from each site's own steps, prices and credentials.
- `assets/intro/`: a 10-second brand intro in 16:9 and 1:1.
- `assets/ads/kinetic-*.mp4` and `review-*.mp4`: two extra 9:16 ad concepts per site. Review ads quote reviews exactly as shown on the live sites; ADHD Health and Pharma Aesthetics show no review text, so theirs use credentials instead.
- The results dashboard on the homepage uses daily Google Ads data for the Online Dermatologist campaign (31 Mar – 22 Apr 2026), pulled through Supermetrics on 12 Dec 2026. Totals match the account: 9,277 impressions, 428 clicks, £401.38, 3 conversions.
- `assets/ads/`: ad concepts per client (15-second 9:16 motion ad, feed 1:1, story 9:16 and Google Display 1200×628), built from each site's live offer. They are concepts and carry no results.
- The portrait had a faint diagonal grid baked into the photo; it was removed by detecting the grid's regular spacing and inpainting only those lines.
- Motion respects `prefers-reduced-motion`: the kinetic headline, aura, scroll highlight, tilt and magnetic buttons switch off.
- Private repositories are described but not linked. Public projects link to their GitHub repositories.
