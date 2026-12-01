// Usage counting: when GSAL opens, tell the Worker "opened" (at most once an hour
// per device). The Worker records only the day, the country and the browser name.
import { PROXY_URL } from '../config.js';

const base = () => PROXY_URL.replace(/\/$/, '');
const LAST = 'gsal.usage.last';
const KEY = 'gsal.statsKey';
export const enabled = !!PROXY_URL;

export function countOpen() {
  if (!enabled || !navigator.onLine) return;
  try {
    const last = +localStorage.getItem(LAST) || 0;
    if (Date.now() - last < 60 * 60 * 1000) return;
    localStorage.setItem(LAST, String(Date.now()));
  } catch { /* storage blocked: still count */ }
  fetch(`${base()}/hit`, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true }).catch(() => {});
}

export const savedKey = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
export const saveKey = (k) => { try { k ? localStorage.setItem(KEY, k) : localStorage.removeItem(KEY); } catch { /* ignore */ } };

export class StatsError extends Error {
  constructor(msg, status) { super(msg); this.status = status; }
}

export async function fetchStats(key, days) {
  let r;
  try {
    r = await fetch(`${base()}/stats?days=${days}`, { headers: { Authorization: `Bearer ${key}` }, cache: 'no-store', credentials: 'omit' });
  } catch {
    throw new StatsError(navigator.onLine ? 'Couldn’t reach your Worker.' : 'You’re offline.', 0);
  }
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new StatsError(body.error || `Error ${r.status}`, r.status);
  return body;
}
