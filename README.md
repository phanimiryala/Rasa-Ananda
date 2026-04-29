# 🍛 Rasa Ananda Catering — Website

A complete, modern, responsive website for an Indian catering business.

---

## 📁 File Structure

```
catering-website/
├── index.html   ← All 6 pages (single-page layout with smooth scroll)
├── style.css    ← Complete responsive stylesheet
├── script.js    ← All interactivity (nav, tabs, carousel, form)
└── README.md    ← This file
```

---

## 🚀 How to Run Locally

### Option 1 — Open directly in browser (simplest)
Just double-click `index.html` — it will open in your default browser.  
No server needed. Images load from Unsplash CDN.

### Option 2 — VS Code Live Server (recommended for development)
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**
3. Visit `http://127.0.0.1:5500`

### Option 3 — Python simple server
```bash
cd catering-website
python3 -m http.server 8080
# Visit http://localhost:8080
```

### Option 4 — Node.js / npx
```bash
cd catering-website
npx serve .
# Visit http://localhost:3000
```

---

## 🎨 Design System

| Token         | Value         | Usage                    |
|---------------|---------------|--------------------------|
| Teal          | `#1F6F67`     | Primary CTAs, tabs, links |
| Saffron       | `#E9822C`     | Hero emphasis, highlights |
| Rose          | `#C84360`     | Editorial emphasis        |
| Gold          | `#D8A62C`     | Stars, accents            |
| Charcoal      | `#202330`     | Headings, hero overlay    |
| Cream / Ivory | `#F8F1E6`     | Page background           |

**Fonts (Google Fonts — auto-loaded):**
- `Playfair Display` — headings & display text
- `DM Sans` — body text & UI
- `Noto Serif Devanagari` — logo Hindi character

---

## 📄 Page Sections (single-page)

| Anchor     | Section                          |
|------------|----------------------------------|
| `#home`    | Hero — banner, stats, CTA        |
| `#services`| Services — wedding, corporate, parties |
| `#about`   | About Us — family story, values  |
| `#menu`    | Menu — tabbed veg/non-veg/sweets |
| `#gallery` | Gallery — grid with hover labels |
| `#contact` | Contact — form + map + details   |

Testimonials and CTA banner are inline sections (no nav anchor needed).

---

## ✅ Features Checklist

- [x] Responsive design (mobile, tablet, desktop)
- [x] Sticky navbar with scroll spy
- [x] Mobile hamburger menu
- [x] Immersive image-led hero with stats
- [x] Services cards (featured card variant)
- [x] About section with image collage
- [x] Accessible tabbed menu (Veg / Non-Veg / Desserts)
- [x] Masonry-style gallery with hover overlays
- [x] Testimonials auto-play carousel with touch support
- [x] Scroll progress indicator
- [x] Reduced-motion support
- [x] CTA banner
- [x] Contact form with real-time validation (Indian phone number regex)
- [x] Google Maps embed
- [x] Floating WhatsApp "Book Now" button
- [x] Scroll-triggered fade-in animations
- [x] Subtle parallax on hero
- [x] Footer with links, social, address
- [x] SEO meta tags
- [x] FSSAI certification mention

---

## 🔧 Customisation

### Change business name / details
Edit `index.html`:
- Search for `Rasa Ananda` and replace with your business name
- Update phone number `919876543210` (WhatsApp links + `tel:` links)
- Update email `hello@rasaananda.in`
- Update address in contact section and footer

### Replace placeholder images
All images use Unsplash URLs. Replace with your own:
```html
<img src="YOUR_IMAGE_PATH.jpg" alt="Description" />
```

### Colours
Edit CSS variables in `style.css` at the top:
```css
:root {
  --teal: #1F6F67;     /* change to your brand colour */
  ...
}
```

### Google Maps embed
Replace the `<iframe src="...">` in the contact section with your own Google Maps embed URL.

---

## 📬 Contact Form

Currently simulates a 1.5-second async submission and shows a success message.

**To connect to a real backend**, replace the `setTimeout` block in `script.js` (section 5) with a `fetch()` call to your API endpoint, e.g.:
```javascript
const response = await fetch('https://your-api.com/enquiry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

Popular free options: **Formspree**, **Web3Forms**, **EmailJS**.

---

## 🌐 Deployment

**Netlify (free):** Drag & drop the `catering-website/` folder at netlify.com/drop  
**GitHub Pages:** Push to a repo and enable Pages in Settings  
**Vercel:** `npx vercel` from the folder

---

Made with ❤️ for Indian catering businesses.
