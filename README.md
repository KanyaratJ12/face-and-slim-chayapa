# Face & Slim by Chayapa — เว็บไซต์หน้าเดียว

เว็บไซต์ Responsive One-page สำหรับร้านนวดดูแลรูปร่างและกระชับสัดส่วนในหัวหิน  
สร้างด้วย HTML5 + CSS3 + Vanilla JavaScript ไม่ใช้ Framework และไม่ต้องมีระบบหลังบ้าน

```
index.html   โครงสร้างหน้าเว็บทั้งหมด
style.css    สไตล์และสีทั้งหมด (ใช้ CSS Variables)
script.js    เมนูมือถือ, accordion, lightbox, ปุ่ม LINE ฯลฯ
README.md    ไฟล์นี้
```

---

## 1. วิธีเปิดดูเว็บไซต์

ดับเบิลคลิกที่ `index.html` เพื่อเปิดในเบราว์เซอร์ได้ทันที  
หรือเปิดผ่าน local server (แนะนำ เพราะแผนที่ Google Maps จะแสดงผลถูกต้องกว่า):

```bash
# ถ้ามี Python
python3 -m http.server 8080
# แล้วเปิด http://localhost:8080

# หรือถ้ามี Node
npx serve
```

> ทั้งสามไฟล์ (`index.html`, `style.css`, `script.js`) ต้องอยู่ในโฟลเดอร์เดียวกัน

---

## 2. รายการ Placeholder ที่ต้องกรอกก่อนเผยแพร่ ⚠️

ค้นหาคำว่า `PLACEHOLDER` และวงเล็บ `[...]` ในไฟล์เพื่อหาทุกจุดที่ต้องแก้ สรุปได้ดังนี้:

| จุด | ไฟล์ | ต้องทำ |
|---|---|---|
| LINE URL ทุกปุ่ม | index.html | แทนที่ `https://line.me/R/ti/p/@yourlineid` ด้วย LINE OA จริง |
| เบอร์โทร | index.html | แทนที่ `tel:+66000000000` และข้อความ `[ใส่เบอร์โทร]` |
| ราคา + ระยะเวลาโปรแกรม | index.html | แทนที่ `[ใส่ราคา]` และ `[ใส่ระยะเวลา]` (3 โปรแกรม) |
| ที่อยู่ / เวลาเปิด | index.html (Section ติดต่อ) | แทนที่ `[ใส่ที่อยู่ร้าน]`, `[ใส่วันและเวลาเปิดร้าน]` |
| Google Maps | index.html (`.map-embed iframe`) | เปลี่ยน `src` เป็น embed URL จริง |
| ภาพ Hero / About | index.html | เปลี่ยน `.img-placeholder` เป็น `<img>` จริง |
| Before & After (6 รายการ) | index.html | ใส่ภาพจริง + แก้ข้อมูล (ดูข้อ 9) |
| รีวิว | index.html (Section รีวิว) | เปลี่ยนเป็นรีวิวจริง (ดูข้อ 8) |
| เกี่ยวกับเรา | index.html | แทนที่ `[ใส่จำนวนปี...]`, ใบรับรอง, ภาษา |
| FAQ 3 ข้อสุดท้าย | index.html | แทนที่ `[ใส่คำตอบจริงของร้าน]` ฯลฯ |
| SEO / canonical / OG image | index.html (`<head>`) | เปลี่ยน `https://example.com/...` เป็นโดเมนจริง |
| Privacy Policy | index.html (footer) | ใส่ลิงก์นโยบายจริง หรือหน้าแยก |

> **สำคัญ:** อย่าเผยแพร่ทั้งที่ยังมี `[...]` หรือ `PLACEHOLDER` ปรากฏบนหน้าเว็บ และห้ามใส่รีวิว/ภาพผลลัพธ์/ใบรับรองที่ไม่มีที่มาจริง

---

## 3. วิธีเปลี่ยนรูปภาพ

รูปทั้งหมดตอนนี้เป็นบล็อกสีตัวอย่าง (`.img-placeholder`) แทนที่ด้วย `<img>` จริง เช่น Hero:

```html
<!-- เดิม -->
<div class="img-placeholder img-placeholder--hero" role="img" aria-label="...">
  <span class="img-placeholder__label">Hero Image<br /><small>เปลี่ยนเป็นภาพจริง</small></span>
</div>

<!-- เปลี่ยนเป็น -->
<img src="images/hero.webp" alt="บรรยากาศร้าน Face & Slim by Chayapa ในหัวหิน"
     width="800" height="1000" />
```

แนวทาง:
- ใส่ `width` และ `height` เสมอ เพื่อลด Layout Shift
- ใช้ไฟล์ `.webp` หรือ `.avif` เพื่อความเร็ว
- ภาพที่อยู่นอก Hero ให้เพิ่ม `loading="lazy"`
- เขียน `alt` ที่สื่อความหมายทุกภาพ

---

## 4. วิธีเปลี่ยนราคาและระยะเวลา

ในแต่ละ Program Card (Section โปรแกรมบริการ) แก้ที่:

```html
<li><span>ระยะเวลา</span><strong>[ใส่ระยะเวลา] นาที</strong></li>
<li><span>ราคา</span><strong>เริ่มต้น [ใส่ราคา] บาท</strong></li>
```

ตัวอย่าง: `<strong>60 นาที</strong>` / `<strong>เริ่มต้น 990 บาท</strong>`

---

## 5. วิธีใส่ LINE URL (และข้อความอัตโนมัติ)

ทุกปุ่มที่ลิงก์ LINE มี `href="https://line.me/R/ti/p/@yourlineid"` — แทนที่ด้วย URL จริงของร้าน  
วิธีที่เร็วที่สุด: เปิดไฟล์ทั้งไฟล์ แล้ว **Find & Replace** `@yourlineid` เป็น LINE ID จริง (เช่น `@faceandslim`)

ปุ่ม "สอบถามโปรแกรมนี้" จะเติมข้อความให้อัตโนมัติผ่าน `script.js` จาก attribute:

```html
<a ... data-line data-line-message="สวัสดีค่ะ สนใจสอบถามโปรแกรม...ค่ะ">สอบถามโปรแกรมนี้</a>
```

- ถ้าใช้ **LINE Official Account URL** (เช่น `https://line.me/R/oaMessage/@faceandslim/` หรือ `https://lin.ee/xxxx`) ระบบจะต่อ `?text=...` ให้ ทำให้ข้อความขึ้นในช่องแชตอัตโนมัติ
- ถ้าอยากเปลี่ยนข้อความ prefill แก้ที่ `data-line-message` ได้เลย
- ปุ่ม LINE ที่ไม่ต้องมีข้อความ (เช่นในเมนู, footer) มีแค่ `data-line` ก็พอ

---

## 6. วิธีใส่เบอร์โทร

ค้นหา `tel:+66000000000` แล้วแทนที่ทุกจุดด้วยเบอร์จริงในรูปแบบสากล เช่น `tel:+66812345678`  
และแก้ข้อความที่แสดง `[ใส่เบอร์โทร]` ให้เป็นเบอร์ที่อ่านง่าย เช่น `081-234-5678` (Section ติดต่อ + footer)

---

## 7. วิธีใส่ Google Maps

1. เปิด Google Maps → ค้นหาร้าน → ปุ่ม **Share** → แท็บ **Embed a map** → **Copy HTML**
2. คัดลอกเฉพาะค่าใน `src="..."` ของ iframe
3. วางแทนที่ `src` เดิมใน `index.html`:

```html
<iframe title="แผนที่ร้าน Face & Slim by Chayapa"
        src="ใส่ URL ที่คัดลอกมาที่นี่"
        loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
```

ปุ่ม "เปิดแผนที่" และปุ่มแผนที่ในแถบล่างมือถือ ใช้ `https://maps.google.com/?q=Hua+Hin` — เปลี่ยน `q=` เป็นชื่อร้านหรือพิกัดจริง เช่น `?q=13.123,99.456`

---

## 8. วิธีแก้ข้อมูลติดต่อและรีวิว

**ข้อมูลติดต่อ:** อยู่ใน Section `#contact` — แก้ที่ `<dd>` แต่ละรายการ (ที่อยู่ เวลาเปิด โทร LINE)

**รีวิว:** อยู่ใน Section `#reviews` การ์ดละหนึ่ง `<blockquote class="review-card">`

```html
<blockquote class="card review-card">
  <p class="review-card__text">"ข้อความรีวิวจริง"</p>
  <footer class="review-card__by">ชื่อลูกค้า (หรือ "คุณ ก.")</footer>
</blockquote>
```

เพิ่ม/ลบการ์ดได้ตามจำนวนรีวิวจริง (แนะนำ 4–6 ใบ) — **ต้องเป็นรีวิวจริงเท่านั้น**

---

## 9. วิธีเพิ่ม/แก้ผลงาน Before & After

แต่ละรายการอยู่ใน `<figure class="ba-item">` ภายใน Section `#results`  
ใส่ path ภาพจริงและข้อมูลผ่าน attribute บนปุ่ม แล้ว lightbox จะแสดงให้อัตโนมัติ:

```html
<figure class="ba-item">
  <button class="ba-item__btn" type="button"
          data-before="images/ba1-before.webp"
          data-after="images/ba1-after.webp"
          data-area="หน้าท้องและรอบเอว"
          data-sessions="6 ครั้ง"
          data-duration="8 สัปดาห์"
          data-caption="ดูแลบริเวณหน้าท้องและรอบเอว">
    <span class="ba-item__pair">
      <img src="images/ba1-before.webp" alt="ก่อนดูแลบริเวณหน้าท้อง" width="300" height="400" loading="lazy" />
      <img src="images/ba1-after.webp"  alt="หลังดูแลบริเวณหน้าท้อง" width="300" height="400" loading="lazy" />
    </span>
  </button>
  <figcaption class="ba-item__cap">หน้าท้องและรอบเอว</figcaption>
</figure>
```

หมายเหตุ:
- `data-before` / `data-after` = ภาพที่โชว์ตอนคลิกเปิด lightbox
- ถ้าปล่อยว่างไว้ จะแสดงเป็นบล็อกสีตัวอย่าง (ตามค่าเริ่มต้นตอนนี้)
- ใช้ได้เฉพาะภาพที่ **ได้รับอนุญาตจากเจ้าของภาพ** เท่านั้น ห้ามสร้างภาพผลลัพธ์ปลอม

---

## 10. วิธีนำเว็บขึ้นออนไลน์

ทั้งสามบริการรองรับ static site ฟรี อัปโหลดแค่ 3 ไฟล์ (+ โฟลเดอร์ `images/` ถ้ามี)

### GitHub Pages
1. สร้าง repository ใหม่ แล้ว push `index.html`, `style.css`, `script.js`
2. ไปที่ **Settings → Pages**
3. เลือก **Source: Deploy from a branch** → branch `main` → folder `/ (root)` → **Save**
4. รอสักครู่ เว็บจะออนไลน์ที่ `https://<username>.github.io/<repo>/`

### Cloudflare Pages
1. เข้า Cloudflare Dashboard → **Workers & Pages → Create → Pages**
2. เชื่อม GitHub repo หรือใช้ **Direct Upload** ลากไฟล์ทั้งหมดขึ้น
3. Build command: เว้นว่าง · Output directory: `/`
4. กด **Deploy** → ได้โดเมน `*.pages.dev` (ผูกโดเมนของร้านได้ภายหลัง)

### Vercel
1. ติดตั้ง [Vercel CLI](https://vercel.com/) แล้วรัน `vercel` ในโฟลเดอร์โปรเจกต์ — หรือ
2. เข้า vercel.com → **Add New → Project** → เชื่อม GitHub repo
3. Framework Preset: **Other** · Build & Output: ปล่อยค่าเริ่มต้น
4. กด **Deploy** → ได้โดเมน `*.vercel.app`

> หลัง deploy อย่าลืมกลับมาแก้ `canonical`, `og:url`, `og:image` ใน `<head>` ให้ตรงกับโดเมนจริง

---

## 11. คุณสมบัติที่ติดตั้งไว้แล้ว

- **Mobile-first** ใช้งานได้ตั้งแต่หน้าจอ 320px
- Sticky navigation + hamburger menu บนมือถือ
- Smooth scroll พร้อม offset ของ header และปิดเมนูอัตโนมัติเมื่อกดลิงก์
- FAQ accordion ใช้งานด้วยเมาส์และคีย์บอร์ด
- Before & After lightbox (ไม่ใช้ไลบรารีภายนอก) ปิดด้วยปุ่ม, คลิกพื้นหลัง หรือ **Esc**
- ปุ่ม LINE เติมข้อความตามโปรแกรมอัตโนมัติ
- ปุ่ม Back to top
- แถบปุ่มลอยด้านล่างบนมือถือ (LINE / โทร / แผนที่) รองรับ Safe Area
- อัปเดตปี Copyright อัตโนมัติ
- รองรับ `prefers-reduced-motion`
- Semantic HTML, alt text, focus state ชัดเจน, JSON-LD LocalBusiness
- โค้ด JS ป้องกัน error เมื่อไม่มี element (null-safe ทุกฟีเจอร์)

---

## 12. ภาษา ไทย / อังกฤษ (TH / EN)

เว็บรองรับ 2 ภาษาในหน้าเดียว มีปุ่มสลับ **TH / EN** บนแถบเมนู (มุมขวา)

- เริ่มต้นเป็นภาษาไทย แต่ถ้าเบราว์เซอร์ของผู้เข้าชมตั้งเป็นอังกฤษ จะเปิดเป็น EN อัตโนมัติ (เหมาะกับนักท่องเที่ยว)
- ระบบจำภาษาที่เลือกไว้ (เปิดครั้งถัดไปจำได้)
- คำแปลอังกฤษเก็บไว้ในแอตทริบิวต์ `data-en` ของแต่ละ element ใน`index.html`  
  ต้องการแก้คำแปล: หาข้อความไทยแล้วแก้ค่าใน `data-en="..."` ข้าง ๆ เช่น

```html
<h3 class="card__title" data-en="Personalized care">ดูแลเฉพาะบุคคล</h3>
```

- เพิ่มข้อความใหม่ที่อยากให้แปลได้ด้วย: ใส่ `data-en="คำแปลอังกฤษ"` ลงใน element นั้น (ข้อความไทยเป็นค่าเริ่มต้น)
- ป้าย aria สำหรับปุ่มไอคอนใช้ `data-en-aria="..."`
- **ข้อความ prefill ของปุ่ม LINE เป็นภาษาไทย** (เพราะแอดมินเป็นคนไทย) หากต้องการให้ลูกค้าต่างชาติทักเป็นอังกฤษ แก้ที่ `data-line-message` ได้

---

## 13. การปรับสี / ธีม

สีทั้งหมดกำหนดที่ `:root` ในไฟล์ `style.css` แก้ที่เดียวมีผลทั้งเว็บ:

```css
--ivory:   #FCF9F7;  /* พื้นหลังหลัก */
--espresso:#33271A;  /* ข้อความ/หัวข้อ */
--gold:    #9F7726;  /* ปุ่มหลัก + accent */
--gold-dark:#85621F; /* hover ปุ่มหลัก */
--rose:    #D098A2;  /* ตกแต่ง */
--taupe:   #C9B7A8;  /* การ์ด/กรอบ */
--blush:   #F1E3E6;  /* พื้นหลัง section */
```
