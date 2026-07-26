# Face & Slim by Chayapa — One-Page Website

A responsive one-page website for a body-shaping and contouring massage studio in Hua Hin.
Built with HTML5 + CSS3 + Vanilla JavaScript — no framework, no backend.

```
index.html   All page structure
style.css    All styles and colors (uses CSS variables)
script.js    Mobile menu, accordion, lightbox, LINE buttons, language switch, etc.
README.md    This file
```

---

## 1. How to preview the site

Double-click `index.html` to open it in a browser right away, or serve it locally
(recommended — the Google Map renders more reliably this way):

```bash
# If you have Python
python3 -m http.server 8080
# then open http://localhost:8080

# Or if you have Node
npx serve
```

> All three files (`index.html`, `style.css`, `script.js`) must sit in the same folder.

---

## 2. Placeholders to fill in before publishing ⚠️

Search for `PLACEHOLDER` and square brackets `[...]` in the files to find every spot that
still needs editing. Summary:

| Item | File | To do |
|---|---|---|
| LINE URL (all buttons) | index.html | Replace `https://line.me/R/ti/p/@yourlineid` with the real LINE OA |
| Phone number | index.html | Replace `tel:+66000000000` and the text `[ใส่เบอร์โทร]` |
| Program price + duration | index.html | Replace `[ใส่ราคา]` and `[ใส่ระยะเวลา]` (3 programs) |
| Address / opening hours | index.html (Contact section) | Replace `[ใส่ที่อยู่ร้าน]`, `[ใส่วันและเวลาเปิดร้าน]` |
| ~~Google Maps~~ | ~~index.html~~ | ✅ Done — set to the real shop location (see §7) |
| Hero / About photos | index.html | Replace `.img-placeholder` with real `<img>` |
| Before & After (6 items) | index.html | Add real photos + edit details (see §9) |
| Reviews | index.html (Reviews section) | Replace with real reviews (see §8) |
| About | index.html | Replace `[experience]`, certification, languages |
| Last 3 FAQ answers | index.html | Replace `[the shop's real answer]`, etc. |
| SEO / canonical / OG image | index.html (`<head>`) | Replace `https://example.com/...` with the real domain |
| Privacy Policy | index.html (footer) | Add a real policy link or a separate page |

> **Important:** Don't publish while any `[...]` or `PLACEHOLDER` text is still visible on the
> page, and never add reviews, result photos, or credentials that aren't genuine.

---

## 3. How to change images

All images are currently colored placeholder blocks (`.img-placeholder`). Replace them with real
`<img>` tags — e.g. the hero:

```html
<!-- before -->
<div class="img-placeholder img-placeholder--hero" role="img" aria-label="...">
  <span class="img-placeholder__label">Hero Image<br /><small>replace with a real photo</small></span>
</div>

<!-- after -->
<img src="images/hero.webp" alt="Face & Slim by Chayapa studio in Hua Hin"
     width="800" height="1000" />
```

Guidelines:
- Always set `width` and `height` to reduce layout shift
- Use `.webp` or `.avif` for speed
- Add `loading="lazy"` to images below the hero
- Write a meaningful `alt` for every image

---

## 4. How to change price and duration

In each program card (Programs section), edit:

```html
<li><span>ระยะเวลา</span><strong>[ใส่ระยะเวลา] นาที</strong></li>
<li><span>ราคา</span><strong>เริ่มต้น [ใส่ราคา] บาท</strong></li>
```

Example: `<strong>60 นาที</strong>` / `<strong>เริ่มต้น 990 บาท</strong>`

> Note: the English versions of these labels live in the `data-en` attribute on the same
> elements (see §12). Update both if you change the wording.

---

## 5. How to set the LINE URL (and auto-filled message)

Every LINE button uses `href="https://line.me/R/ti/p/@yourlineid"` — replace it with the shop's
real URL. Fastest way: open the file and **Find & Replace** `@yourlineid` with the real LINE ID
(e.g. `@faceandslim`).

The "Ask about this program" buttons auto-fill a message via `script.js` from this attribute:

```html
<a ... data-line data-line-message="สวัสดีค่ะ สนใจสอบถามโปรแกรม...ค่ะ">สอบถามโปรแกรมนี้</a>
```

- With a **LINE Official Account URL** (e.g. `https://line.me/R/oaMessage/@faceandslim/` or
  `https://lin.ee/xxxx`), the script appends `?text=...` so the message pre-fills in the chat box
- To change the pre-filled text, edit `data-line-message`
- LINE buttons that don't need a message (menu, footer) just need `data-line`

---

## 6. How to set the phone number

Search for `tel:+66000000000` and replace every instance with the real number in international
format, e.g. `tel:+66812345678`. Also update the displayed text `[ใส่เบอร์โทร]` to a readable form
like `081-234-5678` (Contact section + footer).

---

## 7. Google Maps (already set to the real location ✅)

The map now points to the shop's real location (coordinates `12.5851145, 99.9391581`). It appears in
two places in the code:

- **Embedded map** (`.map-embed iframe`) uses
  `src="https://www.google.com/maps?q=12.5851145,99.9391581&z=17&output=embed"`
- **"Open map" button** (Contact section) and the **map button in the mobile bottom bar** use the
  link `https://maps.app.goo.gl/ihA2q7k1wxsFGLAYA`

**To change the location later (e.g. if the shop moves):**

1. Open Google Maps → find the new spot → right-click the pin to see the `lat, long` and copy it
2. Paste the coordinates into the iframe `src` (the `q=...` part)
3. Click **Share → Copy link** and paste the new short link into the two buttons (search the file
   for `maps.app.goo.gl` — you'll find both)

---

## 8. How to edit contact info and reviews

**Contact info:** in the `#contact` section — edit each `<dd>` value (address, hours, phone, LINE).

**Reviews:** in the `#reviews` section, one `<blockquote class="review-card">` each:

```html
<blockquote class="card review-card">
  <p class="review-card__text">"real review text"</p>
  <footer class="review-card__by">Customer name (or "K.")</footer>
</blockquote>
```

Add/remove cards to match the number of real reviews (4–6 recommended) — **real reviews only.**

---

## 9. How to add / edit Before & After results

Each item lives in a `<figure class="ba-item">` inside the `#results` section. Add the real image
paths and details via attributes on the button, and the lightbox shows them automatically:

```html
<figure class="ba-item">
  <button class="ba-item__btn" type="button"
          data-before="images/ba1-before.webp"
          data-after="images/ba1-after.webp"
          data-area="Tummy & waistline"
          data-sessions="6 sessions"
          data-duration="8 weeks"
          data-caption="Care for the tummy and waistline">
    <span class="ba-item__pair">
      <img src="images/ba1-before.webp" alt="Before — tummy area" width="300" height="400" loading="lazy" />
      <img src="images/ba1-after.webp"  alt="After — tummy area"  width="300" height="400" loading="lazy" />
    </span>
  </button>
  <figcaption class="ba-item__cap">Tummy & waistline</figcaption>
</figure>
```

Notes:
- `data-before` / `data-after` = the images shown when the lightbox opens
- If left empty, a colored placeholder block is shown (the current default)
- Use **only photos you have the owner's permission** to publish. Never fabricate result photos.

---

## 10. How to publish the site online

It's a static site — just upload the 4 files (+ an `images/` folder if you have real photos). The
files must sit at the **top level (root) of the repo**, not inside a subfolder.

### ✅ Recommended: GitHub + Cloudflare Pages (free, allowed for client work)

Best if you want to keep a portfolio of client sites — Cloudflare Pages is free, allows commercial
use, and lets you host unlimited sites.

**Step 1 — Upload to GitHub (via the web, no commands needed)**
1. Create a new repository on github.com (set it Public, don't tick "Add a README")
2. Click **uploading an existing file** → drag in all 4 files (`index.html`, `style.css`, `script.js`, `README.md`)
3. Click **Commit changes**

**Step 2 — Connect Cloudflare Pages**
1. Go to the [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**
2. Select the repo you just uploaded
3. Framework preset: **None** · Build command: **leave empty** · Build output directory: **`/`** (or leave default)
4. Click **Save and Deploy** → you get a link like `https://<name>.pages.dev` (you can attach the shop's own domain later)

**To update the site later:** just edit the files on GitHub (edit in the web UI, or upload over the
old ones) and Cloudflare re-deploys automatically.

### Alternative: GitHub Pages (free, commercial use OK, simpler dashboard)
1. In the repo → **Settings → Pages**
2. **Source: Deploy from a branch** → branch `main` → folder `/ (root)` → **Save**
3. Wait a moment — the site goes live at `https://<username>.github.io/<repo>/`

### ⚠️ Vercel — not recommended for client work
Vercel's free (Hobby) plan **prohibits commercial / client use** under its terms. For a revenue-
generating shop site you'd need the Pro plan ($20/month per seat) — for client shop sites, use
**Cloudflare Pages** instead.

> After deploying, remember to update `canonical`, `og:url`, and `og:image` in `<head>` to match the
> real domain.

---

## 11. Features already built in

- **Mobile-first**, works from 320px screens up
- Sticky navigation + hamburger menu on mobile
- Smooth scroll with header offset; mobile menu auto-closes on link click
- FAQ accordion, usable by mouse and keyboard
- Before & After lightbox (no external libraries) — close via button, backdrop click, or **Esc**
- LINE buttons auto-fill a message per program
- Back-to-top button
- Floating bottom action bar on mobile (LINE / Call / Map), respects the safe area
- Copyright year updates automatically
- Respects `prefers-reduced-motion`
- Semantic HTML, alt text, clear focus states, JSON-LD LocalBusiness
- JS is null-safe (won't error if an element is missing)
- **Bilingual TH / EN** with a toggle (see §12)

---

## 12. Language — Thai / English (TH / EN)

The site supports both languages on one page, with a **TH / EN** toggle in the nav bar (top right).

- Defaults to Thai, but opens in English automatically if the visitor's browser is set to English
  (handy for tourists)
- Remembers the chosen language (next visit stays on it)
- English translations are stored in each element's `data-en` attribute in `index.html`.
  To edit a translation, find the Thai text and change the neighboring `data-en="..."`, e.g.

```html
<h3 class="card__title" data-en="Personalized care">ดูแลเฉพาะบุคคล</h3>
```

- To make new text translatable too: add `data-en="English translation"` to that element (the Thai
  text is the default)
- Icon-button aria labels use `data-en-aria="..."`
- **The LINE pre-filled messages are in Thai** (since the admin is Thai). If you want foreign
  customers to message in English, edit `data-line-message`.

---

## 13. Colors / theme

All colors are defined at `:root` in `style.css` — change them in one place and it applies
site-wide:

```css
--ivory:   #FCF9F7;  /* main background */
--espresso:#33271A;  /* text / headings */
--gold:    #9F7726;  /* primary buttons + accent */
--gold-dark:#85621F; /* primary button hover */
--rose:    #D098A2;  /* decorative */
--taupe:   #C9B7A8;  /* cards / borders */
--blush:   #F1E3E6;  /* section background */
```
