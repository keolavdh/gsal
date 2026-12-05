// Local state (always) + change notifications. Sync with Firebase lives in sync.js.
const KEY = 'gsal.v1';
const listeners = new Set();

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { cards: s.cards || {}, settings: { readMode: 'reveal', cardDir: 'mixed', theme: 'system', voiceWarm: true, showMags: true, showHandbook: false, showRudeLesson: false, ...(s.settings || {}) }, last: s.last || {} };
  } catch {
    return { cards: {}, settings: { readMode: 'reveal', cardDir: 'mixed', theme: 'system', voiceWarm: true, showMags: true, showHandbook: false, showRudeLesson: false }, last: {} };
  }
}

export const state = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(kind, payload) { for (const fn of listeners) fn(kind, payload); }

export function setSetting(k, v) { state.settings[k] = v; save(); emit('settings', { k, v }); }
export function setLast(k, v) { state.last[k] = v; save(); emit('last', { k, v }); }

export const cardId = (sm) => 'w_' + sm.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '_').slice(0, 80);

export const newSched = () => ({ due: 0, ivl: 0, ease: 2.5, reps: 0 });

/** Adds or updates a card. Returns the card. */
export function putCard(data, { silent = false } = {}) {
  const id = data.id || cardId(data.sm);
  const prev = state.cards[id];
  const card = {
    id, sm: data.sm, en: data.en || '', ctxSm: data.ctxSm || '', ctxEn: data.ctxEn || '', ref: data.ref || '',
    created: prev?.created || Date.now(), updatedAt: Date.now(),
    fwd: prev?.fwd || newSched(), rev: prev?.rev || newSched(), deleted: false,
  };
  if (data.fwd) card.fwd = data.fwd;
  if (data.rev) card.rev = data.rev;
  state.cards[id] = card;
  save();
  if (!silent) emit('card', card);
  return card;
}

export function updateCard(id, patch) {
  const c = state.cards[id];
  if (!c) return;
  Object.assign(c, patch, { updatedAt: Date.now() });
  save();
  emit('card', c);
}

export function deleteCard(id) { updateCard(id, { deleted: true }); }

export function liveCards() { return Object.values(state.cards).filter((c) => !c.deleted); }

/** Merge cards from the server: newest updatedAt wins. Returns ids that local should push. */
export function mergeRemote(remote) {
  const toPush = [];
  const seen = new Set();
  for (const r of remote) {
    seen.add(r.id);
    const l = state.cards[r.id];
    if (!l || (r.updatedAt || 0) > (l.updatedAt || 0)) state.cards[r.id] = r;
    else if ((l.updatedAt || 0) > (r.updatedAt || 0)) toPush.push(r.id);
  }
  for (const id of Object.keys(state.cards)) if (!seen.has(id)) toPush.push(id);
  save();
  emit('cards-merged');
  return toPush;
}

export function replaceSettingsFromRemote(settings, last) {
  if (settings) Object.assign(state.settings, settings);
  if (last) Object.assign(state.last, last);
  save();
  emit('settings', {});
}
