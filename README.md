# Lumen Player Website & Documentation

Static marketing site and MDX documentation for [Lumen Player](https://github.com/suryanshp1/Lumen-Player-app), built with **Astro 5**, **TypeScript**, and **MDX**, and deployed to **Cloudflare Pages** at [lumen-player-web.pages.dev](https://lumen-player-web.pages.dev).

- **App repository:** [suryanshp1/Lumen-Player-app](https://github.com/suryanshp1/Lumen-Player-app)
- **Homebrew Tap:** [suryanshp1/homebrew-tap](https://github.com/suryanshp1/homebrew-tap) (`brew install --cask suryanshp1/tap/lumen`)
- **Design system:** [DESIGN.md](./DESIGN.md)

## Highlights

- **App-matched color grading:** Dark graphite default (`#0b0b0c` / `#131314`), warm bone ink (`#f2f0ec`), and vermilion accent (`#f2603a`), synced with the native macOS app, plus an optional warm-bone light theme (`[data-theme="light"]`).
- **Real UI screenshot showcase:** Keyboard-navigable tabs on the landing page displaying `1920×1080` WebP screenshots (`Playback`, `Audio & EQ`, `Video & Shaders`, `Library`).
- **Interactive previews:** Stack explorer (`src/components/StackExplorer.astro`), 10-band EQ preset preview using the app's exact dB values, and HDR subtitle peak-brightness dimmer.
- **Self-hosted typography & strict CSP:** Bundles `JetBrains Mono` via `@fontsource/jetbrains-mono` with zero external font/CDN requests (`public/_headers`).
- **Build-time release metadata:** Fetches the latest DMG, size, SHA-256 digest, `DYLIB-SHA256SUMS.txt`, `NATIVE-DEPS.txt`, and `cargo-sbom.json` links from GitHub Releases with a safe `v1.0.0` fallback.

## Project Structure

```text
.
├── public/
│   ├── screenshots/       # 1920×1080 WebP app UI screenshots (player, inspectors, library)
│   ├── _headers           # Cloudflare Pages security headers & cache rules
│   ├── favicon.png
│   ├── icon.png
│   ├── og-image.png
│   └── robots.txt
├── src/
│   ├── components/        # CopyCommand, Mark, SiteHeader, SiteFooter, StackExplorer
│   ├── content/docs/      # 10 MDX documentation pages
│   ├── layouts/           # BaseLayout (theme bootstrap + meta), DocsLayout (sidebar + copy)
│   ├── lib/github.ts      # Build-time GitHub Releases API client & fallbacks
│   ├── pages/             # index, download, 404, docs index/[...slug], sitemap.xml.ts
│   └── styles/global.css  # Design tokens (dark default + light theme) and component styles
├── astro.config.mjs
├── DESIGN.md              # Visual tokens, components, breakpoints, and accessibility spec
└── wrangler.toml          # Cloudflare Pages configuration
```

## Prerequisites

- **Node.js 22** (pinned in `.nvmrc`)
- **npm**

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local Astro dev server
npm run check    # Run astro check (TypeScript + Astro diagnostics)
npm run build    # Build static site into dist/
npm run preview  # Preview dist/ locally
npm run deploy   # Build and deploy dist/ to Cloudflare Pages via wrangler
```

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `SITE_URL` | No | Overrides canonical/sitemap origin (defaults to `https://lumen-player-web.pages.dev`). |
| `GITHUB_TOKEN` | No | Optional Bearer token for higher GitHub API rate limits when fetching `releases/latest` at build time. |

Without `GITHUB_TOKEN` or when GitHub Releases is unreachable, `src/lib/github.ts` falls back to `v1.0.0` metadata and expected release asset URLs.

## Updating Content

- **App screenshots:** Replace the `1920×1080` WebP files in `public/screenshots/` (`player-hero.webp`, `player-inspector-audio.webp`, `player-inspector-video.webp`, `library-hub.webp`). Keep the default hero shot (`player-hero.webp`) lightweight to protect LCP.
- **Documentation:** Add or edit `.mdx` files in `src/content/docs/`; navigation grouping and ordering are driven by frontmatter (`section` and `order`).
- **Styling & tokens:** Edit `src/styles/global.css` and keep [DESIGN.md](./DESIGN.md) in sync.

## CI

Pull requests and pushes to `main` run `.github/workflows/ci.yml`, which builds on Node 22 and verifies the required static outputs (`index.html`, `download/index.html`, `docs/index.html`, `sitemap.xml`, and `_headers`).

## License

Website content and documentation for **Lumen Player** (`GPL-3.0-or-later`). See [Lumen-Player-app](https://github.com/suryanshp1/Lumen-Player-app) for the application license and third-party notices.
