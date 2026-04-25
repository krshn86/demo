# Inca Stone Badkamers — Redesign

A full visual + interaction redesign of [incastone-badkamers.nl](https://www.incastone-badkamers.nl). The original color identity is preserved; the structure, typography, animation, and interactivity are rebuilt from scratch.

---

## How to use

1. Unzip the folder.
2. Open `index.html` in any modern browser — that's it. No build step, no server needed.
3. All images are loaded directly from the existing Wix CDN, so the site looks complete out of the box. When you migrate, swap those URLs for your own hosted versions.

```
incastone/
├── index.html             ← Home
├── onze-service.html      ← Services
├── portfolio.html         ← Portfolio (projects + bathrooms + concepts, all in one)
├── boetiek.html           ← Tile boutique (with live filtering)
├── contact.html           ← Contact
├── css/
│   └── style.css          ← Full design system (one file)
└── js/
    └── main.js            ← All interactions (one file)
```

---

## Site audit (the original)

| # | Page | Path | Role |
|---|------|------|------|
| 1 | Home | `/` | Brand intro, collections, gift-box CTA |
| 2 | Onze service | `/our-story` | Boutique service, bathroom service, custom furniture |
| 3 | Portfolio | `/projects` | Hub linking to 3 sub-categories |
| 4 | Volledige projecten | `/residential` | 7 case studies |
| 5 | Badkamers | `/retail` | Custom bathroom gallery |
| 6 | Conceptueel | `/conceptual` | Conceptual studies |
| 7 | Tegelboetiek | `/material-shop` | Tile / stone collection |
| 8 | Contact | `/inquiries` | Contact + booking |

**Image audit:** ~120 images, all hosted on `static.wixstatic.com`. Direct-linked in this redesign.

**Issues fixed from the original:**
- Booking buttons rendering as `Boek nuxml version="1.0"...` (broken Wix template) → clean working CTAs
- Chaotic image grid with no rhythm → editorial asymmetric grids with clear hierarchy
- No hero, no real first impression → full-viewport hero with staggered reveal
- Flat structure: Portfolio → Projects → Residential/Retail/Conceptual was 3 clicks deep → consolidated into one beautiful scrolling portfolio
- No animation, no motion, static feel → scroll reveal, custom cursor, marquee, parallax, lightbox, magnetic buttons, animated counters, image masks

---

## Design direction: "Stilte in Steen"

> Stillness in stone. Editorial-luxury feeling — Cereal Magazine + Apparatus Studio + a Belgian interior atelier.

### Color (preserved + touched up)

The warm-stone palette of the original is fully preserved. One single accent — **dusty terracotta** — was added for interactive moments only (button fills on hover, active filter, map pin). Everything else is the original quiet warmth.

| Token | Hex | Use |
|-------|-----|-----|
| `--bone` | `#F4EFE6` | Page background |
| `--sand` | `#E6DCC9` | Secondary surfaces |
| `--travertine` | `#C9B89A` | Mid tone, dark-mode accents |
| `--clay` | `#A88A6A` | Italic emphasis, eyebrows |
| `--terracotta` | `#B5613D` | **The "touch up"** — interactive accent only |
| `--espresso` | `#2B2520` | Body text |
| `--ink` | `#1A1614` | Headings, dark sections |

### Typography

- **Display:** Cormorant Garamond — distinctive serif with beautiful italic for the editorial feel
- **Body / UI:** Inter — restrained sans, used at light weight (300/400) to keep things refined

Type scale is fluid (`clamp()`) so every heading adapts to viewport.

---

## Interactions & animations

All driven by `js/main.js` (no framework, no dependencies):

1. **Hero word-reveal** — title rises word by word on load (`@keyframes rise`)
2. **Scroll reveal** — IntersectionObserver fades + lifts elements as you scroll
3. **Image mask reveal** — bone-colored overlay slides off images when they enter viewport
4. **Custom cursor** — dot + ring follow the mouse; ring grows + tints terracotta over interactive elements (desktop only)
5. **Magnetic buttons** — primary CTAs subtly attract toward the cursor
6. **Marquee** — slow horizontal scroll of material names behind the hero
7. **Parallax** — the hero image drifts on scroll (subtle, 0.08 ratio)
8. **Animated counters** — stat numbers count up when scrolled into view
9. **Filterable shop** — categories on the boutique page with smooth scale-fade transitions
10. **Lightbox modal** — bathroom thumbnails open into a detail view with full description
11. **Sticky nav** — gains glassy backdrop blur after 24px scroll
12. **Mobile menu** — full-screen takeover with serif numbered links
13. **Hover-state link underlines** — origin flips from right to left on hover (a small editorial touch)
14. **Smooth anchor scroll** + **prefers-reduced-motion** support

---

## What I'd recommend next (if you keep iterating)

- Replace direct Wix image URLs with self-hosted, properly compressed WebP/AVIF versions (will significantly speed up load)
- Add real form-handling (currently the contact form just shows an alert — wire up to email or your existing CRM)
- The featured project case-studies on the portfolio page each warrant their own dedicated detail page (currently they're inline) — easy to extract since the markup is consistent
- Consider a small video moment in the hero (a slow pan over a tile detail), would push the editorial feel further
- Run real photography through a consistent crop/grade — the current images are mixed ratios/lighting which the new layout exposes more clearly than the old one hid it

---

© 2026 Redesign
