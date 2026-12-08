# SahiNahi

An Indian take on a review aggregator. Every review is either **Sahi** (fresh, worth it) or **Nahi** (rotten, skip it), and a title's score is the percentage of Sahi reviews. It covers Bollywood and regional cinema (Tamil, Telugu, Malayalam, Kannada, Bengali, Marathi) plus OTT series.

**Live site:** https://ponderingdemocritus.github.io/sahinahi/

It's a static site: plain HTML, CSS and JavaScript with no build step and no backend. It makes no network requests to third parties (no CDNs, fonts or images are loaded from elsewhere).

| Home (desktop) | Title page (desktop) |
| --- | --- |
| ![Home, desktop](screenshots/home-desktop.png) | ![Title page, desktop](screenshots/title-desktop.png) |

| Home (mobile) | Title page (mobile) | Title page (mobile, dark) |
| --- | --- | --- |
| ![Home, mobile](screenshots/home-mobile.png) | ![Title page, mobile](screenshots/title-mobile.png) | ![Title page, mobile, dark](screenshots/title-mobile-dark.png) |

## Features

- **Homepage** with Trending, New Releases and Certified Sahi shelves, a featured title, a search box and quick language links.
- **Title pages** with generated poster art, synopsis, language, release date, type and OTT platform, genres, director or creator, lead cast, **critic Sahi%** and **audience Sahi%** (with Sahi/Nahi counts), and critic and audience reviews.
- **Search** across title, cast, director, language, platform and genre, available from the header and from Browse.
- **Filters** by language, genre and type (movie or OTT series), a "Certified Sahi only" toggle, and sorting by critic %, audience %, newest or A–Z. Filter state lives in the URL, so a filtered view can be shared.
- **Accounts:** sign up, log in and log out. A logged-in user can rate each title once, Sahi or Nahi, with a short review of up to 280 characters. They can edit or delete that rating, and the audience Sahi% updates immediately.
- **Certified Sahi badge**, shown only on qualifying titles (see the rule below).
- **Responsive** layout for phones from 375px wide up to desktop, light and dark themes (follows the system setting, with a toggle), and keyboard support (skip link, visible focus, labelled controls).
- **Deep links** use hash routing (`#/title/rrr`, `#/browse?lang=Tamil&genre=Legal`), so they work on GitHub Pages under a sub-path with no server rewrites.

## The Certified Sahi rule

> A title is **Certified Sahi** when its **critic Sahi% is 75% or higher** AND it has **at least 5 critic reviews**.

- Audience ratings do not affect the badge.
- The check uses the exact ratio, not the rounded percentage (`sahi × 100 ≥ 75 × total`).
- The rule is shown on the homepage, on the About page (`#/about`) and on every title page, where a line explains why that title does or doesn't qualify.

With the seed data, **15 of 23** titles qualify: 3 Idiots, Dangal, Gully Boy, Andhadhun, 12th Fail, Jai Bhim, Super Deluxe, RRR, Drishyam, Kumbalangi Nights, Manjummel Boys, Sairat (exactly 75%, the edge case), Panchayat, Scam 1992 and The Family Man.

These **8** do not: Vikram (67%), Baahubali 2 (70%), Pushpa: The Rise (44%), KGF: Chapter 1 (56%), Kantara (67%), Paatal Lok (57%), and Pather Panchali (100%, but only 4 critic reviews) and Court (100%, but only 3 critic reviews).

## How scores are computed

- **Critic Sahi%** = Sahi critic reviews ÷ all critic reviews, rounded for display.
- **Audience Sahi%** = (seeded demo Sahi ratings + Sahi ratings from accounts in this browser) ÷ (all seeded ratings + all ratings from accounts in this browser).
- A score of 60% or more is shown with the green Sahi mark, and below 60% with the red Nahi mark. This only affects the icon. The badge follows the rule above.

## Data notes

- **Titles are real.** Each title's name, year, release date, language, type, OTT platform, genres, director or creator and lead cast come from public record. Release dates are the original Indian release or the series premiere date. Court premiered at Venice in 2014; the date shown for it is the Indian theatrical release (17 April 2015).
- **Critic reviews are illustrative demo data.** Critic names ("Demo Critic A") and outlets ("Sample Review Desk") are fictional. No real critics, publications or reviews are quoted, and the Sahi/Nahi counts were chosen to exercise the badge rule. They do not reflect real critical reception. The site says this on every title page and in the footer.
- **Seeded audience ratings are demo data** too, so audience scores aren't empty on a first visit. Written seed reviews are labelled "demo".
- **Trending and New Releases are curated flags** in `js/data.js`, not live data.
- **Posters are generated in-app** as inline SVG (a gradient per language, the title, the year and a motif). No studio artwork is used.
- **Accounts are a demo and live only in the visitor's browser.** Users, sessions and ratings are stored in `localStorage` on that device. Nothing is sent to a server, other visitors can't see your ratings, and clearing site data removes everything. Passwords are never stored in plain text: each user gets a random 16-byte salt and the site stores `SHA-256(salt + ":" + password)` via Web Crypto. That's fine for a demo but is **not** production-grade auth (a real site would use a server and a slow KDF), so don't reuse a real password. If storage is blocked, the site still renders and uses an in-memory fallback.

## Run locally

Any static file server works. Web Crypto needs `localhost` or HTTPS, so open the site from `localhost` rather than `file://`.

```bash
cd sahinahi
python3 -m http.server 8000
# open http://localhost:8000/
```

To deploy on GitHub Pages, push the folder contents to a repo and enable Pages from the branch root. All asset paths are relative and `.nojekyll` is included, so it works at `https://<user>.github.io/sahinahi/`.

## Project structure

```
sahinahi/
├── index.html        # App shell: header, main outlet, footer
├── favicon.svg
├── css/styles.css    # Theme tokens (light/dark), layout, components
├── js/data.js        # Seed titles (real facts) + demo critic/audience data
├── js/store.js       # localStorage wrapper, accounts (salted SHA-256), ratings, scores, badge rule
├── js/poster.js      # Generated SVG poster art
├── js/app.js         # Hash router and views (home, browse, title, auth, about)
├── screenshots/      # README screenshots (desktop + mobile)
├── .nojekyll
├── LICENSE           # MIT
└── README.md
```

## License

MIT. See [LICENSE](LICENSE). Film and series titles and names are the property of their respective owners. This is an unofficial fan-made demo.
