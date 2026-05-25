# 🏛️ Marble Mart — Luxury Stone Showcase Website

> **A cinematic, immersive premium marble showcase** built with React, Vite, and Tailwind CSS — featuring Apple-level animations, GPU-accelerated scroll effects, and an enterprise-grade component system.

---

## 📸 Overview

Marble Mart is India's premier luxury natural stone brand with **35+ years of industry excellence**, headquartered in New Delhi. This website serves as a digital showroom for their premium marble, granite, onyx, and natural stone collections — trusted by elite clients like **DLF, Tata, Godrej, M3M, HDFC, Lalit, GMR**, and many more.

The website features a fully cinematic UX inspired by Apple product pages, Tesla configurators, and luxury architecture studios.

---

## 🌐 Business Information

| Detail | Info |
|---|---|
| **Brand** | Marble Mart |
| **Established** | 1991 |
| **Experience** | 35+ Years |
| **Showrooms** | Chattarpur & Kishangarh, New Delhi |
| **Factories** | Abu Road (Rajasthan) · Behror (Delhi-Jaipur Highway) |
| **Phone** | +91 99100 59659 · +91 95601 58551 |
| **Email** | sanjeev9000@gmail.com · bgaurav1@rediffmail.com |
| **Exports** | UAE · South Africa · Iraq · Slovakia · Ecuador · Russia |
| **Instagram** | [@marblemart2025](https://www.instagram.com/marblemart2025) |
| **Facebook** | [Marble Mart](https://www.facebook.com/share/18szo4WKhJ/?mibextid=wwXIfr) |

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| **React 19** | UI framework |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion 12** | Page transitions & element animations |
| **GSAP 3 + ScrollTrigger** | Cinematic scroll animations & counters |
| **Lenis** | Butter-smooth scroll engine |
| **React Router DOM 7** | Client-side routing |
| **TanStack Query** | Server state & data fetching |
| **Zustand** | Lightweight client state |
| **Swiper** | Touch-friendly carousels |
| **React Helmet Async** | SEO meta tags |
| **Lucide React** | Icon system |

---

## ✨ Features

### 🎬 Animation System
- **Cinematic Hero** — fullscreen video hero with GSAP scroll-driven transitions
- **Stagger Text Reveals** — character-by-character animated typography
- **Image Reveal Masks** — clip-path scroll-triggered image reveals
- **Parallax Layers** — multi-depth layered parallax on scroll
- **Floating Marble Effects** — GPU-accelerated particle canvas system
- **Mouse Follow Glow** — interactive cursor glow effect
- **Animated Gradients** — smooth animated background gradients
- **Scroll Progress Indicator** — fixed reading progress bar
- **Custom Cursor** — premium custom cursor with hover states

### 📄 Pages
| Page | Route | Description |
|---|---|---|
| **Home** | `/` | Immersive multi-section landing experience |
| **Collections** | `/collections` | Full marble collection grid |
| **Marble Detail** | `/collections/:slug/:id` | Individual slab detail page |
| **Gallery** | `/gallery` | Masonry gallery with lightbox |
| **Projects** | `/projects` | Premium project showcase |
| **About** | `/about` | Brand heritage & story |
| **Contact** | `/contact` | Showroom inquiry with Google Maps |

### 🏠 Homepage Sections (in order)
1. **Video Hero** — Fullscreen cinematic background video
2. **Brand Story** — Editorial heritage section
3. **Cinematic Scroll Reveal** — Camera-portal letter zoom effect
4. **Featured Collections** — Highlighted marble slab grid
5. **Architecture Showcase** — Luxury project imagery
6. **Horizontal Scroll Gallery** — Touch-enabled side-scrolling gallery
7. **Craftsmanship** — Factory & artisanship storytelling
8. **Global Imports** — Interactive quarry map (Italy · Spain · Turkey)
9. **Happy Clients Marquee** — Logo scroll with DLF, Tata, Godrej, etc.
10. **Statistics Counters** — 35+ yrs · 16+ clients · 6+ exports · 100% quality
11. **Premium Projects** — Project showcase grid
12. **Immersive CTA** — Full-width inquiry call-to-action

### 🖼️ Gallery System
- Masonry layout with category filters
- Fullscreen lightbox with cinematic transitions
- Categories: Villas · Kitchens · Bathrooms · Hotels · Commercial · Staircases · Luxury Walls

### 📦 Collections
- Italian Marble (Calacatta, Statuario, Bianco)
- Imported Marble (Emperador, Pietra Grey, Armani)
- Indian Granite (Crystal Blue, Panther Black, Russian Pink)
- Indian Marble (Ambaji White, Udaipur Green, Jaisalmer Yellow)
- Onyx (Natural & Synthetic — White, Tiger, Mango, Honey)
- Nano Stone
- Quartz
- Luxury Collection

---

## 📁 Project Structure

```
marble mart website/
├── public/
│   ├── logos/               # All 16 client logos + company logo
│   │   ├── marble-mart-logo.png
│   │   ├── DLF.png, Tata.png, godrej.png ...
│   ├── marbles/             # Marble stone images
│   │   ├── indian-granite/
│   │   ├── imported-marble/
│   │   ├── indian-marble/
│   │   ├── onyx/
│   │   └── nano/
│   ├── img/                 # Showroom / factory real photos
│   │   ├── showroom.jpg
│   │   ├── factory.jpg
│   │   └── marblevideo.mp4
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── animations/      # Reusable animation primitives
│   │   │   ├── FloatingParticles.jsx
│   │   │   ├── ImageRevealMask.jsx
│   │   │   ├── MouseGlow.jsx
│   │   │   ├── ParallaxImage.jsx
│   │   │   ├── ScrollReveal.jsx
│   │   │   └── TextAnimate.jsx
│   │   ├── common/          # Site-wide UI components
│   │   │   ├── CustomCursor.jsx
│   │   │   ├── LoadingScreen.jsx
│   │   │   └── ScrollProgress.jsx
│   │   ├── home/            # Homepage section components
│   │   │   ├── VideoHero.jsx
│   │   │   ├── BrandStory.jsx
│   │   │   ├── CinematicScrollReveal.jsx
│   │   │   ├── FeaturedCollections.jsx
│   │   │   ├── ArchitectureShowcase.jsx
│   │   │   ├── HorizontalGallery.jsx
│   │   │   ├── Craftsmanship.jsx
│   │   │   ├── GlobalImports.jsx
│   │   │   ├── ClientsMarquee.jsx   ← New: real client logos
│   │   │   ├── StatsGrid.jsx
│   │   │   ├── HomeProjects.jsx
│   │   │   └── HomeCTA.jsx
│   │   ├── layout/          # Site layout
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── MobileNav.jsx
│   │   └── marble/          # Marble detail sub-components
│   ├── data/                # Static data files
│   │   ├── marbles.js
│   │   ├── collections.js
│   │   ├── gallery.js
│   │   └── projects.js
│   ├── hooks/               # Custom React hooks
│   ├── layouts/             # Page wrapper layouts
│   │   └── PageTransition.jsx
│   ├── pages/               # Route-level page components
│   │   ├── Home.jsx
│   │   ├── Collections.jsx
│   │   ├── MarbleDetails.jsx
│   │   ├── Gallery.jsx
│   │   ├── Projects.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── routes/              # Route definitions
│   ├── services/            # API service layer
│   ├── styles/              # Global CSS
│   └── App.jsx
│
├── vite.config.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 18.x
- **npm** >= 9.x

### Installation

```bash
# Clone or open the project folder
cd "marble mart website"

# Install dependencies
npm install
```

### Development

```bash
# Start the local dev server with HMR
npm start
# or
npm run dev
```

Opens at **http://localhost:5173** (or next available port).

### Production Build

```bash
# Create optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

Build output goes to `dist/`. Built in ~535ms with code splitting.

### Linting

```bash
npm run lint
```

---

## ⚡ Performance Optimizations

| Optimization | Implementation |
|---|---|
| **Code Splitting** | Vite `manualChunks` — framework / animation / data-stores / vendor |
| **Framer Motion** | `LazyMotion` + `domMax` — reduces bundle from ~120KB to ~25KB |
| **React.memo** | Applied to FloatingParticles, MouseGlow, CustomCursor |
| **GPU Acceleration** | `will-change: transform`, `force3D: true` on all GSAP animations |
| **Lazy Images** | `loading="lazy"` on all gallery and marble images |
| **Lenis Smooth Scroll** | RAF-synced butter scrolling engine |
| **ScrollTrigger** | Proper cleanup on component unmount to prevent memory leaks |
| **Build Size** | Animation chunk: 274KB gzipped 96KB · Framework: 251KB gzipped 81KB |

---

## 📐 Design System

### Color Palette
```css
--gold:   #d4af37   /* Primary accent — luxury gold */
--onyx:   #1a1a1a   /* Dark surface */
--black:  #000000   /* Background */
--white:  #ffffff   /* Text primary */
```

### Typography
- **Font**: `Cormorant Garamond` (serif) for headings
- **Font**: `Inter` (sans-serif) for body text
- Letter spacing: Heavy use of `tracking-[0.4em]` for luxury uppercase labels

### Motion Principles
- **Easing**: `power2.out`, `cubic-bezier(0.76, 0, 0.24, 1)`
- **Stagger**: 0.08s–0.1s between elements
- **Duration**: 0.6s–1.2s for primary reveals
- **Scroll scrub**: True (1:1 scroll to animation progress)

---

## 🗺️ Showroom Locations

**📍 Chattarpur Showroom (Main)**
Khasra No. 383, Near Shanidham Mandir, Shani Mandir Road,
Main Chattarpur Road, New Delhi – 110074

**📍 Kishangarh Showroom**
Kishangarh, New Delhi

**🏭 Abu Road Factory**
Abu Road, Rajasthan — Precision stone processing facility

**🏭 Behror Factory (Est. 1991)**
Delhi–Jaipur Highway, Behror, Rajasthan

---

## 🏆 Elite Clients

DLF · Anant Raj · M3M · Trehan · Tata · HDFC · Omaxe · Ansal · Godrej · Fortis · AAOF · Sarovar · Lalit · Dhanuka · Bharti · GMR

---

## 🌍 Global Exports

UAE · South Africa · Iraq · Slovakia · Ecuador · Russia

---

## 📦 Stone Collections

| Category | Origin |
|---|---|
| Italian Marble | Carrara, Italy |
| Imported Marble | Spain, Turkey, Greece |
| Indian Granite | Rajasthan, Tamil Nadu |
| Indian Marble | Rajasthan (Ambaji, Makrana, Jaisalmer) |
| Natural & Synthetic Onyx | Iran, Pakistan |
| Nano Stone | Engineered |
| Quartz | Engineered |

---

## 📄 License

Private / Proprietary — © 2024 Marble Mart. All Rights Reserved.

---

<div align="center">
  <strong>Marble Mart</strong> — Established 1991 · New Delhi · Abu Road · Behror<br/>
  <em>"We do not sell stone; we curate timeless elements of nature."</em>
</div>
# Marble_Mart_website
