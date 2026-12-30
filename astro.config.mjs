import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const [owner, repository] = process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const site = process.env.SITE ?? (owner ? `https://${owner}.github.io` : 'https://example.github.io');
const base =
  process.env.BASE ??
  (owner && repository === `${owner}.github.io` ? '/' : `/${repository ?? 'photography-vlog'}`);

export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
