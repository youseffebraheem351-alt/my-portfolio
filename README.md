# youssef-portfolio

My personal portfolio — a single-page site for the front-end work I do with Angular and TypeScript.

**Live:** https://my-portfolio-rose-psi-90.vercel.app

## What's in it

- Hero with the short version of who I am and what I work with
- Selected work: PlayGrid, FreshCart, CineVault and a client gym site
- About and toolkit
- Contact details

## Stack

- Vite + React + TypeScript
- Tailwind CSS with a small set of CSS variables for the palette
- Instrument Serif and Inter Tight, self-described in `index.html`
- Light and dark themes, stored in `localStorage` and applied before first paint
- No animation library: reveals use `IntersectionObserver` and CSS transitions

## Run it

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Structure

```
src/
  components/   Nav, Hero, Marquee, Work, About, Contact, Footer, Reveal, ThemeToggle
  lib/          useTheme
  pages/        Index (page composition)
  assets/       optimised images
  index.css     design tokens, base styles, small utilities
```
