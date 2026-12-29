# Imam Bari Setiawan — Portfolio Website

Personal portfolio website for **Imam Bari Setiawan** (*Data Scientist & Full-Stack Developer*), showcasing projects in Artificial Intelligence, Machine Learning, Generative AI (RAG), Data Engineering, and Full-Stack Web Development.

🌐 **Live URL:** [https://imambarisetiawan.is-a.dev](https://imambarisetiawan.is-a.dev)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React & React Icons
- **Analytics:** Vercel Analytics

## SEO, Accessibility & Performance Features

- **Centralized Site URL:** Configured via `SITE_URL` in `lib/constant.ts` (supports `NEXT_PUBLIC_SITE_URL` override, defaulting to `https://imambarisetiawan.is-a.dev`).
- **On-Page Metadata & Social Cards:** Full `Metadata` configuration in `app/layout.tsx` (`Imam Bari Setiawan | Data Scientist & Full-Stack Developer`, meta description, canonical URL, keywords, `robots`, Open Graph, Twitter Card, and Google Search Console verification).
- **Dynamic OG & Twitter Images:** Generated at build time via `app/opengraph-image.tsx` and `app/twitter-image.tsx`.
- **Structured Data (JSON-LD):** Schema.org `@graph` (`Person`, `WebSite`, `ProfilePage`, and `ItemList` of portfolio projects) in `app/page.tsx`.
- **Crawlability:** Dynamic `app/robots.ts` (`/robots.txt`) and `app/sitemap.ts` (`/sitemap.xml`).
- **Semantic HTML & Accessibility:** Proper `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks, logical `H1`–`H3` heading hierarchy, descriptive `alt` text, and `aria-label` attributes on icon-only controls.
- **Performance Optimization:** `display: "swap"` on Google Fonts (`Inter` & `Outfit`), compressed `marble-texture.webp` background asset, immediate Hero LCP rendering (`initial={false}` with responsive `sizes`), and lazy loading for below-the-fold project images.

## Project Structure

```text
├── app/
│   ├── layout.tsx           # Root layout, fonts (Inter & Outfit), and global SEO metadata
│   ├── page.tsx             # Main page sections and JSON-LD structured data
│   ├── globals.css          # Global styles and theme utilities
│   ├── opengraph-image.tsx  # Generated Open Graph image (1200x630)
│   ├── twitter-image.tsx    # Generated Twitter Card image
│   ├── robots.ts            # Robots.txt route handler
│   └── sitemap.ts           # Sitemap.xml route handler
├── components/              # UI sections (Navbar, Hero, About, ProjectPorto, Skills, EducationAwards, Footer)
├── lib/
│   └── constant.ts          # Portfolio content (CV_DATA) and SITE_URL configuration
└── public/                  # Static assets, WebP textures, CNAME, and Google verification file
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

3. Build for production:

```bash
npm run build
npm run start
```

### Environment Variables (Optional)

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL used for canonical links, sitemap, robots.txt, and JSON-LD | `https://imambarisetiawan.is-a.dev` |
