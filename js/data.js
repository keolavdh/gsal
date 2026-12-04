// Book lists, magazines and phrase basics for GSAL.

// [slug, English name, chapters]
export const VOLUMES = [
  {
    id: 'bofm', name: 'Book of Mormon', books: [
      ['1-ne', '1 Nephi', 22], ['2-ne', '2 Nephi', 33], ['jacob', 'Jacob', 7], ['enos', 'Enos', 1],
      ['jarom', 'Jarom', 1], ['omni', 'Omni', 1], ['w-of-m', 'Words of Mormon', 1], ['mosiah', 'Mosiah', 29],
      ['alma', 'Alma', 63], ['hel', 'Helaman', 16], ['3-ne', '3 Nephi', 30], ['4-ne', '4 Nephi', 1],
      ['morm', 'Mormon', 9], ['ether', 'Ether', 15], ['moro', 'Moroni', 10],
    ],
  },
  {
    id: 'nt', name: 'New Testament', books: [
      ['matt', 'Matthew', 28], ['mark', 'Mark', 16], ['luke', 'Luke', 24], ['john', 'John', 21],
      ['acts', 'Acts', 28], ['rom', 'Romans', 16], ['1-cor', '1 Corinthians', 16], ['2-cor', '2 Corinthians', 13],
      ['gal', 'Galatians', 6], ['eph', 'Ephesians', 6], ['philip', 'Philippians', 4], ['col', 'Colossians', 4],
      ['1-thes', '1 Thessalonians', 5], ['2-thes', '2 Thessalonians', 3], ['1-tim', '1 Timothy', 6],
      ['2-tim', '2 Timothy', 4], ['titus', 'Titus', 3], ['philem', 'Philemon', 1], ['heb', 'Hebrews', 13],
      ['james', 'James', 5], ['1-pet', '1 Peter', 5], ['2-pet', '2 Peter', 3], ['1-jn', '1 John', 5],
      ['2-jn', '2 John', 1], ['3-jn', '3 John', 1], ['jude', 'Jude', 1], ['rev', 'Revelation', 22],
    ],
  },
  {
    id: 'ot', name: 'Old Testament', books: [
      ['gen', 'Genesis', 50], ['ex', 'Exodus', 40], ['lev', 'Leviticus', 27], ['num', 'Numbers', 36],
      ['deut', 'Deuteronomy', 34], ['josh', 'Joshua', 24], ['judg', 'Judges', 21], ['ruth', 'Ruth', 4],
      ['1-sam', '1 Samuel', 31], ['2-sam', '2 Samuel', 24], ['1-kgs', '1 Kings', 22], ['2-kgs', '2 Kings', 25],
      ['1-chr', '1 Chronicles', 29], ['2-chr', '2 Chronicles', 36], ['ezra', 'Ezra', 10], ['neh', 'Nehemiah', 13],
      ['esth', 'Esther', 10], ['job', 'Job', 42], ['ps', 'Psalms', 150], ['prov', 'Proverbs', 31],
      ['eccl', 'Ecclesiastes', 12], ['song', 'Song of Solomon', 8], ['isa', 'Isaiah', 66], ['jer', 'Jeremiah', 52],
      ['lam', 'Lamentations', 5], ['ezek', 'Ezekiel', 48], ['dan', 'Daniel', 12], ['hosea', 'Hosea', 14],
      ['joel', 'Joel', 3], ['amos', 'Amos', 9], ['obad', 'Obadiah', 1], ['jonah', 'Jonah', 4], ['micah', 'Micah', 7],
      ['nahum', 'Nahum', 3], ['hab', 'Habakkuk', 3], ['zeph', 'Zephaniah', 3], ['hag', 'Haggai', 2],
      ['zech', 'Zechariah', 14], ['mal', 'Malachi', 4],
    ],
  },
  { id: 'dc-testament', name: 'Doctrine and Covenants', books: [['dc', 'Doctrine and Covenants', 138]] },
  {
    id: 'pgp', name: 'Pearl of Great Price', books: [
      ['moses', 'Moses', 8], ['abr', 'Abraham', 5], ['js-m', 'Joseph Smith—Matthew', 1],
      ['js-h', 'Joseph Smith—History', 1], ['a-of-f', 'Articles of Faith', 1],
    ],
  },
];

export const scripturePath = (vol, book, ch) => `/scriptures/${vol}/${book}/${ch}`;

// The Church doesn't publish the Samoan Bible online. For Old and New Testament
// chapters GSAL shows the English and links to O le Tusi Paia (SOV) on Bible.com.
export const BIBLE_VOLS = new Set(['ot', 'nt']);
const SOV = 2203; // Bible.com's id for O LE TUSI PAIA (SOV)
const USFM = {
  'gen': 'GEN', 'ex': 'EXO', 'lev': 'LEV', 'num': 'NUM', 'deut': 'DEU', 'josh': 'JOS', 'judg': 'JDG', 'ruth': 'RUT',
  '1-sam': '1SA', '2-sam': '2SA', '1-kgs': '1KI', '2-kgs': '2KI', '1-chr': '1CH', '2-chr': '2CH', 'ezra': 'EZR', 'neh': 'NEH',
  'esth': 'EST', 'job': 'JOB', 'ps': 'PSA', 'prov': 'PRO', 'eccl': 'ECC', 'song': 'SNG', 'isa': 'ISA', 'jer': 'JER',
  'lam': 'LAM', 'ezek': 'EZK', 'dan': 'DAN', 'hosea': 'HOS', 'joel': 'JOL', 'amos': 'AMO', 'obad': 'OBA', 'jonah': 'JON',
  'micah': 'MIC', 'nahum': 'NAM', 'hab': 'HAB', 'zeph': 'ZEP', 'hag': 'HAG', 'zech': 'ZEC', 'mal': 'MAL', 'matt': 'MAT',
  'mark': 'MRK', 'luke': 'LUK', 'john': 'JHN', 'acts': 'ACT', 'rom': 'ROM', '1-cor': '1CO', '2-cor': '2CO', 'gal': 'GAL',
  'eph': 'EPH', 'philip': 'PHP', 'col': 'COL', '1-thes': '1TH', '2-thes': '2TH', '1-tim': '1TI', '2-tim': '2TI', 'titus': 'TIT',
  'philem': 'PHM', 'heb': 'HEB', 'james': 'JAS', '1-pet': '1PE', '2-pet': '2PE', '1-jn': '1JN', '2-jn': '2JN', '3-jn': '3JN',
  'jude': 'JUD', 'rev': 'REV',
};
export const bibleComUrl = (book, ch) => `https://www.bible.com/bible/${SOV}/${USFM[book]}.${ch}.SOV`;
export const bibleUsfm = (book, ch) => `${USFM[book]}.${ch}`;

export const MAGAZINES = [
  { id: 'liahona', sm: 'Liahona', en: 'Liahona · Adults' },
  { id: 'for-the-strength-of-youth', sm: 'Mo Le Malosi o le Autalavou', en: 'For the Strength of Youth' },
  { id: 'friend', sm: 'Uo', en: 'Friend · Children' },
];
export const MAGAZINE_FIRST_YEAR = 2021; // the current global magazines began in 2021

export const MONTHS_SM = ['Ianuari', 'Fepuari', 'Mati', 'Aperila', 'Me', 'Iuni', 'Iulai', 'Aokuso', 'Setema', 'Oketopa', 'Novema', 'Tesema'];
export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Very common particles left out of quizzes and word lists.
export const STOPWORDS = new Set(('o le se ni ma i e na ua sa a ia ai mai atu ae ona ina foi lava te ou lea nei ane ifo pe po ' +
  'ina o’ ole ia’ la na’ ma’ i’ e’ ua’ lo latou oe a’u au').split(/\s+/));

export const PHRASES = {
  Greetings: [
    ['Talofa lava', 'Hello (warm, polite)'],
    ['Mālō', 'Hi / well done'],
    ['O ā mai oe?', 'How are you?'],
    ['Manuia, fa’afetai', 'Good, thank you'],
    ['Fa’afetai tele lava', 'Thank you very much'],
    ['Fa’amolemole', 'Please'],
    ['Ioe', 'Yes'],
    ['Leai', 'No'],
    ['Afio mai', 'Welcome (respectful)'],
    ['Tōfā soifua', 'Goodbye'],
    ['Ia manuia', 'Be blessed / good luck'],
  ],
  Conversation: [
    ['O ai lou igoa?', 'What is your name?'],
    ['O lo’u igoa o …', 'My name is …'],
    ['Fa’amalie atu', 'Sorry / excuse me'],
    ['Ou te le malamalama', 'I don’t understand'],
    ['Fa’amolemole toe fai mai', 'Please say it again'],
    ['Ou te alofa ia te oe', 'I love you'],
  ],
  'Gospel words': [
    ['Atua', 'God'], ['Tamā Fa’alelagi', 'Heavenly Father'], ['Iesu Keriso', 'Jesus Christ'],
    ['Fa’aola', 'Saviour'], ['Agaga Paia', 'Holy Ghost'], ['talalelei', 'gospel'],
    ['Ekalesia', 'Church'], ['perofeta', 'prophet'], ['tatalo', 'to pray; prayer'],
    ['fa’atuatua', 'faith'], ['salamō', 'repentance'], ['papatisoga', 'baptism'],
    ['feagaiga', 'covenant'], ['malumalu', 'temple'], ['fa’amanuiaga', 'blessing'],
    ['alofa', 'love'], ['Tusi Paia', 'Bible'], ['Tusi a Mamona', 'Book of Mormon'], ['Amene', 'Amen'],
  ],
  Family: [
    ['aiga', 'family'], ['tamā', 'father'], ['tinā', 'mother'], ['tama', 'boy; child (of a man)'],
    ['teine', 'girl'], ['tamaiti', 'children'], ['uso', 'sibling of the same sex'],
    ['tuafafine', 'sister (of a male)'], ['tuagane', 'brother (of a female)'],
  ],
  Numbers: [
    ['tasi', 'one'], ['lua', 'two'], ['tolu', 'three'], ['fā', 'four'], ['lima', 'five'],
    ['ono', 'six'], ['fitu', 'seven'], ['valu', 'eight'], ['iva', 'nine'], ['sefulu', 'ten'],
    ['luasefulu', 'twenty'], ['selau', 'one hundred'],
  ],
  Grammar: [
    ['o', 'marks the subject or topic'], ['le / se', 'the / a'], ['ni', 'some (plural of se)'],
    ['ma', 'and, with'], ['i', 'in, at, to'], ['ua', 'marks a completed change'],
    ['na / sa', 'past tense markers'], ['e / te', 'present or ongoing action'],
    ['a’u / oe / ia', 'I / you / he or she'], ['tatou / matou', 'we (including you) / we (not you)'],
    ['latou', 'they'], ['lo’u / lou / lona', 'my / your / his or her'],
  ],
};

export const SOUND_TIPS = [
  ['g', 'sounds like “ng” in sing — tagata is ta-nga-ta.'],
  ['’', 'the glottal stop (koma liliu) is a short catch in the voice, as in “uh-oh”.'],
  ['ā ē ī ō ū', 'a line over a vowel (fa’amamafa) makes it long.'],
  ['vowels', 'are pure and always said the same way: a as in “father”, e as in “bet”, i as in “machine”, o as in “or”, u as in “flute”.'],
];
