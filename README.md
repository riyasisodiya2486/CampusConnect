# CampusConnect

CampusConnect is a premium product showcase for an intelligent campus operating system. The site introduces the platform, its 13 modules, and the Drishti command center through an interactive campus visualization, product previews, and scroll-based motion.

> This repository contains the marketing and product showcase website. The CampusConnect application itself is hosted separately.

## Features

- Responsive landing page with floating desktop navigation and an animated mobile menu
- Campus ecosystem overview and selectable digital-twin hotspots
- Product showcases for all 13 CampusConnect modules
- Interactive Drishti dashboard and simulated product preview
- Scroll-triggered section reveals, hover interactions, and reduced-motion support
- SEO metadata, Open Graph metadata, favicon, and sitemap
- Centralized external application URL configuration

All interface examples and operational figures shown on the site are illustrative demo content; they are not live campus data or performance claims.

## Tech stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4
- CSS animations and the Intersection Observer API
- Framer Motion, GSAP, Lenis, Lucide React, and Recharts are available as project dependencies for interface development

## Requirements

- Node.js 20 or newer
- npm

## Getting started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Set `appUrl` in [`src/config/site.ts`](src/config/site.ts) to the URL of the separately deployed CampusConnect application:

```ts
export const siteConfig = {
  name: "CampusConnect",
  appUrl: "https://your-deployed-app.example",
  description: "The Intelligent Campus Operating System",
};
```

The Launch App and Launch CampusConnect links use this configuration. Replace the placeholder before deployment.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
public/
  favicon.svg
src/
  app/
    globals.css       # Design system, responsive layout, and animations
    layout.tsx        # Root layout and SEO metadata
    page.tsx          # Landing page and interactive product experiences
    sitemap.ts        # Sitemap route
  config/
    site.ts           # Brand and deployed application URL
  data/
    modules.ts        # Typed content for the 13 product modules
```

## Deployment

Deploy as a standard Next.js application. Configure the deployed application URL in `src/config/site.ts`, then build with:

```bash
npm run build
npm run start
```

See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for hosting options.
