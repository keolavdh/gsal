// GSAL — Gagana Sāmoa as an Additional Language
import { VOLUMES, scripturePath, BIBLE_VOLS, bibleComUrl, bibleUsfm, MAGAZINES, MAGAZINE_FIRST_YEAR, MONTHS_SM, MONTHS_EN, STOPWORDS, PHRASES, SOUND_TIPS } from './data.js';
import { state, onChange, setSetting, setLast, putCard, updateCard, deleteCard, liveCards, cardId } from './store.js';
import { getPaired, getContent, getIssue, getHandbookToc, ApiError } from './api.js';
import { LESSONS, LESSONS_SOURCE } from './lessons.js';
import { parsePasted, getPasted, hasPasted, savePasted, removePasted } from './pasted.js';
import { fetchBibleChapter, canFetchBible } from './biblecom.js';
import * as srs from './srs.js';
import * as sync from './sync.js';
import * as voice from './voice.js';
import { WORD_RE, cleanWord } from './words.js';
import { APP_VERSION, CHANGES } from '../version.js';
import * as usage from './usage.js';

const $main = document.getElementById('main');
const $sheet = document.getElementById('sheet');
const $toast = document.getElementById('toast');

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (w) => cleanWord(w).toLowerCase().normalize('NFC');
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const isEligible = (w) => w.length >= 3 && !STOPWORDS.has(w) && /\p{L}/u.test(w);

let toastTimer;
function toast(msg) {
  $toast.textContent = msg;
  $toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $toast.classList.remove('show'), 2200);
}

const ICON = {
  prev: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>',
  plus: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg>',
  x: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  quiz: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  speaker: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
  stopSq: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  book: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>',
  ext: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  edit: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
};

// ---------------------------------------------------------------- theme
const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const t = state.settings.theme;
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
  const dark = t === 'dark' || (t !== 'light' && darkMQ.matches);
  document.querySelectorAll('#brand-mark, .rail-mark').forEach((img) => { img.src = dark ? './img/gsal-mark-dark.svg' : './img/gsal-mark-light.svg'; });
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', dark ? '#0A1E33' : '#F6FAFB'));
}
const isDark = () => document.documentElement.dataset.theme === 'dark' || (state.settings.theme !== 'light' && darkMQ.matches);
darkMQ.addEventListener?.('change', applyTheme);

// ---------------------------------------------------------------- view plumbing
let view = { id: 0, actions: {}, onChange: null };
let current = null; // the text last opened in the reader, for saving words and quizzes

function mount(html, actions = {}, extra = {}) {
  view = { id: view.id + 1, actions, ...extra };
  $main.innerHTML = html;
  return view.id;
}
const alive = (id) => view.id === id;

// ---------------------------------------------------------------- follow-along
// While a verse is read aloud, shade the phrase being read and highlight the word.
let followEl = null;
let followRaf = 0;
let lastPiece = -1;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function clearFollow() {
  cancelAnimationFrame(followRaf);
  document.querySelectorAll('.w.ph, .w.cur').forEach((b) => b.classList.remove('ph', 'cur'));
  followEl = null;
  lastPiece = -1;
}
function startFollow(verseEl) {
  clearFollow();
  if (!verseEl) return;
  followEl = verseEl;
  followRaf = requestAnimationFrame(followTick);
}
function followTick() {
  const v = voice.status;
  if (!followEl || !followEl.isConnected || (!v.speaking && !v.preparing)) { clearFollow(); return; }
  const t = voice.clock();
  const plan = v.plan;
  let pi = -1;
  for (let k = 0; k < plan.length; k++) if (t >= plan[k].start - 0.01 && t < (plan[k + 1]?.start ?? plan[k].end + 0.4)) { pi = k; break; }
  const buttons = followEl.querySelectorAll('.w[data-wi]');
  const byWi = (wi) => buttons[wi];
  buttons.forEach((b) => b.classList.remove('ph', 'cur'));
  if (pi >= 0) {
    const piece = plan[pi];
    piece.words.forEach((w) => byWi(w.wi)?.classList.add('ph'));
    const w = piece.words.find((x) => t >= x.start && t < x.end) || (t >= piece.end ? piece.words[piece.words.length - 1] : null);
    const cur = w && byWi(w.wi);
    cur?.classList.add('cur');
    if (cur && pi !== lastPiece) {
      lastPiece = pi;
      const r = cur.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 96) {
        cur.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    }
  }
  followRaf = requestAnimationFrame(followTick);
}

// "Preparing the voice…" note, while the voice loads or a long first piece is made.
const $pill = document.getElementById('voice-pill');
let pillTimer = 0;
function updatePill() {
  const v = voice.status;
  clearTimeout(pillTimer);
  if (!v.preparing) { $pill.classList.remove('show'); return; }
  if (v.warm !== 'ready') { $pill.classList.add('show'); return; }
  pillTimer = setTimeout(() => { if (voice.status.preparing) $pill.classList.add('show'); }, 1200);
}

/** A listen button for Samoan text; only shown once the voice is downloaded. */
function speakBtn(text, extraClass = '') {
  if (!voice.isReady() || !text) return '';
  const on = voice.status.speaking === text;
  const busy = on && voice.status.waiting;
  return `<button type="button" class="icon-btn speak ${extraClass}${on ? ' on' : ''}${busy ? ' busy' : ''}" data-act="speak" data-say="${esc(text)}" aria-pressed="${on}" aria-busy="${busy}" aria-label="${on ? (busy ? 'Making the voice… tap to stop' : 'Stop') : 'Listen'}">${on ? ICON.stopSq : ICON.speaker}</button>`;
}
function refreshSpeakButtons() {
  document.querySelectorAll('.speak[data-say]').forEach((b) => {
    const on = voice.status.speaking === b.dataset.say;
    const busy = on && voice.status.waiting;
    b.classList.toggle('on', on);
    b.classList.toggle('busy', busy);
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-busy', String(busy));
    b.setAttribute('aria-label', on ? (busy ? 'Making the voice… tap to stop' : 'Stop') : 'Listen');
    const icon = on ? 'stop' : 'speaker';
    if (b.dataset.icon !== icon) { b.dataset.icon = icon; b.innerHTML = on ? ICON.stopSq : ICON.speaker; }
  });
}

$main.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || !$main.contains(el)) return;
  if (el.dataset.act === 'speak') {
    e.preventDefault(); e.stopPropagation();
    const wasOn = voice.status.speaking === el.dataset.say;
    voice.toggle(el.dataset.say);
    if (!wasOn) startFollow(el.closest('.verse'));
    return;
  }
  const fn = view.actions[el.dataset.act];
  if (fn) { e.preventDefault(); fn(el, e); }
});
$main.addEventListener('change', (e) => {
  const el = e.target.closest('[data-change]');
  if (!el) return;
  const fn = view.actions[el.dataset.change];
  if (fn) fn(el, e);
});
$main.addEventListener('submit', (e) => {
  const el = e.target.closest('[data-submit]');
  if (!el) return;
  e.preventDefault();
  const fn = view.actions[el.dataset.submit];
  if (fn) fn(el, e);
});

function parseHash() {
  const h = location.hash.replace(/^#\/?/, '') || 'read';
  const [name, qs] = h.split('?');
  return { name, q: new URLSearchParams(qs || '') };
}

function route() {
  closeSheet();
  const { name, q } = parseHash();
  const tab = { read: 'read', mags: 'read', article: 'read', hb: 'read', hbch: 'read', cards: 'cards', quiz: 'quiz', phrases: 'learn', learn: 'learn', lesson: 'learn', practice: 'learn', account: 'account', usage: 'account' }[name] || '';
  document.querySelectorAll('.tabbar a').forEach((a) => {
    if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  switch (name) {
    case 'mags': return renderMagazines(q);
    case 'hb': return renderHandbook();
    case 'hbch': return renderHandbookChapter(q.get('p'));
    case 'article': return renderArticle(q.get('p'));
    case 'cards': return renderCards(q.get('all') === '1');
    case 'quiz': return renderQuiz();
    case 'phrases': return renderPhrases(q.get('c'));
    case 'learn': return renderLessons();
    case 'lesson': return renderLesson(+q.get('n'), q.get('t'));
    case 'practice': return renderPractice(+q.get('n'));
    case 'account': return renderAccount();
    case 'usage': return renderUsage();
    default: return renderScripture();
  }
}
window.addEventListener('hashchange', route);

// ---------------------------------------------------------------- shared reader bits
function savedSet() {
  return new Set(liveCards().map((c) => norm(c.sm)));
}

function wordsHtml(text, i, saved) {
  let out = '';
  let last = 0;
  let wi = 0;
  for (const m of text.matchAll(WORD_RE)) {
    const raw = m[0];
    const w = cleanWord(raw);
    out += esc(text.slice(last, m.index));
    if (!w) { out += esc(raw); last = m.index + raw.length; continue; }
    const lead = raw.slice(0, raw.indexOf(w));
    const trail = raw.slice(raw.indexOf(w) + w.length);
    const cls = saved.has(norm(w)) ? 'w saved' : 'w';
    out += `${esc(lead)}<button type="button" class="${cls}" data-act="word" data-i="${i}" data-wi="${wi++}" data-w="${esc(w)}">${esc(w)}</button>${esc(trail)}`;
    last = m.index + raw.length;
  }
  return out + esc(text.slice(last));
}

function blockHtml(p, i, mode, saved, showNumbers) {
  const heading = p.kind === 'heading';
  const en = p.en
    ? (mode === 'side'
      ? `<p class="entext">${esc(p.en)}</p>`
      : `<button type="button" class="btn small soft reveal" data-act="reveal" data-i="${i}">Show English</button>`)
    : '';
  const num = showNumbers && !heading ? `<span class="n" aria-label="Verse ${p.n}">${esc(p.n)}</span>` : '<span></span>';
  const say = speakBtn(p.sm, 'verse-speak');
  return `<article class="verse${heading ? ' heading' : ''}${say ? ' has-voice' : ''}" data-i="${i}">${heading ? '' : num}
    <div class="body"><p class="smtext" lang="sm">${wordsHtml(p.sm, i, saved)}</p>${en}</div>${say}</article>`;
}

function readerBody(doc, mode) {
  const saved = savedSet();
  const scripture = doc.type === 'scripture';
  const enNote = doc.enError
    ? `<div class="error" role="alert">English isn’t showing: ${esc(doc.enError)} <button class="linkbtn" data-act="retry">Try again</button></div>`
    : '';
  if (doc.aligned) {
    return enNote + doc.pairs.map((p, i) => blockHtml(p, i, mode, saved, scripture)).join('');
  }
  // Paragraphs don't line up: Samoan in full, then the English version.
  const sm = doc.pairs.map((p, i) => blockHtml({ ...p, en: '' }, i, mode, saved, scripture)).join('');
  const en = doc.enBlocks.map((b) => `<p class="${b.kind === 'heading' ? 'display' : ''}" style="margin:0 0 10px">${esc(b.text)}</p>`).join('');
  return `<div class="notice">The Samoan and English versions of this article don’t match paragraph for paragraph, so the English is shown in full below.</div>
    ${sm}${en ? `<details class="card"><summary class="linkbtn">English version</summary><div style="margin-top:10px">${en}</div></details>` : ''}`;
}

function readerActions(doc) {
  return {
    word: (el) => {
      const p = doc.pairs[+el.dataset.i];
      openWordSheet({ word: el.dataset.w, ctxSm: p.sm, ctxEn: p.en, ref: refFor(doc, p) });
    },
    reveal: (el) => {
      const p = doc.pairs[+el.dataset.i];
      const para = document.createElement('p');
      para.className = 'entext';
      para.textContent = p.en;
      el.replaceWith(para);
    },
    revealAll: () => {
      $main.querySelectorAll('[data-act="reveal"]').forEach((b) => view.actions.reveal(b));
    },
    mode: (el) => {
      setSetting('readMode', el.dataset.v);
      route();
    },
    quiz: () => { location.hash = '#/quiz'; },
    retry: () => route(),
  };
}

function refFor(doc, p) {
  if (doc.type === 'scripture') return `${doc.title}:${p.n}`;
  return doc.title;
}

function modeSeg(mode) {
  return `<div class="seg" role="group" aria-label="Reading mode">
    <button type="button" data-act="mode" data-v="reveal" aria-pressed="${mode === 'reveal'}">Tap to reveal</button>
    <button type="button" data-act="mode" data-v="side" aria-pressed="${mode === 'side'}">Side by side</button>
  </div>`;
}

// Scriptures always; Magazines and the Handbook as chosen in Settings.
function sourceSeg(which) {
  const list = [['scriptures', '#/read', 'Scriptures']];
  if (state.settings.showMags !== false || which === 'mags') list.push(['mags', '#/mags', 'Magazines']);
  if (state.settings.showHandbook || which === 'hb') list.push(['hb', '#/hb', 'Handbook']);
  if (list.length < 2) return '';
  return `<div class="chips" role="group" aria-label="What to read">${list.map(([k, href, label]) =>
    `<a class="chip ${which === k ? 'on' : ''}" href="${href}" ${which === k ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</div>`;
}

const skeleton = (n = 4) => Array.from({ length: n }, () => `<div class="card stack" aria-hidden="true">
  <div class="skel" style="width:100%"></div><div class="skel" style="width:86%"></div><div class="skel" style="width:58%"></div></div>`).join('');

function errorHtml(err) {
  const msg = err instanceof ApiError && err.status === 404
    ? 'This isn’t available in Samoan on the Church website.'
    : (err?.message || 'Something went wrong.');
  return `<div class="error" role="alert">${esc(msg)} <button class="linkbtn" data-act="retry">Try again</button></div>`;
}

// ---------------------------------------------------------------- scriptures
function scripturePos() {
  const s = state.last.scripture || { vol: 'bofm', book: '1-ne', ch: 1 };
  const vol = VOLUMES.find((v) => v.id === s.vol) || VOLUMES[0];
  const book = vol.books.find((b) => b[0] === s.book) || vol.books[0];
  const ch = Math.min(Math.max(1, +s.ch || 1), book[2]);
  return { vol, book, ch };
}

function stepChapter(delta) {
  const { vol, book, ch } = scripturePos();
  const flat = vol.books.flatMap((b) => Array.from({ length: b[2] }, (_, i) => [b[0], i + 1]));
  const idx = flat.findIndex(([b, c]) => b === book[0] && c === ch);
  const nxt = flat[idx + delta];
  if (!nxt) return;
  setLast('scripture', { vol: vol.id, book: nxt[0], ch: nxt[1] });
  route();
}

async function renderScripture() {
  const { vol, book, ch } = scripturePos();
  const mode = state.settings.readMode;
  const path = scripturePath(vol.id, book[0], ch);
  const bible = BIBLE_VOLS.has(vol.id);
  const plain = bible && !hasPasted(path); // a Bible chapter with no pasted Samoan yet
  const volOpts = VOLUMES.map((v) => `<option value="${v.id}" ${v.id === vol.id ? 'selected' : ''}>${esc(v.name)}</option>`).join('');
  const bookOpts = vol.books.map((b) => `<option value="${b[0]}" ${b[0] === book[0] ? 'selected' : ''}>${esc(b[1])}</option>`).join('');
  const chOpts = Array.from({ length: book[2] }, (_, i) => `<option value="${i + 1}" ${i + 1 === ch ? 'selected' : ''}>${i + 1}</option>`).join('');

  const id = mount(`
    <div class="reader-head">
      ${sourceSeg('scriptures')}
      <div class="pickers">
        <label class="sr" for="p-vol">Book of scripture</label><select id="p-vol" class="pick" data-change="vol">${volOpts}</select>
        <label class="sr" for="p-book">Book</label><select id="p-book" class="pick" data-change="book">${bookOpts}</select>
        <label class="sr" for="p-ch">Chapter</label><select id="p-ch" class="pick" data-change="ch">${chOpts}</select>
      </div>
      <div class="chapter-nav">
        <button class="icon-btn" data-act="prev" aria-label="Previous chapter">${ICON.prev}</button>
        <div class="chapter-title"><h1 id="ch-title" lang="sm">…</h1><p>${esc(book[1])} ${ch} · ${esc(vol.name)}</p></div>
        <button class="icon-btn" data-act="next" aria-label="Next chapter">${ICON.next}</button>
      </div>
      ${plain ? '' : modeSeg(mode)}
    </div>
    ${plain ? '' : voiceCalloutHtml()}
    <div id="reader" class="stack" aria-live="polite">${skeleton()}</div>`,
  {
    ...calloutActions,
    vol: (el) => { const v = VOLUMES.find((x) => x.id === el.value); setLast('scripture', { vol: v.id, book: v.books[0][0], ch: 1 }); route(); },
    book: (el) => { setLast('scripture', { vol: vol.id, book: el.value, ch: 1 }); route(); },
    ch: (el) => { setLast('scripture', { vol: vol.id, book: book[0], ch: +el.value }); route(); },
    prev: () => stepChapter(-1),
    next: () => stepChapter(1),
    retry: () => route(),
    mode: (el) => { setSetting('readMode', el.dataset.v); route(); },
  });

  if (plain) return renderBibleChapter(id, path, vol, book, ch);

  try {
    const doc = bible ? await getBibleDoc(path, book, ch) : await getPaired(path);
    if (!alive(id)) return;
    current = doc;
    setLast('quizSource', { path, title: doc.title });
    document.getElementById('ch-title').textContent = doc.title || `${book[1]} ${ch}`;
    Object.assign(view.actions, readerActions(doc), {
      vol: view.actions.vol, book: view.actions.book, ch: view.actions.ch, prev: view.actions.prev, next: view.actions.next,
      repaste: () => { removePasted(path); route(); },
    });
    if (doc.pasted) document.querySelector('.chapter-title p').textContent = `${book[1]} ${ch} · ${vol.name}`;
    document.getElementById('reader').innerHTML = `
      ${doc.pasted ? `<p class="small muted" style="margin:0">${doc.fromBibleCom ? 'From' : 'Pasted from'} <i lang="sm">O le Tusi Paia</i> on Bible.com. Tap any Samoan word to save it.</p>
        <div class="row" style="justify-content:space-between"><button class="linkbtn small" data-act="repaste">${doc.fromBibleCom ? 'Get it again' : 'Paste again'}</button>${mode === 'reveal' ? '<button class="linkbtn small" data-act="revealAll">Show all English</button>' : ''}</div>`
        : mode === 'reveal' && doc.aligned ? '<div class="row" style="justify-content:space-between"><span class="small muted">Tap any Samoan word to save it.</span><button class="linkbtn small" data-act="revealAll">Show all English</button></div>' : '<p class="small muted" style="margin:0">Tap any Samoan word to save it.</p>'}
      ${doc.summary ? `<p class="summary" lang="sm">${esc(doc.summary)}</p>` : ''}
      ${readerBody(doc, mode)}
      <div class="reader-foot">
        <button class="btn soft" data-act="quiz">${ICON.quiz} Quiz me on this chapter</button>
        <div class="row" style="justify-content:space-between">
          <button class="btn small" data-act="prev">${ICON.prev} Previous</button>
          <button class="btn small" data-act="next">Next ${ICON.next}</button>
        </div>
        ${doc.pasted
          ? `<p class="source">Samoan ${doc.fromBibleCom ? 'from' : 'pasted from'} <a href="${esc(doc.source)}" target="_blank" rel="noopener">Bible.com</a>: ${esc(doc.copyright || 'O le Tusi Paia © Bible Society of the South Pacific.')} It stays on this device. English from <a href="${esc(doc.sourceEn)}" target="_blank" rel="noopener">churchofjesuschrist.org</a>, © Intellectual Reserve, Inc.</p>`
          : `<p class="source">Text from <a href="${esc(doc.source)}" target="_blank" rel="noopener">churchofjesuschrist.org</a>. © Intellectual Reserve, Inc.</p>`}
      </div>`;
  } catch (err) {
    if (!alive(id)) return;
    document.getElementById('ch-title').textContent = `${book[1]} ${ch}`;
    document.getElementById('reader').innerHTML = errorHtml(err);
  }
}

// Old and New Testament: the Church doesn't publish the Samoan Bible online.
// The reader opens the chapter on Bible.com, copies it and pastes it here; GSAL
// then reads it like any other chapter. Until then, show the English.
async function renderBibleChapter(id, path, vol, book, ch) {
  const url = bibleComUrl(book[0], ch);
  const h1 = document.getElementById('ch-title');
  h1.textContent = `${book[1]} ${ch}`;
  h1.removeAttribute('lang');
  document.querySelector('.chapter-title p').textContent = vol.name;
  const step = (n, html) => `<li><span class="step-n" aria-hidden="true">${n}</span><span>${html}</span></li>`;
  // First choice: a button that fetches this chapter from Bible.com when tapped
  // (by permission, only ever on a tap). If that fails, or there's no proxy,
  // the reader can copy and paste it instead.
  const fetchCard = () => `<section class="bible-card" id="bible-card" aria-labelledby="paste-h">
      <h2 id="paste-h">${ICON.book} Read this chapter in Samoan</h2>
      <p>The Church doesn’t publish the Samoan Bible online. Get this chapter of <i lang="sm">O le Tusi Paia</i> from Bible.com to read and listen to it in GSAL.</p>
      <button class="btn primary bible-open" data-act="getBible">Get the Samoan from Bible.com</button>
      <p class="small muted">Only fetched when you tap. It’s then kept on this device.</p>
    </section>`;
  const pasteCard = (problem = '') => `<section class="bible-card" id="bible-card" aria-labelledby="paste-h">
      <h2 id="paste-h">${ICON.book} Read and listen in Samoan</h2>
      ${problem ? `<div class="error" role="alert">${esc(problem)} You can copy and paste it instead.</div>` : ''}
      <ol class="steps">
        ${step(1, `Open the chapter on Bible.com. <a class="ext-link" href="${esc(url)}" target="_blank" rel="noopener">Open ${esc(book[1])} ${ch} ${ICON.ext}</a>`)}
        ${step(2, 'Select all (or just the verses you want) and copy.')}
        ${step(3, 'Paste it here.')}
      </ol>
      <label class="sr" for="paste-box">Samoan text from Bible.com</label>
      <textarea id="paste-box" class="paste-box" lang="sm" rows="4" placeholder="Paste the Samoan from Bible.com…"></textarea>
      <div id="paste-msg" role="alert"></div>
      <button class="btn primary bible-open" data-act="readPaste">Read with GSAL</button>
      <p class="small muted">What you paste stays on this device.</p>
      ${problem ? '<button class="linkbtn small" data-act="getBible">Try Bible.com again</button>' : ''}
    </section>`;
  const card = canFetchBible() ? fetchCard() : pasteCard();
  view.actions.readPaste = () => {
    const box = document.getElementById('paste-box');
    const msg = document.getElementById('paste-msg');
    const r = parsePasted(box.value || '');
    const fail = (t) => { msg.innerHTML = `<div class="error">${t}</div>`; box.focus(); };
    if (!r.verses.length) return fail('GSAL couldn’t find any verses in that. On Bible.com, select the chapter text (verse numbers included) and copy it again.');
    if (r.chapter && r.chapter !== ch) return fail(`That looks like chapter ${r.chapter}, but this is ${esc(book[1])} ${ch}. Open ${esc(book[1])} ${ch} on Bible.com and copy it again.`);
    if (!savePasted(path, { verses: r.verses, title: r.title || `${book[1]} ${ch}`, copyright: r.copyright })) return fail('This device is out of storage space for pasted chapters.');
    route();
  };
  const swapCard = (html) => { const el = document.getElementById('bible-card'); if (el) el.outerHTML = html; };
  view.actions.getBible = async (btn) => {
    const b = document.querySelector('#bible-card [data-act="getBible"]') || btn;
    if (b) { b.disabled = true; b.classList.add('loading'); b.innerHTML = '<span class="spin" aria-hidden="true"></span> Getting the Samoan…'; }
    try {
      const r = await fetchBibleChapter(bibleUsfm(book[0], ch));
      if (!alive(id)) return;
      if (!savePasted(path, { verses: r.verses, title: r.title || `${book[1]} ${ch}`, copyright: r.copyright, from: 'biblecom' })) {
        swapCard(pasteCard('This device is out of storage space for Bible chapters.'));
        return;
      }
      route();
    } catch (e) {
      if (!alive(id)) return;
      swapCard(pasteCard(e?.message || 'GSAL couldn’t get the chapter from Bible.com.'));
    }
  };
  reader.innerHTML = `${card}<span class="label">English · churchofjesuschrist.org</span>${skeleton(3)}`;
  try {
    const en = await getContent(path, 'eng');
    if (!alive(id)) return;
    current = null;
    reader.querySelectorAll('.card[aria-hidden]').forEach((el) => el.remove());
    reader.insertAdjacentHTML('beforeend', `
      ${en.blocks.map((b) => `<article class="verse en-only"><span class="n" aria-label="Verse ${esc(b.n)}">${esc(b.n)}</span><div class="body"><p>${esc(b.text)}</p></div></article>`).join('')}
      <div class="reader-foot">
        <div class="row" style="justify-content:space-between">
          <button class="btn small" data-act="prev">${ICON.prev} Previous</button>
          <button class="btn small" data-act="next">Next ${ICON.next}</button>
        </div>
        <p class="source">English from <a href="${esc(en.source)}" target="_blank" rel="noopener">churchofjesuschrist.org</a>, © Intellectual Reserve, Inc. Samoan on Bible.com: <i lang="sm">O le Tusi Paia</i>, © Bible Society of the South Pacific.</p>
      </div>`);
  } catch (err) {
    if (!alive(id)) return;
    reader.querySelectorAll('.card[aria-hidden]').forEach((el) => el.remove());
    reader.insertAdjacentHTML('beforeend', errorHtml(err).replace('This isn’t available in Samoan', 'This isn’t available in English'));
  }
}

/** A pasted Bible chapter, paired with the Church's English by verse number. */
async function getBibleDoc(path, book, ch) {
  const p = getPasted(path);
  if (!p) throw new ApiError('Not pasted', 404, 'missing');
  let en = null;
  let enError = '';
  try { en = await getContent(path, 'eng'); } catch (e) {
    enError = e?.status === 404 ? 'This isn’t available in English on the Church website.' : (e?.message || 'The English didn’t load.');
  }
  const enByN = new Map((en?.blocks || []).map((b) => [String(b.n), b.text]));
  const pairs = [];
  for (const v of p.verses) {
    if (v.heading) pairs.push({ id: `h${v.n}`, kind: 'heading', sm: v.heading, en: '' });
    pairs.push({ id: `p${v.n}`, n: v.n, sm: v.text, en: enByN.get(String(v.n)) || '' });
  }
  const [vol, slug, c] = path.split('/').slice(2);
  return {
    path, type: 'scripture', title: p.title, titleEn: en?.title || '', summary: '', pairs, aligned: true,
    enBlocks: en?.blocks || [], enError, pasted: true, fromBibleCom: p.from === 'biblecom', copyright: p.copyright,
    source: bibleComUrl(slug || book?.[0], +(c || ch)), sourceEn: en?.source || '',
  };
}

// ---------------------------------------------------------------- magazines
function issueList() {
  const now = new Date();
  const out = [];
  let y = now.getFullYear();
  let m = now.getMonth() + 2; // next month's issue is often already out
  if (m > 12) { m -= 12; y += 1; }
  while (y > MAGAZINE_FIRST_YEAR || (y === MAGAZINE_FIRST_YEAR && m >= 1)) {
    out.push({ key: `${y}/${String(m).padStart(2, '0')}`, sm: `${MONTHS_SM[m - 1]} ${y}`, en: `${MONTHS_EN[m - 1]} ${y}` });
    m -= 1;
    if (m === 0) { m = 12; y -= 1; }
  }
  return out;
}

async function renderMagazines(q) {
  const last = state.last.mag || {};
  const magId = q.get('m') || last.id || 'liahona';
  const mag = MAGAZINES.find((x) => x.id === magId) || MAGAZINES[0];
  const issues = issueList();
  const issueKey = q.get('i') || (last.id === mag.id && last.issue) || issues[1].key;
  if (last.id !== mag.id || last.issue !== issueKey) setLast('mag', { id: mag.id, issue: issueKey });
  const issue = issues.find((x) => x.key === issueKey) || issues[1];

  const id = mount(`
    <div class="reader-head">
      ${sourceSeg('mags')}
      <h1 class="display" style="margin:4px 0 0;font-size:28px;font-weight:800" lang="sm">Mekasini</h1>
      <div class="mag-grid">
        ${MAGAZINES.map((x) => `<a class="mag" href="#/mags?m=${x.id}" aria-pressed="${x.id === mag.id}" role="button">
          <span class="t" lang="sm">${esc(x.sm)}</span><span class="s">${esc(x.en)}</span></a>`).join('')}
      </div>
      <div class="stack" style="gap:6px">
        <span class="label">Issue</span>
        <div class="chips" id="issue-chips">
          ${issues.map((x) => `<a class="chip ${x.key === issue.key ? 'on' : ''}" href="#/mags?m=${mag.id}&i=${x.key}" lang="sm" ${x.key === issue.key ? 'aria-current="true"' : ''}>${esc(x.sm)}</a>`).join('')}
        </div>
      </div>
    </div>
    <span class="label">Articles</span>
    <div id="articles" class="stack" style="margin-top:8px" aria-live="polite">${skeleton(3)}</div>`,
  { retry: () => route() });

  document.querySelector('#issue-chips .on')?.scrollIntoView({ inline: 'center', block: 'nearest' });

  const path = `/${mag.id}/${issue.key}`;
  try {
    const [sm, en] = await Promise.all([getIssue(path, 'smo'), getIssue(path, 'eng').catch(() => null)]);
    if (!alive(id)) return;
    const enTitles = new Map((en?.items || []).map((x) => [x.path, x.title]));
    document.getElementById('articles').innerHTML = sm.items.map((a) => `
      <a class="article-link" href="#/article?p=${encodeURIComponent(a.path)}">
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px">
          <span class="t" lang="sm">${esc(a.title)}</span>
          ${enTitles.get(a.path) ? `<span class="e">${esc(enTitles.get(a.path))}</span>` : ''}
        </div>${ICON.next}</a>`).join('');
  } catch (err) {
    if (!alive(id)) return;
    document.getElementById('articles').innerHTML = err instanceof ApiError && err.status === 404
      ? `<div class="empty"><h2>Not available yet</h2><p>The ${esc(issue.en)} issue of ${esc(mag.en.split(' ·')[0])} isn’t on the Church website in Samoan. Try another month.</p></div>`
      : errorHtml(err);
  }
}

async function renderArticle(path) {
  const mode = state.settings.readMode;
  if (!path) { location.hash = '#/mags'; return; }
  const [, magId, y, m] = path.split('/');
  const mag = MAGAZINES.find((x) => x.id === magId);
  const month = parseInt(m, 10);
  const id = mount(`
    <div class="reader-head">
      <a href="#/mags?m=${esc(magId)}&i=${esc(y)}/${esc(m)}" class="row" style="min-height:44px;font-weight:600">${ICON.prev}<span lang="sm">${esc(mag?.sm || '')} · ${esc(MONTHS_SM[month - 1] || '')} ${esc(y)}</span></a>
      <h1 id="a-title" lang="sm" style="margin:0;font-family:Literata,serif;font-weight:500;font-size:24px;line-height:1.3">…</h1>
      <p id="a-title-en" class="muted" style="margin:0;font-size:14px"></p>
      ${modeSeg(mode)}
    </div>
    ${voiceCalloutHtml()}
    <div id="reader" class="stack" aria-live="polite">${skeleton()}</div>`, { retry: () => route(), mode: (el) => { setSetting('readMode', el.dataset.v); route(); }, ...calloutActions });
  try {
    const doc = await getPaired(path);
    if (!alive(id)) return;
    current = doc;
    setLast('quizSource', { path, title: doc.title });
    document.getElementById('a-title').textContent = doc.title;
    document.getElementById('a-title-en').textContent = doc.titleEn;
    Object.assign(view.actions, readerActions(doc), calloutActions);
    document.getElementById('reader').innerHTML = `
      ${mode === 'reveal' && doc.aligned ? '<div class="row" style="justify-content:space-between"><span class="small muted">Tap any Samoan word to save it.</span><button class="linkbtn small" data-act="revealAll">Show all English</button></div>' : ''}
      ${readerBody(doc, mode)}
      <div class="reader-foot">
        <button class="btn soft" data-act="quiz">${ICON.quiz} Quiz me on this article</button>
        <p class="source">Text from <a href="${esc(doc.source)}" target="_blank" rel="noopener">churchofjesuschrist.org</a>. © Intellectual Reserve, Inc.</p>
      </div>`;
  } catch (err) {
    if (!alive(id)) return;
    document.getElementById('a-title').textContent = '';
    document.getElementById('reader').innerHTML = errorHtml(err);
  }
}

// ---------------------------------------------------------------- General Handbook
const HB = '/manual/general-handbook';
const hbNum = (t) => { const m = (t || '').match(/^(\d{1,2})\.\s+(.*)$/); return m ? [m[1], m[2]] : ['', t || '']; };

async function renderHandbook() {
  const id = mount(`<div class="reader-head">
      ${sourceSeg('hb')}
      <div><h1 class="display" style="margin:4px 0 0;font-size:28px;font-weight:800" lang="sm">Tusitaulima Aoao</h1>
      <p class="muted" style="margin:2px 0 0;font-size:14px">General Handbook</p></div>
    </div>
    <span class="label" style="margin-top:12px;display:block">Chapters</span>
    <div id="hb-list" class="stack" style="gap:8px" aria-live="polite">${skeleton(5)}</div>`, { retry: () => route() });
  try {
    const [sm, en] = await Promise.all([getHandbookToc('smo'), getHandbookToc('eng').catch(() => null)]);
    if (!alive(id)) return;
    const enBy = new Map((en?.items || []).map((x) => [x.path, x.title]));
    setLast('handbook', true);
    document.getElementById('hb-list').innerHTML = `<ul class="hb-list">${sm.items.map((x) => {
      const [n, t] = hbNum(x.title);
      const [, te] = hbNum(enBy.get(x.path) || '');
      return `<li><a class="hb-item" href="#/hbch?p=${encodeURIComponent(x.path)}">
        <span class="hb-n" aria-hidden="true">${esc(n || '•')}</span>
        <span class="hb-t"><span lang="sm" class="sm">${n ? `<span class="sr">${esc(n)}. </span>` : ''}${esc(t)}</span>${te ? `<span class="en">${esc(te)}</span>` : ''}</span></a></li>`;
    }).join('')}</ul>
    <p class="source">Text from <a href="${esc(sm.source)}" target="_blank" rel="noopener">churchofjesuschrist.org</a>. © Intellectual Reserve, Inc.</p>`;
  } catch (err) {
    if (!alive(id)) return;
    document.getElementById('hb-list').innerHTML = errorHtml(err);
  }
}

async function renderHandbookChapter(path) {
  const mode = state.settings.readMode;
  if (!path || !path.startsWith(HB + '/')) { location.hash = '#/hb'; return; }
  const id = mount(`
    <div class="reader-head">
      <a href="#/hb" class="row" style="min-height:44px;font-weight:600">${ICON.prev}<span lang="sm">Tusitaulima Aoao</span></a>
      <h1 id="a-title" lang="sm" style="margin:0;font-family:Literata,serif;font-weight:500;font-size:24px;line-height:1.3">…</h1>
      <p id="a-title-en" class="muted" style="margin:0;font-size:14px"></p>
      <div id="hb-sections"></div>
      ${modeSeg(mode)}
    </div>
    ${voiceCalloutHtml()}
    <div id="reader" class="stack" aria-live="polite">${skeleton()}</div>`, {
    retry: () => route(), mode: (el) => { setSetting('readMode', el.dataset.v); route(); }, ...calloutActions,
  });
  try {
    const doc = await getPaired(path);
    if (!alive(id)) return;
    current = doc;
    setLast('quizSource', { path, title: doc.title });
    document.getElementById('a-title').textContent = doc.title;
    document.getElementById('a-title-en').textContent = doc.titleEn;
    // Chapters are long: list the numbered sections (e.g. "3.4 …") to jump to.
    const secs = doc.pairs.map((p, i) => [p, i]).filter(([p]) => p.kind === 'heading' && /^\d{1,2}\.\d/.test(p.sm));
    if (secs.length > 1) {
      document.getElementById('hb-sections').innerHTML = `<label class="sr" for="hb-sec">Jump to a section</label>
        <select id="hb-sec" class="pick" style="width:100%" data-change="jump" lang="sm"><option value="">Jump to a section…</option>
        ${secs.map(([p, i]) => `<option value="${i}">${esc(p.sm.length > 60 ? p.sm.slice(0, 58) + '…' : p.sm)}</option>`).join('')}</select>`;
    }
    Object.assign(view.actions, readerActions(doc), calloutActions, {
      jump: (el) => {
        const t = document.querySelector(`#reader .verse[data-i="${el.value}"]`);
        if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        el.value = '';
      },
    });
    document.getElementById('reader').innerHTML = `
      ${mode === 'reveal' && doc.aligned ? '<div class="row" style="justify-content:space-between"><span class="small muted">Tap any Samoan word to save it.</span><button class="linkbtn small" data-act="revealAll">Show all English</button></div>' : ''}
      ${readerBody(doc, mode)}
      <div class="reader-foot">
        <button class="btn soft" data-act="quiz">${ICON.quiz} Quiz me on this chapter</button>
        <p class="source">Text from <a href="${esc(doc.source)}" target="_blank" rel="noopener">churchofjesuschrist.org</a>. © Intellectual Reserve, Inc.</p>
      </div>`;
  } catch (err) {
    if (!alive(id)) return;
    document.getElementById('a-title').textContent = '';
    document.getElementById('reader').innerHTML = errorHtml(err);
  }
}


// ---------------------------------------------------------------- lessons
// Lessons from the Peace Corps Samoan Language Handbook (js/lessons.js).
const LESSON_KEY = 'gsal.lessons.v1';
const lessonLog = () => { try { return JSON.parse(localStorage.getItem(LESSON_KEY)) || {}; } catch { return {}; } };
function logLesson(n, patch) {
  const all = lessonLog();
  all[n] = { ...(all[n] || {}), ...patch };
  try { localStorage.setItem(LESSON_KEY, JSON.stringify(all)); } catch { /* ignore */ }
}
const learnSeg = (which) => `<div class="chips" role="group" aria-label="Learn" style="margin:4px 0 2px">
  <a class="chip ${which === 'lessons' ? 'on' : ''}" href="#/learn" ${which === 'lessons' ? 'aria-current="page"' : ''}>Lessons</a>
  <a class="chip ${which === 'phrases' ? 'on' : ''}" href="#/phrases" ${which === 'phrases' ? 'aria-current="page"' : ''}>Phrases</a></div>`;
// Lessons shown: all, except optional ones (the rude-words lesson) unless turned on in Settings.
const visibleLessons = () => LESSONS.filter((l) => !l.optional || (l.optional === 'rude' && state.settings.showRudeLesson));
const lessonCredit = () => `<p class="source">Adapted from the ${esc(LESSONS_SOURCE.title)}, ${esc(LESSONS_SOURCE.by)}.</p>`;

function renderLessons() {
  const log = lessonLog();
  mount(`${learnSeg('lessons')}
    <div class="page-head" style="flex-direction:column;align-items:flex-start;gap:2px"><h1>Lessons</h1><span class="meta">Everyday Samoan, step by step</span></div>
    <ul class="lesson-list">${visibleLessons().map((l) => {
    const st = log[l.n] || {};
    const pct = st.done ? 100 : Math.round(100 * (st.step || 0) / (practiceItems(l).length || 1));
    return `<li><a class="lesson-item" href="#/lesson?n=${l.n}">
      <span class="lesson-n ${st.done ? 'done' : ''}" aria-hidden="true">${st.done ? ICON.check : l.n}</span>
      <span class="lesson-t"><b>${esc(l.title)}</b><span lang="sm" class="sm">${esc(l.sm)}</span>
        <span class="small muted">${esc(l.situation || l.topic)}${st.done ? ' · done' : ''}</span>
        ${!st.done && pct ? `<span class="lesson-bar" aria-label="${pct}% practised"><i style="width:${pct}%"></i></span>` : ''}</span></a></li>`;
  }).join('')}</ul>
    ${lessonCredit()}`, {});
}

/** One lesson as a reader "doc", so tapping a word saves it like everywhere else. */
function lessonDoc(l) {
  const pairs = [];
  for (const sec of l.sections) for (const ph of sec.phrases) pairs.push({ sm: ph[0], en: ph[1], lit: ph[2] || '', com: ph[3] || '', sec: sec.title });
  return { type: 'lesson', title: `Lesson ${l.n}`, pairs };
}

function renderLesson(n, tab) {
  const list = visibleLessons();
  const at = list.findIndex((x) => x.n === n);
  const l = list[at];
  if (!l) { location.hash = '#/learn'; return; }
  const prevL = list[at - 1];
  const nextL = list[at + 1];
  const tabs = [['phrases', 'Phrases'], ...(l.notes?.length ? [['notes', 'Notes']] : []), ...(l.culture?.length ? [['culture', 'Culture']] : []), ['practice', 'Practice']];
  const t = tabs.some(([k]) => k === tab) ? tab : 'phrases';
  logLesson(n, { seen: true });
  const doc = lessonDoc(l);
  const saved = savedSet();
  let body = '';
  if (t === 'phrases') {
    let i = 0;
    body = l.sections.map((sec) => `<h2 class="lesson-h">${esc(sec.title)}</h2>
      ${sec.phrases.map((ph) => {
        const p = doc.pairs[i];
        const html = `<article class="lphrase" data-i="${i}"><div class="body">
          <p class="smtext" lang="sm">${wordsHtml(p.sm, i, saved)}</p><p class="en">${esc(p.en)}</p>
          ${p.lit ? `<p class="lit">Word for word: ${esc(p.lit)}</p>` : ''}${p.com ? `<p class="com">${esc(p.com)}</p>` : ''}</div>
          ${speakBtn(p.sm.replace(/\s*\/\s*/g, ', '), 'verse-speak')}</article>`;
        i += 1;
        return html;
      }).join('')}`).join('') + '<p class="small muted" style="margin:8px 4px 0">Tap any Samoan word to save it to your cards.</p>';
  } else if (t === 'notes' || t === 'culture') {
    const list = (t === 'notes' ? l.notes : l.culture) || [];
    body = list.map(([h, txt]) => `<section class="card stack lnote"><h2>${esc(h)}</h2><p>${esc(txt)}</p></section>`).join('');
  } else {
    const st = lessonLog()[n] || {};
    const total = practiceItems(l).length;
    body = `<section class="card stack" style="gap:12px">
      <p style="margin:0">${total} questions on this lesson’s phrases: matching, filling gaps, putting a conversation in order and more.</p>
      ${st.done ? `<div class="ok">${ICON.check}<span>Done${st.score != null ? ` · ${st.score} of ${total} right first time` : ''}.</span></div>` : ''}
      <a class="btn primary" href="#/practice?n=${n}">${st.done ? 'Practise again' : 'Start practice'}</a></section>`;
  }
  mount(`<div class="reader-head">
      <a href="#/learn" class="row" style="min-height:44px;font-weight:600">${ICON.prev}<span>Lessons</span></a>
      <div><span class="kicker">Lesson ${l.n}${l.situation ? ` · ${esc(l.situation)}` : ''}</span>
        <h1 style="margin:2px 0 0;font:800 24px Montserrat,sans-serif">${esc(l.title)}</h1>
        <p lang="sm" class="muted" style="margin:2px 0 0;font-family:Literata,serif">${esc(l.sm)}</p></div>
      <ul class="comp">${l.competencies.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <div class="seg" role="tablist" aria-label="Lesson parts">${tabs.map(([k, label]) => `<a role="tab" href="#/lesson?n=${n}&t=${k}" aria-selected="${k === t}" aria-pressed="${k === t}">${label}</a>`).join('')}</div>
    </div>
    ${t === 'phrases' ? voiceCalloutHtml() : ''}
    <div class="stack" style="gap:8px">${body}</div>
    <div class="row" style="justify-content:space-between;margin-top:16px">
      ${prevL ? `<a class="btn small" href="#/lesson?n=${prevL.n}">${ICON.prev} Lesson ${prevL.n}</a>` : '<span></span>'}
      ${nextL ? `<a class="btn small" href="#/lesson?n=${nextL.n}">Lesson ${nextL.n} ${ICON.next}</a>` : ''}
    </div>
    ${lessonCredit()}`, { ...readerActions(doc), ...calloutActions });
}

// Turn a lesson's exercises into single questions: { kind, prompt, q, options, answer } or order.
function practiceItems(l) {
  const out = [];
  const pick = (pool, answer, k = 2) => shuffle(pool.filter((x) => x !== answer)).slice(0, k);
  for (const ex of l.practice || []) {
    if (ex.type === 'match') {
      const ens = ex.pairs.map((p) => p[1]);
      for (const [sm, en] of ex.pairs) out.push({ kind: 'choice', prompt: ex.prompt, q: sm, qLang: 'sm', answer: en, options: shuffle([en, ...pick(ens, en)]) });
    } else if (ex.type === 'gap') {
      for (const [before, ans, after, wrong] of ex.items) out.push({ kind: 'choice', prompt: ex.prompt, gap: [before, after], answer: ans, options: shuffle([ans, ...wrong]), optLang: 'sm' });
    } else if (ex.type === 'words') {
      const sms = ex.items.map((p) => p[1]);
      for (const [en, sm] of ex.items) out.push({ kind: 'choice', prompt: ex.prompt, q: en, answer: sm, options: shuffle([sm, ...pick(sms, sm)]), optLang: 'sm' });
    } else if (ex.type === 'scramble') {
      const all = ex.items.map((p) => p[1]);
      for (const [jumbled, ans] of ex.items) out.push({ kind: 'choice', prompt: ex.prompt, q: jumbled, qLang: 'sm', answer: ans, options: shuffle([ans, ...pick(all, ans)]), optLang: 'sm' });
    } else if (ex.type === 'reveal') {
      for (const [sm, en] of ex.items) out.push({ kind: 'reveal', prompt: ex.prompt, q: sm, qLang: 'sm', answer: en });
    } else if (ex.type === 'order') {
      out.push({ kind: 'order', prompt: ex.prompt, lines: ex.lines });
    }
  }
  return out;
}

function renderPractice(n) {
  const l = visibleLessons().find((x) => x.n === n);
  if (!l) { location.hash = '#/learn'; return; }
  const items = practiceItems(l);
  const run = { i: 0, right: 0, answered: false, picked: [], mix: [] };
  const id = mount(`<div class="reader-head">
      <a href="#/lesson?n=${n}&t=practice" class="row" style="min-height:44px;font-weight:600">${ICON.prev}<span>Lesson ${n}</span></a>
      <div class="row" style="justify-content:space-between;align-items:baseline"><h1 style="margin:0;font:800 22px Montserrat,sans-serif">Practice</h1><span id="pr-count" class="small muted"></span></div>
      <div class="lesson-bar big" aria-hidden="true"><i id="pr-bar" style="width:0%"></i></div>
    </div>
    <div id="pr" class="stack" style="gap:12px" aria-live="polite"></div>`, {
    opt: (el) => {
      if (run.answered) return;
      run.answered = true;
      const it = items[run.i];
      const ok = el.dataset.v === it.answer;
      if (ok) run.right += 1;
      document.querySelectorAll('#pr .option').forEach((b) => {
        b.disabled = true;
        if (b.dataset.v === it.answer) b.classList.add('right');
        else if (b === el) b.classList.add('wrong');
      });
      showNext(ok ? 'Mālō! That’s right.' : `Not quite. It’s “${it.answer}”.`, ok);
    },
    reveal: () => {
      document.getElementById('pr-ans').hidden = false;
      document.getElementById('pr-reveal').hidden = true;
      document.getElementById('pr-self').hidden = false;
    },
    self: (el) => { if (run.answered) return; run.answered = true; if (el.dataset.v === 'yes') run.right += 1; next(); },
    line: (el) => {
      if (run.answered) return;
      run.picked.push(+el.dataset.k);
      const it = items[run.i];
      if (run.picked.length === it.lines.length) {
        run.answered = true;
        const ok = run.picked.every((v, k) => v === k);
        if (ok) run.right += 1;
        draw();
        showNext(ok ? 'Mālō! That’s the right order.' : 'Not quite. Here’s the order:', ok, ok ? '' : `<ol class="order-key">${it.lines.map((t) => `<li lang="sm">${esc(t)}</li>`).join('')}</ol>`);
      } else draw();
    },
    undo: () => { if (!run.answered && run.picked.length) { run.picked.pop(); draw(); } },
    next: () => next(),
  });
  function next() {
    run.i += 1; run.answered = false; run.picked = []; run.mix = [];
    if (run.i >= items.length) {
      logLesson(n, { done: true, step: items.length, score: run.right });
      document.getElementById('pr-count').textContent = '';
      document.getElementById('pr-bar').style.width = '100%';
      const vis = visibleLessons();
      const nextL = vis[vis.findIndex((x) => x.n === n) + 1];
      document.getElementById('pr').innerHTML = `<section class="card stack" style="gap:12px;text-align:center;align-items:center">
        <h2 style="margin:0;font:800 22px Montserrat,sans-serif">Mālō lava!</h2>
        <p style="margin:0">${run.right} of ${items.length} right first time.</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/practice?n=${n}">Practise again</a>
        ${nextL ? `<a class="btn primary" href="#/lesson?n=${nextL.n}">Lesson ${nextL.n}: ${esc(nextL.title)}</a>` : `<a class="btn primary" href="#/learn">All lessons</a>`}</div></section>`;
      return;
    }
    logLesson(n, { step: Math.max(run.i, (lessonLog()[n] || {}).step || 0) });
    draw();
  }
  function showNext(msg, ok, extra = '') {
    const last = run.i === items.length - 1;
    document.getElementById('pr').insertAdjacentHTML('beforeend', `<div class="${ok ? 'ok' : 'notice'}" role="status">${ok ? ICON.check : ''}<span>${esc(msg)}</span></div>${extra}
      <button class="btn primary" data-act="next">${last ? 'Finish' : 'Next'}</button>`);
    document.querySelector('#pr [data-act="next"]').focus();
  }
  function draw() {
    if (!alive(id)) return;
    const it = items[run.i];
    document.getElementById('pr-count').textContent = `${run.i + 1} of ${items.length}`;
    document.getElementById('pr-bar').style.width = `${Math.round(100 * run.i / items.length)}%`;
    const head = `<p class="pr-prompt">${esc(it.prompt)}</p>`;
    let html = '';
    if (it.kind === 'choice') {
      const q = it.gap
        ? `<p class="pr-q smtext" lang="sm">${esc(it.gap[0])}<span class="gapline">____</span>${esc(it.gap[1])}</p>`
        : `<p class="pr-q ${it.qLang === 'sm' ? 'smtext' : ''}" ${it.qLang === 'sm' ? 'lang="sm"' : ''}>${esc(it.q)}</p>`;
      html = `${head}${q}<div class="stack" style="gap:8px">${it.options.map((o) => `<button type="button" class="option ${it.optLang === 'sm' ? 'smw' : ''}" data-act="opt" data-v="${esc(o)}" ${it.optLang === 'sm' ? 'lang="sm"' : ''}>${esc(o)}</button>`).join('')}</div>`;
    } else if (it.kind === 'reveal') {
      html = `${head}<p class="pr-q smtext" lang="sm">${esc(it.q)}</p>${speakBtn(it.q)}
        <p id="pr-ans" class="pr-ans" hidden>${esc(it.answer)}</p>
        <button id="pr-reveal" class="btn primary" data-act="reveal">Show the English</button>
        <div id="pr-self" class="stack" style="gap:8px" hidden><span class="small muted">Did you get it?</span>
          <div class="row"><button class="btn" data-act="self" data-v="no">Not yet</button><button class="btn primary" data-act="self" data-v="yes">Yes, I got it</button></div></div>`;
    } else {
      if (!run.mix.length) { run.mix = shuffle(it.lines.map((_, k) => k)); if (run.mix.every((v, k) => v === k)) run.mix.reverse(); }
      html = `${head}<p class="small muted" style="margin:0">Tap the lines in the order they’re said.</p>
        <ol class="order-built">${run.picked.map((k) => `<li lang="sm">${esc(it.lines[k])}</li>`).join('') || '<li class="muted small" style="list-style:none">Your conversation will build here.</li>'}</ol>
        <div class="order-pool">${run.mix.filter((k) => !run.picked.includes(k)).map((k) => `<button type="button" class="chip order-line" lang="sm" data-act="line" data-k="${k}">${esc(it.lines[k])}</button>`).join('')}</div>
        ${run.picked.length && !run.answered ? '<button class="linkbtn small" data-act="undo" style="align-self:flex-start">Undo last</button>' : ''}`;
    }
    document.getElementById('pr').innerHTML = html;
  }
  draw();
}

// ---------------------------------------------------------------- save-word sheet
// On wide screens (desktop) the sheet is a panel on the right that leaves the
// reading visible and usable; on phones and tablets it slides up from the bottom.
const wideMq = matchMedia('(min-width: 1100px)');
function openSheet(html, actions) {
  $sheet.innerHTML = `<div class="sheet-body"><div class="grabber" aria-hidden="true"></div>${html}</div>`;
  $sheet._actions = actions;
  const wide = wideMq.matches;
  if ($sheet.open && $sheet._wide !== wide) $sheet.close();
  if (!$sheet.open) { if (wide) $sheet.show(); else $sheet.showModal(); }
  $sheet._wide = wide;
  document.body.classList.toggle('panel-open', wide);
}
function closeSheet() { if ($sheet.open) $sheet.close(); }
$sheet.addEventListener('close', () => document.body.classList.remove('panel-open'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $sheet.open && $sheet._wide) closeSheet(); });
$sheet.addEventListener('click', (e) => {
  if (e.target === $sheet) { closeSheet(); return; }
  const el = e.target.closest('[data-act]');
  if (el?.dataset.act === 'speak') { e.preventDefault(); voice.toggle(el.dataset.say); return; }
  if (el && $sheet._actions?.[el.dataset.act]) { e.preventDefault(); $sheet._actions[el.dataset.act](el); }
});
$sheet.addEventListener('submit', (e) => {
  e.preventDefault();
  $sheet._actions?.submit?.(e.target);
});

function openWordSheet({ word, ctxSm, ctxEn, ref, existing }) {
  const id = cardId(word);
  const card = existing || (state.cards[id] && !state.cards[id].deleted ? state.cards[id] : null);
  const enCtx = card ? card.ctxEn : ctxEn;
  openSheet(`
    <form class="stack" style="gap:16px" data-form>
      <div class="row" style="justify-content:space-between;align-items:baseline">
        <div class="row" style="gap:10px;flex-wrap:nowrap"><h2 id="sheet-title" lang="sm">${esc(card ? card.sm : word)}</h2>${speakBtn(card ? card.sm : word)}</div>
        <span class="small muted" lang="sm">${esc(card ? card.ref : ref)}</span>
      </div>
      ${enCtx ? `<div class="ctx"><span class="label">In this verse</span><p>${esc(clip(enCtx, 320))}</p></div>` : ''}
      <div class="stack" style="gap:6px">
        <label for="meaning" style="font-weight:600;font-size:14px">Your meaning</label>
        <input id="meaning" name="meaning" class="text" autocomplete="off" value="${esc(card?.en || '')}" placeholder="What do you think it means?">
        <span class="small muted">Write it in your own words${enCtx ? ' — the English verse is your clue' : ''}.</span>
      </div>
      ${card ? '<span class="small muted">Already in your cards.</span>' : ''}
      <div class="btn-row">
        <button type="button" class="btn" data-act="cancel">Cancel</button>
        <button type="submit" class="btn primary">${card ? 'Save' : 'Add to cards'}</button>
      </div>
      ${card ? '<button type="button" class="linkbtn" data-act="remove" style="color:var(--coral-ink)">Remove from cards</button>' : ''}
    </form>
    ${wideMq.matches ? savedHereHtml(ref) : ''}`, {
    cancel: closeSheet,
    remove: () => { deleteCard(card.id); closeSheet(); toast('Removed from cards'); refreshSaved(); },
    submit: (form) => {
      const en = form.meaning.value.trim();
      if (card) updateCard(card.id, { en });
      else putCard({ sm: word, en, ctxSm: clip(ctxSm || '', 400), ctxEn: clip(ctxEn || '', 400), ref });
      closeSheet();
      toast(card ? 'Saved' : `“${card ? card.sm : word}” added to cards`);
      refreshSaved();
    },
  });
  setTimeout(() => document.getElementById('meaning')?.focus(), 50);
}

// Desktop panel: the words already saved from this chapter or article.
function savedHereHtml(ref) {
  const base = (ref || '').replace(/:\d+$/, '');
  if (!base) return '';
  const here = Object.values(state.cards).filter((c) => !c.deleted && c.ref && (c.ref === base || c.ref.startsWith(base + ':')));
  if (!here.length) return '';
  return `<div class="saved-here"><span class="label">Saved from here</span>
    <ul>${here.slice(-12).reverse().map((c) => `<li><span lang="sm">${esc(c.sm)}</span><span class="muted">${esc(c.en || '—')}</span></li>`).join('')}</ul></div>`;
}

function refreshSaved() {
  const saved = savedSet();
  $main.querySelectorAll('.w').forEach((b) => b.classList.toggle('saved', saved.has(norm(b.dataset.w))));
  if (typeof view.refresh === 'function') view.refresh();
}

// ---------------------------------------------------------------- flashcards
function highlight(text, word) {
  const t = esc(text);
  const w = esc(word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!w) return t;
  return t.replace(new RegExp(`(^|[^\\p{L}])(${w})(?![\\p{L}])`, 'iu'), '$1<mark>$2</mark>');
}

function renderCards(showAll) {
  const dir = state.settings.cardDir;
  const all = liveCards();
  const queue = srs.dueQueue(all, dir);
  const seg = `<div class="seg" role="group" aria-label="Cards view" style="margin-bottom:12px">
      <button type="button" data-act="tab" data-v="review" aria-pressed="${!showAll}">Review</button>
      <button type="button" data-act="tab" data-v="all" aria-pressed="${showAll}">All cards (${all.length})</button></div>`;
  const common = { tab: (el) => { location.hash = el.dataset.v === 'all' ? '#/cards?all=1' : '#/cards'; } };

  if (showAll) return renderCardList(seg, all, common);

  if (!all.length) {
    mount(`${seg}<div class="empty"><h2>No cards yet</h2><p>Tap any Samoan word while you read, or add phrases from the Phrases tab.</p>
      <div class="row" style="justify-content:center;margin-top:12px"><a class="btn primary" href="#/read">Start reading</a><a class="btn" href="#/phrases">Phrases</a></div></div>`, common);
    return;
  }

  let session = { queue, done: 0, total: queue.length, shown: false };
  const draw = () => {
    const item = session.queue[0];
    const dirSeg = `<div class="seg" role="group" aria-label="Card direction" style="margin-bottom:12px">
      ${[['fwd', 'Samoan first'], ['rev', 'English first'], ['mixed', 'Mixed']].map(([v, l]) => `<button type="button" data-act="dir" data-v="${v}" aria-pressed="${dir === v}">${l}</button>`).join('')}</div>`;
    if (!item) {
      const upcoming = all.flatMap((c) => (dir === 'mixed' ? ['fwd', 'rev'] : [dir]).filter((d) => d === 'fwd' || c.en).map((d) => c[d].due)).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];
      mount(`${seg}${dirSeg}<div class="empty"><h2>All done for now</h2><p>${upcoming ? `Next review in ${srs.label(upcoming - Date.now())}.` : 'Nothing due.'}</p>
        <div class="row" style="justify-content:center;margin-top:12px"><a class="btn primary" href="#/read">Keep reading</a><a class="btn" href="#/quiz">Take a quiz</a></div></div>`,
      { ...common, dir: setDir });
      return;
    }
    const { card: c, dir: d } = item;
    const rev = d === 'rev';
    const pv = srs.preview(c[d]);
    const pct = Math.round((session.done / Math.max(1, session.total)) * 100);
    const front = rev
      ? `<span class="meaning">${esc(c.en)}</span>${c.ctxEn ? `<span class="ctx">${esc(clip(c.ctxEn, 220))}</span>` : ''}`
      : `<span class="big" lang="sm">${esc(c.sm)}</span>${c.ctxSm ? `<span class="ctx" lang="sm">${highlight(clip(c.ctxSm, 220), c.sm)}</span>` : ''}`;
    const back = rev
      ? `<span class="big" lang="sm">${esc(c.sm)}</span>${c.ctxSm ? `<span class="ctx" lang="sm">${highlight(clip(c.ctxSm, 220), c.sm)}</span>` : ''}`
      : `<span class="meaning">${esc(c.en || '(no meaning saved yet)')}</span>${c.ctxEn ? `<span class="ctx">${esc(clip(c.ctxEn, 220))}</span>` : ''}`;
    mount(`${seg}
      <div class="page-head" style="margin-top:0"><span class="meta">${session.queue.length} due</span><span class="meta">${session.done} done</span></div>
      <div class="progress" aria-hidden="true" style="margin-bottom:12px"><i style="width:${pct}%"></i></div>
      ${dirSeg}
      <button type="button" class="flash" data-act="flip" aria-label="${session.shown ? 'Card' : 'Show answer'}">
        <span class="tag">${rev ? 'Recall' : 'Recognise'}${c.ref ? ` · <span lang="sm">${esc(c.ref)}</span>` : ''}</span>
        ${front}
        ${session.shown ? `<span class="answer">${back}</span>` : `<span class="hint">${rev ? 'Recall the Samoan word, then tap to check' : 'Tap to show the meaning'}</span>`}
      </button>
      <div style="margin-top:12px">${session.shown
    ? `<div class="grades">${srs.GRADES.map((g) => `<button type="button" class="grade ${g}" data-act="grade" data-g="${g}">${g[0].toUpperCase() + g.slice(1)}<small>${pv[g]}</small></button>`).join('')}</div>`
    : '<button type="button" class="btn primary block" data-act="flip">Show answer</button>'}</div>
      <div class="row" style="justify-content:center;margin-top:8px;gap:16px">${(!rev || session.shown) && voice.isReady() ? `<span class="row" style="gap:6px">${speakBtn(c.sm)}<span class="small muted">Listen</span></span>` : ''}<button class="linkbtn small" data-act="edit">${ICON.edit} Edit card</button></div>`,
    {
      ...common,
      dir: setDir,
      flip: () => { if (!session.shown) { session.shown = true; draw(); } },
      grade: (el) => {
        const g = el.dataset.g;
        updateCard(c.id, { [d]: srs.next(c[d], g) });
        session.queue.shift();
        if (g === 'again') session.queue.push({ card: state.cards[c.id], dir: d });
        else session.done += 1;
        session.shown = false;
        draw();
      },
      edit: () => openWordSheet({ word: c.sm, existing: c }),
    }, { refresh: () => renderCards(false) });
  };
  const setDir = (el) => { setSetting('cardDir', el.dataset.v); renderCards(false); };
  draw();
}

function renderCardList(seg, all, common) {
  const list = (filter) => all
    .filter((c) => !filter || norm(c.sm).includes(norm(filter)) || c.en.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => a.sm.localeCompare(b.sm, 'sm'))
    .map((c) => `<div class="item"><div class="grow"><span class="t" lang="sm">${esc(c.sm)}</span><span class="e">${esc(c.en || '—')}${c.ref ? ` · <span lang="sm">${esc(c.ref)}</span>` : ''}</span></div>
      <button class="icon-btn" style="border:none;background:transparent" data-act="edit" data-id="${esc(c.id)}" aria-label="Edit ${esc(c.sm)}">${ICON.edit}</button>
      <button class="icon-btn" style="border:none;background:transparent" data-act="del" data-id="${esc(c.id)}" aria-label="Delete ${esc(c.sm)}">${ICON.x}</button></div>`).join('')
    || '<p class="muted">No matching cards.</p>';
  mount(`${seg}
    <label class="sr" for="card-search">Search cards</label>
    <input id="card-search" class="text" type="search" placeholder="Search cards" autocomplete="off" style="margin-bottom:12px">
    <div class="stack cardlist" id="card-list" style="gap:8px">${list('')}</div>`,
  {
    ...common,
    edit: (el) => openWordSheet({ word: state.cards[el.dataset.id].sm, existing: state.cards[el.dataset.id] }),
    del: (el) => {
      const c = state.cards[el.dataset.id];
      deleteCard(c.id);
      toast(`Deleted “${c.sm}”`);
      renderCards(true);
    },
  }, { refresh: () => renderCards(true) });
  document.getElementById('card-search').addEventListener('input', (e) => {
    document.getElementById('card-list').innerHTML = list(e.target.value.trim());
  });
}

// ---------------------------------------------------------------- quiz
function buildQuiz(doc, type, n = 10) {
  const pairs = doc.pairs.filter((p) => p.kind !== 'heading');
  const pool = [...new Set(pairs.flatMap((p) => [...p.sm.matchAll(WORD_RE)].map((m) => cleanWord(m[0])).filter((w) => isEligible(norm(w)))))];
  const poolNorm = new Map(pool.map((w) => [norm(w), w]));
  const qs = [];
  const used = new Set();
  const canGap = poolNorm.size >= 4;
  const withEn = pairs.filter((p) => p.en);
  const canMatch = doc.aligned && withEn.length >= 4;
  let tries = 0;
  while (qs.length < n && tries++ < n * 20) {
    const t = type === 'gap' ? (canGap ? 'gap' : 'match') : (canMatch ? 'match' : 'gap');
    if (t === 'gap' && canGap) {
      const p = pick(pairs);
      const words = [...p.sm.matchAll(WORD_RE)].map((m) => ({ raw: m[0], w: cleanWord(m[0]), idx: m.index })).filter((x) => isEligible(norm(x.w)));
      if (!words.length) continue;
      const target = pick(words);
      const key = `${p.id}|${norm(target.w)}`;
      if (used.has(key)) continue;
      used.add(key);
      const others = shuffle([...poolNorm.keys()].filter((k) => k !== norm(target.w))).slice(0, 3).map((k) => poolNorm.get(k));
      const start = target.idx + target.raw.indexOf(target.w);
      qs.push({
        type: 'gap', ref: refFor(doc, p), answer: target.w, before: p.sm.slice(0, start), after: p.sm.slice(start + target.w.length),
        hint: p.en, ctxSm: p.sm, ctxEn: p.en, options: shuffle([target.w, ...others]),
      });
    } else if (t === 'match' && canMatch) {
      const p = pick(withEn);
      if (used.has(p.id)) continue;
      used.add(p.id);
      const others = shuffle(withEn.filter((x) => x.id !== p.id)).slice(0, 3).map((x) => x.en);
      qs.push({ type: 'match', ref: refFor(doc, p), sm: p.sm, answer: p.en, options: shuffle([p.en, ...others]) });
    } else break;
  }
  return qs;
}

async function renderQuiz() {
  const type = state.settings.quizType || 'gap';
  const seg = `<div class="seg" role="group" aria-label="Quiz type" style="margin-bottom:12px">
    <button type="button" data-act="type" data-v="gap" aria-pressed="${type === 'gap'}">Fill the gap</button>
    <button type="button" data-act="type" data-v="match" aria-pressed="${type === 'match'}">Match the meaning</button></div>`;
  const lastSrc = state.last.quizSource;
  // A Bible chapter can only be quizzed once its Samoan has been pasted in.
  const isBible = (q) => /^\/scriptures\/(ot|nt)\//.test(q?.path || '');
  const src = lastSrc && (!isBible(lastSrc) || hasPasted(lastSrc.path)) ? lastSrc : null;
  const baseActions = { type: (el) => { setSetting('quizType', el.dataset.v); renderQuiz(); }, retry: () => renderQuiz() };
  if (!src) {
    mount(`<div class="page-head"><h1>Quiz</h1></div>${seg}<div class="empty"><h2>Open something to read first</h2>
      <p>Quizzes use the chapter or article you last opened.</p><a class="btn primary" href="#/read" style="margin-top:12px">Go to Read</a></div>`, baseActions);
    return;
  }
  const id = mount(`<div class="page-head"><h1>Quiz</h1><span class="meta" lang="sm">${esc(src.title || '')}</span></div>${seg}<div id="quiz" class="stack">${skeleton(2)}</div>`, baseActions);
  let doc = current?.path === src.path ? current : null;
  if (!doc) {
    try { doc = isBible(src) ? await getBibleDoc(src.path) : await getPaired(src.path); } catch (err) {
      if (alive(id)) document.getElementById('quiz').innerHTML = errorHtml(err);
      return;
    }
  }
  if (!alive(id)) return;
  const qs = buildQuiz(doc, type);
  if (!qs.length) {
    document.getElementById('quiz').innerHTML = '<div class="empty"><h2>Not enough text for a quiz</h2><p>Try a longer chapter or article.</p></div>';
    return;
  }
  const s = { i: 0, score: 0, picked: null, missed: [] };
  const draw = () => {
    const box = document.getElementById('quiz');
    if (!box) return;
    if (s.i >= qs.length) {
      const missedGap = s.missed.filter((q) => q.type === 'gap');
      box.innerHTML = `<div class="card stack" style="text-align:center;padding:28px 20px">
        <span class="label">Your score</span>
        <span class="display" style="font-size:44px;font-weight:800">${s.score} / ${qs.length}</span>
        <p class="muted" style="margin:0">${s.score === qs.length ? 'Mālō! Every answer right.' : 'Keep going — each round helps the words stick.'}</p>
        ${missedGap.length ? `<button class="btn soft" data-act="saveMissed">${ICON.plus} Add the ${missedGap.length} missed word${missedGap.length > 1 ? 's' : ''} to cards</button>` : ''}
        <button class="btn primary" data-act="again">New quiz</button></div>`;
      return;
    }
    const q = qs[s.i];
    const answered = s.picked !== null;
    const opts = q.options.map((o, k) => {
      let cls = 'option' + (q.type === 'gap' ? ' smw' : '');
      let mk = '';
      if (answered && o === q.answer) { cls += ' right'; mk = 'Correct'; }
      else if (answered && k === s.picked) { cls += ' wrong'; mk = 'Not this one'; }
      return `<button type="button" class="${cls}" data-act="answer" data-k="${k}" ${answered ? 'aria-disabled="true"' : ''} ${q.type === 'gap' ? 'lang="sm"' : ''}>
        <span>${esc(q.type === 'match' ? clip(o, 180) : o)}</span><span class="mk">${mk}</span></button>`;
    }).join('');
    const prompt = q.type === 'gap'
      ? `<p class="q-text" lang="sm">${esc(q.before)}<span class="blank">${answered ? esc(q.answer) : '&nbsp;'}</span>${esc(q.after)}</p>
         ${q.hint ? `<p class="small muted" style="margin:0">Hint: ${esc(clip(q.hint, 260))}</p>` : ''}`
      : `<p class="small muted" style="margin:0">Which English matches this?</p><p class="q-text" lang="sm">${esc(clip(q.sm, 320))}</p>`;
    box.innerHTML = `<div class="row" style="justify-content:space-between"><span class="small muted">Question ${s.i + 1} of ${qs.length}</span><span class="small muted">Score ${s.score}</span></div>
      <section class="card stack"><span class="label" lang="sm">${esc(q.ref)}</span>${prompt}</section>
      <div class="stack" style="gap:10px">${opts}</div>
      ${answered ? `<button class="btn primary block" data-act="next">${s.i + 1 === qs.length ? 'See score' : 'Next question'}</button>` : ''}`;
  };
  Object.assign(view.actions, {
    answer: (el) => {
      if (s.picked !== null) return;
      s.picked = +el.dataset.k;
      const q = qs[s.i];
      if (q.options[s.picked] === q.answer) s.score += 1; else s.missed.push(q);
      draw();
    },
    next: () => { s.i += 1; s.picked = null; draw(); window.scrollTo(0, 0); },
    again: () => renderQuiz(),
    saveMissed: (el) => {
      for (const q of s.missed.filter((x) => x.type === 'gap')) {
        const existing = state.cards[cardId(q.answer)];
        if (!existing || existing.deleted) putCard({ sm: q.answer, en: '', ctxSm: clip(q.ctxSm, 400), ctxEn: clip(q.ctxEn || '', 400), ref: q.ref });
      }
      el.disabled = true;
      el.textContent = 'Added — give them a meaning in Cards';
    },
  });
  draw();
}

// ---------------------------------------------------------------- phrases
function renderPhrases(catParam) {
  const cats = Object.keys(PHRASES);
  const cat = cats.includes(catParam) ? catParam : (state.settings.phraseCat && cats.includes(state.settings.phraseCat) ? state.settings.phraseCat : cats[0]);
  const saved = savedSet();
  const items = PHRASES[cat];
  mount(`${learnSeg('phrases')}<div class="page-head"><h1>Phrases</h1></div>
    <div class="chips" style="margin-bottom:12px">${cats.map((c) => `<button type="button" class="chip" data-act="cat" data-v="${esc(c)}" aria-pressed="${c === cat}">${esc(c)}</button>`).join('')}</div>
    <details class="tips" style="margin-bottom:12px"><summary>How Samoan sounds</summary>
      <ul>${SOUND_TIPS.map(([k, v]) => `<li><b lang="sm">${esc(k)}</b> ${esc(v)}</li>`).join('')}</ul></details>
    <div class="stack" style="gap:8px">
      ${items.map(([sm, en], i) => {
    const has = saved.has(norm(sm));
    return `<div class="phrase"><div class="grow"><span class="t" lang="sm">${esc(sm)}</span><span class="e">${esc(en)}</span></div>
          ${speakBtn(sm.replace(/\s*…\s*$/, ''))}<button class="icon-btn" data-act="add" data-i="${i}" aria-label="${has ? `${esc(sm)} is in your cards` : `Add ${esc(sm)} to cards`}" ${has ? 'aria-disabled="true" style="color:var(--ok)"' : ''}>${has ? ICON.check : ICON.plus}</button></div>`;
  }).join('')}
    </div>
    <button class="btn soft block" data-act="addAll" style="margin-top:14px">${ICON.plus} Add all ${items.length} to cards</button>`,
  {
    cat: (el) => { setSetting('phraseCat', el.dataset.v); renderPhrases(el.dataset.v); },
    add: (el) => {
      const [sm, en] = items[+el.dataset.i];
      if (saved.has(norm(sm))) return;
      putCard({ sm, en, ref: `Phrases · ${cat}` });
      toast(`“${sm}” added to cards`);
      renderPhrases(cat);
    },
    addAll: () => {
      let n = 0;
      for (const [sm, en] of items) if (!saved.has(norm(sm))) { putCard({ sm, en, ref: `Phrases · ${cat}` }); n += 1; }
      toast(n ? `${n} added to cards` : 'All already in your cards');
      renderPhrases(cat);
    },
  });
}

// ---------------------------------------------------------------- account
function avatarHtml(user, cls = 'avatar') {
  if (!user) return '';
  if (user.photo) return `<span class="${cls}" style="background-image:url('${esc(user.photo)}')" aria-hidden="true"></span>`;
  return `<span class="${cls}" aria-hidden="true">${esc((user.name || user.email || '?')[0].toUpperCase())}</span>`;
}

const mb = (n) => `${Math.round(n / 1e6)} MB`;
const CALLOUT_KEY = 'gsal.voiceCallout.v1';
const calloutDismissed = () => { try { return localStorage.getItem(CALLOUT_KEY) === 'dismissed'; } catch { return false; } };

/** First-visit card on scripture chapters and magazine articles offering the Samoan voice. */
function voiceCalloutHtml() {
  const v = voice.status;
  if (!voice.configured || v.state === 'installed' || (calloutDismissed() && v.state !== 'downloading')) return '<div id="voice-callout" hidden></div>';
  const pct = v.total ? Math.min(100, Math.round((v.loaded / v.total) * 100)) : 0;
  const footer = v.state === 'downloading'
    ? `<div class="stack" style="gap:6px" aria-live="polite">
        <div class="progress" role="progressbar" aria-label="Voice download" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
        <span class="small muted">${v.total ? `Downloading… ${mb(v.loaded)} of ${mb(v.total)}.` : 'Starting download…'} You can keep reading.</span></div>`
    : `${v.state === 'error' && v.error ? `<div class="error">${esc(v.error)}</div>` : ''}
       <div class="row"><button type="button" class="btn primary" data-act="vcDownload">Download voice</button>
       <button type="button" class="linkbtn" data-act="vcDismiss" style="padding:0 10px">Not now</button></div>`;
  return `<section id="voice-callout" class="callout" aria-labelledby="vc-h">
    ${v.state === 'downloading' ? '' : `<button type="button" class="callout-x" data-act="vcDismiss" aria-label="Close">${ICON.x}</button>`}
    <div class="row" style="gap:12px;flex-wrap:nowrap;padding-right:32px">
      <span class="callout-icon" aria-hidden="true">${ICON.speaker}</span>
      <h2 id="vc-h">Hear Samoan read aloud</h2></div>
    <p>Download the Samoan voice once, about 150 MB, so use Wi-Fi. Then tap the speaker on any word, verse or phrase. It works offline.</p>
    <div class="callout-warn"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16h.01"/></svg>
      <span>It’s a computer voice, so some words may be pronounced wrongly. Check with a Samoan speaker when you can.</span></div>
    ${footer}</section>`;
}
const calloutActions = {
  vcDownload: () => voice.install(),
  vcDismiss: () => {
    try { localStorage.setItem(CALLOUT_KEY, 'dismissed'); } catch { /* ignore */ }
    const el = document.getElementById('voice-callout');
    if (el) el.outerHTML = voiceCalloutHtml();
    toast('You can download the voice any time in Settings');
  },
};
const voiceTry = { text: 'Ioe', say: '' };
let voiceTryOpen = false;
function voiceSection() {
  if (!voice.configured) return '';
  const v = voice.status;
  let body;
  if (v.state === 'installed') {
    const fixes = Object.entries(state.settings.pronounce || {});
    const warmOn = state.settings.voiceWarm !== false;
    const chip = v.warm === 'ready' ? ['on', 'Voice ready'] : v.warm === 'warming' ? ['', 'Getting ready…'] : ['', warmOn ? 'Getting ready soon' : 'Loads on your first tap'];
    body = `<div class="ok">${ICON.check}<span>Downloaded. Speaker buttons now appear on words, verses, flashcards and phrases.</span></div>
      <div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:12px">
        <div style="flex:1;display:flex;flex-direction:column;gap:4px">
          <span id="warm-l" style="font-weight:600">Get the voice ready when GSAL opens</span>
          <span class="small muted">Your first tap plays much sooner. Uses about 150 MB of memory while GSAL is open.</span>
          <span class="pill ${chip[0]}" style="align-self:flex-start;margin-top:4px">${chip[1]}</span>
        </div>
        <button type="button" class="switch" role="switch" aria-checked="${warmOn}" aria-labelledby="warm-l" data-act="voiceWarm"><span></span></button>
      </div>
      <details class="tryvoice" ${voiceTryOpen ? 'open' : ''}><summary class="linkbtn">Try any text · fix a pronunciation</summary>
        <div class="stack" style="gap:10px;margin-top:8px">
          <label class="small" for="vt-text" style="font-weight:600">Samoan text</label>
          <input id="vt-text" class="text" lang="sm" autocomplete="off" placeholder="e.g. Ioe" value="${esc(voiceTry.text)}">
          <label class="small" for="vt-say" style="font-weight:600">Say it as <span class="muted" style="font-weight:400">(optional respelling)</span></label>
          <input id="vt-say" class="text" lang="sm" autocomplete="off" placeholder="e.g. i-o-e" value="${esc(voiceTry.say)}">
          <p class="small muted" style="margin:0">Try hyphens, spaces or long vowels (ā ē ī ō ū) until it sounds right. The voice knows a e f g h i k l m n o p r s t u v, ā ē ī ō ū, ' and -.</p>
          <div class="row"><button type="button" class="btn small" data-act="voiceTry">${ICON.speaker} Play</button>
            <button type="button" class="btn small primary" data-act="voiceSave">Use this for the word</button></div>
          ${fixes.length ? `<span class="label" style="margin-top:6px">Your pronunciation fixes</span>
            <div>${fixes.map(([w, r]) => `<div class="invite-row"><span class="grow" lang="sm">${esc(w)} → ${esc(r)}</span>
              ${speakBtn(w)}<button class="icon-btn" style="border:none;background:transparent" data-act="voiceDel" data-w="${esc(w)}" aria-label="Remove fix for ${esc(w)}">${ICON.x}</button></div>`).join('')}</div>
            <button type="button" class="btn small" data-act="voiceCopy" style="align-self:flex-start">Copy for pronounce.js</button>
            <p class="small muted" style="margin:0">Fixes here apply for you, on every device you sign in on. Paste the copied lines into <code>pronounce.js</code> to fix them for everyone.</p>` : ''}
        </div></details>
      <button class="btn small" data-act="voiceRemove" style="align-self:flex-start">Remove voice from this device</button>`;
  } else if (v.state === 'downloading') {
    const pct = v.total ? Math.min(100, Math.round((v.loaded / v.total) * 100)) : 0;
    body = `<div class="stack" style="gap:6px" aria-live="polite">
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Voice download"><i style="width:${pct}%"></i></div>
        <span class="small muted">${v.total ? `Downloading… ${mb(v.loaded)} of ${mb(v.total)}` : 'Starting download…'} Keep GSAL open until it finishes.</span></div>`;
  } else {
    body = `<p class="small" style="margin:0">Hear Samoan words and verses read aloud. The voice runs on this device, so it also works offline.</p>
      <p class="small muted" style="margin:0">It’s a one-time download of about 150 MB, so use Wi-Fi.</p>
      ${v.error ? `<div class="error">${esc(v.error)}</div>` : ''}
      <button class="btn primary" data-act="voiceInstall" style="align-self:flex-start">Download Samoan voice</button>`;
  }
  return `<section class="card stack" aria-labelledby="voice-h"><h2 id="voice-h" style="margin:0;font-size:18px">Samoan voice</h2>
    ${body}
    <p class="small muted" style="margin:0">A computer voice, so it can sometimes say things wrongly. Check with a Samoan speaker when you can. Voice by Meta’s Massively Multilingual Speech project, used under CC BY-NC 4.0.</p></section>`;
}

async function renderAccount() {
  const a = sync.auth;
  const theme = state.settings.theme;
  const logo = isDark() ? './img/gsal-logo-dark.svg' : './img/gsal-logo-light.svg';
  let top = '';
  if (a.status === 'disabled') {
    top = `<div class="signin"><img src="${logo}" alt="GSAL — Gagana Samoa as an Additional Language">
      <p class="muted" style="margin:0">Accounts aren’t switched on for this copy of GSAL. Your cards are saved on this device.</p></div>`;
  } else if (a.status === 'loading') {
    top = `<div class="card stack">${'<div class="skel" style="width:60%"></div>'.repeat(2)}</div>`;
  } else if (a.status === 'signed-out' || a.status === 'not-invited') {
    top = `<div class="signin"><img src="${logo}" alt="GSAL — Gagana Samoa as an Additional Language">
      ${a.status === 'not-invited'
    ? `<div class="card stack" role="alert" style="text-align:left"><h1 style="font-size:20px">You’re not on the invite list yet</h1>
          <p class="muted" style="margin:0">${esc(a.user?.email || 'This Google account')} isn’t invited. Ask the person who shared GSAL with you to add your email, then try again.</p></div>`
    : `<h1>Keep your progress on every device</h1><p class="muted" style="margin:0">Sign in to save your flashcards, review schedule and place in each book. GSAL is invite only.</p>`}
      <button class="btn block" data-act="signin" style="height:54px;font-size:16px">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 12h8"/></svg>
        ${a.status === 'not-invited' ? 'Try a different Google account' : 'Continue with Google'}</button>
      ${a.error ? `<div class="error">${esc(a.error)}</div>` : ''}
      <a href="#/read" class="linkbtn" style="display:block">Keep using GSAL without an account</a>
      <p class="small muted" style="margin:0">Without an account, your cards stay on this device only. When you sign in, they’re copied to your account.</p></div>`;
  } else {
    top = `<section class="card profile">${avatarHtml(a.user)}<div style="min-width:0"><div style="font-weight:600">${esc(a.user.name || 'Signed in')}</div>
        <div class="small muted" style="overflow:hidden;text-overflow:ellipsis">${esc(a.user.email)}</div></div></section>
      ${a.error ? `<div class="error">${esc(a.error)}</div>`
    : `<div class="ok">${ICON.check}<span>${a.syncing ? 'Syncing your cards…' : 'Cards and progress are saved to your account'}</span></div>`}
      ${a.isAdmin ? `<section class="card stack" aria-labelledby="inv-h">
        <div class="row" style="justify-content:space-between;align-items:baseline"><h2 id="inv-h" style="margin:0;font-size:18px">Invites</h2><span class="small muted">Only you see this</span></div>
        <form class="row" data-submit="invite" style="flex-wrap:nowrap"><label class="sr" for="inv-email">Email to invite</label>
          <input id="inv-email" name="email" type="email" class="text" placeholder="name@example.com" autocomplete="off" style="flex:1;min-width:0">
          <button class="btn primary" type="submit">Invite</button></form>
        <p class="small muted" style="margin:0">They sign in with the Google account for this email.</p>
        <div id="inv-list" aria-live="polite"><div class="skel" style="width:70%"></div></div></section>` : ''}
      <button class="btn block" data-act="signout">Sign out</button>`;
  }

  const id = mount(`<div class="page-head"><h1>${a.status === 'signed-in' ? 'Account' : (a.status === 'disabled' ? 'Settings' : 'Sign in')}</h1></div>
    <div class="stack" style="gap:14px">${top}
      <section class="card stack" aria-labelledby="set-h"><h2 id="set-h" style="margin:0;font-size:18px">Settings</h2>
        <span class="label">Appearance</span>
        <div class="seg" role="group" aria-label="Appearance">${[['system', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<button type="button" data-act="theme" data-v="${v}" aria-pressed="${theme === v}">${l}</button>`).join('')}</div>
        <span class="label">What you can read</span>
        <p class="small muted" style="margin:0">Choose what shows on the Read screen. Scriptures are always shown.</p>
        ${[['showMags', 'Magazines', 'Liahona, For the Strength of Youth and Friend.', state.settings.showMags !== false],
           ['showHandbook', 'General Handbook', '<span lang="sm">Tusitaulima Aoao</span>: Serving in The Church of Jesus Christ of Latter-day Saints.', !!state.settings.showHandbook]]
          .map(([k, t, sub, on]) => `<div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:12px">
            <div style="flex:1;display:flex;flex-direction:column;gap:2px"><span id="${k}-l" style="font-weight:600">${t}</span><span class="small muted">${sub}</span></div>
            <button type="button" class="switch" role="switch" aria-checked="${on}" aria-labelledby="${k}-l" data-act="showSource" data-k="${k}"><span></span></button></div>`).join('')}
        ${state.settings.showHandbook ? '<p class="small" style="margin:0;padding:10px 12px;border-radius:10px;background:var(--primary-soft)">A <b>Handbook</b> button now shows on the Read screen. <a href="#/hb" style="font-weight:600">Open it</a></p>' : ''}
        <span class="label">Lessons</span>
        <div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:12px">
          <div style="flex:1;display:flex;flex-direction:column;gap:2px"><span id="showRudeLesson-l" style="font-weight:600">“Responding to rude words” lesson</span>
          <span class="small muted">Adds it as the last lesson. It teaches respectful ways to answer someone who is being rude.</span></div>
          <button type="button" class="switch" role="switch" aria-checked="${!!state.settings.showRudeLesson}" aria-labelledby="showRudeLesson-l" data-act="showSource" data-k="showRudeLesson"><span></span></button></div>
        <span class="label">Reading</span>
        <div class="seg" role="group" aria-label="Default reading mode">${[['reveal', 'Tap to reveal'], ['side', 'Side by side']].map(([v, l]) => `<button type="button" data-act="mode" data-v="${v}" aria-pressed="${state.settings.readMode === v}">${l}</button>`).join('')}</div>
      </section>
      ${voiceSection()}
      ${usage.enabled ? `<p class="small muted" style="margin:0 4px">The app keeps count when it is accessed and from where. No personal information is recorded.</p>` : ''}
      ${usage.enabled && (a.isAdmin || usage.savedKey()) ? `<a class="btn" href="#/usage" style="align-self:flex-start">Usage · only you</a>` : ''}
      <p class="small muted" style="margin:0 4px">Scripture, magazine and Handbook text is loaded from churchofjesuschrist.org when you read it, © Intellectual Reserve, Inc. GSAL is a personal study tool and isn’t an official Church app.</p>
      <details class="card version"><summary class="row" style="justify-content:space-between;min-height:32px;cursor:pointer"><span><b>GSAL ${esc(APP_VERSION)}</b></span><span class="linkbtn small" style="padding:0">What’s new</span></summary>
        <div class="stack" style="gap:14px;margin-top:10px">${CHANGES.map((c) => `<div><div class="small"><b>${esc(c.version)}</b> <span class="muted">· ${esc(c.date)}</span></div>
          <ul class="small" style="margin:4px 0 0;padding-left:18px;line-height:1.55">${c.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></details>
    </div>`,
  {
    signin: () => sync.signIn(),
    signout: async () => { await sync.signOutUser(); toast('Signed out. Your cards stay on this device.'); },
    theme: (el) => { setSetting('theme', el.dataset.v); applyTheme(); renderAccount(); },
    showSource: (el) => {
      const k = el.dataset.k;
      const on = k === 'showMags' ? state.settings.showMags === false : !state.settings[k];
      setSetting(k, on);
      renderAccount();
    },
    voiceInstall: () => voice.install(),
    voiceWarm: () => {
      const on = state.settings.voiceWarm === false;
      setSetting('voiceWarm', on);
      if (on) voice.warm();
      renderAccount();
    },
    voiceTry: () => {
      voiceTryOpen = true;
      voiceTry.text = document.getElementById('vt-text').value.trim();
      voiceTry.say = document.getElementById('vt-say').value.trim();
      const said = voiceTry.say || voiceTry.text;
      if (said) voice.toggle(said, { raw: !!voiceTry.say });
    },
    voiceSave: () => {
      voiceTryOpen = true;
      const word = document.getElementById('vt-text').value.trim().toLowerCase().replace(/[\u2018\u2019\u02BB]/g, "'");
      const say = document.getElementById('vt-say').value.trim().toLowerCase();
      if (!word || !say || /\s/.test(word)) { toast('Type one word, and how to say it'); return; }
      setSetting('pronounce', { ...(state.settings.pronounce || {}), [word]: say });
      voiceTry.text = word; voiceTry.say = say;
      toast(`“${word}” will now be said as “${say}”`);
      renderAccount();
    },
    voiceDel: (el) => {
      voiceTryOpen = true;
      const next = { ...(state.settings.pronounce || {}) };
      delete next[el.dataset.w];
      setSetting('pronounce', next);
      renderAccount();
    },
    voiceCopy: async () => {
      const lines = Object.entries(state.settings.pronounce || {}).map(([w, r]) => `  '${w.replace(/'/g, "\\'")}': '${r.replace(/'/g, "\\'")}',`).join('\n');
      try { await navigator.clipboard.writeText(lines); toast('Copied. Paste into pronounce.js'); } catch { prompt('Copy these lines into pronounce.js:', lines); }
    },
    voiceRemove: async () => { await voice.uninstall(); toast('Samoan voice removed from this device'); },
    mode: (el) => { setSetting('readMode', el.dataset.v); renderAccount(); },
    invite: async (form) => {
      const btn = form.querySelector('button');
      btn.disabled = true;
      try { await sync.addInvite(form.email.value); form.reset(); toast('Invite added'); loadInvites(); } catch (e) { toast(e.message || 'Couldn’t add that invite'); }
      btn.disabled = false;
    },
    uninvite: async (el) => {
      try { await sync.removeInvite(el.dataset.email); toast('Invite removed'); loadInvites(); } catch { toast('Couldn’t remove that invite'); }
    },
  });

  async function loadInvites() {
    const box = document.getElementById('inv-list');
    if (!box) return;
    try {
      const list = await sync.listInvites();
      if (!alive(id)) return;
      box.innerHTML = list.length ? list.map((x) => `<div class="invite-row"><span class="grow">${esc(x.email)}</span>
        <span class="pill ${x.joinedAt ? 'on' : ''}">${x.joinedAt ? 'Joined' : 'Invited'}</span>
        <button class="icon-btn" style="border:none;background:transparent" data-act="uninvite" data-email="${esc(x.email)}" aria-label="Remove invite for ${esc(x.email)}">${ICON.x}</button></div>`).join('')
        : '<p class="small muted" style="margin:0">No one invited yet.</p>';
    } catch {
      box.innerHTML = '<div class="error">Couldn’t load invites. Check the Firestore rules have your email in them.</div>';
    }
  }
  if (a.status === 'signed-in' && a.isAdmin) loadInvites();
}

// ---------------------------------------------------------------- usage (owner only)
let usagePeriod = 7;
const regionName = (() => {
  let dn = null;
  try { dn = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* older browsers */ }
  return (code) => (code === 'XX' ? 'Unknown' : (dn?.of(code) || code));
})();

function usageRows(list, nameOf) {
  const max = Math.max(1, ...list.map((r) => Number(r.n)));
  return list.map((r) => `<div class="urow"><span>${esc(nameOf(r))}</span>
    <span class="ubar"><i style="width:${Math.round((Number(r.n) / max) * 100)}%"></i></span><b>${Number(r.n).toLocaleString()}</b></div>`).join('')
    || '<p class="small muted" style="margin:0">Nothing yet.</p>';
}

async function renderUsage() {
  const back = '<a href="#/account" class="row" style="min-height:44px;font-weight:600">' + ICON.prev + 'Settings</a>';
  if (!usage.enabled) {
    mount(`${back}<div class="page-head"><h1>Usage</h1></div><div class="empty"><h2>Counting isn’t set up</h2>
      <p>Usage counts are kept by your Cloudflare Worker. Set <code>PROXY_URL</code> in <code>config.js</code> first.</p></div>`);
    return;
  }
  const key = usage.savedKey();
  if (!key) {
    mount(`${back}<div class="page-head"><h1>Usage</h1></div>
      <form class="card stack" data-submit="unlock" style="gap:12px">
        <h2 style="margin:0;font-size:18px">Only you can see this</h2>
        <p class="small muted" style="margin:0">Enter the stats key you set in your Cloudflare Worker (STATS_KEY). GSAL remembers it on this device.</p>
        <label for="stats-key" style="font-weight:600;font-size:14px">Stats key</label>
        <input id="stats-key" name="key" type="password" class="text" autocomplete="current-password" required>
        <div id="usage-err"></div>
        <button class="btn primary" type="submit">Show usage</button>
      </form>`, {
      unlock: async (form) => {
        const k = form.key.value.trim();
        const btn = form.querySelector('button');
        btn.disabled = true;
        try {
          await usage.fetchStats(k, 7);
          usage.saveKey(k);
          renderUsage();
        } catch (e) {
          btn.disabled = false;
          document.getElementById('usage-err').innerHTML = `<div class="error">${esc(e.message)}</div>`;
        }
      },
    });
    return;
  }

  const periods = [[7, '7 days'], [30, '30 days'], [365, '12 months']];
  const id = mount(`${back}<div class="page-head"><h1>Usage</h1></div>
    <div class="seg" role="group" aria-label="Period" style="margin-bottom:12px">${periods.map(([v, l]) => `<button type="button" data-act="period" data-v="${v}" aria-pressed="${v === usagePeriod}">${l}</button>`).join('')}</div>
    <div id="usage-body" class="stack" aria-live="polite">${skeleton(2)}</div>
    <button class="linkbtn small" data-act="forget" style="margin-top:8px">Forget the stats key on this device</button>`, {
    period: (el) => { usagePeriod = +el.dataset.v; renderUsage(); },
    forget: () => { usage.saveKey(''); toast('Stats key removed from this device'); renderUsage(); },
    retry: () => renderUsage(),
  });

  let d;
  try {
    d = await usage.fetchStats(key, usagePeriod);
  } catch (e) {
    if (!alive(id)) return;
    if (e.status === 401) { usage.saveKey(''); toast('That stats key no longer works'); renderUsage(); return; }
    document.getElementById('usage-body').innerHTML = `<div class="error" role="alert">${esc(e.message)} <button class="linkbtn" data-act="retry">Try again</button></div>`;
    return;
  }
  if (!alive(id)) return;

  // Fill in days with no opens, then group by month for the 12-month view.
  const counts = new Map(d.byDay.map((r) => [r.day, Number(r.n)]));
  const days = [];
  for (let t = Date.parse(`${d.since}T12:00:00Z`), k = 0; k < d.days; k++, t += 86400000) {
    const day = new Date(t).toISOString().slice(0, 10);
    days.push({ key: day, n: counts.get(day) || 0 });
  }
  let bars = days;
  if (usagePeriod === 365) {
    const months = new Map();
    for (const x of days) months.set(x.key.slice(0, 7), (months.get(x.key.slice(0, 7)) || 0) + x.n);
    bars = [...months].map(([key, n]) => ({ key, n }));
  }
  const max = Math.max(1, ...bars.map((b) => b.n));
  const fmt = (k) => new Date(`${k.length === 7 ? `${k}-01` : k}T12:00:00Z`).toLocaleDateString('en-AU', k.length === 7 ? { month: 'short', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'short', timeZone: 'UTC' });

  document.getElementById('usage-body').innerHTML = `
    <div class="utiles">
      <div class="card"><span class="label">Times GSAL opened</span><span class="unum">${Number(d.total).toLocaleString()}</span></div>
      <div class="card"><span class="label">Countries</span><span class="unum">${d.byCountry.length}</span></div>
    </div>
    <section class="card stack" style="gap:8px" aria-label="${usagePeriod === 365 ? 'Opens per month' : 'Opens per day'}">
      <span style="font-weight:600;font-size:14px">${usagePeriod === 365 ? 'Opens per month' : 'Opens per day'}</span>
      <div class="uchart">${bars.map((b, k) => `<i title="${esc(fmt(b.key))}: ${b.n}" style="height:${Math.max(3, Math.round((b.n / max) * 100))}%"${k === bars.length - 1 ? ' class="now"' : ''}></i>`).join('')}</div>
      <div class="row small muted" style="justify-content:space-between"><span>${esc(fmt(bars[0].key))}</span><span>${usagePeriod === 365 ? 'This month' : 'Today'}</span></div>
    </section>
    <section class="card stack" style="gap:10px"><span style="font-weight:600;font-size:14px">Where</span>${usageRows(d.byCountry, (r) => regionName(r.country))}</section>
    <section class="card stack" style="gap:10px"><span style="font-weight:600;font-size:14px">Browsers</span>${usageRows(d.byBrowser, (r) => r.browser)}</section>
    <p class="small muted" style="margin:0 2px">Only the day, the country and the browser name are counted each time GSAL opens, at most once an hour per device. No names, accounts, devices or addresses are stored. Days follow ${esc(d.timeZone || 'the Worker’s')} time.</p>`;
}

// ---------------------------------------------------------------- chrome updates
function updateBadge() {
  const n = srs.dueQueue(liveCards(), state.settings.cardDir).length;
  const b = document.querySelector('.tabbar .badge');
  b.hidden = !n;
  b.textContent = n > 99 ? '99+' : String(n);
  b.setAttribute('aria-label', `${n} due`);
}
function updateAvatar() {
  const a = sync.auth;
  const av = document.querySelector('.account-btn .avatar');
  const icon = document.querySelector('.account-btn .avatar-icon');
  if (a.status === 'signed-in') {
    av.outerHTML = avatarHtml(a.user);
    document.querySelector('.account-btn .avatar').hidden = false;
    icon.hidden = true;
  } else {
    av.hidden = true;
    icon.hidden = false;
  }
}

onChange((kind) => {
  if (kind === 'card' || kind === 'cards-merged' || kind === 'settings') updateBadge();
  if (kind === 'cards-merged' && ['cards', 'phrases'].includes(parseHash().name)) route();
  if (kind === 'settings') { applyTheme(); voice.setPersonal(state.settings.pronounce); }
});
let lastVoiceState = voice.status.state;
voice.onChange((v) => {
  const name = parseHash().name;
  if (name === 'account') {
    const sec = document.querySelector('[aria-labelledby="voice-h"]');
    if (sec) sec.outerHTML = voiceSection();
  }
  const co = document.getElementById('voice-callout');
  if (co && v.state === lastVoiceState) co.outerHTML = voiceCalloutHtml();
  if (v.state !== lastVoiceState) {
    lastVoiceState = v.state;
    if (v.state === 'installed') toast('Samoan voice ready');
    if (name !== 'account') { // add or remove speaker buttons, keeping the reader's place
      const y = window.scrollY;
      route();
      setTimeout(() => window.scrollTo(0, y), 400);
    }
  }
  if (v.error && v.state === 'none' && name !== 'account') toast(v.error);
  refreshSpeakButtons();
  updatePill();
  if (!v.speaking && !v.preparing) clearFollow();
});
sync.onAuth(() => {
  updateAvatar();
  if (parseHash().name === 'account') renderAccount();
});
setInterval(updateBadge, 60 * 1000);

// ---------------------------------------------------------------- start
applyTheme();
voice.setPersonal(state.settings.pronounce);
updateBadge();
route();
sync.init();
usage.countOpen();
// Get the voice ready in the background, so the first tap plays sooner.
if (voice.isReady() && state.settings.voiceWarm !== false) {
  const go = () => voice.warm();
  if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 2500);
}
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register(`./sw.js?v=${encodeURIComponent(APP_VERSION)}`).catch(() => {});
}

// ---------------------------------------------------------------- updates
// Compare this copy's version with the one on the website, and offer a reload.
const $update = document.getElementById('update-bar');
let updateShown = false;
async function checkForUpdate() {
  if (updateShown || !navigator.onLine) return;
  try {
    const r = await fetch(`./version.js?check=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return;
    const latest = (await r.text()).match(/APP_VERSION\s*=\s*['"]([^'"]+)['"]/)?.[1];
    if (latest && latest !== APP_VERSION) {
      updateShown = true;
      $update.querySelector('.msg').textContent = `GSAL ${latest} is ready.`;
      $update.hidden = false;
    }
  } catch { /* offline or blocked: try again later */ }
}
$update.querySelector('button').addEventListener('click', async () => {
  $update.querySelector('button').disabled = true;
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.update();
    if ('caches' in window) {
      for (const k of await caches.keys()) if (k.startsWith('gsal-')) await caches.delete(k);
    }
  } catch { /* reload anyway */ }
  location.reload();
});
setTimeout(checkForUpdate, 5000);
setInterval(checkForUpdate, 30 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(); });
