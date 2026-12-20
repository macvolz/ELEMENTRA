# ELEMENTRA

An interactive periodic table built with React, TypeScript, Vite, Tailwind CSS and Three.js. Explore 118 elements in 2D or 3D, look up their properties, and compare up to three at a time. Favorites and viewing history stay in your browser.

## Run locally

Requires Node.js 22.12+ (or Node.js 24 LTS) and npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. For a production build with the service worker:

```sh
npm run build
npm run preview
```

Deploy `dist/` to any HTTPS static host, including GitHub Pages. Routes use URL fragments and the build uses relative asset paths, so no server-side rewrites are required. On supported browsers, use the browser’s installation menu (on iOS Safari, Share → Add to Home Screen). The 2D experience and element data are cached after the first successful online visit. The optional 3D chunk is cached after first use.

## Controls

- **2D:** Scroll the table horizontally on small screens without shrinking all 18 columns into unreadable tiles. Tab to an element, use arrow keys within its row or column, and press Enter for quick view. Escape closes the panel and `/` focuses search.
- **3D:** Double-click or double-tap a tile, or select **3D View**. Drag to rotate, right-drag to pan, scroll to zoom. On touchscreens, use one finger to orbit and two fingers to pan or pinch. Focus the scene to rotate with arrows, zoom with `+` / `-`, or reset with Home. Use 2D for keyboard-based element selection.
- **More Details:** Opens a linkable page with property cards and references to PubChem, IUPAC and the Royal Society of Chemistry.

## Data and license

App code is [MIT](LICENSE). `public/elements.json` is adapted from [Bowserinator/Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON), including summaries attributed upstream to Wikipedia, under [CC BY-SA 3.0](DATA-LICENSE). This snapshot excludes the speculative 119th element and unused media fields. The UI groups elements into ten teaching families; where a heavy element’s assignment is uncertain, its details identify provisional classifications as reported by the source. The colors distinguish families; there is no mandated IUPAC family color palette.

Measurements are reported as supplied. Detailed isotope, oxidation-state, reaction, compound, safety, use and occurrence entries are not supplied by the bundled dataset; the detail cards link to external scientific records rather than inferring missing values. This app is not a lab safety reference.

## Verify changes

```sh
npm test
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

The tests check the canonical sequence, all quick views and detail routes, a narrow touch viewport, favorites and comparison, WebGL camera controls, and an offline production reload. Physical-device installation and performance should be verified separately.

See [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes.

### GitHub Pages

A repository maintainer with workflow permissions must first copy `.github/templates/pages.yml` to `.github/workflows/pages.yml` and commit it with the site source. The Actions templates are shipped inactive because the publishing integration cannot add active workflows. Then open **Settings → Pages** and select **GitHub Actions** as the source. The included workflow deploys pushes to `main`, or you can run **Deploy ELEMENTRA to GitHub Pages** manually from an allowed branch once the workflow is available on the default branch. If a manual run is blocked, check the deployment branch rules for the `github-pages` environment. The deployment job reports the published URL.
