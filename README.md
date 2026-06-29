# JJ Electrical – Next.js 14 Website ("Editorial Mono" Design)

A monochrome, typography-led website for JJ Electrical, built around the brand's own
logo — a slab-serif "JJ" monogram set between horizontal rule lines.

## Pages

| Route | Description |
|---|---|
| `/` | Home — kinetic-type hero, why choose us, services preview, specialities, projects preview, CTA |
| `/services` | Full breakdown of all 6 service categories |
| `/lighting-outdoor` | Garden lighting & outdoor power deep-dive |
| `/projects` | Filterable project gallery |
| `/about` | Company info, values, areas covered, customer types |
| `/contact` | Contact form, FAQs, Google Map |

## Design

- **Palette**: ink black (#0A0A0A), bone off-white (#F5F3EF), single ochre accent (#B68A35)
- **Type**: Instrument Serif (display, italic for emphasis), Inter (body), JetBrains Mono (labels/spec numbers)
- **Signature elements**:
  - Rule-line dividers that draw themselves on scroll, taken directly from the logo's own line motif
  - Numbered "spec sheet" list items (01, 02, 03...) instead of icon grids
  - Magnetic buttons that follow the cursor slightly on hover (desktop only)
  - Kinetic hero headline whose letter-spacing expands on scroll

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- React Icons
- TypeScript

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customisation

1. Replace placeholder emoji blocks in `ProjectsSection.tsx` with real photos
2. Add the real logo file to `/public` if you want an image instead of the CSS-built `LogoMark`
3. Update the Google Map embed query in `MapSection.tsx` if needed
4. Add real social links in `Footer.tsx`

## Build

```bash
npm run build
npm start
```
