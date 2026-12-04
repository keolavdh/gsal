// Reads scripture chapters and magazine pages from churchofjesuschrist.org,
// straight from the browser (or through PROXY_URL if one is set in config.js).
import { PROXY_URL } from '../config.js';

export const BASE = 'https://www.churchofjesuschrist.org';
const MAGS = 'liahona|friend|for-the-strength-of-youth';
const SCRIPTURE_RE = /^\/scriptures\/(bofm|ot|nt|dc-testament|pgp)\/[a-z0-9-]+\/\d{1,3}$/;
const ISSUE_RE = new RegExp(`^\\/(${MAGS})\\/\\d{4}\\/\\d{2}(-se)?$`);
const ARTICLE_RE = new RegExp(`^\\/(${MAGS})\\/\\d{4}\\/\\d{2}(-se)?\\/[a-z0-9][a-z0-9_.-]{0,120}$`);

export const isScripture = (p) => SCRIPTURE_RE.test(p);
export const isIssue = (p) => ISSUE_RE.test(p);
export const isArticle = (p) => ARTICLE_RE.test(p);
// The General Handbook: /manual/general-handbook and its chapters.
export const HANDBOOK = '/manual/general-handbook';
const HB_CHAPTER_RE = /^\/manual\/general-handbook\/[a-z0-9][a-z0-9-]{0,150}$/;
export const isHandbookChapter = (p) => HB_CHAPTER_RE.test(p);
export const sourceUrl = (path, lang) => `${BASE}/study${path}?lang=${lang}`;

export class FetchError extends Error {
  constructor(msg, status, kind) { super(msg); this.status = status; this.kind = kind; }
}

const via = (url) => `${PROXY_URL.replace(/\/$/, '')}/?url=${encodeURIComponent(url)}`;

// Ask the Church site directly first, from the reader's own browser. Only when the
// browser won't let GSAL read the answer (seen for English) go through PROXY_URL.
// This keeps the proxy's traffic low: the Church's security system blocks
// requests it doesn't like, and a busy proxy is more likely to be blocked.
// Give up rather than wait forever: the direct request after 15 s, the proxy after 25 s.
async function fetchWithin(url, ms) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { credentials: 'omit', signal: ctl.signal }); } finally { clearTimeout(timer); }
}
const TIMED_OUT = 'The Church website took too long to answer. Try again in a moment.';

async function tryFetch(url) {
  try {
    return await fetchWithin(url, 15000);
  } catch (e0) {
    if (!navigator.onLine) throw new FetchError('You seem to be offline.', 0, 'offline');
    if (e0?.name === 'AbortError') throw new FetchError(TIMED_OUT, 0, 'timeout');
    if (PROXY_URL) {
      let r;
      try { r = await fetchWithin(via(url), 25000); } catch (e) {
        if (e?.name === 'AbortError') throw new FetchError(TIMED_OUT, 0, 'proxy-blocked');
        r = null;
      }
      if (r && r.status === 524) throw new FetchError(TIMED_OUT, 524, 'proxy-blocked');
      if (r && r.status !== 403 && r.status < 520) return r;
      if (r) {
        throw new FetchError(
          'The Church website’s security system blocked GSAL’s helper (the proxy) for now. Try again later.',
          r.status, 'proxy-blocked');
      }
    }
    // A network error: the browser blocked the cross-site read.
    throw new FetchError(
      'Your browser couldn’t load text from the Church website. It may not allow other sites to read its pages. See “If text won’t load” in the README.',
      0, 'blocked');
  }
}

/** Returns { html, fromApi } for a study path like /scriptures/bofm/1-ne/1 */
// The Church site sometimes answers without the header browsers need (seen for
// English). When the content API is blocked, try the normal study page before
// giving up. If both are blocked, set PROXY_URL in config.js.
export async function fetchStudyHtml(path, lang, { preferPage = false } = {}) {
  const api = `${BASE}/study/api/v3/language-pages/type/content?lang=${lang}&uri=${path}`;
  const attempts = preferPage ? [] : [api];
  let blocked = null;
  for (const url of attempts) {
    try {
      const r = await tryFetch(url);
      if (r.ok) {
        const j = await r.json().catch(() => null);
        if (j?.content?.body) return { html: j.content.body, fromApi: true, metaTitle: j.meta?.title || '' };
      }
      break; // answered but without usable text: go to the page
    } catch (e) {
      if (e.kind === 'offline' || e.kind === 'proxy-blocked') throw e; // don't keep knocking
      blocked = e;
    }
  }
  try {
    const r = await tryFetch(sourceUrl(path, lang));
    if (r.status === 404) throw new FetchError('Not found', 404, 'missing');
    if (!r.ok) throw new FetchError(`The Church website answered with error ${r.status}.`, r.status, 'server');
    return { html: await r.text(), fromApi: false };
  } catch (e) {
    throw (e.kind === 'blocked' && blocked) ? blocked : e;
  }
}

const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
const parse = (html) => new DOMParser().parseFromString(html, 'text/html');
const strip = (root, sel) => root.querySelectorAll(sel).forEach((el) => el.remove());

function contentRoot(doc) {
  return doc.querySelector('.body-block') || doc.querySelector('article') || doc.querySelector('main') || doc.body;
}

/** Scripture chapter → { title, summary, blocks: [{ id, n, text }] } */
export function parseChapter(html) {
  const doc = parse(html);
  const title = clean(doc.querySelector('.title-number')?.textContent) || clean(doc.querySelector('h1')?.textContent);
  const summary = clean(doc.querySelector('.study-summary')?.textContent);
  strip(doc, 'sup.marker, sup, .marker');
  let nodes = [...doc.querySelectorAll('p.verse')];
  if (!nodes.length) nodes = [...doc.querySelectorAll('p[id]')].filter((el) => /^p\d+$/.test(el.id));
  const blocks = [];
  for (const el of nodes) {
    const numEl = el.querySelector('.verse-number');
    let n = parseInt(clean(numEl?.textContent), 10);
    if (Number.isNaN(n)) n = parseInt((el.id || '').replace(/\D/g, ''), 10);
    numEl?.remove();
    const text = clean(el.textContent);
    if (text && !Number.isNaN(n)) blocks.push({ id: `p${n}`, n, text });
  }
  return { title, summary, blocks };
}

/** Magazine article → { title, blocks: [{ id, kind, text }] } */
export function parseArticle(html) {
  const doc = parse(html);
  strip(doc, 'sup.marker, sup, .marker, script, style, nav, footer');
  const root = contentRoot(doc);
  const title = clean(root.querySelector('h1')?.textContent) || clean(doc.querySelector('title')?.textContent);
  const blocks = [];
  const seen = new Set();
  for (const el of root.querySelectorAll('h1, h2, h3, p, li')) {
    const id = el.id || el.getAttribute('data-aid');
    if (!id || seen.has(id)) continue;
    if (el.tagName === 'LI' && el.querySelector('p[id]')) continue;
    const text = clean(el.textContent);
    if (!text) continue;
    seen.add(id);
    blocks.push({ id, kind: /^H\d$/.test(el.tagName) ? 'heading' : 'para', text });
  }
  if (blocks.length && blocks[0].kind === 'heading' && blocks[0].text === title) blocks.shift();
  return { title, blocks };
}

/** Magazine issue page → { title, items: [{ path, title }] } */
export function parseIssue(html, issuePath) {
  const doc = parse(html);
  const title = clean(doc.querySelector('h1')?.textContent);
  const items = [];
  const seen = new Set();
  for (const a of doc.querySelectorAll('a[href]')) {
    let p = (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0];
    if (p.startsWith('/study')) p = p.slice('/study'.length);
    if (!p.startsWith(issuePath + '/') || !isArticle(p) || seen.has(p)) continue;
    const t = clean(a.querySelector('.title, h2, h3, p.title')?.textContent) || clean(a.textContent);
    if (!t) continue;
    seen.add(p);
    items.push({ path: p, title: t });
  }
  return { title, items };
}

/** The Handbook's chapters → { title, items: [{ path, title }] } */
export function parseHandbookToc(html) {
  const doc = parse(html);
  const items = [];
  const seen = new Set();
  for (const a of doc.querySelectorAll('a[href]')) {
    let p = (a.getAttribute('href') || '').replace(/^https?:\/\/[^/]+/, '').split(/[?#]/)[0];
    if (p.startsWith('/study')) p = p.slice('/study'.length);
    if (!isHandbookChapter(p) || seen.has(p)) continue;
    const t = clean(a.querySelector('.title, h2, h3, p.title')?.textContent) || clean(a.textContent);
    if (!t) continue;
    seen.add(p);
    items.push({ path: p, title: t });
  }
  const title = clean(doc.querySelector('h1')?.textContent);
  return { title, items };
}

// The Church site lists a manual's chapters with its "dynamic" API. A chapter is
// one page; its sections (1.0, 1.1, …) are links into that page. So for each page,
// use the title of the highest entry whose links all lead to that one page: the
// chapter ("1. God’s Plan…"), not its first section ("1.0 Introduction").
function tocFromDynamic(json) {
  const text = (v) => clean(typeof v === 'string' ? v.replace(/<[^>]+>/g, ' ') : '');
  const titleOf = (n) => text(n.title) || text(n.titleText) || text(n.name) || text(n.label);
  const uriOf = (n) => (typeof n.uri === 'string' ? n.uri.split(/[?#]/)[0] : '');
  const pathsIn = (node, out = new Set(), depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 16) return out;
    if (!Array.isArray(node)) { const u = uriOf(node); if (u && isHandbookChapter(u)) out.add(u); }
    Object.values(node).forEach((v) => pathsIn(v, out, depth + 1));
    return out;
  };
  const items = [];
  const seen = new Set();
  (function walk(node, depth) {
    if (!node || typeof node !== 'object' || depth > 16) return;
    if (!Array.isArray(node)) {
      const t = titleOf(node);
      const paths = t ? pathsIn(node) : null;
      if (t && paths.size === 1) {
        const [p] = paths;
        if (!seen.has(p)) { seen.add(p); items.push({ path: p, title: t }); }
        return;
      }
    }
    Object.values(node).forEach((v) => walk(v, depth + 1));
  })(json, 0);
  const title = text(json?.toc?.title) || text(json?.content?.meta?.title) || text(json?.meta?.title) || text(json?.title) || '';
  // Leave out the title page and the contents page.
  return { title, items: items.filter((x) => !/\/(title-page|contents)$/.test(x.path)) };
}

/** The Handbook's list of chapters in one language. */
export async function loadHandbookToc(lang) {
  try {
    const r = await tryFetch(`${BASE}/study/api/v3/language-pages/type/dynamic?lang=${lang}&uri=${HANDBOOK}`);
    if (r.ok) {
      const data = tocFromDynamic(await r.json());
      if (data.items.length >= 3) return { path: HANDBOOK, lang, title: data.title, items: data.items, source: sourceUrl(HANDBOOK, lang) };
    }
  } catch (e) {
    if (e.kind === 'offline' || e.kind === 'proxy-blocked' || e.kind === 'timeout') throw e;
  }
  // Fall back to reading the links on the Handbook's own page.
  let { html, fromApi, metaTitle } = await fetchStudyHtml(HANDBOOK, lang);
  let data = parseHandbookToc(html);
  if (data.items.length < 3 && fromApi) {
    ({ html } = await fetchStudyHtml(HANDBOOK, lang, { preferPage: true }));
    data = parseHandbookToc(html);
  }
  if (!data.items.length) throw new FetchError('Not found', 404, 'missing');
  return { path: HANDBOOK, lang, title: data.title || metaTitle || '', items: data.items, source: sourceUrl(HANDBOOK, lang) };
}

/** One chapter or article in one language. */
export async function loadContent(path, lang) {
  if (!(isScripture(path) || isArticle(path) || isHandbookChapter(path))) throw new FetchError('Unknown page', 400, 'bad');
  const { html, metaTitle } = await fetchStudyHtml(path, lang);
  const data = isScripture(path) ? parseChapter(html) : parseArticle(html);
  // The API gives the full title, e.g. "Mataupu Faavae ma Feagaiga 1" rather than "Vaega 1".
  if (metaTitle && isScripture(path)) data.title = metaTitle;
  if (!data.blocks.length) throw new FetchError('Not found', 404, 'missing');
  return { path, lang, type: isScripture(path) ? 'scripture' : 'article', ...data, source: sourceUrl(path, lang) };
}

/** The list of articles in one magazine issue. */
export async function loadIssue(path, lang) {
  if (!isIssue(path)) throw new FetchError('Unknown issue', 400, 'bad');
  let { html, fromApi } = await fetchStudyHtml(path, lang);
  let data = parseIssue(html, path);
  if (!data.items.length && fromApi) {
    ({ html } = await fetchStudyHtml(path, lang, { preferPage: true }));
    data = parseIssue(html, path);
  }
  if (!data.items.length) throw new FetchError('Not found', 404, 'missing');
  return { path, lang, ...data, source: sourceUrl(path, lang) };
}
