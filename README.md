# Field Notes — Outdoor Photography

A dark, editorial photography portfolio built with Astro. Albums are generated from image folders at build time, thumbnails and lightbox images are optimized locally, and GitHub Actions can deploy the static site to GitHub Pages.

## Get started

Install Node.js 22.23.4 or newer (the current LTS release is recommended), then run:

```powershell
npm install
npm run dev
```

Open the local address printed by Astro. Before publishing, edit `src/site-config.ts` with your name, short introduction, email address, and Instagram profile.

## Add an album

Create a folder for the location, then a date folder in `YYYY-MM-DD` format. Put the image files directly inside that date folder:

```text
src/albums/
  Iceland/
    2026-12-14/
      black-sand-beach.jpg
      glacier-walk.webp
```

Supported extensions are `.jpg`, `.jpeg`, `.png`, and `.webp`, in lowercase or uppercase. Filenames can be arbitrary; images are ordered alphabetically by filename, case-insensitively. The first image in that order is used as the album cover. The location folder name becomes the displayed title (hyphens are shown as spaces), and the date folder determines the album date. Invalid date folders or an unexpected directory depth fail the build with an error.

Run `npm run build` to generate the static site in `dist/`, or `npm run preview` to preview the production build locally.

## Publish with GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch:

   ```powershell
   git init -b main
   git add .
   git commit -m "Create photography portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

   If this project is already a Git repository, skip `git init` and add or update the `origin` remote as needed.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Each push to `main` builds and deploys the site. The workflow derives the owner and repository from GitHub Actions: project sites use `/<repository>` as the base path, while a repository named `YOUR_USERNAME.github.io` uses `/`.

The site URL is `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/` for a project site, or `https://YOUR_USERNAME.github.io/` for a user site. The build also accepts `SITE` and `BASE` environment variables if you need to override the inferred values.
