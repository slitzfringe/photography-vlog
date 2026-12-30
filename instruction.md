# Project Goal
Build a minimalist, dark-mode, high-end outdoor photography portfolio using **Astro** and **Tailwind CSS**, configured for free automated deployment on **GitHub Pages**.

## Core Requirement: Zero-Touch Folder-Based Gallery
I want a "drop-and-push" workflow. Whenever I add a new folder of images to the repository and push to GitHub, the website must automatically build a new album section and order the photos without me touching any UI code.

### Folder & Naming Convention
Images will be stored in `src/albums/<Location-Name>/<YYYY-MM-DD>/`.
Each date folder is one album; its images may have any filename, as long as they use a supported image extension.
Example:
- `src/albums/Iceland/2026-12-14/glacier-walk.jpg`
- `src/albums/Iceland/2026-12-14/black-sand-beach.webp`
- `src/albums/Nepal/2027-01-03/annapurna-ridge.jpg`

### Automated Parsing & Sorting Rules
1. **Scan Directories:** Use Astro's `import.meta.glob('/src/albums/**/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })` to discover images at build time as `ImageMetadata`.
2. **Parse Metadata from Paths:**
   - Treat the parent folder of each date folder as the location and the date folder as the album date.
   - Require dates in `YYYY-MM-DD` format and validate them. Convert location folder hyphens to spaces for display; preserve the folder name for its URL-safe slug.
   - Group images by location and date. Sort albums newest date first, then by location name alphabetically to make same-date ordering deterministic.
3. **Order Photos and Choose a Cover:**
   - Sort images within each album alphabetically by filename, case-insensitively, with a deterministic case-sensitive tie-breaker. Do not require numeric prefixes.
   - Use the first sorted image as the cover thumbnail.

## Image Optimization & Protection
1. **Built-in Optimization:** Use Astro's `astro:assets` image metadata for discovered local images. Render grid and gallery thumbnails with Astro's `<Image />` component, using a WebP output and an appropriate thumbnail width (around 800px).
2. **Lightbox Sources:** At build time, use Astro's `getImage()` to generate a separate optimized WebP for each image at a maximum width around 2000px and quality 85. Link each thumbnail to that generated image and provide PhotoSwipe with the generated image's actual width and height in `data-pswp-width` and `data-pswp-height`. This keeps the grid lightweight while giving the lightbox a larger source without requiring originals to be copied into the public directory.
3. **Lazy Loading:** Lazy-load and asynchronously decode below-the-fold thumbnails. Do not lazy-load the hero or the first prominent image if it is above the fold.

## UI & Design Specifications
- **Aesthetic:** Deep dark mode (`bg-neutral-950`, `text-neutral-100`), editorial typography, generous whitespace, zero clutter.
- **Home Page (`/`):**
  - Minimalist hero header with photographer bio and social/contact links.
  - A clean grid of **Album Cards** showing the cover photo, Location Title, Date, and photo count (e.g., "24 photos").
- **Album / Gallery View (`/album/[slug]` or expandable sections):**
  - Masonry or responsive CSS column grid (`columns-1 sm:columns-2 lg:columns-3 gap-4`) that preserves each photo's natural aspect ratio (portrait vs. landscape) without cropping.
  - Integrate **PhotoSwipe** (`photoswipe` npm package) so clicking any photo opens a smooth, keyboard-navigable full-screen lightbox.

## GitHub Pages Deployment Setup
1. Configure `astro.config.mjs` with `site: 'https://<username>.github.io'` and `base: '/<repo-name>'` for a project site. For a user/organization site whose repository is `<username>.github.io`, set `base: '/'`. Ensure internal links and asset URLs respect Astro's configured base.
2. Create `.github/workflows/deploy.yml` using `withastro/action@v3` to build and upload the site artifact and `actions/deploy-pages@v4` to deploy it on pushes to `main`. Grant only the required workflow permissions (`contents: read`, `pages: write`, and `id-token: write`) and configure GitHub Pages to use GitHub Actions.
3. Include a clean `README.md` explaining:
   - How to initialize the repo and push to GitHub.
   - How to enable GitHub Pages (`Settings -> Pages -> Source: GitHub Actions`).
   - Exact instructions for adding images under `src/albums/<Location-Name>/<YYYY-MM-DD>/`.

## Execution Steps
Please generate the complete file structure, `package.json`, `astro.config.mjs`, Tailwind config, Astro components/pages, and the GitHub Actions workflow file now.
