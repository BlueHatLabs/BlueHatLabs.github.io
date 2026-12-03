# BlueHat Linux website

Official website for the BlueHat independent Linux distribution project.

## Website structure

- `index.html` — project homepage
- `about.html` — project overview and philosophy
- `features.html` — design principles and development goals
- `downloads.html` — release availability and download information
- `documentation.html` — documentation index and planned guides
- `development.html` — source code, contribution, and issue links
- `news.html` — official announcements
- `404.html` — not-found page
- `assets/` — logo, original SVG artwork, and stylesheet
- `.github/workflows/deploy-pages.yml` — GitHub Pages build and deployment

The site is plain semantic HTML and CSS. It requires no JavaScript, package manager, or build framework.

## Local preview

Open `index.html` in a browser, or serve this directory with any static HTTP server.

## Deployment

Every push to `main` runs the GitHub Actions workflow. The workflow validates required files, uploads the static site as a Pages artifact, and deploys it using the official GitHub Pages actions. A manual run is also available through the Actions tab.

In repository settings, enable **Settings → Pages → Build and deployment → GitHub Actions** if Pages has not already been configured.

## Project status

BlueHat is under active development. No public ISO, version, checksum, or installation image is advertised until an actual release is produced and verified.
