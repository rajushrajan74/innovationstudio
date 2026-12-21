import { getCollection, type CollectionEntry } from 'astro:content';

export type Guide = CollectionEntry<'guides'>;

/** Published guides, newest first. Drafts are visible in `astro dev` only. */
export async function getGuides() {
  const all = await getCollection('guides', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.published.getTime() - a.data.published.getTime() ||
      a.data.title.localeCompare(b.data.title),
  );
}

export function readingMinutes(body: string | undefined) {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
