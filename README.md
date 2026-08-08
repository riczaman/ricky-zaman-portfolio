# Ricky Zaman — Portfolio

Personal portfolio site for me. Built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript (strict)
- Tailwind CSS v4
- Framer Motion for animation
- lucide-react for icons
- Three.js / GSAP installed for future use (not yet wired into any component)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build — must pass before shipping any change
npm run typecheck
npm run lint
```

## Deploying

```bash
npm i -g vercel
vercel            # first-time setup
vercel --prod
```

## Folder structure

```
app/                  Routes, layout, metadata, server actions
components/
  animations/         GridBackground, Reveal, RZMonogram (canvas particle signature)
  sections/            One file per page section (Hero, About, Experience, Skills, Projects,
                       Leadership, Travel, Architecture, Resume, Contact)
  ui/                  Navigation, LoadingScreen, CursorFollower, TechMarquee, Avatar, SectionDivider
data/index.ts          Single source of truth for all on-page content
hooks/                 useAnimations (scroll/inView/active section), useReducedMotion
lib/                   constants.ts, metadata.ts
types/                 Shared TypeScript types
utils/                 cn(), slugify(), formatDate()
public/
  images/travel/        Drop real travel photos here (see below)
  images/                Drop og-image.png + favicon source here
  resume/                Drop ricky-zaman-resume.pdf here
```