# Akshat Sipany — Portfolio

Personal developer portfolio built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion. Features a dark/light theme toggle, scroll-driven animations, a scrolling tech marquee, and a fully componentized architecture.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS v3 |
| Animations | Framer Motion 12 |
| Icons | Lucide React |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type-check + production build
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```
src/
├── App.tsx                      # Root — theme state + layout shell
├── index.css                    # Global styles + dark mode overrides
├── main.tsx                     # React entry point
└── components/
    ├── types.ts                 # Shared TypeScript types
    ├── data.ts                  # All static content (education, experience, projects, skills)
    ├── motion.ts                # Shared Framer Motion variants
    ├── Header.tsx               # Sticky header — avatar, nav, social links, theme toggle
    ├── Footer.tsx               # Contact footer
    ├── ThemeToggle.tsx          # Animated sun/moon toggle (AnimatePresence)
    ├── PortfolioSection.tsx     # Reusable scroll-animated section wrapper
    ├── EducationSection.tsx     # Education cards
    ├── ExperienceSection.tsx    # Work experience cards + company logos
    ├── ProjectsSection.tsx      # Project cards with stack tags + links
    ├── SkillsSection.tsx        # Infinite marquee + skill group grid
    ├── CompanyLogo.tsx          # Company logo with dark-bg for white SVGs
    ├── TechLogo.tsx             # Tech icon with white bg for dark icons
    ├── IconLink.tsx             # Square icon button (social/email)
    └── TextLink.tsx             # Text link with arrow (GitHub / Live)
```

## Features

- **Dark / Light mode** — persisted to `localStorage`, respects `prefers-color-scheme` on first visit. The toggle animates with a rotate + scale transition using `AnimatePresence`.
- **Scroll animations** — sections fade + slide in as they enter the viewport via Framer Motion `whileInView`.
- **Staggered cards** — child cards within each section animate in sequence via `staggerChildren`.
- **Infinite tech marquee** — doubles the list and animates `x` from `0%` to `-50%` on a seamless loop.
- **Logo visibility** — company logos use a fixed dark slate background so white SVGs are always visible; tech icons use a forced white background so dark/black icons stay legible in dark mode.
- **Graceful fallbacks** — both `CompanyLogo` and `TechLogo` fall back to abbreviated initials if the image fails to load.

## Customisation

All content lives in [`src/components/data.ts`](src/components/data.ts). To update the portfolio:

- **Education** → edit the `education` array
- **Experience** → edit the `experience` array (logo src/href included)
- **Projects** → edit the `projects` array
- **Skills** → edit `skillGroups` and `featuredTech` (marquee)
- **Tech icon colors** → update the hex suffix in each `techLogos` URL (SimpleIcons CDN format: `cdn.simpleicons.org/<slug>/<hex>`)

## License

MIT
