# Ricky Zaman Portfolio — Context Doc (Version 4)
> Feed this file to Claude at the start of any future session to resume work without re-explaining the project.
> Supersedes the v3 doc that was used to brief this rebuild. See `README.md` for day-to-day dev instructions.

## What changed in v4

The entire codebase was rebuilt from the v3 spec (the project folder did not persist between
sessions — only the markdown spec did). Structure, design system, and content match the v3 doc
in full, plus two additions:

1. **`components/ui/Avatar.tsx`** — new. Replaces the old "RZ initials in a gradient ring"
   placeholder in the hero with a hand-built, animated SVG character: sunglasses with an
   animated lens glint, a backwards cap, and a basketball jersey with shoulder piping and a
   number. No real photo, no third-party logos/wordmarks reproduced — just color story and
   silhouette, so it's copyright-safe and stays crisp at any size. Wrapped in the existing
   `.avatar-ring` / `.glow-violet` classes from the design system.

2. **`components/sections/TravelSection.tsx`** — new section, `#travel`, positioned between
   Leadership and Architecture in `app/page.tsx` and added to `navItems` in `data/index.ts`.
   Nine destinations (Hong Kong, China, Japan, South Korea, Bangladesh, New Zealand, Australia,
   Las Vegas, New York) defined in `data/index.ts` as `travelDestinations`. Each card layers a
   real photo (`public/images/travel/{id}.jpg`, not yet provided) over a gradient + decorative
   skyline placeholder, so it looks intentional even before real photos are dropped in.

Everything else — folder structure, design tokens, utility classes, data shape for experience/
projects/skills/leadership, SEO setup, security headers, CI workflow — matches the v3 doc exactly.
Build, typecheck, and lint all pass clean (`npx tsc --noEmit && npm run lint && npm run build`).

## Known gaps (unchanged from v3, still outstanding)

Resume PDF, real LinkedIn/GitHub URLs, real domain, OG image, travel photos, Resend wiring,
favicon variants, Vercel CI secrets — see the TODO list at the bottom of `README.md` for the
current state of each.

## Instructions for future Claude sessions

1. Read `README.md` first for structure and run commands.
2. Content lives in `data/index.ts` — edit there, not in individual components.
3. Design tokens live in `app/globals.css` (`:root` block + `@layer utilities`).
4. Before considering any change done: `npx tsc --noEmit && npm run lint && npm run build` must
   all pass.
5. If this is a fresh sandbox session and the project folder is empty again, you're rebuilding
   from this doc + README — there is no persisted repo to "continue" from unless the user has
   uploaded a zip or connected a real GitHub repo.
