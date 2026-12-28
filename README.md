<h1 align="center">Next.js Developer Portfolio: free Next.js 16 portfolio template</h1>

<p align="center">
  Next.js Developer Portfolio is a free, open-source portfolio website template for developers, built with Next.js 16, TypeScript and Tailwind CSS 4, that exports to a static site.<br />
  Edit <strong>one file</strong>, run one command, deploy anywhere. Built by <a href="https://www.asimsaleem.dev">Muhammad Asim Saleem</a>.
</p>

<p align="center">
  <a href="https://asimcreative.github.io/nextjs-dev-portfolio/"><strong>Live demo</strong></a>
  ·
  <a href="#quick-start">Quick start</a>
  ·
  <a href="#customisation">Customise</a>
  ·
  <a href="#deployment">Deploy</a>
</p>

<p align="center">
  <a href="https://github.com/asimcreative/nextjs-dev-portfolio/actions/workflows/ci.yml"><img src="https://github.com/asimcreative/nextjs-dev-portfolio/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/output-static_export-00a67d?style=flat-square" alt="Static export" />
  <img src="https://img.shields.io/badge/license-MIT-00a67d?style=flat-square" alt="MIT license" />
</p>

```bash
git clone https://github.com/asimcreative/nextjs-dev-portfolio.git my-portfolio && cd my-portfolio && npm install && npm run dev
```

<p align="center">
  <img src="docs/screenshot-dark.png" alt="Portfolio home page in dark mode: hero with rotating role, stats and a code card" width="900" />
</p>

---

## Why this template

- **One file of content.** Name, roles, skills, jobs, projects, testimonials, services and contact details all live in a typed [`src/content.ts`](src/content.ts). Your editor autocompletes it and tells you when something is missing.
- **Static by default.** `output: "export"` produces plain HTML, CSS and JS in `out/`. Host it free on GitHub Pages, Netlify, Vercel, Cloudflare Pages or any web server.
- **Looks good in both themes.** Dark and light mode with no flash on load, following the visitor's system setting until they choose.
- **Accessible.** Semantic landmarks, skip link, visible focus, keyboard-friendly menu and modal, AA colour contrast and full `prefers-reduced-motion` support.
- **Small.** No UI kit, no animation library, no icon pack. A few tiny client components; everything else renders at build time.
- **SEO ready.** Metadata, canonical URL, Open Graph and Twitter cards, a social preview image, `sitemap.xml`, `robots.txt` and Person structured data.

## Features

| Section | What you get |
| --- | --- |
| **Hero** | Typing role rotator (screen-reader and reduced-motion friendly), availability badge, calls to action, social links, headline stats and a code-style card built from your content. |
| **About** | Portrait, story paragraphs and highlight cards. |
| **Skills** | Grouped skill cards with an optional 1-5 level meter. |
| **Experience** | Timeline with dates, auto-calculated durations, highlights and tech tags. Current roles sort first. |
| **Projects** | Card grid with category filters (counts included), featured badges, live and source links, and a case study modal (problem, solution, results) built on the native `<dialog>`. |
| **Testimonials** | Quote cards with initials avatars. |
| **Services** | What you offer, with bullet points. |
| **Contact** | `mailto:` button with a pre-filled subject, a copy-email button and social links. No backend needed. |
| **Extras** | Sticky header with active-section highlighting, mobile menu, theme toggle, scroll reveal animations, 404 page, build-time content validation. |

## Quick start

Requirements: **Node.js 22.18 or newer** (22 LTS or 24).

```bash
git clone https://github.com/asimcreative/nextjs-dev-portfolio.git my-portfolio
cd my-portfolio
npm install
npm run dev
```

Open http://localhost:3000 and start editing `src/content.ts`. The page reloads as you save.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload. |
| `npm run build` | Static production build into `out/`. |
| `npm start` | Serve the `out/` folder locally to check the build. |
| `npm run lint` | ESLint with the Next.js Core Web Vitals and TypeScript rules. |
| `npm run typecheck` | TypeScript, no emit. |
| `npm test` | Unit tests for the content helpers (Node's built-in test runner). |

## Customisation

### 1. Content

Everything visible on the page comes from [`src/content.ts`](src/content.ts). The shapes are defined in [`src/lib/types.ts`](src/lib/types.ts), so you rarely need to look anything up.

- **Dates** use `"YYYY-MM"`, for example `start: '2023-04'`. Leave out `end` for your current role.
- **Projects** need a unique, lower-case `slug`. Add a `caseStudy` to get the "Case study" button. `featured: true` pins a project to the top.
- **Images** go in `public/`. Replace `public/images/avatar.svg` and the covers in `public/images/projects/` (any format; 16:10 works best for covers), then update the paths.
- **Social image**: replace `src/app/opengraph-image.png` (1200x630) and its alt text in `opengraph-image.alt.txt`.
- **Résumé**: drop `resume.pdf` into `public/` and uncomment `resumeUrl` to show a download link in the hero.
- **Sections** you do not need: remove them from [`src/app/page.tsx`](src/app/page.tsx) and from `nav` in `content.ts`. Empty `testimonials` or `services` arrays hide those sections automatically; the build stops with a clear message if `nav` still links to a hidden section.

The build checks your content and stops with a clear list if something is off (duplicate slugs, bad dates, links missing `https://`, an invalid email, an image or résumé that is not in `public/`...). `npm test` runs the same checks.

### 2. Colours and fonts

Brand colours are CSS variables at the top of [`src/app/globals.css`](src/app/globals.css), one block per theme:

```css
[data-theme='dark'] {
  --bg: #030807;
  --accent: #00dca0;    /* buttons, highlights */
  --accent-fg: #3be8b6; /* accent text, keep it AA on --bg */
}
```

Fonts are loaded with `next/font` in [`src/app/layout.tsx`](src/app/layout.tsx) (Geist and Geist Mono by default). Swap in any Google font in two lines.

### 3. Site URL and base path

Copy `.env.example` to `.env.local` (or set the variables in your host's dashboard):

| Variable | Example | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://your-name.dev` | Canonical URL, Open Graph, sitemap, robots. Include the base path if there is one. |
| `NEXT_PUBLIC_BASE_PATH` | `/nextjs-dev-portfolio` | Serving the site from a sub-folder, such as a GitHub Pages project site. Leave empty for a root domain. |

## Deployment

`npm run build` writes a complete static site to `out/`. Upload that folder anywhere.

### GitHub Pages (project site)

Your site will live at `https://<user>.github.io/<repo>/`, so it needs a base path:

```bash
NEXT_PUBLIC_BASE_PATH=/<repo> NEXT_PUBLIC_SITE_URL=https://<user>.github.io/<repo> npm run build
```

`public/.nojekyll` is copied into `out/` so GitHub Pages serves the `_next` folder. Then publish `out/` with either of these:

- **GitHub Actions** (recommended): in **Settings → Pages**, set the source to **GitHub Actions** and use the official "Next.js" starter workflow GitHub suggests, adding the two environment variables above to its build step.
- **A `gh-pages` branch**: push the contents of `out/` to a `gh-pages` branch (for example with `npx gh-pages -d out --dotfiles`) and select that branch in **Settings → Pages**.

For a user site (`<user>.github.io` repository) or a custom domain, leave `NEXT_PUBLIC_BASE_PATH` empty.

### Vercel

Import the repository. Vercel detects Next.js and serves the static export automatically. Set `NEXT_PUBLIC_SITE_URL` to your production domain.

### Netlify / Cloudflare Pages

Build command `npm run build`, publish directory `out`, and set `NEXT_PUBLIC_SITE_URL`. The site uses trailing slashes (`/page/index.html`), so no redirect rules are needed.

### Any web server

Copy `out/` to your server's web root (nginx, Apache, cPanel, S3 + CloudFront...). That is it.

## Project structure

```
.
├── public/
│   └── images/                # avatar and project covers (replace these)
├── src/
│   ├── content.ts             # ← all of your content
│   ├── app/
│   │   ├── layout.tsx         # metadata, fonts, theme script
│   │   ├── page.tsx           # section order, JSON-LD, content validation
│   │   ├── globals.css        # Tailwind theme tokens, animations
│   │   ├── opengraph-image.png # social preview image (1200x630)
│   │   ├── sitemap.ts         # sitemap.xml
│   │   ├── robots.ts          # robots.txt
│   │   ├── icon.svg           # favicon
│   │   └── not-found.tsx      # 404 page
│   ├── components/
│   │   ├── sections/          # Hero, About, Skills, Experience, Projects, ...
│   │   ├── Header.tsx         # sticky nav, mobile menu, active section
│   │   ├── ThemeToggle.tsx    # dark / light switch + no-flash script
│   │   ├── RoleRotator.tsx    # typing effect
│   │   ├── ScrollReveal.tsx   # one IntersectionObserver for all reveals
│   │   └── Icon.tsx           # tiny inline icon set
│   └── lib/
│       ├── types.ts           # content types
│       ├── content-helpers.ts # dates, filters, base path, validation
│       ├── content-helpers.test.ts
│       ├── public-files.ts    # are the images and résumé in public/?
│       ├── public-files.test.ts
│       └── site.ts            # site URL and base path from env
├── next.config.ts             # static export, base path, trailing slash
└── eslint.config.mjs
```

## FAQ

### Is this Next.js portfolio template free?

Yes. It is MIT licensed, so you can use it for your own portfolio or for clients. A link back is appreciated but not required.

### Does it need a Node.js server to run?

No. `output: "export"` builds plain HTML, CSS and JS into `out/`, so it runs on GitHub Pages, Netlify, Vercel, Cloudflare Pages or any web server. Node.js 22.18 or newer is only needed to build it.

### How do I change the name, projects and links?

Edit [`src/content.ts`](src/content.ts). Every section reads from that one typed file, and the build stops with a clear list if something is wrong, such as a duplicate slug or a bad date.

### Can I add a blog?

Yes. The App Router supports MDX with `@next/mdx`. Add an `app/blog/` route with `generateStaticParams` so each post is exported as a static page. It is left out of the template to keep it lean.

### Can I add a contact form?

A static site has no server, so use a form service (Formspree, Basin, Web3Forms...) and point a `<form action>` at it. The default `mailto:` link works everywhere with zero set-up.

### Why are images not optimised?

Next.js image optimisation needs a server. Exported sites serve images as-is, so compress them before adding (SVG, WebP or AVIF work great).

## Contributing

Issues and pull requests are welcome. Before opening a PR:

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

CI runs the same four steps on Node.js 22 and 24 for every push and pull request.

Please keep new features optional and driven by `content.ts`, avoid heavy dependencies, and check both themes plus a 360px-wide screen.

## License

[MIT](LICENSE) © 2026 Muhammad Asim Saleem. Use it for your own portfolio or your clients'; a link back is appreciated but not required.

Not affiliated with or endorsed by Vercel or Tailwind Labs. Next.js and Tailwind CSS are trademarks of their respective owners.

<p align="center"><sub>Built by <a href="https://www.asimsaleem.dev">Muhammad Asim Saleem</a></sub></p>
