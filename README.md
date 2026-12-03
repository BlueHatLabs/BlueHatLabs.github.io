# BlueHat Linux website

Official website for the BlueHat independent Linux distribution project.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- Static export for GitHub Pages
- Traditional, early-2000s Linux distribution website styling

## Development

```bash
npm install
npm run dev
```

Create the production static site with:

```bash
npm run build
```

The generated website is written to `out/`.

## Deployment

Every push to `main` builds the Next.js static export and deploys the `out/` directory using GitHub Pages Actions. A manual deployment is also available through the Actions tab.

In repository settings, enable **Settings → Pages → Build and deployment → GitHub Actions** if Pages has not already been configured.

## Project status

BlueHat is under active development. No public ISO, version, checksum, or installation image is advertised until an actual release is produced and verified.
