# FlowPilot

> Turn scattered work into one clear workflow.

FlowPilot is a premium, responsive landing page for a productivity SaaS product. Built as a submission for the **Acdyon Technologies Frontend Challenge — "Build It Like You Mean It" (Part 2: Premium Home Page)**.

---

## What It Is

FlowPilot is a fictional but believable workflow platform for:

- Students
- Freelancers
- Small teams
- Startup teams

The landing page demonstrates a complete product identity — hero section, live dashboard mockup, interactive Kanban board, feature grid, workflow timeline, and more.

---

## Features

- ⚡ **Hero Section** — Headline, value proposition, dual CTAs, mini dashboard preview
- 🖥️ **Product Preview** — Realistic full-width dashboard mockup (CSS/JSX, no images)
- 🔄 **Problem → Solution** — 3 problems, 3 FlowPilot solutions
- ✨ **Feature Grid** — 6 features with icons and descriptions
- 🗺️ **Workflow Timeline** — Plan → Prioritize → Execute → Review with scroll-reveal
- 🎯 **Interactive Kanban Board** — Click tasks to move them through stages (useState)
- 🌙 **Dark / Light Mode** — Full dark mode support via CSS custom properties
- 📱 **Responsive** — Works at 390px, 768px, 1024px, and 1440px
- 🥚 **Easter Egg** — Konami code (↑↑↓↓←→←→BA) triggers a hidden animation
- ♿ **Accessible** — Semantic HTML, ARIA labels, keyboard navigation, focus states

---

## Tech Stack

| Tool | Why |
|------|-----|
| **React 19** | Component-based UI, useState for interactivity |
| **Vite 8** | Fast dev server, instant HMR, lightweight |
| **Vanilla CSS** | Full control, CSS custom properties for theming |
| **Lucide React** | Clean SVG icons as React components |

No backend. No database. No authentication. No unnecessary complexity.

---

## Run Locally

### Prerequisites
- Node.js 18+ installed
- npm installed

### Steps

```bash
# 1. Clone or navigate to the project folder
cd FlowPilot

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build for Production

```bash
npm run build
```

This creates an optimized `/dist` folder ready for deployment.

To preview the production build locally:

```bash
npm run preview
```

---

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite and deploys correctly.

### Option 2: Vercel Dashboard

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **"New Project"** → Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**

### Option 3: Netlify

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `/dist` folder

---

## Project Structure

```
FlowPilot/
├── public/                    # Static assets
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Responsive nav with hamburger menu
│   │   ├── Hero.jsx           # Hero section + mini dashboard
│   │   ├── ProductPreview.jsx # Full dashboard mockup
│   │   ├── ProblemSolution.jsx# Before/After comparison cards
│   │   ├── Features.jsx       # 6 feature cards with icons
│   │   ├── Workflow.jsx       # 4-step timeline
│   │   ├── InteractiveDemo.jsx# Clickable Kanban board (useState)
│   │   ├── FinalCTA.jsx       # Closing call-to-action
│   │   └── Footer.jsx         # Footer with link columns
│   ├── App.jsx                # Root — dark mode + Easter egg
│   ├── main.jsx               # Entry point
│   └── index.css              # Complete design system
├── index.html                 # HTML entry (SEO meta tags)
├── vite.config.js             # Vite config
├── package.json               # Dependencies + scripts
├── README.md                  # This file
└── DECISIONS.md               # Design decisions
```

---

## Screenshots

_Add screenshots here after deployment._

| Desktop (1440px) | Mobile (390px) |
|---|---|
| [screenshot] | [screenshot] |

---

## Design Decisions

See [DECISIONS.md](./DECISIONS.md) for full answers to the challenge questions.

---

## Honesty Note

This project contains no:
- Fake testimonials
- Fabricated user counts
- Fake company logos
- Made-up performance statistics

All copy is product-focused and honest.
