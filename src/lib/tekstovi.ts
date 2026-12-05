import { getCollection } from 'astro:content';

export async function getObjavljeni() {
  const svi = await getCollection('tekstovi', ({ data }) => !data.draft);
  return svi.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDatum = (d: Date) =>
  d.toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
