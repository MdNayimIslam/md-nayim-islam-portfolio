# Md Nayim Islam Portfolio

Personal portfolio of Md Nayim Islam: client websites, paid media (Google, Meta and TikTok Ads), campaign creative, products and data science work.

Live: https://md-nayim-islam-portfolio.vercel.app

## Pages

- `index.html`: home: services, client case studies, ad results, Creative Studio, products, experience, education, skills, awards and contact
- `projects.html` covers 29 projects and a 32-chapter archive film.
- [FareQuay](https://farequay.web.app/) has a standalone 34-second tour and four views in `assets/tours/farequay/`. The walkthrough uses sample records in the local preview.
- `ad-reports.html` shares its six campaign views with the home page.
- `tracking.html` shows lead records, Meta updates, Google Ads actions and sample website analytics.
- `404.html` provides recovery links.
- `creative-work.html`: video and image creative library with a filterable grid and media viewer
- `hotel-booking.html`: BSc hotel booking case study and interactive room pricing

## Stack

Plain HTML, CSS and JavaScript with no build step. Vercel serves the project root (`vercel.json`). Fonts: Inter Tight, Instrument Serif and JetBrains Mono, self-hosted in `assets/fonts`.

## Run locally

```sh
python3 -m http.server 8107
```

Then open http://localhost:8107.

## Content notes

- Results and Ad reports share dated Google Ads, Meta and TikTok figures in `assets/data/ad-reports.json`. See `assets/data/README.md` for refresh instructions. The annual volume and cost charts show planning targets.
- `assets/trailers/`: a 24-second trailer per client site plus a 30-second portfolio showreel. The homepage also has a silent eight-second preview with a pause control. Facts and prices on screen were taken from each live site in December 2026; the soundtracks are synthesised.
- `assets/explainers/`: a 34-second service explainer animation per client, built from each site's own steps, prices and credentials.
- `assets/intro/`: a 10-second brand intro in 16:9 and 1:1.
- `assets/ads/kinetic-*.mp4` contains kinetic type concepts. Two additional vertical videos show credential-led creative for ADHD Health and Pharma Aesthetics.
- `assets/ads/`: ad concepts per client (15-second 9:16 motion ad, feed 1:1, story 9:16 and Google Display 1200×628), built from each site's live offer. They are concepts and carry no results.
- Private repositories are described but not linked. Public projects link to their GitHub repositories.
