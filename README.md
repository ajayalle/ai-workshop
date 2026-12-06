# MAP Bookstore — Frontend Demo

[![Quality CI](https://github.com/ajayalle/map-bookstore-frontend/actions/workflows/regression.yml/badge.svg?branch=main)](https://github.com/ajayalle/map-bookstore-frontend/actions/workflows/regression.yml)

A browser-based bookstore interface built as a web development workshop project. It demonstrates a catalog, interactive search, category filtering and a simulated shopping cart using vanilla JavaScript.

[Hosted demo](https://ai-workshop-beige.vercel.app) · [Project walkthrough](docs/DEMO.md) · [Quality workflow](https://github.com/ajayalle/map-bookstore-frontend/actions/workflows/regression.yml)

## Features

- Featured books and bestseller sections
- Book search and category filtering
- Shopping cart with quantity and total calculations
- Responsive navigation and layout
- Demonstration checkout and newsletter interactions

## Technology stack

HTML5, CSS3 and vanilla JavaScript. Google Fonts are loaded externally by the page.

## Run locally

```bash
git clone https://github.com/ajayalle/map-bookstore-frontend.git
cd map-bookstore-frontend
```

Open `index.html` in a browser, or serve the folder with Python (optional):

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and interface |
| `style.css` | Layout, styling and responsiveness |
| `catalog.js` | Sample book data and search logic |
| `notifications.js` | Toast notifications |
| `script.js` | DOM interactions and shopping cart |
| `tests/bookstore.test.cjs` | Regression tests |

## Tests

Run `node --test tests/bookstore.test.cjs` with Node.js 20 or newer. The tests load the scripts in the same order as the HTML and cover search, cart, notifications and keyboard category activation.

## Application flow

```mermaid
flowchart LR
    A[Sample catalog] --> B[Book cards]
    B --> C[Search and category filters]
    B --> D[Shopping cart]
    D --> E[Demo checkout]
```

## Scope and limitations

This is a frontend demonstration, not a production e-commerce service. Checkout does not process payments; newsletter submission is a demonstration and does not establish a mailing-list backend. The page's promotional statistics are illustrative, not verified business metrics. No AI or machine-learning model is implemented in the current files.

## Author

[Ajay Alle](https://github.com/ajayalle) · [Portfolio](https://ajayalle.vercel.app)

## Continuous integration

CI runs ESLint correctness rules, static local asset and JavaScript syntax checks, Node regression tests and npm audit of the development-only lint tooling. The site has no npm runtime dependencies; external CDN scripts, fonts, hosted APIs and Vercel services are outside this audit. The lint package is isolated under `ci/` so the static deployment remains unchanged. npm resolves its tool dependency tree during each run; a committed lockfile is still needed for fully reproducible tooling.

The badge reports the actual workflow status for `main`.

## Licensing and attribution

No explicit open-source license is included. Confirm authorship, workshop or training terms, and any third-party material permissions before choosing a license. This repository's public visibility is not a blanket license to redistribute its contents.
