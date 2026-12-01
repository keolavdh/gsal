// Splitting Samoan text into words. Shared by the reader (word buttons) and the
// voice (follow-along highlighting), so word number N means the same word in both.
export const WORD_RE = /[\p{L}\p{M}'ʻ’]+/gu;
export const cleanWord = (w) => w.replace(/^[‘’']+/, '').replace(/[’'ʻ]+$/, '');

/** Words in order: [{ word, start, end, wi }] — wi is the word number. */
export function tokenize(text) {
  const out = [];
  for (const m of String(text || '').matchAll(WORD_RE)) {
    const w = cleanWord(m[0]);
    if (!w) continue;
    const start = m.index + m[0].indexOf(w);
    out.push({ word: w, start, end: start + w.length, wi: out.length });
  }
  return out;
}
