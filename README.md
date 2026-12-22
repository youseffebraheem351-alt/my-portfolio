# youssef-portfolio

My personal portfolio — a single page for the front-end work I do with Angular and TypeScript.

**Live:** https://my-portfolio-rose-psi-90.vercel.app

## What's in it

- Hero with who I am and what I work with
- Toolkit, grouped by languages, frameworks, styling and tools
- Selected projects: FreshCart, E-Commerce App, Online Shopping, PlayGrid and DCineVault
- Contact details and links

## Stack

- Vite + React + TypeScript
- Tailwind CSS with a small set of CSS variables for the palette
- Geist and Fraunces, self-hosted in `src/assets/fonts`
- Light and dark themes, stored in `localStorage` and applied before first paint
- Reveals use `IntersectionObserver` and CSS transitions

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Structure

```
src/
  components/   Nav, Hero, Toolkit, Projects, Contact, Footer, Reveal, ThemeToggle, Icons
  lib/          useTheme
  pages/        Index (page composition)
  assets/       fonts and optimised images
  index.css     design tokens, base styles, small components
```
