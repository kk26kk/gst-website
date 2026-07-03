# Global Sustainable Tech — Website

A modern, responsive website for Global Sustainable Tech (GST), built with Next.js, React, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19 + Tailwind CSS 4
- **Language:** TypeScript
- **Hosting:** Vercel (recommended)

## Prerequisites

Install [Node.js](https://nodejs.org/) (version 18 or later recommended).

## Run Locally

```bash
cd /Users/michaehk/Desktop/GST/website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

After `npm run build`, the production server runs at [http://localhost:3000](http://localhost:3000).

## Lint

```bash
npm run lint
```

## Project Structure

```
website/
├── public/
│   ├── logo-nav.png          # Navbar logo (transparent, cropped)
│   └── logo.png              # Original logo asset
├── src/
│   ├── app/                  # Pages (Next.js App Router)
│   │   ├── page.tsx          # Home
│   │   ├── about/
│   │   ├── programs/
│   │   ├── impact/
│   │   ├── donate/
│   │   ├── partners/
│   │   └── contact/
│   ├── components/           # Reusable UI components
│   │   ├── Logo.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   └── lib/
│       └── content.ts        # ← Edit main text here
├── package.json
└── next.config.ts
```

## Editing Content

Most site text lives in one file:

`src/lib/content.ts`

Edit headlines, descriptions, metrics, navigation labels, and page copy there.

## Deploy to Vercel

### Option A — Connect GitHub (recommended)

1. Push this project to a GitHub repository (see Git commands below).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **Add New → Project**.
4. Import your GitHub repository.
5. Vercel auto-detects Next.js. Use these settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** (leave default)
   - **Install Command:** `npm install`
6. Click **Deploy**.
7. When finished, Vercel gives you a live URL like `https://your-project.vercel.app`.

### Option B — Deploy from terminal

```bash
cd /Users/michaehk/Desktop/GST/website
npx vercel
```

Follow the prompts to log in and deploy. For production:

```bash
npx vercel --prod
```

## Connect a Custom Domain Later

1. Open your project in the Vercel dashboard.
2. Go to **Settings → Domains**.
3. Add your domain (e.g. `globalsustainabletech.org`).
4. Update DNS at your domain registrar using the records Vercel provides.
5. No code changes are required.

## Design

- **Colors:** Navy (#002D5B), Green (#5BA53F), Ivory (#FAFAF8)
- **Font:** Inter (Google Fonts)
- **Logo:** `public/logo-nav.png`

## Notes

- Contact form is a frontend placeholder (no backend yet)
- Donation buttons show a placeholder alert (no payment integration yet)
- Impact metrics are labeled as future targets, not current achievements
- All pages are statically generated — no server-side database required
