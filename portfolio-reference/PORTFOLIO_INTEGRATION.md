# Trevyk Technologies — Portfolio Page Integration Guide

This guide explains how to integrate the standalone single-page portfolio (`PortfolioPage`) into the existing Trevyk Technologies production website at the `/portfolio` route.

---

## 1. Required Files to Copy

Copy the self-contained feature directory and the extracted public assets into your production repository:

### Source Module (`src/features/portfolio/`)
Copy the entire directory:
- `src/features/portfolio/index.ts`
- `src/features/portfolio/PortfolioPage.tsx`
- `src/features/portfolio/PortfolioPage.module.css`
- `src/features/portfolio/portfolio.types.ts`
- `src/features/portfolio/portfolio.data.ts`
- `src/features/portfolio/components/PortfolioHero.tsx`
- `src/features/portfolio/components/ChapterNavigation.tsx`
- `src/features/portfolio/components/SectionHeading.tsx`
- `src/features/portfolio/components/AboutSection.tsx`
- `src/features/portfolio/components/ChallengesSection.tsx`
- `src/features/portfolio/components/ServicesSection.tsx`
- `src/features/portfolio/components/IndustriesSection.tsx`
- `src/features/portfolio/components/SelectedWorkSection.tsx`
- `src/features/portfolio/components/ProductInnovationSection.tsx`
- `src/features/portfolio/components/TechnologySection.tsx`
- `src/features/portfolio/components/DeliverySection.tsx`
- `src/features/portfolio/components/ComplimentaryServicesSection.tsx`
- `src/features/portfolio/components/ContactSection.tsx`

### Public Visual Assets (`public/portfolio/`)
Copy the entire `public/portfolio/` directory so assets resolve at `/portfolio/...`:
- `public/portfolio/images/` (`hero-trevyk-sculpture.jpg`, `trevyk-qr-code.png`)
- `public/portfolio/illustrations/` (`about-trevyk-pillars.jpg`, `software-engineering.jpg`, `web-mobile-devices.jpg`, `artificial-intelligence.jpg`, `digital-growth.jpg`, `sports-academy-concept.jpg`, `confidential-engagements.jpg`, `website-seo-audit.jpg`)
- `public/portfolio/projects/` (`kiduart-logo.jpg`, `kiduart-visual.jpg`, `kiduart-architecture.jpg`, `agl-logo.jpg`, `agl-hero-screenshot.jpg`, `agl-catalogue-home.jpg`, `agl-boxes-category.jpg`, `agl-mailer-subcategory.jpg`, `agl-product-details.jpg`)

---

## 2. Preview-Only Files (Do NOT Copy)

Do **not** copy these preview wrapper files into your production website:
- `src/App.tsx` (preview shell only)
- `src/main.tsx`
- `src/index.css`
- `index.html`
- `vite.config.ts`
- `metadata.json`
- `package.json`
- `public/assets/aistudio/*` (the raw source PDF used during conversion)

---

## 3. Dependencies

- `react` (`^18.0.0` or `^19.0.0`)
- `react-dom`
- `lucide-react` (used for lightweight UI icons; install with `npm install lucide-react` if not already present)

No router, state library, Tailwind configuration, backend API, or environment variables are required. All styling is strictly scoped inside `PortfolioPage.module.css` under `.portfolioRoot`.

---

## 4. Typography Setup (Host Website)

The portfolio uses **Manrope** for headings and **Inter** for body prose. If your existing site does not already load them, include them via `next/font/google` (Next.js) or Google Fonts in your root `<head>`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

---

## 5. Adding to the `/portfolio` Route

### Next.js App Router (`app/portfolio/page.tsx`)

Because `PortfolioPage` uses client-side scroll tracking (`IntersectionObserver`, `useState`), mark your route wrapper or re-export with `'use client'`:

```tsx
// app/portfolio/page.tsx
import type { Metadata } from 'next';
import { PortfolioClientWrapper } from './PortfolioClientWrapper';

export const metadata: Metadata = {
  title: 'Company Portfolio & Capabilities | Trevyk Technologies',
  description:
    'Explore Trevyk Technologies’ software engineering, applied AI, automation, design, and digital growth capabilities alongside live case studies including KIDUART and AGL Creatives.',
  openGraph: {
    title: 'Company Portfolio & Capabilities | Trevyk Technologies',
    description:
      'Turning Vision Into Progress. Custom software, applied AI, design systems, and digital growth solutions.',
    type: 'website',
    url: 'https://www.trevyk.in/portfolio',
  },
};

export default function PortfolioRoute() {
  return <PortfolioClientWrapper />;
}
```

```tsx
// app/portfolio/PortfolioClientWrapper.tsx
'use client';

import { useRouter } from 'next/navigation';
import { PortfolioPage } from '@/features/portfolio';

export function PortfolioClientWrapper() {
  const router = useRouter();

  return (
    <PortfolioPage
      stickyOffset={72}
      contactHref="/contact"
      onContactClick={({ subject }) => {
        const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
        router.push(`/contact${query}`);
      }}
    />
  );
}
```

### Standard React / React Router (`src/pages/PortfolioRoute.tsx`)

```tsx
import { useNavigate } from 'react-router-dom';
import { PortfolioPage } from '../features/portfolio';

export function PortfolioRoute() {
  const navigate = useNavigate();

  return (
    <PortfolioPage
      stickyOffset="4.5rem"
      contactHref="/contact"
      onContactClick={({ subject }) => {
        const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
        navigate(`/contact${query}`);
      }}
    />
  );
}
```

---

## 6. Configuration Props & Host Navbar Offset

`PortfolioPage` accepts the following optional props:

| Prop | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `stickyOffset` | `number \| string` | `0` | Sets `--trevyk-sticky-offset` so the sticky in-page chapter navigation docks cleanly below your production site's global navbar (e.g., `72` or `"4.5rem"`). |
| `assetBasePath` | `string` | `"/portfolio"` | Base path prefix for local images if hosted under a CDN or subpath. |
| `contactHref` | `string` | `undefined` | Destination URL for primary project enquiry CTAs (e.g., `"/contact"`). When omitted, CTAs scroll to Chapter 10 or open `mailto:sales@trevyk.in`. |
| `onContactClick` | `(ctx: { source: string; subject?: string }) => void` | `undefined` | Intercepts CTA clicks to open your site's enquiry modal or navigate programmatically with pre-filled context. |
| `founders` | `FounderProfile[]` | `DEFAULT_FOUNDERS` | Pass confirmed founder profiles (`isConfirmed: true`) when ready to publish leadership details. |
| `companyDetails` | `Partial<CompanyContactDetails>` | `undefined` | Supply confirmed phone, headquarters location, service coverage, or social channels when ready. |
| `showColophon` | `boolean` | `true` | Toggle the subtle portfolio closing attribution bar if your global footer already covers copyright. |

---

## 7. Adapting to Your Existing Design System

All colors, typography, spacing, and radii are defined as CSS custom properties on `.portfolioRoot` inside `src/features/portfolio/PortfolioPage.module.css`:

- `--trevyk-primary`: `#341A3F`
- `--trevyk-secondary`: `#593F6E`
- `--trevyk-accent`: `#9677A1`
- `--trevyk-soft-accent`: `#F4D6D9`
- `--trevyk-light-bg`: `#F9F5FC`
- `--trevyk-font-heading`: `'Manrope', sans-serif`
- `--trevyk-font-body`: `'Inter', sans-serif`
- `--trevyk-container-max`: `1240px`

You can override any of these variables on a wrapper class passed via `className` without modifying the core component files.

---

## 8. Unconfirmed / Placeholder Information Status

In accordance with the source PDF, incomplete placeholder fields are preserved in `portfolio.data.ts` with `isConfirmed: false` and hidden from rendering until real values are supplied:
- **Chapter 01 — About Trevyk**: Headquarters (`[City, State, Country]`), Service coverage (`[Regions served]`), and Founders & Leadership (`Founder 01` & `Founder 02` biographies, designations, photos, and LinkedIn URLs).
- **Chapter 10 — Contact**: Phone / WhatsApp (`[EDITABLE PHONE NUMBER]`), Location, Service coverage, Instagram, YouTube, WhatsApp Business, and Other channels.

All authentic visual assets from the 31-page PDF (including the AGL Creatives browser and catalogue screenshots, KIDUART branding and visuals, 3D brand illustrations, and the `www.trevyk.in` QR code) were extracted directly from the PDF and stored locally under `public/portfolio/`. Note that KIDUART does not include live dashboard screenshots in the source PDF; its section uses the authentic KIDUART logo and brand visuals extracted from pages 17–20 of the PDF.
