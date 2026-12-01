import type { APIRoute } from 'astro';
import { readBriefFile, verifyAdminKey } from '../../../lib/briefStore';

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  const key = request.headers.get('x-admin-key') || url.searchParams.get('key');
  if (!verifyAdminKey(key)) {
    return new Response('Unauthorized', { status: 401 });
  }

  const id = url.searchParams.get('id') || '';
  const file = url.searchParams.get('file') || '';
  const download = url.searchParams.get('download') === '1';

  const result = await readBriefFile(id, file);
  if (!result) {
    return new Response('Not Found', { status: 404 });
  }

  const disposition = download ? 'attachment' : 'inline';
  return new Response(new Uint8Array(result.buffer), {
    status: 200,
    headers: {
      'Content-Type': result.contentType,
      'Content-Disposition': `${disposition}; filename="${result.fileName}"`,
      'Cache-Control': 'private, no-store',
    },
  });
};
