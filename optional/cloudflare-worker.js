// OPTIONAL — only needed if GSAL shows "Your browser couldn't load text from the Church website".
//
// A tiny free Cloudflare Worker that fetches Church study pages for GSAL and adds the
// header browsers need. It only fetches churchofjesuschrist.org/study pages, and only
// for the site you list in ALLOWED_ORIGIN.
//
// Setup: dash.cloudflare.com → Workers & Pages → Create → Worker → name it gsal-proxy →
// Deploy → Edit code → replace everything with this file → set ALLOWED_ORIGIN → Deploy.
// Then put the worker's address in config.js as PROXY_URL.

const ALLOWED_ORIGIN = 'https://keolavdh.github.io'; // your GitHub Pages site (no trailing slash, no /gsal)

export default {
  async fetch(request, env, ctx) {
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: cors });

    const target = new URL(request.url).searchParams.get('url') || '';
    let url;
    try { url = new URL(target); } catch { return new Response('Bad url', { status: 400, headers: cors }); }
    if (url.protocol !== 'https:' || url.hostname !== 'www.churchofjesuschrist.org' || !url.pathname.startsWith('/study/')) {
      return new Response('Not allowed', { status: 403, headers: cors });
    }

    const cache = caches.default;
    const key = new Request(url.toString());
    let res = await cache.match(key);
    if (!res) {
      const upstream = await fetch(url.toString(), {
        headers: { 'User-Agent': 'Mozilla/5.0 (GSAL personal Samoan study app)', Accept: 'application/json, text/html;q=0.9' },
      });
      res = new Response(upstream.body, upstream);
      res.headers.set('Cache-Control', upstream.ok ? 'public, max-age=604800' : 'public, max-age=3600');
      if (upstream.ok || upstream.status === 404) ctx.waitUntil(cache.put(key, res.clone()));
    }
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  },
};
