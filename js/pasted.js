// Samoan Bible chapters the reader pastes in from Bible.com (O le Tusi Paia).
// GSAL never fetches anything from Bible.com: the reader copies the chapter
// themselves, and it stays on this device (it isn't synced to an account).

const KEY = 'gsal.pasted.v1';

function all() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
export const getPasted = (path) => all()[path] || null;
export const hasPasted = (path) => !!all()[path];
export function savePasted(path, data) {
  const a = all();
  a[path] = { ...data, at: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch { return false; }
}
export function removePasted(path) {
  const a = all();
  delete a[path];
  localStorage.setItem(KEY, JSON.stringify(a));
}

// Turns text copied from Bible.com into verses. Works with a few copied verses or
// with "Select all" (which also copies the page's menus, title and footer).
//
// Bible.com glues each verse number to its first word ("3Ua fetalai…"), so a
// number only counts as a verse when it's the next one in order and a letter
// follows it straight away.
const VERSE_START = /^(\d{1,3})\p{L}/u;

export function parsePasted(raw) {
  const text = raw.replace(/\r/g, '')
    .replace(/(\p{L})‘(\p{L})/gu, '$1’$2') // a‘i → a’i, like the Church texts
    .replace(/(^|\s)‘(\p{L})/gu, '$1’$2'); // ‘aina → ’aina
  let lines = text.split('\n').map((l) => l.replace(/[ \t ]+/g, ' ').trim()).filter(Boolean);

  // Chapter title, e.g. "KENESE, 1": lets GSAL check the right chapter was pasted.
  const head = lines.find((l) => /^[\p{L} ’'.-]+,? \d{1,3}$/u.test(l));
  const chapter = head ? +head.match(/(\d{1,3})$/)[1] : null;
  // "KENESE, 1" → "Kenese 1"
  const title = head ? head.replace(',', '').toLowerCase().replace(/(^|\s)(\p{L})/gu, (m, s, c) => s + c.toUpperCase()) : '';

  // Stop at the copyright line; everything after it is Bible.com's footer.
  const end = lines.findIndex((l) => l.includes('©'));
  const copyright = end >= 0 ? lines[end] : '';
  if (end >= 0) lines = lines.slice(0, end);

  // Start at the first verse.
  const start = lines.findIndex((l) => VERSE_START.test(l));
  if (start < 0) return { verses: [], chapter, title, copyright };
  lines = lines.slice(start);

  // A short line that ends a sentence-free thought and is followed by the next
  // verse is a section heading ("Ua faia le lagi ma le lalolagi.").
  const blocks = []; // { heading } or { text }
  lines.forEach((l, i) => {
    const prev = lines[i - 1] || '';
    const next = lines[i + 1] || '';
    const isHeading = !VERSE_START.test(l) && VERSE_START.test(next) && /[.!?”]$/.test(prev) && l.length <= 70;
    blocks.push(isHeading ? { heading: l } : { text: l });
  });

  const verses = [];
  let expect = null;
  let pendingHeading = '';
  for (const b of blocks) {
    if (b.heading) { pendingHeading = b.heading; continue; }
    const re = /(^|[\s.;:!?”"’)])(\d{1,3})(?=\p{L})/gu;
    let m;
    const cuts = [];
    while ((m = re.exec(b.text))) {
      const n = +m[2];
      if (expect === null || n === expect) { cuts.push({ n, at: m.index + m[1].length, len: m[2].length }); expect = n + 1; }
    }
    // Text before the first number on this line continues the previous verse (poetry).
    const lead = b.text.slice(0, cuts[0]?.at ?? b.text.length).trim();
    if (lead && verses.length) verses[verses.length - 1].text += ' ' + lead;
    cuts.forEach((c, i) => {
      const t = b.text.slice(c.at + c.len, cuts[i + 1]?.at ?? b.text.length).trim();
      verses.push({ n: c.n, text: t, ...(pendingHeading ? { heading: pendingHeading } : {}) });
      pendingHeading = '';
    });
  }
  return { verses: verses.filter((v) => v.text), chapter, title, copyright };
}
