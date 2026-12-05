// GSAL's version. Raise it with every release you upload:
//   1.3.0 → 1.3.1 for fixes, → 1.4.0 for new features, → 2.0.0 for big changes.
// Phones that have GSAL open will offer to reload when this changes.
export const APP_VERSION = '1.11.0';

// Shown under Settings → What's new (newest first).
export const CHANGES = [
  {
    version: '1.11.0', date: '5 December 2026', items: [
      'All the lessons from the Peace Corps Samoan Language Handbook: 47 lessons, from counting and telling time to family, meeting people of rank, presenting a gift, weddings, funerals and Samoan cricket.',
      'A lesson on responding to rude words can be added in Settings → Lessons. It is off unless you turn it on.',
    ],
  },
  {
    version: '1.10.2', date: '4 December 2026', items: [
      'The Handbook’s chapter list shows the chapter titles (such as “1. God’s Plan…”) instead of each chapter’s first section.',
    ],
  },
  {
    version: '1.10.1', date: '4 December 2026', items: [
      'The Handbook’s chapter list now loads the same way the Church website does, which is much quicker.',
      'If the Church website doesn’t answer, GSAL now says so after about 25 seconds instead of loading forever.',
    ],
  },
  {
    version: '1.10.0', date: '4 December 2026', items: [
      'New Learn tab with Lessons: everyday Samoan step by step, adapted from the Peace Corps Samoan Language Handbook. The first five lessons are here, each with phrases (with the voice), notes, culture and practice.',
      'Phrases has moved into the Learn tab.',
    ],
  },
  {
    version: '1.9.0', date: '4 December 2026', items: [
      'Tablet layout: the menu moves to a rail down the left, with bigger reading text.',
      'Desktop layout: a sidebar menu with Settings in it, Samoan and English in true side-by-side columns, and a panel on the right for saving words that lists the words already saved from that chapter.',
    ],
  },
  {
    version: '1.8.0', date: '4 December 2026', items: [
      'The General Handbook (Tusitaulima Aoao) in Samoan and English. Turn it on in Settings → What you can read, then tap Handbook on the Read screen.',
      'Handbook chapters have a “Jump to a section” list, the voice, saving words and quizzes, and the “Hear Samoan read aloud” box if the voice isn’t downloaded.',
      'Magazines can now be turned off in Settings too.',
    ],
  },
  {
    version: '1.7.1', date: '4 December 2026', items: [
      'Magazine articles now show the “Hear Samoan read aloud” box too, if the voice isn’t downloaded yet. Choosing “Not now” hides it everywhere.',
    ],
  },
  {
    version: '1.7.0', date: '3 December 2026', items: [
      'Bible chapters have a “Get the Samoan from Bible.com” button. It fetches that chapter of O le Tusi Paia only when you tap it, then keeps it on your device.',
      'If Bible.com can’t be reached, you can still copy and paste the chapter in.',
    ],
  },
  {
    version: '1.6.1', date: '2 December 2026', items: [
      'While the voice is being made, a ring spins around the stop button, both before it starts and in any pause while the next part is made. It stops spinning while the voice is playing.',
    ],
  },
  {
    version: '1.6.0', date: '2 December 2026', items: [
      'Read and listen to the Samoan Bible: open an Old or New Testament chapter on Bible.com, copy it and paste it into GSAL. It then works like any other chapter, with the voice, follow-along, saving words and quizzes.',
      'Pasted chapters stay on your device, ready for next time. “Paste again” replaces one.',
    ],
  },
  {
    version: '1.5.0', date: '2 December 2026', items: [
      'Old and New Testament chapters show the English with an “Open in Samoan on Bible.com” button, because the Church doesn’t publish the Samoan Bible online.',
      'GSAL now asks the Church website directly first and only uses the proxy when it has to, and says so clearly if the Church website blocks the proxy.',
    ],
  },
  {
    version: '1.4.0', date: '2 December 2026', items: [
      'GSAL keeps a simple count of when it’s opened, from which country and in which browser. No personal information is recorded.',
      'A private Usage page for the owner.',
    ],
  },
  {
    version: '1.3.0', date: '2 December 2026', items: [
      'Follow along: while the voice reads a verse, the phrase is shaded and the current word is highlighted.',
      'The voice starts sooner: it gets ready when GSAL opens, and the first few words play while the rest are made.',
      '“Preparing the voice…” shows while the voice loads.',
      'A version number and a notice when a new version is ready.',
    ],
  },
  {
    version: '1.2.0', date: '1 December 2026', items: [
      'Samoan voice (optional download) on words, verses, flashcards and phrases.',
      'Pronunciation fixes for words the voice says wrongly.',
      'An invitation on the Read screen to download the voice.',
      'Full chapter titles, such as Mataupu Faavae ma Feagaiga 1.',
    ],
  },
  {
    version: '1.1.0', date: '30 November 2026', items: [
      'GSAL moved to GitHub Pages.',
      'English loads reliably through GSAL’s own proxy.',
      'Clearer messages when text can’t load.',
    ],
  },
  {
    version: '1.0.0', date: '29 November 2026', items: [
      'Scriptures and the Liahona, For the Strength of Youth and Friend magazines in Samoan with English.',
      'Tap any word to save it; flashcards in both directions; quizzes; everyday phrases.',
      'Google sign-in with an invite list; light and dark mode.',
    ],
  },
];
