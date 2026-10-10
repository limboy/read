import type { APIRoute } from 'astro';
import { loadSubdir, loadSeries, getAllSeriesSlugs } from '@/lib/content';

export async function getStaticPaths() {
  const slugs = getAllSeriesSlugs();
  const paths = [];
  for (const slug of slugs) {
    const series = await loadSeries(slug);
    if (series && series.type === 'subdirs') {
      for (const s of series.subdirs) {
        paths.push({
          params: { series: slug, path: s.name },
        });
      }
    }
  }
  return paths;
}

export const GET: APIRoute = async ({ params }) => {
  const { series, path } = params;
  
  if (!series || !path) {
    return new Response(JSON.stringify({ error: 'Missing series or path' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const subdirContent = await loadSubdir(series, path);

  if (!subdirContent) {
    return new Response(JSON.stringify({ error: 'Subdirectory not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify(subdirContent), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
