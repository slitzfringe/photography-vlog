import type { ImageMetadata } from 'astro';

export type AlbumImage = {
  filename: string;
  src: ImageMetadata;
};

export type Album = {
  slug: string;
  location: string;
  title: string;
  date: string;
  images: AlbumImage[];
};

const imageFiles = import.meta.glob<ImageMetadata>(
  '/src/albums/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);

function isValidDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    year >= 1000 &&
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function slugify(value: string): string {
  return (
    value
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'location'
  );
}

function compareText(left: string, right: string): number {
  const foldedLeft = left.toLowerCase();
  const foldedRight = right.toLowerCase();

  if (foldedLeft < foldedRight) return -1;
  if (foldedLeft > foldedRight) return 1;
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

export function getAlbums(): Album[] {
  const grouped = new Map<string, Album>();

  for (const [path, src] of Object.entries(imageFiles)) {
    const match = /^\/src\/albums\/([^/]+)\/([^/]+)\/([^/]+)$/.exec(path);
    if (!match) {
      throw new Error(
        `Image "${path}" must be in src/albums/<Location-Name>/<YYYY-MM-DD>/<filename>.<extension>.`,
      );
    }

    const [, location, date, filename] = match;
    if (!isValidDate(date)) {
      throw new Error(`Image "${path}" is inside an invalid date folder; use YYYY-MM-DD.`);
    }

    const key = `${location}\u0000${date}`;
    let album = grouped.get(key);
    if (!album) {
      album = {
        slug: `${slugify(location)}-${date}`,
        location,
        title: location.replace(/-/g, ' '),
        date,
        images: [],
      };
      grouped.set(key, album);
    }

    album.images.push({ filename, src });
  }

  const albums = [...grouped.values()];
  const slugs = new Set<string>();

  for (const album of albums) {
    if (slugs.has(album.slug)) {
      throw new Error(
        `Album URL collision for "${album.location}" on ${album.date}; use distinct location folder names.`,
      );
    }
    slugs.add(album.slug);
    album.images.sort((left, right) => compareText(left.filename, right.filename));
  }

  return albums.sort(
    (left, right) =>
      compareText(right.date, left.date) || compareText(left.title, right.title),
  );
}

export function formatAlbumDate(value: string): string {
  const date = new Date(`${value}T12:00:00Z`);
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
