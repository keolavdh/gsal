// Optional Samoan voice: Meta's MMS text-to-speech model, run on the device.
// Nothing is downloaded until the person chooses "Download voice" in Settings.
import { VOICE_MODEL } from '../config.js';
import { PRONOUNCE } from '../pronounce.js';
import { tokenize } from './words.js';

export const configured = !!VOICE_MODEL;
const FLAG = 'gsal.voice.v1';
const CACHE = 'transformers-cache';

const listeners = new Set();
export const status = {
  state: readFlag() ? 'installed' : 'none', // none | downloading | installed | error
  loaded: 0, total: 0, error: '',
  speaking: null, // the text being spoken
  preparing: false,
  waiting: false, // true while nothing is playing because the next piece is still being made
  warm: 'cold', // cold | warming | ready — whether the voice is loaded in memory
  plan: [], // what's playing when: [{ start, end, words: [{ wi, start, end }] }]
};
function emit() { for (const fn of listeners) fn(status); }
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function readFlag() { try { return localStorage.getItem(FLAG) === '1'; } catch { return false; } }
function writeFlag(on) { try { on ? localStorage.setItem(FLAG, '1') : localStorage.removeItem(FLAG); } catch { /* ignore */ } }

export const isReady = () => configured && status.state === 'installed';

// ----- worker -----
let worker = null;
let seq = 0;
const pending = new Map();
const fileProgress = new Map();

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./tts-worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = ({ data }) => {
    if (data.type === 'progress') return onProgress(data.p);
    const p = pending.get(data.id);
    if (!p) return;
    pending.delete(data.id);
    if (data.type === 'error') p.reject(new Error(data.message)); else p.resolve(data);
  };
  worker.onerror = (e) => {
    for (const p of pending.values()) p.reject(new Error(e.message || 'Voice stopped working'));
    pending.clear();
    worker = null;
  };
  return worker;
}
function call(msg) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    getWorker().postMessage({ ...msg, id, model: VOICE_MODEL });
  });
}

function onProgress(p) {
  if (status.state !== 'downloading' || !p?.file) return;
  if (p.status === 'progress' || p.status === 'done') {
    const prev = fileProgress.get(p.file) || { loaded: 0, total: 0 };
    fileProgress.set(p.file, { loaded: p.loaded ?? prev.total, total: p.total ?? prev.total });
    let loaded = 0; let total = 0;
    for (const f of fileProgress.values()) { loaded += f.loaded || 0; total += f.total || 0; }
    status.loaded = loaded; status.total = total;
    emit();
  }
}

/** Is the model still in the browser's storage? (Phones can clear it to save space.) */
async function modelStillStored() {
  try {
    if (!('caches' in self) || !(await caches.has(CACHE))) return false;
    const keys = await (await caches.open(CACHE)).keys();
    return keys.some((r) => r.url.includes(VOICE_MODEL) && r.url.endsWith('.onnx'));
  } catch { return true; } // can't tell; assume it's there
}

// ----- install / remove -----
export async function install() {
  if (!configured || status.state === 'downloading') return;
  Object.assign(status, { state: 'downloading', loaded: 0, total: 0, error: '' });
  fileProgress.clear();
  emit();
  try {
    await navigator.storage?.persist?.(); // ask the browser to keep it
  } catch { /* optional */ }
  try {
    await call({ type: 'load' });
    writeFlag(true);
    Object.assign(status, { state: 'installed' });
  } catch (e) {
    Object.assign(status, { state: 'error', error: friendly(e) });
  }
  emit();
}

export async function uninstall() {
  stop();
  worker?.terminate();
  worker = null;
  try {
    const cache = await caches.open(CACHE);
    for (const req of await cache.keys()) {
      if (req.url.includes(VOICE_MODEL) || req.url.includes('/vendor/ort/')) await cache.delete(req);
    }
  } catch { /* ignore */ }
  writeFlag(false);
  Object.assign(status, { state: 'none', loaded: 0, total: 0, error: '', warm: 'cold' });
  emit();
}

function friendly(e) {
  const m = String(e?.message || e);
  if (/quota|storage/i.test(m)) return 'There isn’t enough free space on this device for the voice.';
  if (/fetch|network|load/i.test(m) && !navigator.onLine) return 'You’re offline. Connect to the internet to download the voice.';
  if (/404|not found|Could not locate/i.test(m)) return 'The voice files couldn’t be found. Check VOICE_MODEL in config.js.';
  return `The voice couldn’t be loaded: ${m}`;
}

// ----- pronunciation fixes -----
let personal = {};
const normKey = (w) => w.normalize('NFC').toLowerCase().replace(/[\u2018\u2019\u02BB\u02BC`´]/g, "'");
/** This person's own fixes (from Settings). They win over the shared list. */
export function setPersonal(map) { personal = map || {}; memo.clear(); }
const respellWord = (w) => { const k = normKey(w).replace(/^'+|'+$/g, ''); return personal[k] ?? PRONOUNCE[k] ?? w; };
export function respell(text) {
  return String(text || '').replace(/[\p{L}\p{M}'\u2018\u2019\u02BB\u02BC-]+/gu, (w) => {
    const k = normKey(w).replace(/^'+|'+$/g, '');
    return personal[k] ?? PRONOUNCE[k] ?? w;
  });
}

// ----- text preparation -----
// The model knows lower-case Samoan letters, ā ē ī ō ū, the glottal stop (') and spaces.
// Text is split into pieces at punctuation so it pauses naturally. Each piece
// remembers which words it holds, for follow-along highlighting. The first piece
// is kept short so sound starts sooner; the rest are made while it plays.
const STOP_RE = /[.!?;:\u2014]/;
const SOFT_RE = /[,\u2013()"\u201C\u201D]/;
export function chunks(text, { raw = false } = {}) {
  const src = String(text || '').normalize('NFC');
  const toks = tokenize(src);
  const phrases = [];
  let cur = [];
  toks.forEach((t, k) => {
    cur.push(t);
    const gap = src.slice(t.end, k + 1 < toks.length ? toks[k + 1].start : src.length);
    const len = cur.reduce((n, x) => n + x.word.length + 1, 0);
    if (STOP_RE.test(gap)) { phrases.push({ ws: cur, pause: 0.35 }); cur = []; }
    else if (SOFT_RE.test(gap)) { phrases.push({ ws: cur, pause: 0.15 }); cur = []; }
    else if (len > 160) { phrases.push({ ws: cur, pause: 0.06 }); cur = []; }
  });
  if (cur.length) phrases.push({ ws: cur, pause: 0.1 });
  // Short first piece: split a long opening phrase after its first three words.
  if (phrases.length && phrases[0].ws.length > 5) {
    const first = phrases[0];
    phrases.splice(0, 1, { ws: first.ws.slice(0, 3), pause: 0.03 }, { ws: first.ws.slice(3), pause: first.pause });
  }
  return phrases
    .map(({ ws, pause }) => ({
      text: ws.map((x) => (raw ? x.word : respellWord(x.word))).join(' ').replace(/[\u2018\u2019\u02BB\u02BC`\u00B4]/g, "'"),
      pause,
      words: ws.map((x) => ({ wi: x.wi, len: x.word.length })),
    }))
    .filter((p) => /[a-zA-ZāēīōūĀĒĪŌŪ]/.test(p.text));
}

// ----- playback -----
let ctx = null;
let sources = [];
let runId = 0;
const memo = new Map(); // recently spoken pieces, so repeats are instant

function audioCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// Watches the audio clock while speaking: GSAL is "waiting" when everything made
// so far has finished playing but the next piece isn't ready yet.
let waitTimer = 0;
let madeUntil = 0; // audio clock time when the scheduled sound runs out
let making = false; // still making pieces for the current text
function checkWaiting() {
  const w = status.speaking !== null && (status.preparing || (making && ctx && ctx.currentTime >= madeUntil - 0.03));
  if (w !== status.waiting) { status.waiting = w; emit(); }
}
function watchWaiting(on) {
  clearInterval(waitTimer);
  if (on) waitTimer = setInterval(checkWaiting, 100);
}

export function stop() {
  runId += 1;
  making = false;
  watchWaiting(false);
  status.waiting = false;
  status.plan = [];
  for (const s of sources) { try { s.stop(); } catch { /* already stopped */ } }
  sources = [];
  if (status.speaking !== null || status.preparing) {
    status.speaking = null; status.preparing = false; emit();
  }
}

/** Speak Samoan text. Must be called from a tap so iPhones allow sound. */
export async function speak(text, opts = {}) {
  if (!isReady()) return;
  const ac = audioCtx(); // created inside the tap
  stop();
  const my = ++runId;
  status.speaking = text; status.preparing = true; status.waiting = true; status.plan = []; emit();
  making = true; madeUntil = 0; watchWaiting(true);

  if (status.warm !== 'ready' && !worker && !(await modelStillStored())) {
    writeFlag(false);
    making = false; watchWaiting(false);
    Object.assign(status, { state: 'none', speaking: null, preparing: false, waiting: false, error: 'The voice was removed from this device to save space. Download it again in Settings.' });
    emit();
    return;
  }

  let at = ac.currentTime + 0.05;
  let last = null;
  try {
    for (const piece of chunks(text, opts)) {
      if (my !== runId) return;
      const key = piece.text.toLowerCase();
      let res = memo.get(key);
      if (!res) {
        res = await call({ type: 'speak', text: piece.text });
        memo.set(key, res);
        if (memo.size > 60) memo.delete(memo.keys().next().value);
      }
      if (my !== runId) return;
      if (status.warm !== 'ready') status.warm = 'ready';
      const buf = ac.createBuffer(1, res.audio.length, res.rate);
      buf.copyToChannel(res.audio, 0);
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.connect(ac.destination);
      at = Math.max(at, ac.currentTime + 0.02);
      src.start(at);
      sources.push(src);
      last = src;
      // Share the piece's time between its words by length, for highlighting.
      const total = piece.words.reduce((n, w) => n + w.len + 1, 0) || 1;
      let t = at;
      const words = piece.words.map((w) => {
        const d = (buf.duration * (w.len + 1)) / total;
        const item = { wi: w.wi, start: t, end: t + d };
        t += d;
        return item;
      });
      status.plan.push({ start: at, end: at + buf.duration, words });
      madeUntil = at + buf.duration; // a planned pause after it isn't "waiting"
      at += buf.duration + piece.pause;
      if (status.preparing) status.preparing = false;
      checkWaiting();
      emit();
    }
    making = false;
    checkWaiting();
    if (last) {
      last.onended = () => { if (my === runId) { sources = []; status.speaking = null; status.waiting = false; watchWaiting(false); emit(); } };
    } else if (my === runId) {
      status.speaking = null; status.preparing = false; status.waiting = false; watchWaiting(false); emit();
    }
  } catch (e) {
    if (my === runId) {
      making = false; watchWaiting(false);
      Object.assign(status, { speaking: null, preparing: false, waiting: false, error: friendly(e) });
      emit();
    }
  }
}

/** The audio clock, for matching the highlight to what's playing. */
export const clock = () => (ctx ? ctx.currentTime : 0);

/** Load the voice into memory ahead of time, so the first tap plays sooner. */
export async function warm() {
  if (!isReady() || status.warm !== 'cold') return;
  status.warm = 'warming'; emit();
  if (!(await modelStillStored())) {
    writeFlag(false);
    Object.assign(status, { state: 'none', warm: 'cold' }); emit();
    return;
  }
  try {
    await call({ type: 'speak', text: 'a' }); // loads the model and runs it once
    status.warm = 'ready';
  } catch {
    status.warm = 'cold';
  }
  emit();
}

export function toggle(text, opts) {
  if (status.speaking === text) stop(); else speak(text, opts);
}
