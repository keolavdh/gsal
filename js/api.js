// Loads text (via church.js), with a small cache in the browser.
import { loadContent, loadIssue, FetchError } from './church.js';
const CACHE_KEY = 'gsal.cache.v1';
const MAX = 40;
const WEEK = 7 * 24 * 3600 * 1000;

function readCache() {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch { return {}; }
}
function writeCache(c) {
  const keys = Object.keys(c).sort((a, b) => c[b].t - c[a].t).slice(0, MAX);
  const trimmed = Object.fromEntries(keys.map((k) => [k, c[k]]));
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(trimmed)); } catch {
    try { localStorage.removeItem(CACHE_KEY); } catch { /* ignore */ }
  }
}

export { FetchError as ApiError };

async function get(endpoint, path, lang) {
  const key = `${endpoint}|${path}|${lang}`;
  const cache = readCache();
  const hit = cache[key];
  if (hit && Date.now() - hit.t < WEEK) return hit.d;
  let body;
  try {
    body = await (endpoint === 'issue' ? loadIssue(path, lang) : loadContent(path, lang));
  } catch (err) {
    if (hit && err.status !== 404) return hit.d; // use an older copy when offline or blocked
    throw err;
  }
  cache[key] = { t: Date.now(), d: body };
  writeCache(cache);
  return body;
}

export const getContent = (path, lang) => get('content', path, lang);
export const getIssue = (path, lang) => get('issue', path, lang);

/** Loads Samoan + English and pairs the blocks by id. English is optional. */
export async function getPaired(path) {
  const [sm, en] = await Promise.all([
    getContent(path, 'smo'),
    getContent(path, 'eng').catch(() => null),
  ]);
  const enMap = new Map((en?.blocks || []).map((b) => [b.id, b]));
  const pairs = sm.blocks.map((b) => ({ ...b, sm: b.text, en: enMap.get(b.id)?.text || '' }));
  const matched = pairs.filter((p) => p.en).length;
  const aligned = !en || matched / Math.max(1, pairs.length) >= 0.6;
  return {
    path, type: sm.type, title: sm.title, titleEn: en?.title || '', summary: sm.summary || '',
    pairs, aligned, enBlocks: en?.blocks || [], source: sm.source, sourceEn: en?.source || '',
  };
}
