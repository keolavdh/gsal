# GSAL — Gagana Sāmoa as an Additional Language

Learn Samoan by reading the scriptures, Church magazines (Liahona, For the Strength
of Youth, Friend) and, if turned on in Settings, the General Handbook, in Samoan with the
English alongside. Tap a word to save it,
review it with flashcards in both directions, take quizzes on what you've read,
and learn everyday phrases.

- **Hosting:** GitHub Pages (free). The whole app runs in the browser; there is no server.
- **Accounts (optional):** Firebase, with Google sign-in and an invite list you control.
  Without an account, everything works and is saved on the device.
- **Text:** loaded from churchofjesuschrist.org by the reader's browser each time they read.
  Nothing is copied into the app or the repository.

---

## 1. Put it on GitHub Pages (about 10 minutes)

1. Create a free account at **github.com**.
2. Make a new repository called **`gsal`**. It must be **Public**, because GitHub Pages
   is only free for public repositories. Nothing private is in these files.
3. On the new repository page choose **uploading an existing file**. Drag in **everything
   inside this folder**, including the hidden `.nojekyll` file. On a Mac, press
   Cmd+Shift+. to show hidden files. Press **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from
   a branch**, the branch to **main**, and the folder to **/ (root)**. Press **Save**.
5. After a minute or two, the page shows your address:
   **`https://YOUR-GITHUB-NAME.github.io/gsal/`**

Open it on your phone and use **Share → Add to Home Screen** to install it like an app.
Whenever you upload changed files, the site updates within a couple of minutes.

### First check: does text load?

Open **Read**. If you see 1 Nifae 1 in Samoan, everything works and you can skip to step 2.

If you see **"Your browser couldn't load text from the Church website"**, the Church site
doesn't let other websites read its pages from the browser. See
**If text won't load** below. It takes about 5 minutes to fix.

## 2. Turn on sign-in with Firebase (about 15 minutes)

1. Go to **console.firebase.google.com** → **Create a project** → name it `gsal`.
   Google Analytics isn't needed.
2. **Add a web app.** On the project overview, click the **</>** (Web) icon, name it `GSAL`, and
   register it. You don't need Firebase Hosting. Copy the values from the `firebaseConfig`
   block into **`firebase-config.js`**. These are safe to be public.
3. **Switch on Google sign-in.** Go to **Build → Authentication → Get started → Sign-in method
   → Google → Enable**, choose a support email, and save.
4. **Allow your web address.** Go to **Authentication → Settings → Authorized domains → Add
   domain**, and add **`YOUR-GITHUB-NAME.github.io`**.
5. **Create the database.** Go to **Build → Firestore Database → Create database**. Choose
   **production mode** and a nearby location (for example `australia-southeast2`, Melbourne).
6. **Add the security rules.** Open the **Rules** tab, paste in everything from
   **`firestore.rules`**, replace `YOUR-EMAIL@gmail.com` with your own Google email (lower case),
   and press **Publish**. Your email lives only here, never in the public code.
7. Upload the changed `firebase-config.js` to GitHub.

Open GSAL, tap the person icon, and sign in with Google. Because the rules name you as the
admin, you'll see the **Invites** list.

### Inviting people

In **Account → Invites**, type the email of someone's Google account and press **Invite**.
They can then sign in. If someone who isn't invited tries, they're told they're not on the
list, and nothing of theirs is saved to the database. Remove someone to stop their access.
Their saved cards stay on their own device.

The invite list is enforced by the Firestore rules, not just hidden in the app.

## 3. Add the Samoan voice (optional, about 20 minutes)

GSAL can read Samoan aloud using **Meta's MMS Samoan voice** (`facebook/mms-tts-smo`),
running on the reader's own device. Nobody downloads anything until they choose
**Settings → Samoan voice → Download** (about 150 MB, once). After that, speaker buttons
appear on words, verses, flashcards and phrases, and the voice works offline.

The model first needs converting into a format browsers can run. A ready-made GitHub Action
in this repository does that on GitHub's computers and uploads the result to your free
Hugging Face account.

1. **Make a Hugging Face account** at huggingface.co (free).
2. **Create a token.** Go to your profile picture → **Settings → Access Tokens → Create new
   token**, choose **Write**, and copy it.
3. **Give the token to GitHub.** In your `gsal` repository, go to **Settings → Secrets and
   variables → Actions → New repository secret**. Name it **`HF_TOKEN`**, paste the token, and save.
4. **Run the converter.** Open the **Actions** tab, choose **Convert Samoan voice**, and press
   **Run workflow**. For the repo name, enter **`your-hf-name/gsal-voice-smo`**, then press
   **Run workflow**. It takes about 10–15 minutes.
5. **Listen before switching it on.** When the run finishes, open it and download
   **samoan-voice-samples** at the bottom. `browser-1.wav` to `browser-6.wav` are what
   GSAL will sound like, and `original-…` are Meta's model for comparison. `samples.txt`
   lists the sentences. Play them to a Samoan speaker.
6. **Switch it on.** In `config.js`, set
   `export const VOICE_MODEL = 'your-hf-name/gsal-voice-smo';` and upload `config.js`.
   **Samoan voice** then appears in GSAL's Settings.

Good to know:
- The voice files on Hugging Face are public, because browsers need to download them without
  signing in. Like the original, they're licensed **CC BY-NC 4.0** (non-commercial), and GSAL
  credits Meta in Settings.
- It's a computer voice and can be wrong, especially with very short words (such as *Ioe*),
  names and English words. GSAL says so next to the download button.
- **Fixing a word:** in **Settings → Samoan voice → Try any text**, type the word and try
  respellings (hyphens, spaces, long vowels) until it sounds right, then press **Use this for
  the word**. That fixes it for you on all your devices. To fix it for everyone, press **Copy
  for pronounce.js**, paste the lines into `pronounce.js`, and upload it.
- **Follow along:** while a verse is read, the phrase is shaded and the current word is highlighted.
  Each phrase starts exactly on time; the word highlight within it is estimated from word length,
  so it can run slightly ahead or behind on long words.
- **Faster start:** with *Get the voice ready when GSAL opens* on (Settings, on by default), the
  voice loads in the background, so the first tap plays sooner. It uses about 150 MB of memory
  while GSAL is open; turn it off on phones that struggle.
- Phones can clear downloaded files when storage runs low. If that happens, GSAL says so and
  offers the download again, so it never re-downloads 150 MB without asking.
- When uploading this folder to GitHub through the website, include the hidden `.github`
  folder (on a Mac, press Cmd+Shift+. in the file picker), or the converter won't appear.

## Releasing a new version

GSAL's version number lives in **`version.js`** (currently 1.4.0). Each time you upload changes:

1. **Raise `APP_VERSION`** in `version.js`: the last number for fixes (1.3.0 → 1.3.1), the
   middle one for new features (1.3.0 → 1.4.0), or the first for big changes (2.0.0).
2. **Add a short entry to `CHANGES`** in the same file. It shows under Settings → What's new.
3. **Upload the changed files.** Anyone with GSAL open sees "GSAL 1.x.x is ready · Reload"
   within a few minutes, or the next time they switch back to it. New visitors get it straight away.
4. **Optional:** tag the release on GitHub (**Releases → Draft a new release → tag `v1.4.0`**),
   so you can always see or restore exactly what was live.

The version also names GSAL's offline copy, so a new version replaces the old one on every phone.

## Usage counts (only you can see them)

GSAL can count how often it's opened, from which country and in which browser. Nothing
personal is recorded: no names, accounts, devices or addresses. Your Cloudflare Worker does
the counting and keeps the numbers in your own Cloudflare account. Settings shows everyone:
*"The app keeps count when it is accessed and from where. No personal information is recorded."*

Setup (about 10 minutes, in the Cloudflare dashboard):

1. **Update the Worker.** Open **Workers & Pages → gsal-proxy → Edit code**, replace everything
   with `optional/cloudflare-worker.js`, and press **Deploy**. It still does everything it did
   before.
2. **Create the database.** Go to **Storage & Databases → D1 → Create**, and name it **`gsal-usage`**.
3. **Connect it to the Worker.** In **gsal-proxy → Settings → Bindings → Add → D1 database**, set
   the variable name to **`DB`**, choose **gsal-usage**, and save.
4. **Set your stats key.** In **gsal-proxy → Settings → Variables and Secrets → Add**, choose type
   **Secret**, name it **`STATS_KEY`**, and enter a long password only you know.
5. **See the numbers.** Open `https://YOUR-GITHUB-NAME.github.io/gsal/#/usage`, enter your stats
   key once, and you're in. After that, a **Usage · only you** button shows in Settings on that
   device. It also shows if you're signed in as the admin.

How it counts: each device counts at most once an hour, so reloading doesn't inflate the
numbers. Days follow Melbourne time; change `TIME_ZONE` at the top of the Worker if you like.
The Usage page shows opens per day (or month), countries and browsers for 7 days, 30 days or
12 months.

## If text won't load

Browsers only let one website read another's pages if that site allows it. If the Church
site doesn't, GSAL needs a small go-between. A free Cloudflare Worker does the job, and no
card is needed.

1. Make a free account at **dash.cloudflare.com**.
2. Go to **Workers & Pages → Create → Create Worker**, name it **`gsal-proxy`**, and press
   **Deploy**.
3. Press **Edit code**. Replace everything with the contents of
   **`optional/cloudflare-worker.js`**, change `ALLOWED_ORIGIN` to
   `https://YOUR-GITHUB-NAME.github.io`, and press **Deploy**.
4. Copy the worker's address (like `https://gsal-proxy.yourname.workers.dev`) into
   **`config.js`** as `PROXY_URL`, and upload `config.js` to GitHub.

The worker only fetches churchofjesuschrist.org study pages, only for your GSAL site, and
caches them for a week. Cloudflare's free plan allows 100,000 requests a day.

## Try it on your own computer (optional)

The app must be served over http, not opened as a file. In this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## What's in the folder

| Path | What it is |
|---|---|
| `index.html`, `styles.css`, `js/` | The app |
| `js/church.js` | Fetches and reads the Church pages in the browser |
| `config.js` | `PROXY_URL` (see *If text won't load*) and `VOICE_MODEL` (see step 3) |
| `firebase-config.js` | Your Firebase settings (safe to publish) |
| `firestore.rules` | Paste into Firebase: who may read and write what |
| `img/` | GSAL logo (SVG, light and dark) and app icons |
| `vendor/firebase.js` | Google's Firebase code, bundled so nothing else is needed |
| `sw.js`, `manifest.webmanifest` | Offline support and Add to Home Screen |
| `optional/cloudflare-worker.js` | Your Cloudflare Worker: loads Church pages and keeps the usage counts |
| `js/voice.js`, `js/tts-worker.js` | The optional Samoan voice |
| `pronounce.js` | Pronunciation fixes for the voice, used for everyone |
| `version.js` | Version number and the What's new list (see *Releasing a new version*) |
| `js/words.js` | Splits Samoan text into words (shared by the reader and the voice) |
| `js/usage.js` | Sends the "opened" count and reads your usage numbers |
| `vendor/transformers.js`, `vendor/ort/` | Speech engine (Transformers.js and ONNX Runtime) |
| `.github/workflows/convert-voice.yml`, `tools/voice/` | Converts Meta's voice for the browser |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Good to know

- **Copyright.** Scripture and magazine text belongs to Intellectual Reserve, Inc. The
  Church's terms allow personal, non-commercial use. GSAL shows the text with a link to the
  source and doesn't store copies in the repository. Keep GSAL free, and don't present it
  as an official Church app.
- **The repository is public**, so anyone can see the code. That's fine: it holds no
  passwords or personal details. Accounts and cards live in Firebase behind the rules.
- **If chapters stop loading** for everyone, the Church site may have changed its page
  layout. The code that reads the pages is all in `js/church.js`.
- **Magazine paragraphs** don't always line up between Samoan and English. When they don't,
  the article shows the full Samoan, then the full English below it.
- **The Bible.** The Church doesn't publish the Samoan Bible (O le Tusi Paia) online, and
  it isn't available to developers through API.Bible or YouVersion. Old and New Testament
  chapters show the English with a **Get the Samoan from Bible.com** button. With
  permission, GSAL fetches that one chapter through your Worker (`/bible`), but only
  when the reader taps the button: never automatically, and the Worker doesn't cache it
  (`js/biblecom.js`). If it fails, the reader can copy the chapter on Bible.com and paste
  it in instead. Either way GSAL then reads it like any other chapter (voice, saving
  words, quizzes), and keeps it on that device only (`js/pasted.js`); it isn't synced.
  **Update your Worker** with `optional/cloudflare-worker.js` from 1.7.0 for the button.
- **Lessons** (Learn tab) are adapted from all 48 lessons of the Peace Corps Samoan Language
  Handbook (1991, public domain), transcribed into `js/lessons.js`. The handbook's Lesson 30
  (rude words) is moved to the end and only shown when turned on in Settings → Lessons; the
  remedies in Lesson 43 are left out. Have a Samoan speaker check the lessons before sharing
  widely; the practice answers were written for GSAL.
- **Flashcards** use spaced repetition: Again, Hard, Good and Easy set when a card comes back.
  Each word has two cards, Samoan → English and English → Samoan, scheduled separately.
