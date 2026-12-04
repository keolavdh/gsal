// Gets one chapter of O le Tusi Paia (SOV) from Bible.com, through GSAL's Worker.
// By permission, this only ever happens when the reader taps "Get the Samoan":
// GSAL never loads Bible.com chapters by itself. The chapter is then kept on the
// device like a pasted one (js/pasted.js), so reopening it doesn't fetch again.

import { PROXY_URL } from '../config.js';

export class BibleComError extends Error {}

export const canFetchBible = () => !!PROXY_URL;

/** Fetch and read one chapter. usfm is like "GEN.1". */
export async function fetchBibleChapter(usfm) {
  if (!PROXY_URL) throw new BibleComError('GSAL’s helper (the proxy) isn’t set up.');
  let res;
  try {
    res = await fetch(`${PROXY_URL.replace(/\/$/, '')}/bible?usfm=${encodeURIComponent(usfm)}`, { credentials: 'omit', cache: 'no-store' });
  } catch {
    throw new BibleComError(navigator.onLine ? 'GSAL couldn’t reach Bible.com.' : 'You seem to be offline.');
  }
  if (res.status === 404) throw new BibleComError('Bible.com doesn’t have this chapter.');
  if (!res.ok) throw new BibleComError(`Bible.com didn’t send the chapter (error ${res.status}).`);
  const html = await res.text();
  const out = readBibleComPage(html, usfm);
  if (!out.verses.length) throw new BibleComError('GSAL couldn’t find the verses on Bible.com’s page.');
  return out;
}

// ---------------------------------------------------------------- reading the page
// Bible.com marks each verse with data-usfm="GEN.1.3". Its class names change
// (e.g. "ChapterContent_content__RrUqA"), so match on the readable part only.
const hasCls = (el, name) => (el.getAttribute('class') || '').split(/\s+/)
  .some((c) => c === name || new RegExp(`(^|_)${name}(__|$)`).test(c));
const clean = (t) => t.replace(/[\u00A0\s]+/g, ' ').replace(/ ([,.;:!?])/g, '$1')
  .replace(/(\p{L})\u2018(\p{L})/gu, '$1\u2019$2').replace(/(^|\s)\u2018(\p{L})/gu, '$1\u2019$2').trim();

export function readBibleComPage(html, usfm) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  let out = readVerses(doc, usfm);
  if (!out.verses.length) {
    // The page's data may carry the chapter as HTML instead.
    const data = doc.getElementById('__NEXT_DATA__')?.textContent;
    if (data) {
      try {
        const inner = findChapterHtml(JSON.parse(data));
        if (inner) out = readVerses(new DOMParser().parseFromString(inner, 'text/html'), usfm);
      } catch { /* not JSON */ }
    }
  }
  const title = (doc.querySelector('h1')?.textContent || '').trim();
  const copyright = [...doc.querySelectorAll('p, div, span, small')]
    .map((el) => el.textContent.trim())
    .filter((t) => t.includes('©') && /bible society/i.test(t) && t.length < 200)
    .sort((a, b) => a.length - b.length)[0] || '';
  return { ...out, title: niceTitle(title), copyright };
}

function findChapterHtml(node, depth = 0) {
  if (depth > 12 || node == null) return '';
  if (typeof node === 'string') return node.includes('data-usfm') ? node : '';
  if (typeof node !== 'object') return '';
  for (const v of Object.values(node)) {
    const f = findChapterHtml(v, depth + 1);
    if (f) return f;
  }
  return '';
}

function readVerses(doc, usfm) {
  const prefix = `${usfm}.`;
  const byN = new Map(); // verse number → { n, text, heading }
  let pendingHeading = '';
  // Walk the page in order, so headings attach to the verse that follows them.
  let done = null; // the last verse element read; its children are skipped
  for (const el of (doc.body || doc).querySelectorAll('*')) {
    if (done && done.contains(el)) continue;
    if (hasCls(el, 'heading') && !inVerse(el)) {
      const t = clean(el.textContent);
      if (t) pendingHeading = t;
      continue;
    }
    const id = (el.getAttribute('data-usfm') || '').split('+')[0];
    if (!id.startsWith(prefix)) continue;
    const n = parseInt(id.slice(prefix.length), 10);
    if (!n) continue;
    done = el;
    // A verse can be split over several pieces (poetry); join them.
    const parts = [...el.querySelectorAll('*')].filter((c) => hasCls(c, 'content') && !c.closest('[class*="note"]'));
    const text = clean((parts.length ? parts : [el]).map((c) => (parts.length ? c.textContent : textWithoutLabels(c))).join(' '));
    if (!text) continue;
    const v = byN.get(n);
    if (v) v.text = clean(`${v.text} ${text}`);
    else {
      byN.set(n, { n, text, ...(pendingHeading ? { heading: pendingHeading } : {}) });
      pendingHeading = '';
    }
  }
  return { verses: [...byN.values()].sort((a, b) => a.n - b.n) };
}

const VERSE_ID = /^[^.]+\.\d+\.\d+/;
function inVerse(el) {
  for (let p = el.parentElement; p; p = p.parentElement) if (VERSE_ID.test(p.getAttribute('data-usfm') || '')) return true;
  return false;
}

function textWithoutLabels(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll('*').forEach((x) => { if (hasCls(x, 'label') || hasCls(x, 'note')) x.remove(); });
  return c.textContent;
}

// "KENESE 1" or "KENESE, 1" → "Kenese 1"
function niceTitle(t) {
  if (!t || t.length > 40) return '';
  return t.replace(',', '').toLowerCase().replace(/(^|\s)(\p{L})/gu, (m, s, c) => s + c.toUpperCase());
}
