import { getCollection } from 'astro:content';

export async function getObjavljeni() {
  const svi = await getCollection('tekstovi', ({ data }) => !data.draft);
  return svi.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDatum = (d: Date) =>
  d.toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Kratak izvod za karticu: koristi "Kratak opis" ako postoji, inače početak teksta.
// Ako je opis predugačak, skrati se na kraju reči.
export function izvod(entry: { data: { opis?: string }; body?: string }, max = 200) {
  let t = (entry.data.opis ?? '').trim();
  if (!t) {
    t = (entry.body ?? '')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*_`~-]+/g, ' ');
  }
  t = t.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 0) || max).replace(/[\s,.;:!?-]+$/, '') + '…';
}
