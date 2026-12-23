# Lumen Player Website & Documentation

Static marketing site and MDX documentation for [Lumen Player](https://github.com/suryanshp1/Lumen-Player-app), built with **Astro 5** and deployed to **Cloudflare Pages** (`lumen-player-web.pages.dev`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
npm run deploy
```

Release metadata is pulled at build time from `https://api.github.com/repos/suryanshp1/Lumen-Player-app/releases/latest` (`src/lib/github.ts`) with safe fallback constants for `v1.0.0`.
