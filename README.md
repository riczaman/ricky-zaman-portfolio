# Ricky Zaman — Portfolio

Personal portfolio site for Ricky Zaman, Engineering Manager. Built with Next.js App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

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

DNS for a custom domain (example for Vercel):
```
A record:     @    → 76.76.21.21
CNAME record: www  → cname.vercel-dns.com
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

## Updating content

Almost everything on the page is data-driven from **`data/index.ts`** — experiences, projects,
skills, leadership pillars, target roles/companies, and travel destinations. Edit that file and
the page updates everywhere it's referenced. The hero headline and typed-role list live directly
in `components/sections/HeroSection.tsx` since they're one-off copy, not repeated content.

## Adding your real photos

### Travel section
Nine destinations are already wired up: Hong Kong, China, Japan, South Korea, Bangladesh,
New Zealand, Australia, Las Vegas, and New York. Each card currently shows a gradient + a
decorative skyline silhouette as a placeholder. To swap in your real photos, just drop a `.jpg`
at the path already referenced in `data/index.ts`, e.g.:

```
public/images/travel/hong-kong.jpg
public/images/travel/china.jpg
public/images/travel/japan.jpg
public/images/travel/south-korea.jpg
public/images/travel/bangladesh.jpg
public/images/travel/new-zealand.jpg
public/images/travel/australia.jpg
public/images/travel/las-vegas.jpg
public/images/travel/new-york.jpg
```

No code changes needed — the card already points at that path and will display the photo on top
of the gradient automatically. Landscape orientation, roughly 800×600 or larger, works best.

### Avatar
The hero avatar (`components/ui/Avatar.tsx`) is a hand-built, animated SVG character —
sunglasses, backwards cap, jersey — rather than a photo, so it stays crisp at any size and
animates (idle float + lens glint) without any image asset. If you'd rather use a real photo
instead, swap the `<Avatar />` usage in `HeroSection.tsx` for a `next/image` pointed at
`public/images/ricky-zaman.jpg`.

### Resume
Drop your PDF at `public/resume/ricky-zaman-resume.pdf` — the Navigation, Hero, and Resume
section download buttons already point there.

### OG image
Create a 1200×630px image at `public/images/og-image.png` for social link previews.

## Known build constraint

Google Fonts are loaded via `<link>` tags in `app/layout.tsx` rather than `next/font/google`,
because the build sandbox this was developed in blocks outbound access to fonts.google.com at
build time. If your deployment environment has normal internet access, switching to
`next/font/google` is recommended for better performance (it self-hosts and inlines font files
at build time).

## Outstanding TODOs

- [ ] Update LinkedIn / GitHub URLs in `lib/constants.ts` to your real profile handles
- [ ] Update `metadataBase` / `SITE_URL` in `lib/constants.ts` to your real domain
- [ ] Add `public/resume/ricky-zaman-resume.pdf`
- [ ] Add `public/images/og-image.png` (1200×630)
- [ ] Add real travel photos to `public/images/travel/`
- [ ] Wire the contact form to a real email service (Resend) — see `app/actions/contact.ts`
- [ ] Add favicon variants to `public/icons/`
- [ ] Configure `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` GitHub secrets for CI/CD
