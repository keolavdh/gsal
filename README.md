# GSAL — Gagana Sāmoa as an Additional Language

Learn Samoan by reading the scriptures and Church magazines (Liahona, For the Strength
of Youth, Friend) in Samoan with the English alongside. Tap a word to save it,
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
| `config.js` | Optional `PROXY_URL` (see *If text won't load*) |
| `firebase-config.js` | Your Firebase settings (safe to publish) |
| `firestore.rules` | Paste into Firebase: who may read and write what |
| `img/` | GSAL logo (SVG, light and dark) and app icons |
| `vendor/firebase.js` | Google's Firebase code, bundled so nothing else is needed |
| `sw.js`, `manifest.webmanifest` | Offline support and Add to Home Screen |
| `optional/cloudflare-worker.js` | Only if text won't load |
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
- **Flashcards** use spaced repetition: Again, Hard, Good and Easy set when a card comes back.
  Each word has two cards, Samoan → English and English → Samoan, scheduled separately.
