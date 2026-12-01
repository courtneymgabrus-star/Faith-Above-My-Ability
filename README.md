# Faith Above My Ability website (Teachergram design)

React + TypeScript + Vite implementation of `Website Teachergram.dc.html` from the Claude Design export in `../project/`.

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
```

Deploys as a static site. `public/_redirects` (Netlify) and `vercel.json` send every URL to `index.html` so the page routes work.

## Layout
- `src/ds/` – the design-system components (Button, Badge, PhotoFrame, SiteHeader, …) ported from `_ds_bundle.js`
- `src/styles/tokens.css` – design tokens + self-hosted fonts, copied from the design system
- `src/components/deco.tsx` – notebook paper, wavy edges, washi tape, pen scribbles, doodles
- `src/components/interactive.tsx` – phrase marquee, Instagram feed, story viewer, accessibility panel
- `src/data/content.ts` – all copy, links and form URLs
- `src/pages/` – Home, About, Programs, Supply Closet, Community, Donate

## Still to confirm with Jessica (marked `CHECK` in content.ts)
- Donate link (old 2019 PayPal.me) and the Facebook URL in the footer (currently `#`)
- Feed captions (her quotes, not the real post captions), story-card captions, MD FAQ answers, the DM chat questions, Supply Closet steps
- Permission from reviewers to show their names
- Whether Act 69 is now fully in effect
- "From Jess" (blog) isn't built; that link goes to Home
