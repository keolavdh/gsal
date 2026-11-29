// Optional Google sign-in (Firebase), invite check, and syncing cards across devices.
import { FIREBASE_CONFIG } from '../firebase-config.js';
import { state, onChange, mergeRemote, replaceSettingsFromRemote } from './store.js';

export const enabled = !!FIREBASE_CONFIG.apiKey;

const listeners = new Set();
export const auth = { status: enabled ? 'loading' : 'disabled', user: null, isAdmin: false, error: '' };
// status: disabled | loading | signed-out | not-invited | signed-in

function setStatus(patch) {
  Object.assign(auth, patch);
  for (const fn of listeners) fn(auth);
}
export function onAuth(fn) { listeners.add(fn); return () => listeners.delete(fn); }

let fb, fbAuth, db;
const pending = new Map();
let settingsTimer = null;

export async function init() {
  if (!enabled) return;
  try {
    fb = await import('../vendor/firebase.js');
  } catch {
    setStatus({ status: 'signed-out', error: 'Could not load sign-in.' });
    return;
  }
  const app = fb.initializeApp(FIREBASE_CONFIG);
  fbAuth = fb.getAuth(app);
  db = fb.getFirestore(app);
  fb.getRedirectResult(fbAuth).catch(() => {});
  fb.onAuthStateChanged(fbAuth, (u) => handleUser(u).catch((e) => {
    console.error(e);
    setStatus({ status: 'signed-in', error: 'Signed in, but syncing failed. Your cards are still saved on this device.' });
  }));

  onChange((kind, payload) => {
    if (auth.status !== 'signed-in') return;
    if (kind === 'card') queueCard(payload.id);
    if (kind === 'settings' || kind === 'last') queueSettings();
  });
}

let rejected = null; // the email that was just turned away, so the message stays up

async function handleUser(u) {
  if (!u) {
    if (rejected) { setStatus({ status: 'not-invited', user: { email: rejected }, isAdmin: false }); rejected = null; return; }
    setStatus({ status: 'signed-out', user: null, isAdmin: false });
    return;
  }
  const email = (u.email || '').toLowerCase();
  // Your own invite (if any). Anyone signed in may read their own entry.
  let invited = false;
  let inviteDoc = null;
  try {
    const snap = await fb.getDoc(fb.doc(db, 'invites', email));
    invited = snap.exists();
    inviteDoc = invited ? snap.data() : null;
  } catch { /* not allowed */ }
  // Only the admin named in firestore.rules may list the invites, so a
  // successful list means this is the admin. No email is kept in the app's code.
  let isAdmin = false;
  try {
    await fb.getDocs(fb.query(fb.collection(db, 'invites'), fb.limit(1)));
    isAdmin = true;
    invited = true;
  } catch { /* not the admin */ }
  if (!invited) {
    rejected = email;
    await fb.signOut(fbAuth);
    return;
  }
  setStatus({ status: 'signed-in', user: { uid: u.uid, email, name: u.displayName || '', photo: u.photoURL || '' }, isAdmin, error: '', syncing: true });
  if (inviteDoc && !inviteDoc.joinedAt) {
    fb.updateDoc(fb.doc(db, 'invites', email), { joinedAt: fb.serverTimestamp() }).catch(() => {});
  }
  await firstSync(u.uid);
  setStatus({ syncing: false, lastSync: Date.now() });
}

async function firstSync(uid) {
  const userRef = fb.doc(db, 'users', uid);
  const [cardsSnap, userSnap] = await Promise.all([
    fb.getDocs(fb.collection(db, 'users', uid, 'cards')),
    fb.getDoc(userRef),
  ]);
  if (userSnap.exists()) {
    const d = userSnap.data();
    replaceSettingsFromRemote(d.settings, d.last);
  }
  const remote = cardsSnap.docs.map((d) => d.data());
  const toPush = mergeRemote(remote);
  for (let i = 0; i < toPush.length; i += 400) {
    const batch = fb.writeBatch(db);
    for (const id of toPush.slice(i, i + 400)) {
      batch.set(fb.doc(db, 'users', uid, 'cards', id), state.cards[id]);
    }
    await batch.commit();
  }
  await fb.setDoc(userRef, { settings: state.settings, last: state.last, updatedAt: Date.now() }, { merge: true });
}

function queueCard(id) {
  clearTimeout(pending.get(id));
  pending.set(id, setTimeout(async () => {
    pending.delete(id);
    const c = state.cards[id];
    if (!c || auth.status !== 'signed-in') return;
    try {
      await fb.setDoc(fb.doc(db, 'users', auth.user.uid, 'cards', id), c);
      setStatus({ lastSync: Date.now(), error: '' });
    } catch {
      setStatus({ error: 'Some changes haven’t synced yet. They’re saved on this device.' });
    }
  }, 800));
}

function queueSettings() {
  clearTimeout(settingsTimer);
  settingsTimer = setTimeout(() => {
    if (auth.status !== 'signed-in') return;
    fb.setDoc(fb.doc(db, 'users', auth.user.uid), { settings: state.settings, last: state.last, updatedAt: Date.now() }, { merge: true })
      .catch(() => {});
  }, 1500);
}

export async function signIn() {
  if (!fbAuth) return;
  setStatus({ error: '' });
  const provider = new fb.GoogleAuthProvider();
  try {
    await fb.signInWithPopup(fbAuth, provider);
  } catch (e) {
    if (e?.code === 'auth/popup-blocked' || e?.code === 'auth/operation-not-supported-in-this-environment') {
      await fb.signInWithRedirect(fbAuth, provider);
    } else if (e?.code !== 'auth/popup-closed-by-user' && e?.code !== 'auth/cancelled-popup-request') {
      setStatus({ error: 'Sign-in didn’t work. Please try again.' });
    }
  }
}

export async function signOutUser() {
  if (fbAuth) await fb.signOut(fbAuth);
}

// ----- Invites (admin only; enforced by firestore.rules) -----
export async function listInvites() {
  const snap = await fb.getDocs(fb.collection(db, 'invites'));
  return snap.docs.map((d) => ({ email: d.id, ...d.data() }))
    .sort((a, b) => a.email.localeCompare(b.email));
}
export async function addInvite(email) {
  const e = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('That doesn’t look like an email address.');
  await fb.setDoc(fb.doc(db, 'invites', e), { invitedAt: fb.serverTimestamp(), invitedBy: auth.user.email });
}
export async function removeInvite(email) {
  await fb.deleteDoc(fb.doc(db, 'invites', email));
}
