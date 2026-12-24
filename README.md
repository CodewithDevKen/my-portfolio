# Kenji Mendoza Portfolio

Personal portfolio site, live at [my-portfolio-zeta-six-16.vercel.app](https://my-portfolio-zeta-six-16.vercel.app).

## Stack

Next.js 16 (App Router), React 19, TypeScript 5.9, Tailwind CSS 4, Geist, NumberFlow. Hosted on Vercel.

## Getting started

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3001
npm run lint
npm run typecheck
npm run build
```

## Structure

```
app/
  layout.tsx       font and page metadata
  page.tsx         puts the sections together
  globals.css      colours, shared utilities, animations
components/
  sections/        Header, About, Experience, Projects, Skills
  demos/           SignalLine, AquariumDemo, ParkingDemo (client components)
  ui/              small shared pieces such as Button
lib/
  utils.ts         cn() class name helper
public/            CV, certificates, images
```

Colours are defined once in `app/globals.css` under `@theme`. TypeScript stays below 6.1 until `eslint-config-next` supports newer versions.
