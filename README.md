# FOSS Club — GEC Sheikhpura (Astro 7 + Tailwind CSS v4)

Official website for **FOSS Club, Government Engineering College, Sheikhpura** — built with **Astro 7**, **Tailwind CSS v4**, **Astro Content Collections**, and **View Transitions**.

## Quick Start

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # static production build into ./dist
npm run preview  # preview production build locally
```

## Contributing a New Event (Beginner Friendly!)

1. Create a Markdown file inside `src/content/events/my-event.md`:
   ```markdown
   ---
   title: "My Workshop"
   date: "2027-01-20"
   displayDate: "20 Jan 2027"
   time: "02:00 PM"
   venue: "CSE-107, Admin Block"
   category: "git" # gsoc | foss | git | ai | linux
   categoryLabel: "Git & Tools"
   summary: "Short one-line description for the card."
   fossUnitedUrl: "https://fossunited.org/c/gec-sheikhpura/..."
   featured: false
   highlights:
     - "Key takeaway 1"
   ---

   ## Overview

   Write your recap or agenda here in Markdown!
   ```
2. Run `npm run build` to verify and open a Pull Request.

## What's Inside

- **`/`** — Interactive constellation canvas hero with ambient orbs, upgraded `fossctl` bash terminal (`neofetch`, `cowsay`, `matrix`, `party`, clickable links, Tab completion + history), marquee, bento impact grid with a **real 16-month Event Pulse heatmap**, **cursor-tracking interactive 2×2 emblem**, 3D-tilt *Digital Commons & Agentic AI* spotlight, pillars, latest events, resources, team preview, and join banner
- **`/events` & `/events/[slug]`** — All 12 real events with URL-synced category filter, live count, search, Grid/Timeline view with glowing markers, and Markdown detail pages
- **`/resources` & `/resources/[slug]`** — 4 beginner tracks with `localStorage`-saved interactive checklists, reset button, completion confetti, and auto-injected code copy buttons
- **`/team`** — All 18 organisers & volunteers with instant search, role filters, and role badges
- **`/branding`** — Open brand manual with interactive cursor-tracking emblem, 4-surface previews, downloads, copyable CSS tokens & color swatches, typography & usage rules
- **`/join`** — Onboarding steps, 6 social channels with one-click handle copy, and interactive FAQ
- **Global `⌘K` / `Ctrl+K` Command Palette + Konami Code (`↑↑↓↓←→←→BA`)** — Instant fuzzy navigation with keyboard scroll tracking and brand confetti easter eggs
- **GitHub Pages Ready** — Includes `.github/workflows/deploy.yml`
