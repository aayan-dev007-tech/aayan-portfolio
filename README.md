# Aayan-Dev — Aayan Baber's Portfolio

A personal web developer portfolio built with React, Vite, and custom CSS. The design uses Manrope and DM Sans, a dark-first theme, a custom tyre-inspired theme switch, and restrained motion effects.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

The included GitHub Actions workflow builds the site and deploys `dist` when changes are pushed to `main`. The expected repository name is `aayan-portfolio`. In the repository, open **Settings → Pages** and select **GitHub Actions** as the deployment source.

The Vite base path is configured for `/aayan-portfolio/` on GitHub Pages and `/` for local development. If you rename the repository, update `base` in `vite.config.js`.

## Custom domain and SEO

The metadata, canonical URL, structured data, `robots.txt`, and `sitemap.xml` are prepared for the intended domain `https://aayan-dev.com/`. This does not register or configure that domain. Before launch:

1. Register/configure the domain and point its DNS to the hosting provider.
2. Add the custom domain in GitHub Pages (or your chosen host) and enable HTTPS.
3. Confirm the canonical URL in `index.html`, and the sitemap URL in `public/robots.txt` and `public/sitemap.xml`.
4. Submit the sitemap in Google Search Console after the site is publicly accessible.
5. Add verified social links and a real social preview image if desired.
6. Replace the portfolio's current in-progress project presentation only when there are real projects to show.

Search engines and AI services decide independently whether and how to index or surface a site; metadata improves clarity but cannot guarantee rankings or mentions.

## Accessibility and motion

The theme switch is keyboard accessible, has an accessible label and pressed state, and respects `prefers-reduced-motion`. Section reveals and selected heading scrambles resolve once as they enter the viewport. The typewriter heading has a complete screen-reader label and falls back to static text for reduced-motion users.

## Contact

The contact link currently uses `mailto:aayanbaber69@gmail.com`. No contact form backend is configured.
