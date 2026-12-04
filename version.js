// GSAL's version. Raise it with every release you upload:
//   1.3.0 → 1.3.1 for fixes, → 1.4.0 for new features, → 2.0.0 for big changes.
// Phones that have GSAL open will offer to reload when this changes.
export const APP_VERSION = '1.7.0';

// Shown under Settings → What's new (newest first).
export const CHANGES = [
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
