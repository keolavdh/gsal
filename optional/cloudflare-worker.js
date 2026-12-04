// GSAL's Cloudflare Worker. It does three jobs:
//
// 1. Proxy: fetches churchofjesuschrist.org study pages for GSAL, because browsers
//    block GSAL from reading some of them directly. Only /study pages, only for
//    your GSAL site, cached for a week.
//
// 2. Usage counts: each time GSAL opens it sends POST /hit. The Worker adds one to
//    the count for that day, country and browser name. Nothing else is stored:
//    no addresses, accounts, devices or pages. GET /stats returns the totals, but
//    only with your stats key.
//
// 3. Bible.com: GET /bible?usfm=GEN.1 fetches one chapter of O le Tusi Paia (SOV)
//    from Bible.com, only when a reader taps "Get the Samoan" in GSAL (by permission,
//    fetches must be triggered by the reader, never automatic). Nothing is cached here.
//
// Setup (Cloudflare dashboard → Workers & Pages → gsal-proxy):
//   • Edit code → replace everything with this file → Deploy.
//   • Storage & Databases → D1 → Create database "gsal-usage". Then in the Worker:
//     Settings → Bindings → Add → D1 database → Variable name: DB → gsal-usage.
//   • Settings → Variables and Secrets → Add → Type: Secret → Name: STATS_KEY →
//     a long password only you know. You enter it once on GSAL's Usage page.
// The table is created automatically on the first count.

const ALLOWED_ORIGIN = 'https://keolavdh.github.io'; // your GitHub Pages site (no trailing slash, no /gsal)
const TIME_ZONE = 'Australia/Melbourne'; // days in the usage counts start at midnight here

/** YYYY-MM-DD for a moment, in TIME_ZONE. */
const dayOf = (ms, tz = TIME_ZONE) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));

export default {
  async fetch(request, env, ctx) {
    const origin = env.ALLOWED_ORIGIN || ALLOWED_ORIGIN;
    const cors = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(request.url);
    try {
      if (url.pathname === '/hit') return await hit(request, env, cors, origin);
      if (url.pathname === '/stats') return await stats(request, env, cors);
      if (url.pathname === '/bible') return await bible(request, cors, origin);
      return await proxy(request, ctx, cors);
    } catch (e) {
      return json({ error: String(e?.message || e) }, 500, cors);
    }
  },
};

// ---------------------------------------------------------------- 1. proxy
async function proxy(request, ctx, cors) {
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
}

// ---------------------------------------------------------------- 3. Bible.com, one chapter when a reader asks
const SOV = 2203; // Bible.com's id for O LE TUSI PAIA (SOV)
async function bible(request, cors, origin) {
  if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: cors });
  // Only for GSAL itself (the browser sends Origin on GSAL's request).
  if ((request.headers.get('Origin') || '') !== origin) return new Response('Not allowed', { status: 403, headers: cors });
  const usfm = new URL(request.url).searchParams.get('usfm') || '';
  if (!/^[1-3A-Z][A-Z0-9]{2}\.\d{1,3}$/.test(usfm)) return new Response('Bad chapter', { status: 400, headers: cors });
  const upstream = await fetch(`https://www.bible.com/bible/${SOV}/${usfm}.SOV`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (GSAL Samoan study app; fetched when a reader asks)', Accept: 'text/html' },
    cf: { cacheTtl: 0, cacheEverything: false },
  });
  const out = new Response(upstream.body, { status: upstream.status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
  return out;
}

// ---------------------------------------------------------------- 2. usage counts
const TABLE = `CREATE TABLE IF NOT EXISTS hits (
  day TEXT NOT NULL, country TEXT NOT NULL, browser TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, country, browser))`;

async function ensureTable(env) {
  if (!env.DB) throw new Error('The DB (D1) binding is missing. See the setup steps at the top of the Worker.');
  await env.DB.prepare(TABLE).run();
}

/** Browser name only — never the version or device. */
export function browserName(ua = '') {
  if (/SamsungBrowser\//.test(ua)) return 'Samsung Internet';
  if (/Edg(e|A|iOS)?\//.test(ua)) return 'Edge';
  if (/OPR\/|Opera/.test(ua)) return 'Opera';
  if (/Firefox\/|FxiOS\//.test(ua)) return 'Firefox';
  if (/CriOS\/|Chrome\//.test(ua)) return 'Chrome';
  if (/Safari\//.test(ua) && /Version\/|Mobile\//.test(ua)) return 'Safari';
  return 'Other';
}

async function hit(request, env, cors, origin) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
  // Only count opens coming from your GSAL site.
  if ((request.headers.get('Origin') || '') !== origin) return new Response(null, { status: 204, headers: cors });
  await ensureTable(env);
  const day = dayOf(Date.now(), env.TIME_ZONE || TIME_ZONE); // e.g. 2026-12-02
  const country = (request.cf?.country || 'XX').toUpperCase().slice(0, 2);
  const browser = browserName(request.headers.get('User-Agent') || '');
  await env.DB.prepare(
    'INSERT INTO hits (day, country, browser, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT (day, country, browser) DO UPDATE SET n = n + 1',
  ).bind(day, country, browser).run();
  return new Response(null, { status: 204, headers: cors });
}

async function stats(request, env, cors) {
  const key = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.STATS_KEY) return json({ error: 'STATS_KEY is not set in the Worker.' }, 503, cors);
  if (!key || key !== env.STATS_KEY) return json({ error: 'That stats key isn’t right.' }, 401, cors);
  await ensureTable(env);
  const days = Math.min(Math.max(parseInt(new URL(request.url).searchParams.get('days'), 10) || 7, 1), 400);
  const tz = env.TIME_ZONE || TIME_ZONE;
  const today = dayOf(Date.now(), tz);
  const since = dayOf(Date.parse(today + 'T12:00:00Z') - (days - 1) * 86400000, 'UTC');
  const q = (sql) => env.DB.prepare(sql).bind(since).all().then((r) => r.results || []);
  const [byDay, byCountry, byBrowser] = await Promise.all([
    q('SELECT day, SUM(n) AS n FROM hits WHERE day >= ?1 GROUP BY day ORDER BY day'),
    q('SELECT country, SUM(n) AS n FROM hits WHERE day >= ?1 GROUP BY country ORDER BY n DESC'),
    q('SELECT browser, SUM(n) AS n FROM hits WHERE day >= ?1 GROUP BY browser ORDER BY n DESC'),
  ]);
  const total = byDay.reduce((a, r) => a + Number(r.n), 0);
  return json({ since, today, timeZone: tz, days, total, byDay, byCountry, byBrowser }, 200, { ...cors, 'Cache-Control': 'no-store' });
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json' } });
}
