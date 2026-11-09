# Project Varna — Landing Website

> Official landing page for **Project Varna**, an offline on device skin lesion screening application for Android.

[![React](https://img.shields.io/badge/React-19.x-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-black?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![YouTube Demo](https://img.shields.io/badge/YouTube-Walkthrough_Video-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com/watch?v=t7wtb_ttn4Y)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

---

## Overview

**Project Varna** is a final year Bachelor of Engineering capstone project developed at **GES R. H. Sapat College of Engineering, Nashik**. 

This repository contains the single page production marketing and product website for Varna, designed under a strict dark minimalist aesthetic. It introduces the application, illustrates the local on device screening architecture, explains the 8 lesion categories with calibrated risk tiers, and demonstrates the workflow without cloud dependencies.

- **Main Application Repository:** [VedantKulkarni05/Project-Varna](https://github.com/VedantKulkarni05/Project-Varna)
- **Application Walkthrough Video:** [Watch on YouTube](https://www.youtube.com/watch?v=t7wtb_ttn4Y)
- **Target Platform:** Android 12+ (MobileNetV3 on TensorFlow Lite)
- **Status:** Beta (Free and Open Source)

---

## Key Website Features

1. **Strict Design System Architecture:**
   - Dark monochromatic palette (`#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`).
   - Tailwind CSS default typographic scale and named text styles (`Heading 1`–`Heading 6`, `Title 1`–`Title 5`, `Body 1`–`Body 6`, `Button-md`, `Caption 1`–`Caption 5`).
   - Strict nested corner radius formula (`inner = outer - gap`).
   - High craft Phosphor icons exclusively.

2. **Performance & GPU Motion System:**
   - Transitions strictly animate `transform` and `opacity` on the weighted base curve `cubic-bezier(0.22, 1, 0.36, 1)`.
   - Comprehensive `prefers-reduced-motion` compliance across all components.
   - Zero layout shifts and zero height animations on interactive elements.

3. **Microinteractions:**
   - **Hero phone chassis:** Subtle 3D tilt and cursor parallax physics on pointer devices.
   - **Bento cards:** Gentle hover lift with smooth border emphasis through an opacity layer.
   - **Connected timeline:** Stepped nodes that fill in with presence upon viewport entry.
   - **Screenshot showcase:** Instant, synchronous phone screen crossfade across 5 real app screens.
   - **Accordion FAQ:** Instant GPU opacity toggle and caret rotation with 0px reflow shift.
   - **Navigation:** Floating frosted glass navbar with active sliding indicator pill and sticky offset anchor scrolling.

4. **Accessibility & Standards:**
   - 100% valid semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`).
   - Skip to main content keyboard anchor.
   - Minimum $44 \times 44\text{px}$ touch targets across all mobile controls.
   - Zero hyphens inside body sentences and `text-wrap: balance / pretty` typography.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 (`react`, `react-dom`) |
| **Build Tool** | Vite 8 + `@vitejs/plugin-react` |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Animations** | Framer Motion 12 |
| **Iconography** | `@phosphor-icons/react` |
| **Linting & Code Quality** | ESLint 9 |

---

## Project Structure

```text
varna-website/
├── public/
│   ├── assets/
│   │   ├── appScreenshots/   # High resolution real app screens
│   │   ├── logo/             # Project Varna emblem logo
│   │   └── Video/            # Walkthrough recording (MP4)
│   ├── favicon.ico
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── AppScreenshots.jsx  # 5-screen interactive crossfade display
│   │   ├── Benefits.jsx        # Bento feature hierarchy
│   │   ├── Download.jsx        # Final CTA & APK setup guide
│   │   ├── FAQ.jsx             # Zero reflow accordion
│   │   ├── Footer.jsx          # Links, copyright & disclaimer
│   │   ├── Hero.jsx            # Headline, CTA & interactive 3D phone visual
│   │   ├── HowItWorks.jsx      # Connected timeline (desktop & mobile)
│   │   ├── LegalModal.jsx      # Privacy policy & Terms of service dialogs
│   │   ├── LesionCategories.jsx# 8 categories & authoritative Risk Ladder
│   │   ├── MedicalNotice.jsx   # Top medical advisory banner
│   │   ├── Navbar.jsx          # Floating navigation with active scrollspy pill
│   │   ├── NotFound.jsx        # Branded 404 view
│   │   ├── Privacy.jsx         # Hardware perimeter & offline checklist
│   │   ├── TaglineReveal.jsx   # Scroll-driven word-by-word reveal (Part B11)
│   │   ├── Team.jsx            # Academic team & capstone credits
│   │   ├── UnderTheHood.jsx    # Engineering pipeline & tech stack
│   │   ├── VideoModal.jsx      # Application video walkthrough player
│   │   └── WhyVarna.jsx        # Problem to solution contrast block
│   ├── App.jsx                 # App root and modal orchestration
│   ├── index.css               # Design tokens, named styles & Tailwind theme
│   └── main.jsx                # DOM entry point
├── CONTENT.md                  # Content truth specification
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js (version 18 or above recommended)
- npm, pnpm, or yarn

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/VedantKulkarni05/Project-Varna-Website.git
cd Project-Varna-Website
npm install
```

### Development Server

Start the local development server:

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Production Build

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Linting

Check code formatting and ESLint rules:

```bash
npm run lint
```

---

## Academic Credits & Team

Developed as a final year Bachelor of Engineering capstone project:

- **Vedant Kulkarni** ([GitHub](https://github.com/VedantKulkarni05) · [LinkedIn](https://www.linkedin.com/in/vedantkulkarni5/))
- **Aditi Gite** ([GitHub](https://github.com/AditiS2005))
- **Aniket Kothawade** ([GitHub](https://github.com/Aniket-515))
- **Yogeshwar Kumbhar** ([GitHub](https://github.com/yogeshwar0303))

- **Project Guide:** Prof. S. A. Shinde
- **Institution:** G.E.S. R. H. Sapat College of Engineering, Management Studies and Research, Nashik

---

## Medical Disclaimer

Project Varna is an automated screening aid and not a substitute for professional medical diagnosis. It cannot confirm or rule out skin cancer. Only a dermatologist can confirm what a lesion is. Never delay seeking professional medical evaluation because of an assessment provided by this application.

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
