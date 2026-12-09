# ⚙️ Gmaastar Instruments – Machine Controls | Official Website

A modern, responsive industrial manufacturing website built for **Gmaastar Instruments – Machine Controls** (Rajkot, Gujarat, India), showcasing industrial balancing machines, touchscreen encoder technology control panels, industry partners, facility location, and a full-stack business enquiry email system with a Deep Industrial Navy aesthetic and refined GSAP motion.

## 🚀 Overview

This web application presents the manufacturing capabilities and product lines of **Gmaastar Instruments – Machine Controls**, specializing in Dynamic Balancing Machines, Vertical Balancing Machines, Special-Purpose Balancing Machines, and Fully Touchscreen Encoder Technology Control Panels. It is designed to give industrial buyers, plant engineers, and procurement teams a fast, clear look at verified product categories and direct channels to submit enquiries via email, phone, or WhatsApp.

---

# 📁 Project Screenshot

<!-- Replace the placeholder below with a full-page or hero screenshot of your live website once uploaded to GitHub -->

Gmaastar Instruments Website Preview:

<!-- <img width="1440" height="900" alt="Gmaastar Instruments Website Preview" src="your-uploaded-screenshot-url" /> -->

## ✨ Features

* 🎨 **Deep Industrial Navy UI Design** — High-contrast industrial navy theme (`#0B172A` / `#132440`) with blueprint grid surfaces, cobalt/cyan accents (`#0077CC` / `#38BDF8`), and engineered typography (`Archivo`, `Public Sans`, `IBM Plex Mono`)
* 📱 **Fully Responsive Layout** — Clean, overflow-free presentation across mobile, tablet, and desktop screens with an overlay mobile navigation drawer
* ✨ **Smooth GSAP Motion & Micro-Interactions** — Scroll-triggered card reveals, continuous velocity-responsive partner marquee, subtle hover elevation, and full `prefers-reduced-motion` support
* 🧭 **Sticky Navigation & Scroll-Spy** — Smooth section scrolling with active section highlighting and URL hash/route synchronization across desktop and mobile
* 🏭 **Product Categories & Detail Viewer** — Interactive showcase across four verified product lines with authentic machine photography preserved at natural aspect ratio and an expandable `ProductDetailPanel`
* 🔷 **Custom-Shaped "Why Choose Gmaastar?" Grid** — Six text-focused landscape cards with alternating 45° diagonal chamfers and rounded corners framed by crisp contour-following 1px borders
* 🤝 **Our Industry Partners Marquee** — Verified partners (**Pelican Rotoflex Pvt. Ltd.**, **Gayatri Rub Tech**, **Jaydeep Machinery Pvt. Ltd.**) with clickable Google Maps location pins
* 📬 **Full-Stack Business Enquiry Form & SMTP Delivery** — Client- and server-side validation, honeypot spam protection, per-IP rate limiting, and real email delivery via Nodemailer (`POST /api/enquiries`)
* 💬 **Direct WhatsApp Contact Modal** — Quick mobile desk selector enabling buyers to message Gmaastar Instruments directly on WhatsApp
* 📍 **Interactive Facility Location Map** — Embedded Google Maps view (`@vis.gl/react-google-maps`) for R.K. Industrial Park, Rajkot with a direct Google Maps directions fallback
* 🔍 **Granular SEO & Social Sharing Metadata** — Dynamic and server-side per-section / per-category Open Graph, Twitter Card, canonical URL, and Schema.org JSON-LD metadata
* 🔖 **Complete Multi-Resolution Favicon Suite** — Exact header **GMAASTAR** emblem exported across `favicon.svg`, multi-size `favicon.ico` (16/32/48), `16×16`, `32×32`, `apple-touch-icon` (`180×180`), `192×192`, `512×512`, and `site.webmanifest`

---

## 🛠️ Built With

* **React 19** & **TypeScript**
* **Vite 8**
* **Tailwind CSS v4**
* **GSAP** (`ScrollTrigger`)
* **Lucide React**
* **Google Maps Platform** (`@vis.gl/react-google-maps`)
* **Express.js** & **Node.js 22**
* **Nodemailer** (SMTP email delivery)
* **Vercel Serverless Functions** (`api/enquiries.ts`)
* **Node Test Runner** (`node:test` + `tsx`)

---

## 📂 Website Sections

* **Hero** — Manufacturing introduction, rotational axis & encoder schematic view, direct executive phone desk, primary CTAs, and 4-category overview strip
* **Our Industry Partners** — Smooth infinite partner showcase for **Pelican Rotoflex Pvt. Ltd.** (Rajkot, Gujarat), **Gayatri Rub Tech** (Ahmedabad, Gujarat), and **Jaydeep Machinery Pvt. Ltd.** (Junagadh, Gujarat) with clickable Google Maps links
* **About** — Company overview, R.K. Industrial Park manufacturing facility details, leadership contact, and three core manufacturing pillars
* **Product Categories & Product Detail Panel** — Four verified manufacturing categories (*Dynamic Balancing Machines*, *Vertical Balancing Machines*, *Special-Purpose Balancing Machines*, and *Touchscreen Encoder Technology Control Panels*) with photos, scope details, detail viewer, and direct enquiry preselection
* **Control Panels** — Dedicated breakdown of *Fully Touchscreen Encoder Technology*, *Computerised*, *Micro with Encoder*, and *Digital* balancing machine control panels alongside panel architecture wireframe
* **Why Choose Gmaastar?** — Six numbered text-focused cards (*01. Engineering & Manufacturing Approach*, *02. Technology & Innovation*, *03. Industrial Applications*, *04. Company Vision & Mission*, *05. Manufacturing Capabilities*, *06. Customer Requirements*)
* **Contact & Business Enquiries** — Executive contact card, official telephone numbers, Rajkot address, email, WhatsApp & social channels, validated Business Enquiry Form, and Facility Location Map
* **Footer** — Quick section navigation, official address, direct contact links, Google Maps link, and social channels

---

## 🎯 Purpose

The primary goal of this project is to provide **Gmaastar Instruments – Machine Controls** with a clear, industrial-grade digital presence that presents verified balancing machine and control panel capabilities and makes it easy for industrial buyers to inspect product lines and send direct business enquiries.

---

## 🌐 Live Demo

<!-- Add your live production URL below once deployed -->
🔗 [Live Website URL](#)

---

## 📥 Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and add your server-side SMTP and optional Google Maps credentials:

```bash
cp .env.example .env
```

```env
APP_URL="https://your-domain.com"
VITE_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"

SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="gmaastarmachies@gmail.com"
SMTP_PASS="your-16-character-gmail-app-password"
COMPANY_CONTACT_EMAIL="gmaastarmachies@gmail.com"
```

> **Note:** Use a 16-character **Gmail App Password** (Google Account → Security → 2-Step Verification → App passwords) rather than your regular Gmail login password. Never expose SMTP variables with a `VITE_` prefix or commit `.env` credentials to GitHub.

### 4. Run locally in development

```bash
npm run dev
```

The Express + Vite development server starts on `http://localhost:3000`.

### 5. Build, start production server, lint & test

```bash
# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build

# Start production Express server (Node.js 22+)
NODE_ENV=production npm run start

# Run automated unit tests
npx --yes tsx --test src/data/*.test.ts src/utils/*.test.ts src/server/*.test.ts
```

---

## 🏭 Company Contact

### Gmaastar Instruments – Machine Controls
**Executive Contact:** Jeyakumar (Chief Executive)  
📍 Plot No. 1, Phase 2, R.K. Industrial Park, Rampara Beti Road, Near Hirasar Airport, Rajkot – 360023, Gujarat, India  
📞 Phone: `+91 99090 02578` / `+91 99253 84153`  
📧 Email: [gmaastarmachies@gmail.com](mailto:gmaastarmachies@gmail.com)  
📸 Instagram: [@gmaastar](https://www.instagram.com/gmaastar/)  
🗺️ Google Maps: [View Facility Location](https://maps.app.goo.gl/ED4bTsGMYcvVZnsQ7)

---

## 👨‍💻 Developed by

### Smit Morjariya
**Front-End Developer** 
🔗 Portfolio Website: [https://smitmorjariya.vercel.app/](https://smitmorjariya.vercel.app/) 
🔗 LinkedIn: [https://www.linkedin.com/in/smitmorjariya/](https://www.linkedin.com/in/smitmorjariya/)  
🔗 GitHub: [https://github.com/smitmorjariya](https://github.com/smitmorjariya)

---

## 📄 License

© 2026 Gmaastar Instruments – Machine Controls. All rights reserved.
