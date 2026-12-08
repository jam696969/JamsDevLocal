# JamsDevLocal Website Demo Showcase

Static React, TypeScript, and Vite showcase for JamsDevLocal.

## Development

```powershell
npm install
npm run dev
```

## Production

```powershell
npm run build
npm run preview
```

## GitHub Pages

A workflow in `.github/workflows/deploy.yml` builds and deploys the site when code is pushed to `main` or `master`. It derives the Vite base path from the repository name, so project pages and `owner.github.io` sites use the appropriate paths. In the repository settings, choose **Settings → Pages → Build and deployment → GitHub Actions**.

The production build copies `index.html` to `404.html` so direct links to client-side routes continue to work on GitHub Pages.

The main contact form opens a prefilled Gmail draft addressed to the configured business email; visitors review it and press Send. The demo forms simulate interactions and do not transmit or store submissions. Before launch, configure the business email and social links in `src/config/siteConfig.ts`. Demo images and frame sequences are served locally, so the site does not depend on third-party image hosts at runtime.
