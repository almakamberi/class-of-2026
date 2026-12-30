# Shkolla Digjitale · Klasa e 2026

Faqja e Klasës së 2026: foto e të diplomuarve nga Demo dhe Dita e Diplomimit (23 dhjetor 2026, Starlabs, Prishtinë)
dhe një kartë për secilin nga 35 nxënësit. Kliko një kartë dhe aplikacioni hapet brenda një telefoni, gati për t'u provuar.

A static site with two pages, styled like shkolladigjitale.com:

- `index.html`: the graduates page (photo, total, the 35 names).
- `projects.html`: every project; click a card to try the app inside a phone, already filled with sample data, with "how to use" steps.

Shared files: `site.css` (look), `data.js` (names, project texts, how-to steps), `img/`, and `apps/` (the students' web builds).
No build step is needed to host it.

## Run it with Docker

```bash
docker compose up -d
```

Open http://localhost:8080/class-of-2026/ . Stop it with `docker compose down`.

## Host it on GitHub Pages

1. Keep the repository name `class-of-2026` (the apps are built for that path).
2. Settings > Pages > Build and deployment > "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<github-user>.github.io/class-of-2026/`.

`.nojekyll` must stay: without it GitHub Pages hides the apps' `_expo` folders.

## What runs live and what doesn't

- 25 apps run inside the page. LifeOS opens in its own tab (its in-browser database needs it). Quizzard opens its own site (quizzard.study).
- Sample data: `seeds.json` holds what each app finds saved the first time it opens; dates in it move forward with today.
  "Rifillo me të dhënat shembull" puts the sample data back. Each app keeps its saved data separate from the others.
- Shown with screenshots only: the Python and PHP projects that need a server (SmartBasket, Safe City Prishtina,
  CityCare, NextStep, Rentify), ThriftLoop (needs its backend), Mobile Chess (its game server is offline)
  and MovieHub (its build holds a private API key).
- Raporto Prishtina opens, but sending a report needs its server, so that step won't work online.

## Update the apps

The apps in `apps/` are copied from the students' folders by `tools/build-class-site.js` in the Demo Day Projects folder:

```bash
node tools/build-class-site.js                 # for /class-of-2026/
node tools/build-class-site.js /another-path/  # if the site lives somewhere else
```

Student names, projects, descriptions and how-to steps are in `data.js`. Sample data is in `seeds.json` (rerun the script after changing it).

## Faqet

| Faqja | Çfarë ka |
|---|---|
| `graduates.html` | Të gjithë brezat: Klasa e 2026 e para, brezat e tjerë "Së shpejti" (shto vitet te `SOON`) |
| `index.html` | Klasa e 2026: foto, totali, lista me 35 emra |
| `projects.html` | Projektet: kliko një kartë dhe aplikacioni hapet live |
| `champion-trials.html` | Edicionet e Champion Trials: 2026 i pari, 2027 "Së shpejti" |
| `champion-trials-2026.html` | 57 projektet e Champion Trials 2026 sipas shtëpive (të dhënat te `ct-2026.js`) |

**Gjuhët (SQ / EN / DE):** butonat në menu. Tekstet e faqeve janë te `i18n.js`, tekstet e projekteve te `i18n-data.js`. Lidhja `?lang=en` ose `?lang=de` hap faqen drejt në atë gjuhë.

**Nxënësit pixel:** `pixel.js` vizaton nxënës që ecin, shkruajnë dhe festojnë në çdo `<div class="pix">`. Nëse pajisja kërkon më pak lëvizje, ata qëndrojnë të palëvizur.
