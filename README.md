# Face & Slim by Chayapa — Studio Website

A premium, mobile-first landing page for a body-shaping and contouring massage studio in
Hua Hin, Thailand. Designed to turn visitors from Facebook and Google into LINE enquiries and
bookings.

🔗 **Live site:** _add your Cloudflare Pages / custom domain URL here_
📍 **Location:** Hua Hin, Prachuap Khiri Khan
📱 **Facebook:** https://www.facebook.com/p/Face-and-Slim-Hua-Hin-100063665375594/

---

## Overview

A single-page website with a soft, glamorous wellness aesthetic. Fully bilingual (Thai / English),
responsive from 320px up, and built with plain HTML, CSS, and JavaScript — no framework, no build
step, and no backend required.

## Features

- **Responsive & mobile-first** — works cleanly from 320px screens up to desktop
- **Bilingual TH / EN** — a language toggle that auto-detects the visitor's browser language and
  remembers their choice
- **LINE-first enquiries** — one-tap buttons that open LINE with a message pre-filled per program
- **Before & After gallery** — an accessible lightbox built with no external libraries
- **FAQ accordion**, smooth scrolling, and a floating mobile action bar (LINE / Call / Map)
- **Real Google Maps** location embed
- **Accessible** — semantic HTML, keyboard navigation, visible focus states, respects
  `prefers-reduced-motion`
- **SEO-ready** — meta tags, Open Graph, Twitter Card, and JSON-LD LocalBusiness data
- **Performance-minded** — no heavy libraries, lazy-loaded images, CSS variables

## Tech stack

- **HTML5** — semantic markup
- **CSS3** — custom properties (variables), mobile-first, flexbox & grid
- **Vanilla JavaScript** — no dependencies
- **Google Fonts** — Noto Sans Thai, Prompt, Cormorant Garamond

## Project structure

```
index.html   Markup and content
style.css    All styling and the color system (CSS variables)
script.js    Interactivity — menu, accordion, lightbox, language switch
```

## Run locally

Open `index.html` directly in a browser, or serve it locally:

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

## Deployment

Static site — hosted on **Cloudflare Pages**, deployed from this repository. Any push to the
default branch updates the live site automatically.

---

## Credits

Design & build: _your name_
© 2026 Face & Slim by Chayapa. All rights reserved.
