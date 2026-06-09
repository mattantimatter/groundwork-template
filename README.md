# Groundwork — Home Services Website Template

A production-ready, open-source website template for home service businesses. Built with **Next.js 16**, **Tailwind CSS 4**, and **Framer Motion**. Part of the [Open Antimatter](https://antimatter.so/open-antimatter) collection by Antimatter AI.

![Groundwork Template](https://img.shields.io/badge/Open%20Antimatter-Template-2e7d32)

## Who Is This For?

Any local home services business that needs a professional web presence:

- **Pressure Washing** — residential & commercial exterior cleaning
- **Roofing** — inspections, repairs, replacements, gutter services
- **Landscaping** — lawn care, garden design, hardscaping, maintenance
- **HVAC** — heating, cooling, ventilation installation & repair
- **Plumbing** — residential & commercial plumbing services
- **General Contracting** — renovations, remodeling, handyman services
- **Painting** — interior & exterior painting services
- **Cleaning Services** — house cleaning, janitorial, post-construction

## Features

- **Single config file** — edit `lib/siteConfig.ts` to customize everything (business name, services, areas, testimonials, FAQ, etc.)
- **Responsive design** — looks great on mobile, tablet, and desktop
- **Scroll animations** — smooth Framer Motion reveal effects throughout
- **SEO-ready** — semantic HTML, proper heading hierarchy, meta tags
- **Contact/quote form** — ready to connect to any backend (Supabase, email API, etc.)
- **Accessible** — ARIA labels, keyboard navigation, reduced-motion support
- **Fast** — Next.js App Router with optimized fonts and minimal bundle

## Quick Start

```bash
# Clone the template
git clone https://github.com/mattantimatter/groundwork-template.git
cd groundwork-template

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

## Customization

### 1. Edit `lib/siteConfig.ts`

This is the single source of truth for your business. Update:

- `BUSINESS` — name, tagline, description, contact info, hours
- `SERVICES` — your service offerings
- `SERVICE_AREAS` — cities/neighborhoods you serve
- `TESTIMONIALS` — customer reviews
- `PROCESS_STEPS` — your "how it works" flow
- `DIFFERENTIATORS` — why customers should choose you
- `STATS` — key metrics to display
- `FAQ_ITEMS` — frequently asked questions

### 2. Brand Colors

Edit the CSS custom properties in `app/globals.css`:

```css
:root {
  --accent: #2e7d32;       /* Your primary brand color */
  --accent-dark: #1b5e20;  /* Darker hover shade */
}
```

### 3. Add Your Media

Replace placeholder content with your own:
- Hero image/video in the Hero section
- Before/after project photos in the Gallery
- Video showcase in the Why Choose Us section

### 4. Connect Your Backend (Optional)

The quote form currently shows a success state on submit. To persist submissions:

1. Set up a Supabase project (or any backend)
2. Copy `.env.local.example` to `.env.local` and fill in your keys
3. Add a server action or API route to handle form submissions

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Space Grotesk + Inter (Google Fonts) |
| Language | TypeScript |

## Project Structure

```
groundwork-template/
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx            # Homepage (assembles all sections)
│   ├── contact/page.tsx    # Contact page
│   └── globals.css         # Design system & CSS variables
├── components/
│   ├── Navbar.tsx          # Fixed navigation bar
│   ├── Hero.tsx            # Hero section with CTA
│   ├── Services.tsx        # Service cards grid
│   ├── HowItWorks.tsx      # 3-step process
│   ├── BeforeAfter.tsx     # Project gallery
│   ├── WhyChooseUs.tsx     # Differentiators + stats
│   ├── Testimonials.tsx    # Customer reviews carousel
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── QuoteRequest.tsx    # Contact/quote form
│   ├── ServiceArea.tsx     # Service area grid
│   ├── Footer.tsx          # Site footer
│   └── ui/ScrollReveal.tsx # Reusable animation wrappers
└── lib/
    └── siteConfig.ts       # ← EDIT THIS FILE TO CUSTOMIZE
```

## Deployment

Deploy to Vercel in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/mattantimatter/groundwork-template)

Or deploy manually:

```bash
npm run build
npm start
```

## License

MIT — free for personal and commercial use.

---

Built with care by [Antimatter AI](https://antimatter.so). Part of the **Open Antimatter** collection of free, open-source templates and tools.
