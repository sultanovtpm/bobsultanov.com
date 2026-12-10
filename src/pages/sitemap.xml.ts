import { getCollection } from 'astro:content';

export async function GET() {
  const work = await getCollection('work');
  const urls = ['/', ...work.map((w) => `/work/${w.id}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>https://www.bobsultanov.com${u === '/' ? '' : u}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
