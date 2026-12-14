# Roy Lau — Personal Web CV

Personal web CV built with **SEEK's [Braid Design System](https://seek-oss.github.io/braid-design-system/)**, **React**, **TypeScript**, and **Vite**, deployed to **GitHub Pages** at [roylau134.github.io/resume](https://roylau134.github.io/resume/).

## Tech Stack

- **UI**: `braid-design-system` (`seekJobs` theme) + `@vanilla-extract/vite-plugin`
- **Framework**: React 19 + TypeScript
- **Bundler**: Vite
- **Package Manager**: pnpm (`12.29.0`)
- **Linting & Formatting**: ESLint (`typescript-eslint`, `eslint-plugin-import-x`, `react-hooks`, `react-refresh`) + Prettier
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages

## Project Structure

```text
├── .github/workflows/deploy.yml   # CI (lint, format, build) & GitHub Pages deploy
├── index.html                     # Page title, meta tags, favicon
├── vite.config.ts                 # React + vanillaExtractPlugin + base: '/resume/'
└── src/
    ├── main.tsx                   # Imports 'braid-design-system/reset' first
    ├── App.tsx                    # <BraidProvider theme={seekJobs}> + page sections
    ├── styles/
    │   └── print.css.ts           # @media print rules & hero/nav helpers
    ├── data/
    │   └── cvData.ts              # Typed CV content
    └── components/
        ├── TopNav.tsx             # Sticky header + Print Friendly button
        ├── HeroSection.tsx        # Brand banner hero + Profile Summary Card
        ├── SpotlightSection.tsx   # 3-column engineering highlights
        ├── SkillsMatrix.tsx       # 6-category tech stack grid
        ├── TimelineSection.tsx    # Experience timeline + Principles/Leadership sidebar
        └── FooterCta.tsx          # Closing CTA + links
```

## Local Development

```bash
pnpm install
pnpm dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start Vite dev server |
| `pnpm build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `pnpm preview` | Preview production bundle locally |
| `pnpm compile` | Run TypeScript type-check (`tsc --incremental false --noEmit`) |
| `pnpm lint` | Run ESLint across the repo |
| `pnpm format` | Format `src/**/*.{ts,tsx}` with Prettier |
| `pnpm format:check` | Check formatting with Prettier |
