# MAP Bookstore — Frontend Demo

A browser-based bookstore interface built as a web development workshop project. It demonstrates a catalog, interactive search, category filtering and a simulated shopping cart using vanilla JavaScript.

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
git clone https://github.com/ajayalle/ai-workshop.git
cd ai-workshop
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
| `script.js` | Sample book data and interactive behavior |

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
