import { getCollection } from 'astro:content';

// Newest first; within a year, featured first, then peer-reviewed before preprints.
export async function getPublications() {
  const rank = (p: { featured: boolean; journal: string }) => (p.featured ? 0 : 2) + (/biorxiv/i.test(p.journal) ? 1 : 0);
  return (await getCollection('publications'))
    .map((p) => p.data)
    .sort((a, b) => b.year - a.year || rank(a) - rank(b) || a.title.localeCompare(b.title));
}
export const pubHref = (p: { url?: string; doi?: string }) => p.url ?? (p.doi ? `https://doi.org/${p.doi}` : undefined);
