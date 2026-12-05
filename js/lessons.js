// Lessons adapted from the Peace Corps Samoan Language Handbook
// ("Gagana Samoa mo Pisikoa"), compiled by Auimatagi S. Kasiano, Peace Corps
// Western Samoa, 1991. Transcribed for GSAL from the scanned book (ERIC ED402740).
// Glottal stops are written ’ and long vowels with a macron (ā ē ī ō ū), as in the
// rest of GSAL. The book has no answer key: the answers below were written for GSAL.
// NEEDS CHECKING by a Samoan speaker before release (see `checked`).
//
// Lessons keep the handbook’s order, except its Lesson 30 (rude words), which is
// last and only shown when turned on in Settings (optional: 'rude'). `book` is the
// lesson’s number in the handbook.
//
// Phrase: [samoan, english, literal?, comment?]
// Exercise types:
//   match  – { prompt, pairs: [[sm, en], …] }                 pick the English for each
//   gap    – { prompt, items: [[before, answer, after, [wrong…]], …] }
//   order  – { prompt, lines: [sm…] }                          put the lines in order
//   words  – { prompt, items: [[en, sm], …] }                  give the Samoan
//   scramble – { prompt, items: [[jumbled, answer], …] }
//   reveal – { prompt, items: [[sm, en], …] }                  translate, then check

export const LESSONS_SOURCE = {
  title: 'Peace Corps Samoan Language Handbook (Gagana Samoa mo Pisikoa)',
  by: 'compiled by Auimatagi S. Kasiano, Peace Corps Western Samoa, 1991',
  note: 'Adapted for GSAL. The original book is in the public domain as a US Peace Corps publication.',
};

export const LESSONS = [
  {
    n: 1, book: 1, id: 'language', title: 'The Samoan language', sm: 'O le gagana Sāmoa',
    topic: 'Sounds and styles of Samoan',
    competencies: ['Know the three main styles of Samoan', 'Know the “t” and “k” ways of speaking', 'Say the vowels, long vowels and the glottal stop'],
    culture: [
      ['Three ways of speaking', 'Samoan is a Polynesian language, close to Tuvaluan and Tokelauan and more distantly related to Tongan, Hawaiian and Tahitian. There are three main kinds of Samoan. Everyday Samoan (gagana o aso uma) is the simplest form: learnt by children, taught in schools and used daily. Orator language (gagana fa’afailauga) is used by matai in their meetings and by orators in speeches, with its own words, proverbs and idioms. Polite language (gagana fa’aaloalo) shows respect to the person you are talking to or about. It is never used about yourself or your own things, and is used by younger people to adults, not the other way round.'],
      ['The “t” and the “k”', 'Samoan can also be spoken with “t” (tautala sa’o, “correct speech”) or with “k” (tautala sesē). The “t” is the original form. Most everyday speech now uses the “k” sounds: t is said as k, n as g, and r as l. Most educated Samoans see the “t” as the correct form, used when singing, writing, preaching, praying, broadcasting, teaching and speaking to foreigners, so you will learn the “t”. You’ll need to understand the “k” as well, which comes with hearing both.'],
      ['Letters from English', 'Samoan has five vowels and nine consonants of its own. When the language was first written down, k, r and h were added for words from English, such as Iesu Keriso (Jesus Christ) and kirikiti (cricket). Words with k, r or h are usually introduced words, ideas or goods.'],
    ],
    notes: [
      ['Vowels', 'There are five vowels: a e i o u. Each can be short or long, and with or without a glottal stop before it. Short: a as in “ah” (sau, lana, pea), e as in “eh” (lea, sae, foe), i as in “it” (sili, tai, ufi), o as in “ought” (fao, oso, moa), u as in “put” (salu, lua, susu). Long vowels (ā ē ī ō ū) are held longer: mamā, tele, pīpī, soso, susū.'],
      ['The glottal stop (’)', 'The ’ is a catch in the throat, like the break in “uh-oh”. It sharpens the start of the vowel after it, and never follows a consonant: pe’a, ma’a, fe’e, se’e, sa’o, ’oso, tu’u, po’u. It can come before a long vowel too: ma’ā, pe’ā, to’ē.'],
      ['Consonants', 'Samoan’s own consonants are f g l m n p s t v, with h, k and r in borrowed words. They sound much like English, but s and t are softer. The g is said like the “ng” in “sing”, never like the g in “goat”, which takes practice when it starts a word.'],
      ['Word order', 'The verb usually comes first: E alu Toma i Apia, “Tom is going to Apia”.'],
      ['Answering “don’t you…?”', 'Samoans answer a negative question the other way round from English. E te lē fia ’ai? (“Don’t you want to eat?”) is answered Ioe, ou te lē fia ’ai (“Yes, I don’t want to eat”).'],
      ['A former volunteer’s hints', 'Be patient: learning takes time. Listen as much as you can, and learn how things are said rather than always translating. Be willing to laugh at your own mistakes. Guess when you don’t know a word: you’ll be surprised how often you’re right. Practise with Samoan friends and children, and read the Bible and newspapers. (Emmor Nile, Peace Corps volunteer)'],
    ],
    sections: [
      { title: '“T” and “k” Samoan', phrases: [
        ['Tātou te nonofo i Amerika.', 'We live in America.', '', 'The “t” way of speaking'],
        ['Kākou ke gogofo i Amelika.', 'We live in America.', '', 'The same sentence in the “k” way'],
      ] },
      { title: 'Sounds that change the meaning', phrases: [
        ['vae', 'leg'],
        ['vai', 'water'],
        ['manava', 'stomach'],
        ['mānava', 'breath; to take a break'],
      ] },
      { title: 'Two useful sentences', phrases: [
        ['E alu Toma i Apia.', 'Tom is going to Apia.', 'goes Tom to Apia'],
        ['E te lē fia ’ai?', 'Don’t you want to eat?'],
        ['Ioe, ou te lē fia ’ai.', 'No, I don’t want to eat.', 'Yes, I don’t want to eat', 'Samoan agrees with the question'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match each word to its meaning', pairs: [['vae', 'leg'], ['vai', 'water'], ['manava', 'stomach'], ['mānava', 'breath']] },
      { type: 'gap', prompt: 'Which word completes the sentence?', items: [
        ['Ioe, ou te ', 'lē', ' fia ’ai.', ['lelei', 'alu']],
        ['E ', 'alu', ' Toma i Apia.', ['ai', 'sau']],
      ] },
    ],
  },
  {
    n: 2, book: 2, id: 'greetings', title: 'Meeting people briefly', sm: 'Fa’afeiloa’iga',
    situation: 'On the street or in the village', topic: 'Socialising',
    competencies: ['Greet and respond to greetings', 'Ask and say where you are going', 'Take leave'],
    sections: [
      { title: 'Greet and respond', phrases: [
        ['Tālofa', 'Hello', '', 'Used when first introduced to someone. Seldom heard otherwise.'],
        ['Tālofa lava', 'Hello', 'hello (emphasis)'],
        ['O ā mai ’oe?', 'How are you?', 'what from you (one person)', 'Seldom used as a greeting. Asked to find out how someone is, or to start a conversation. The word for “you” changes with how many people you’re talking to.'],
        ['Manuia lava, fa’afetai.', 'Fine, thank you.', 'fine (emphasis) thank you'],
        ['’Ae ā ’oe?', 'And you?', 'but what you'],
        ['Manuia fo’i, fa’afetai.', 'I’m fine too, thank you.', 'fine also thank you'],
        ['Mālō le soifua.', 'Good health (to you).', 'good the health', 'A common greeting, good for the first meeting of the day.'],
        ['Mālō fo’i le soifua.', 'Good health to you too.', 'good also the health', 'More formal and polite.'],
        ['Mālō', 'Hello', 'good', 'Very common.'],
        ['Mālō fo’i', 'Hello to you too', 'good too'],
      ] },
      { title: 'Ask where someone is going', phrases: [
        ['’A ’e alu i fea?', 'Where are you going?', 'you go to where', 'An informal greeting. It doesn’t need an exact answer.'],
        ['O fea ’ā e alu i ai?', 'Where are you going?', 'where you go to', 'Another way to ask.'],
        ['’A fa’apefea?', 'Where are you going?', 'how', 'Another way to ask.'],
        ['’O fea sa ’e iai?', 'Where have you been?'],
        ['O fai se fa’atau?', 'Are you shopping?'],
      ] },
      { title: 'Answers you’ll hear', phrases: [
        ['’Ou te alu i Apia.', 'I’m going to Apia.'],
        ['’Ou te alu i la’u fe’au.', 'I’m doing an errand.'],
        ['’Ou te alu i ’ila.', 'I’m going “there”.'],
        ['Sa’u fa’atau.', 'I was shopping.'],
      ] },
    ],
    culture: [
      ['Greetings', 'The first Samoan greeting palagi learn is “Tālofa… tālofa lava”, yet you will rarely hear it as an everyday greeting. It is used when people travel or come back from a trip, and when people are introduced for the first time. The most common greetings are “Mālō” and “Mālō le soifua”.'],
      ['Questions that don’t need an answer', 'Greetings like “’A ’e alu i fea?” (Where are you going?) or “O fai se fa’atau?” (Are you shopping?) don’t need an exact answer, much like “How are you?” in English. It’s normal to ask even when the answer is obvious, so don’t be surprised to be asked if you are shopping when your arms are full of cabbages. “O ā mai ’oe?” is usually not an opening greeting in Samoa: it is asked at the hospital, or if someone has been or looks sick. Greetings often carry a bit of humour too, calling someone difficult (faigatā) or important (tamaloa tele).'],
    ],
    notes: [
      ['E and te', '“E” marks the present tense. “Te” takes its place after a pronoun such as ’ou (I), for the present or the near future: ’Ou te alu i Apia, “I am going to Apia”. When the subject isn’t a pronoun it comes after the verb, with “E”: E alu Romani i Apia, “Romani is going to Apia”.'],
      ['Plural verbs', 'Some Samoan verbs have a plural form. “O” is the plural of alu (to go).'],
    ],
    practice: [
      { type: 'gap', prompt: 'Complete the conversation', items: [
        ['Tālofa ', 'lava', '.', ['fo’i', 'mai']],
        ['O ā ', 'mai', ' ’oe?', ['lava', 'le']],
        ['Manuia ', 'lava', ' fa’afetai.', ['mai', 'le']],
        ['', '’Ae', ' ā ’oe?', ['Mālō', 'O']],
        ['Manuia ', 'fo’i', ' fa’afetai.', ['mai', 'le']],
        ['Mālō le ', 'soifua', '.', ['alu', 'lava']],
      ] },
      { type: 'order', prompt: 'Put the conversation in order', lines: ['Tālofa.', 'Tālofa lava.', 'O ā mai ’oe?', 'Manuia lava, fa’afetai.', '’A ’e alu i fea?', '’Ou te alu i Apia.', 'Mālō le soifua.', 'Mālō fo’i le soifua.'] },
      { type: 'words', prompt: 'Give the Samoan for these words', items: [['who', 'ai'], ['you', '’oe'], ['from', 'mai'], ['go', 'alu'], ['fine', 'manuia'], ['also', 'fo’i'], ['thanks', 'fa’afetai']] },
      { type: 'scramble', prompt: 'Unscramble these words', items: [['taaffeai', 'fa’afetai'], ['nuamai', 'manuia'], ['iosufa', 'soifua'], ['foatlā', 'tālofa'], ['lāmō', 'mālō'], ['leile', 'lelei']] },
      { type: 'reveal', prompt: 'Say these in English, then check', items: [['O ā mai ’oe?', 'How are you?'], ['Manuia lava, fa’afetai.', 'Fine, thank you.'], ['’Ae ā ’oe?', 'And you?'], ['Mālō fo’i le soifua.', 'Good health to you too.']] },
    ],
  },
  {
    n: 3, book: 3, id: 'this-that', title: 'This and that', sm: 'O le ā lenei?',
    topic: 'Saying what things are (nominatives and demonstratives)',
    competencies: ['Say what something is', 'Say “this”, “that” and “that over there”', 'Ask what something is, and whether it is something'],
    sections: [
      { title: 'It’s a… / They’re…', phrases: [
        ['O le peni.', 'It’s a pen.'],
        ['O le faletupe.', 'It’s a bank.'],
        ['O le telefoni.', 'It’s a telephone.'],
        ['O peni.', 'They’re pens.', '', 'No “le” in the plural'],
        ['O faletupe.', 'They’re banks.'],
        ['O telefoni.', 'They’re telephones.'],
      ] },
      { title: 'This, that, that over there', phrases: [
        ['O le peni lenei.', 'This is the pen.'],
        ['O le faletupe lenā.', 'That’s the bank.'],
        ['O le telefoni lale.', 'That’s the telephone over there.', '', 'lale: far away'],
        ['O peni nei.', 'These are pens.'],
        ['O faletupe nā.', 'Those are banks.'],
        ['O telefoni lā.', 'Those are telephones over there.'],
      ] },
      { title: 'Asking', phrases: [
        ['O le ā lenei?', 'What’s this?'],
        ['O ā nei?', 'What are these?', '', 'No “le” in the plural'],
        ['O le ā lenā?', 'What’s that?'],
        ['O le ā lale?', 'What’s that over there?'],
        ['O se peni lenei?', 'Is this a pen?', '', 'se: a, any'],
        ['O se peni lenā?', 'Is that a pen?'],
        ['O se peni lale?', 'Is that a pen over there?'],
        ['O ni peni nei?', 'Are these pens?', '', 'ni: some (plural of se)'],
        ['O ni peni nā?', 'Are those pens?'],
        ['O ni peni lā?', 'Are those pens over there?'],
      ] },
      { title: 'Words', phrases: [
        ['eletise', 'electric, electricity'], ['tupe', 'money'], ['tupe mamā', 'profit'], ['totogi', 'wage'],
        ['faletupe', 'bank'], ['fuafuaga', 'plan'], ['telefoni', 'telephone'], ['mamafa', 'weight'],
        ['’afifi', 'package'], ['selu', 'comb'], ['laulau', 'table'], ['pepa', 'paper'], ['nofoa', 'chair'],
        ['ioe', 'yes'], ['leai', 'no'], ['lelei', 'good'], ['fa’amolemole', 'please'], ['fa’afetai', 'thank you'], ['tōfā', 'goodbye'],
      ] },
    ],
    notes: [
      ['Near, middle and far', 'Samoan has three distances. Lenei / nei: this, these (near me). Lenā / nā: that, those (near you). Lale / lā: that, those over there (far from us both). You’ll also hear lea used for “this” or “that” (and ia for “these”), which is how the 1991 handbook teaches it.'],
      ['le, se and ni', 'Le means “the” (one thing). Se means “a” or “any”, and is used in questions: O se peni lenei? Ni is the plural of se: O ni peni nei? With no word at all, “O peni” means “They’re pens”, and “O ā nei?” means “What are these?”.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match these to their English', pairs: [['O le peni lale.', 'That is a pen over there.'], ['O pepa nei.', 'These are papers.'], ['O le peni lenei.', 'This is a pen.'], ['O ni nofoa nā?', 'Are those chairs?'], ['O se nofoa lenei?', 'Is this a chair?'], ['Ioe, o nofoa nei.', 'Yes, these are chairs.']] },
      { type: 'gap', prompt: 'Which question gets this answer?', items: [
        ['O le selu lenei. → O le ', 'ā', ' lenei?', ['se', 'ni']],
        ['Ioe, o le peni lale. → O ', 'se', ' peni lale?', ['le', 'ni']],
        ['Ioe, o pepa lā. → O ', 'ni', ' pepa lā?', ['se', 'le']],
        ['O le laulau lenā. → O le ā ', 'lenā', '?', ['lenei', 'nei']],
        ['O pepa nei. → O ā ', 'nei', '?', ['lenei', 'lale']],
      ] },
    ],
  },
  {
    n: 4, book: 4, id: 'introductions', title: 'Introducing yourself', sm: 'Fa’ailoa oe',
    situation: 'With a new family or at a new job', topic: 'Socialising',
    competencies: ['Ask and say your name', 'Ask and say where you are from', 'Ask and say your age, whether you are married, and your job'],
    sections: [
      { title: 'Your name', phrases: [
        ['O ai lou igoa?', 'What is your name?', 'who your name', 'Igoa is the common word for name.'],
        ['O ai lou suafa?', 'What is your name?', 'who your name', 'Suafa is the respectful word. Children often ask it in English, as one of the first questions they learn.'],
        ['O lo’u igoa o Sefo.', 'My name is Sefo.', 'my name Sefo', 'Don’t use suafa about yourself: just give your name.'],
        ['O Sefo.', 'It’s Sefo.'],
      ] },
      { title: 'Where you’re from', phrases: [
        ['O fea e te sau ai?', 'Where do you come from?', 'where you come from'],
        ['’Ou te sau mai Amerika.', 'I come from America.', 'I come from America'],
        ['O Amerika.', 'It’s America.'],
      ] },
      { title: 'Age, marriage and work', phrases: [
        ['E fia ou tausaga?', 'How old are you?', 'how many your years', 'A common, acceptable question. Decide how you want to answer.'],
        ['E luasefulu o’u tausaga.', 'I’m twenty years old.', 'twenty my years'],
        ['Ua ’e fa’aipoipo?', 'Are you married?', 'you married', 'Often asked: work out an answer you’re comfortable with.'],
        ['Leai. / Ioe.', 'No. / Yes.'],
        ['’Aiseā?', 'Why (not)?'],
        ['Pau lava.', 'Just because.', '', 'An idiom'],
        ['O ai lou to’alua?', 'Who is your husband / wife?', 'who your spouse'],
        ['O Ana.', 'It’s Ana.'],
        ['O le ā lau galuega?', 'What’s your job?', 'what your job'],
        ['O le faiā’oga.', 'I’m a teacher.', 'the teacher'],
      ] },
      { title: 'Words', phrases: [
        ['O ai?', 'Who?'], ['O fea?', 'Where?'], ['E fia?', 'How many?'], ['O le ā?', 'What?'], ['’Aiseā?', 'Why?'],
        ['igoa', 'name'], ['suafa', 'name (respectful)'], ['tausaga', 'year'], ['galuega', 'job, work'], ['to’alua', 'husband, wife'],
        ['Niu Sila', 'New Zealand'], ['Ausetalia', 'Australia'], ['Fiti', 'Fiji'],
        ['faiā’oga', 'teacher'], ['fōma’i', 'doctor'], ['teine fōma’i', 'nurse'], ['inisinia', 'engineer, mechanic'], ['faifa’ato’aga', 'farmer'],
        ['fa’aipoipo', 'married, to marry'], ['mai', 'from'], ['lē', 'not'], ['alu', 'go'],
      ] },
    ],
    notes: [
      ['“My”: lo’u and la’u', 'Samoan has two ways to say my, your and so on. The o-forms (lo’u, lou) are for people and things close to you: your body, your relatives, your name. The a-forms (la’u, lau) are for other things: food, a car, a pen, your job. Lo’u tinā, “my mother”; la’u peni, “my pen”.'],
      ['When it matters', 'Using the wrong one sounds wrong but is usually understood. Sometimes it changes the meaning: la’u susu is “my milk”, but lo’u susu is “my breast”. There are many exceptions, so be patient if it’s confusing at first (it will be).'],
    ],
    practice: [
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['’Ou te ', 'sau', ' mai Amerika.', ['alu', 'fia']],
        ['O ai ', 'lou', ' igoa?', ['lau', 'lo’u']],
        ['O le ā ', 'lau', ' galuega?', ['lou', 'lo’u']],
        ['Ua ’e ', 'fa’aipoipo', '?', ['sau', 'alu']],
        ['O ', 'lo’u', ' igoa o Simi.', ['lau', 'lou']],
      ] },
      { type: 'match', prompt: 'Match the question to an answer', pairs: [['O fea e te sau ai?', '’Ou te sau mai Ausetalia.'], ['O le ā lau galuega?', 'O le fōma’i.'], ['O ai lou igoa?', 'O lo’u igoa o Sala.'], ['E fia ou tausaga?', 'E tolusefulu o’u tausaga.'], ['O ai lou to’alua?', 'O Ana.']] },
      { type: 'reveal', prompt: 'Say these in English, then check', items: [['Tālofa lava lau susuga.', 'Hello, sir / madam (respectful).'], ['O ai lou suafa?', 'What is your name? (respectful)'], ['O lo’u igoa o Sala.', 'My name is Sala.']] },
    ],
  },
  {
    n: 5, book: 5, id: 'small-talk', title: 'Making small talk', sm: 'Talanoaga',
    situation: 'At morning tea', topic: 'Socialising',
    competencies: ['Ask and say how someone is feeling', 'Talk about your host family', 'Ask and talk about what you did'],
    sections: [
      { title: 'How are you feeling?', phrases: [
        ['O ā mai ’oe?', 'How are you?'],
        ['Feoloolo lava.', 'So-so.', 'fair very'],
        ['Selau pasene!', 'Excellent!', '100 percent'],
        ['’Ae ā ’oe?', 'How about you?', 'but how you'],
        ['Mālosi, fa’afetai.', 'Well, thanks.', 'healthy thanks'],
        ['Fa’ama’ima’i.', 'Feeling sick.'],
      ] },
      { title: 'Your host family', phrases: [
        ['E ā lou ’āiga?', 'How’s your family?', 'is how your family'],
        ['Lelei lava.', 'Very good.'],
        ['Fa’alēlelei.', 'Not so good.'],
        ['E te fiafia i lou ’āiga?', 'Are you happy with your family?'],
        ['Ioe, ’ou te fiafia.', 'Yes, I’m happy.'],
        ['Leai, ’ou te lē fiafia.', 'No, I’m not happy.'],
        ['’Aiseā?', 'Why?'],
        ['E to’atele tagata.', 'There are many people.', '', 'to’a is used when counting people'],
        ['E to’aitiiti tagata.', 'There are few people.'],
        ['O ai le matai?', 'Who is the matai?', '', 'matai: the titled head of a family'],
        ['O Sefo.', 'It’s Sefo.'],
      ] },
      { title: 'What did you do?', phrases: [
        ['O ā au mea sa ’ai anapō?', 'What did you eat last night?', 'what your things ate last night'],
        ['O ’ulu ma le sapasui.', 'Breadfruit and chop suey.'],
        ['Mānaia le sapasui?', 'Was the chop suey nice?'],
        ['Ioe, mānaia tele.', 'Yes, very nice.'],
        ['Leai, ua ’o’ona tele.', 'No, it was too salty.'],
        ['O ā au mea sa fai ananafi?', 'What did you do yesterday?'],
        ['Sa ’ou faitautusi.', 'I read.'],
      ] },
      { title: 'Words', phrases: [
        ['feoloolo', 'so-so'], ['mālosi', 'well, strong'], ['fa’ama’ima’i', 'feeling sick'], ['fa’alētonu', 'not right'], ['fa’anoanoa', 'sad'], ['fiafia', 'happy'],
        ['anapō', 'last night'], ['ananafi', 'yesterday'], ['analeilā', 'earlier today'], ['anataeao', 'this morning'],
        ['ufi', 'yam'], ['ota', 'raw fish dish'], ['sapasui', 'chop suey'], ['’ulu', 'breadfruit'], ['supo', 'soup'], ['i’a', 'fish'], ['pīsupo', 'corned beef'],
        ['’ai', 'eat'], ['inu', 'drink'], ['faitautusi', 'read'], ['ta’alo', 'play'], ['siva', 'dance'], ['galue', 'work'],
        ['’o’ona', 'salty'], ['suamalie', 'sweet'], ['mānaia', 'nice'], ['tele', 'very, a lot'], ['leaga', 'bad'], ['lelei', 'good'],
      ] },
    ],
    notes: [
      ['E ā: how?', 'E ā asks “how?” about a thing, like fa’apefea: E ā le tifaga? or E fa’apefea le tifaga? (“How’s the movie?”). About doing something, only fa’apefea works: E fa’apefea ona fai le mea’ai? (“How do you cook the food?”).'],
      ['Lava', 'Lava has many meanings. Here it means “very”, and is often shortened to ’a in speech: E pisi lava, “very busy”.'],
      ['Counting people: to’a', 'To’a goes before numbers and words of amount when counting people, so you know people are meant: E to’atele lava, “lots of people”; E to’aluasefululima Pisikoa fou, “there are 25 new Peace Corps volunteers”.'],
    ],
    culture: [
      ['Questions show friendliness', 'Samoans show their friendliness by asking questions. Some may seem to have obvious answers and others may feel personal. Family and food are important, so be ready for questions about them. Use the Samoan you know to keep the conversation going: if someone asks about your family, say how many there are and name some of them. People will also want to know how you like Samoa, its culture and its food.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each word to its meaning', pairs: [['feoloolo', 'so-so'], ['lelei', 'good'], ['mānaia', 'nice'], ['to’atele', 'many people'], ['ananafi', 'yesterday']] },
      { type: 'match', prompt: 'Match the opposites', pairs: [['to’aitiiti', 'to’atele'], ['suamalie', '’o’ona'], ['fa’anoanoa', 'fiafia'], ['leaga', 'lelei']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['E ', 'to’atele', ' le ’āiga o Simi.', ['suamalie', 'ananafi']],
        ['’Ou te ', 'fiafia', ' i lo’u ’āiga.', ['’o’ona', 'tele']],
        ['Ua ', '’o’ona', ' tele le supo.', ['fiafia', 'to’atele']],
        ['O ā au mea sa ’ai ', 'anapō', '?', ['lelei', 'matai']],
      ] },
      { type: 'order', prompt: 'Put the conversation in order', lines: ['O ā mai ’oe?', 'Mālosi, fa’afetai. ’Ae ā ’oe?', 'Feoloolo lava.', 'E ā lou ’āiga?', 'Lelei lava. E to’atele tagata.'] },
    ],
  },
  {
    n: 6, book: 6, id: 'numbers', title: 'Counting', sm: 'Numera',
    topic: 'Numbers', competencies: ['Count from 1 to 100 and beyond', 'Ask how many things or people', 'Know the special ways Samoans count taro, fish and other gifts'],
    sections: [
      { title: 'One to ten', phrases: [
        ['tasi', 'one'], ['lua', 'two'], ['tolu', 'three'], ['fā', 'four'], ['lima', 'five'],
        ['ono', 'six'], ['fitu', 'seven'], ['valu', 'eight'], ['iva', 'nine'], ['sefulu', 'ten'],
      ] },
      { title: 'Bigger numbers', phrases: [
        ['sefulutasi', 'eleven'], ['sefululua', 'twelve'], ['sefululima', 'fifteen'], ['luasefulu', 'twenty'],
        ['fitusefulu iva', 'seventy-nine'], ['ivasefulu', 'ninety'], ['selau', 'a hundred'], ['selau ma le fitu', 'a hundred and seven'],
        ['lua selau', 'two hundred'], ['lua selau fāsefulu lima', 'two hundred and forty-five'], ['afe', 'a thousand'], ['miliona', 'a million'],
      ] },
      { title: 'How many?', phrases: [
        ['E fia tusi?', 'How many books?', 'how many books', 'E fia is used for things.'],
        ['E fitu.', 'There are seven.'],
        ['E to’afia tama?', 'How many boys?', 'how many boys', 'E to’afia is used for people.'],
        ['E to’alima.', 'There are five.'],
        ['E tasi le i’a.', 'There is one fish.'],
        ['E to’atele tagata.', 'There are many people.'],
        ['E tele pua’a.', 'There are many pigs.'],
      ] },
      { title: 'Counting people', phrases: [
        ['to’atasi', 'one (person)'], ['to’alua', 'two (people)'], ['to’atolu', 'three (people)'], ['to’asefulu', 'ten (people)'], ['to’aselau', 'a hundred (people)'], ['to’atele', 'many (people)'],
      ] },
      { title: 'Customary counting', phrases: [
        ['tasigamata', 'one taro'], ['limagamata', 'five taro'], ['matāgafulu', 'ten taro'],
        ['tasigalau', 'one (bundle of) fish'], ['lauagafulu', 'ten fish'],
        ['tasigatu’e', 'one crab or lobster'], ['tu’eagafulu', 'ten crabs or lobsters'],
        ['tasigaafi', 'one bundle of cooked fish'], ['afīagafulu', 'ten bundles of cooked fish'],
        ['ululima', 'fifty sleeping mats'], ['uluselau', 'a hundred sleeping mats'],
      ] },
    ],
    notes: [
      ['No “have” with numbers', 'A common mistake is to use iai (have) with numbers, as in “E iai tasi le i’a”. Samoan needs no verb: E tasi le i’a, “There is one fish”.'],
      ['E fia and E to’afia', 'Use E fia to ask how many things, and E to’afia for people. Answers follow the same pattern: E fitu (seven things), E to’alima (five people).'],
      ['Building numbers', 'Tens are made by putting a number before sefulu: luasefulu (20), fitusefulu (70). Ma le joins on smaller numbers after a hundred or thousand: selau ma le fitu (107).'],
    ],
    culture: [
      ['Special counting words', 'Samoa has special counting words for taro, cooked fish, crabs or lobsters, mats and people, and polite words for food. When a family is asked to bring “limagamata, limagaafi ma le vailolo” for guests or the pastor, it means five taro, five bundles of fish and a drinking coconut. At special occasions someone near the house calls out each family’s contribution in a loud voice. This public recognition is a way of saying thank you and of letting everyone know what was given.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each number', pairs: [['tolu', '3'], ['fitu', '7'], ['iva', '9'], ['fā', '4'], ['sefulu', '10'], ['ono', '6']] },
      { type: 'match', prompt: 'Match the numbers', pairs: [['selau ma le valu', '108'], ['lua selau limasefulu tasi', '251'], ['tolu selau onosefulu iva', '369'], ['afe ma le fitusefulu fā', '1074']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O le vaiaso e ', 'fitu', ' aso.', ['lima', 'sefulu']],
        ['E ', 'to’afia', ' tama?', ['fia', 'tele']],
        ['E ', 'fia', ' tusi?', ['to’afia', 'to’alima']],
      ] },
      { type: 'words', prompt: 'Give the Samoan', items: [['five taro', 'limagamata'], ['three people', 'to’atolu'], ['ten', 'sefulu'], ['a thousand', 'afe']] },
    ],
  },
  {
    n: 7, book: 7, id: 'time', title: 'Telling time', sm: 'Ua tā le fia?',
    topic: 'Telling time', competencies: ['Ask and say what time it is', 'Ask when something will happen', 'Know the traditional Samoan way of telling time'],
    sections: [
      { title: 'Ask the time', phrases: [
        ['Ua tā le fia?', 'What time is it?', 'has struck the how many'],
        ['O le ā lau taimi?', 'What time do you have?', 'what your time'],
        ['Ua tā se fia?', 'About what time is it?', 'has struck about how many'],
      ] },
      { title: 'Say the time', phrases: [
        ['Ua tā le sefulu.', 'It’s ten o’clock.'],
        ['Ua ’afa le lima.', 'It’s half past five.'],
        ['Ua kuata e te’a ai le lima.', 'It’s quarter past five.'],
        ['Ua toe lima minute i le ono.', 'It’s five minutes to six.'],
        ['Toeitiiti tā le iva.', 'It’s almost nine o’clock.'],
        ['Ua lima minute e te’a ai le fitu.', 'It’s five past seven.'],
        ['Ua toe kuata i le valu.', 'It’s quarter to eight.'],
      ] },
      { title: 'When is it?', phrases: [
        ['O le ā le taimi o le tī?', 'What time is the tea break?', 'what the time of the tea'],
        ['O le ā le taimi o le fono?', 'What time is the meeting?'],
      ] },
      { title: 'Words', phrases: [
        ['uati', 'watch, clock'], ['tā', 'strike'], ['sekone', 'second'], ['minute', 'minute'], ['taimi', 'time'],
        ['’afa', 'half'], ['kuata', 'quarter'], ['ua te’a ai', 'past'], ['ua toe', 'to, before'], ['toeitiiti', 'almost'],
        ['tu’ua', 'school breaks up'], ['mānava', 'finish work'], ['’āmata', 'begin, start'], ['ā’oga', 'school'],
      ] },
      { title: 'The Samoan clock', phrases: [
        ['oso le lā', 'sunrise'], ['tutonu le lā', 'noon'], ['goto le lā', 'sunset'],
        ['taeao', 'morning'], ['aoauli', 'afternoon'], ['afiafi', 'early evening'], ['pō', 'night'], ['vaveao', 'dawn'],
        ['Ua tuai le taimi.', 'The time is slow.'], ['Ua vave le taimi.', 'The time is quick.'],
      ] },
    ],
    notes: [
      ['Telling the time', 'Ua tā le… is “it has struck…”: Ua tā le sefulu, ten o’clock. ’Afa is half past, kuata a quarter. “e te’a ai” means past the hour, and “Ua toe … i le” means to the hour: Ua toe lima minute i le ono, five to six.'],
    ],
    culture: [
      ['Samoan time', 'Buses don’t run to the minute, and classes don’t dismiss themselves if the teacher is late. Watches came to Samoa only 100 to 150 years ago. Traditionally the time of day was told by the sun (oso le lā, sunrise; tutonu le lā, noon; goto le lā, sunset) and the night by the roosters, from moa vini vale around 11 pm to moa vini lauso’o at dawn.'],
      ['Time and village life', 'Other times are told by what happens in the village: crickets chirping (tagi ’alisi), lamps being lit, evening prayers (faigālotu) and the meal, talking, then spreading the mats for the night, by which time it’s nearly midnight (valuāpō). When the sun rises before six, people say “Ua tuai le taimi”, the clock is slow. In May and June, when the sun rises later, “Ua vave le taimi”, the time is quick, and people and buses tend to be late. You will hear a lot about “Samoan time”, and you will probably find a new depth of patience.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match the times', pairs: [['Ua tā le iva.', 'It’s nine o’clock.'], ['Ua ’afa le lima.', 'It’s half past five.'], ['Ua lima minute e te’a ai le fitu.', 'It’s five past seven.'], ['Ua toe kuata i le valu.', 'It’s quarter to eight.']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Ua ', 'tā', ' le fia?', ['toe', '’afa']],
        ['Ua ', '’afa', ' le fā.', ['tā', 'toe']],
        ['Ua toe lima minute ', 'i', ' le ono.', ['e', 'o']],
        ['O le ā le ', 'taimi', ' o le fono?', ['uati', 'tā']],
      ] },
      { type: 'match', prompt: 'Match the Samoan clock', pairs: [['oso le lā', 'sunrise'], ['tutonu le lā', 'noon'], ['goto le lā', 'sunset'], ['vaveao', 'dawn']] },
    ],
  },
  {
    n: 8, book: 8, id: 'shopping', title: 'At the shop or market', sm: 'I le faleoloa',
    situation: 'At the village shop or market', topic: 'Shopping',
    competencies: ['Ask for things and ask what they are', 'Ask prices and say if something is cheap or expensive', 'Buy everyday things'],
    sections: [
      { title: 'Ask for something', phrases: [
        ['O maua ni lole?', 'Do you have any lollies?', 'get some lollies'],
        ['E iai ni lole?', 'Have you any lollies?', 'have some lollies'],
        ['Aumai sa’u peni, fa’amolemole.', 'May I have a pen, please?', 'bring my pen please'],
        ['Aumai ni peni se lua.', 'May I have two pens?', 'bring some pens two'],
      ] },
      { title: 'What is it?', phrases: [
        ['O le ā le mea lea?', 'What is this thing?'],
        ['O ā mea ia?', 'What are these things?'],
        ['O le peni.', 'It’s a pen.'],
        ['Ioe, e luasefulu sene.', 'Yes, it’s twenty cents.'],
        ['Tele.', 'There are lots.'],
        ['Leai.', 'No.'],
        ['Ua ’uma.', 'We’ve run out.', 'finished'],
      ] },
      { title: 'How much?', phrases: [
        ['E fia le fusipī?', 'How much is the bundle of beans?'],
        ['O le ā le tau o le fusipī?', 'What is the price of the bundle of beans?'],
        ['E tālā luasefulu sene.', 'It’s a dollar twenty.'],
        ['E lua tālā le tau.', 'The price is two dollars.'],
        ['Lima tālā.', 'Five dollars.'],
        ['taugatā', 'expensive'], ['taugōfie', 'cheap'],
      ] },
      { title: 'At the shop', phrases: [
        ['faleoloa', 'shop'], ['’oloa', 'goods'], ['fa’atauoloa', 'shopkeeper'], ['tau', 'price'],
        ['suka', 'sugar'], ['araisa', 'rice'], ['māsima', 'salt'], ['falaoamata', 'flour'], ['pata', 'butter'],
        ['aniani', 'onion'], ['saimini', 'instant noodles'], ['pīsupo', 'corned beef'], ['fasi povi', 'beef'],
        ['faguinu', 'soft drink'], ['afitusi', 'matches'], ['fasimoli', 'soap'], ['pepa faleuila', 'toilet paper'],
        ['pulumu fulunifo', 'toothbrush'], ['mea tutu namu', 'mosquito coil'], ['lole', 'lollies'], ['api faitusi', 'writing pad'],
      ] },
      { title: 'At the market', phrases: [
        ['kāpisi', 'cabbage'], ['tamato', 'tomato'], ['maukeni', 'pumpkin'], ['kāroti', 'carrot'],
        ['moli', 'orange'], ['fala ’aina', 'pineapple'], ['mago', 'mango'], ['avoka', 'avocado'], ['ku’ava', 'guava'], ['esi', 'papaya'],
        ['fusi', 'bundle'], ['’ato', 'basket'], ['fa’aputuga', 'pile'], ['tāseni', 'dozen'], ['fagu', 'bottle'], ['pāuna', 'pound'],
        ['palusami', 'palusami (taro leaves in coconut cream)'], ['fa’iai fe’e', 'octopus in coconut cream'], ['ta’u talo', 'baked taro'],
      ] },
      { title: 'Verbs', phrases: [['mana’o', 'want'], ['maua', 'have, get'], ['fa’atau', 'buy'], ['aumai', 'bring (to me)'], ['iai', 'have, there is'], ['’uma', 'finished, run out']] },
    ],
    notes: [
      ['O maua / E iai', 'Both ask “Do you have…?”. Ni is “some”: E iai ni lole? “Are there any lollies?”.'],
      ['Aumai', 'Aumai means “bring (to me)”, and is the polite everyday way to ask for something, with fa’amolemole (please).'],
    ],
    culture: [
      ['Shopping in Samoa', 'Cloth is sold by the gafa, two yards, enough for a lavalava. A village shop will sell a single onion, a few cigarettes or a little piece of butter, while many Apia shops sell sugar, flour and salt in ready-made bags. At the market, food is sold by the pile (ta’u talo), the basket (’ato esi), the bag (pepa tamato), the bundle (fusipī), the bunch (’aufa’i) or the dozen (tāseni fuāmoa).'],
      ['Bargaining', 'Bargaining is not the custom, but buying often from the same seller has small rewards, like eggs when there are none or an extra mango. If something is expensive, a simple “Fa’afetai” is far better than saying “Taugatā tele”. Saturday morning is the big market day.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each word to its meaning', pairs: [['faleoloa', 'shop'], ['tau', 'price'], ['taugatā', 'expensive'], ['taugōfie', 'cheap'], ['mana’o', 'want'], ['afitusi', 'matches']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['E ', 'iai', ' ni lole?', ['fia', 'tau']],
        ['O le ā le ', 'tau', ' o le fusipī?', ['fia', 'mea']],
        ['Aumai ni peni se ', 'lua', '.', ['fia', 'mea']],
        ['E lua ', 'tālā', ' le tau.', ['sene', 'fusi']],
      ] },
      { type: 'reveal', prompt: 'Say these in English, then check', items: [['O le ā le mea lea?', 'What is this thing?'], ['Ua ’uma.', 'We’ve run out.'], ['E fia le fusipī?', 'How much is the bundle of beans?']] },
    ],
  },
  {
    n: 9, book: 9, id: 'needs', title: 'Meeting your needs', sm: 'O fea le faleuila?',
    situation: 'With a Samoan family', topic: 'Socialising',
    competencies: ['Ask where something is, and say where it is', 'Ask for things you need and say what you want', 'Excuse yourself, and ask people to repeat or slow down'],
    sections: [
      { title: 'Where is it?', phrases: [
        ['O fea le peni, fa’amolemole?', 'Where’s the pen, please?'],
        ['O fea le faleuila, fa’amolemole?', 'Where’s the toilet, please?'],
        ['O lā e i tua o le fale.', 'It’s at the back of the house.'],
        ['O lā e i luga o le laulau.', 'It’s on the table.'],
      ] },
      { title: 'Ask for what you need', phrases: [
        ['E iai se peni, fa’amolemole?', 'Is there a pen, please?'],
        ['Fa’amolemole, aumai se peni.', 'Please bring me a pen.'],
        ['Ou te fia alu i Savai’i.', 'I want to go to Savai’i.'],
        ['Ua ou fia moe.', 'I’m sleepy.', 'I want to sleep'],
        ['Ua ou fia inu.', 'I’m thirsty.', 'I want to drink'],
      ] },
      { title: 'Excuse yourself', phrases: [
        ['Fa’amolemole, ou te fia alu i Apia.', 'Please, I’d like to go to Apia.'],
        ['Malie lou loto.', 'Excuse me, please.', 'pleased your will'],
        ['Ou te alu i le māketi.', 'I’m going to the market.'],
        ['Tautala tū atu.', 'Excuse me for talking while standing.', '', 'Said when you must speak from outside or standing up.'],
      ] },
      { title: 'Learning the language', phrases: [
        ['O le ā le fa’asāmoa o le “chair”?', 'What’s the Samoan for “chair”?'],
        ['O le ā le fa’apālagi o le fasimoli?', 'What’s the English for fasimoli?'],
        ['Toe fai, fa’amolemole.', 'Say it again, please.'],
        ['Fa’agesegese, fa’amolemole.', 'Slowly, please.'],
        ['Ou te lē mālamalama.', 'I don’t understand.'],
      ] },
      { title: 'Words', phrases: [
        ['faleuila', 'toilet'], ['faletā’ele', 'bathroom'], ['paipa', 'tap'], ['vaitā’ele', 'bathing pool'], ['potumoe', 'bedroom'],
        ['mōlī uila', 'torch'], ['solotā’ele', 'towel'], ['fasimoli', 'soap'], ['fa’amalu', 'umbrella'], ['ipu vai', 'cup of water'], ['’ie lavalava', 'lavalava'],
        ['i tua', 'behind'], ['i luma', 'in front'], ['i totonu', 'inside'], ['i fafo', 'outside'], ['i luga', 'on, on top'], ['i lalo', 'under'],
        ['moe', 'sleep'], ['inu', 'drink'], ['mālōlō', 'rest'], ['tautala', 'speak'], ['mālamalama', 'understand'],
      ] },
    ],
    notes: [
      ['O lā e…: saying where', 'O lā e… says where something is. Lā points back to the thing being talked about: O Apulu lā e i Apia, “Apulu is in Apia”.'],
      ['Fia: want to', 'Fia is a helping verb and is always followed by a verb: Ou te fia inu coke, “I want to drink a coke”. Without a noun, Ua ou fia inu means “I’m thirsty”. Don’t say “Ou te fia coke”, which means “I want to be a coke”: use mana’o instead, or add inu.'],
    ],
    culture: [
      ['In a Samoan fale', 'The front of a fale is the talaluma, the back the talatua and the ends the tala. Matai, ministers and guests come in at the front; others come in from the back. High chiefs sit at the tala. Once your family is used to you, it may be fine for you to come in from the back.'],
      ['Fale manners', 'Always sit down properly before you talk. To give someone a message, sit cross-legged in the doorway or ask them to come out: it isn’t polite to stand and talk. If you must talk from outside, say “Tautala tū atu”. If the person is at the back, walk around the fale to them: never walk through a fale, even if you’re invited to.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each phrase to its meaning', pairs: [['Ou te lē mālamalama.', 'I don’t understand.'], ['Fa’agesegese, fa’amolemole.', 'Slowly, please.'], ['Toe fai, fa’amolemole.', 'Say it again, please.'], ['Malie lou loto.', 'Excuse me, please.']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O ', 'fea', ' le faleuila, fa’amolemole?', ['ai', 'le ā']],
        ['O lā e i ', 'tua', ' o le fale.', ['fea', 'fia']],
        ['Ou te ', 'fia', ' alu i Savai’i.', ['fea', 'lē']],
        ['O le ā le ', 'fa’asāmoa', ' o le “chair”?', ['fa’apālagi', 'faleuila']],
      ] },
      { type: 'words', prompt: 'Give the Samoan', items: [['toilet', 'faleuila'], ['soap', 'fasimoli'], ['towel', 'solotā’ele'], ['umbrella', 'fa’amalu'], ['inside', 'i totonu']] },
    ],
  },
  {
    n: 10, book: 10, id: 'where', title: 'Where things are', sm: 'O fea?',
    topic: 'Locative words', competencies: ['Say where things and people are', 'Ask “where?” and “who?”', 'Ask how many people are somewhere'],
    sections: [
      { title: 'Saying where', phrases: [
        ['O le peni lā e i totonu o le pusa.', 'The pen is inside the box.'],
        ['O le tusi siaki lā e i luga o le pusa.', 'The cheque book is on the box.'],
        ['O le tupe lā e i lalo o le kāpoti.', 'The money is under the cupboard.'],
        ['O le ta’avale lā e i fafo.', 'The car is outside.'],
      ] },
      { title: 'Where?', phrases: [
        ['O fea le peni?', 'Where is the pen?'],
        ['O lā e i tafatafa o le pusa.', 'It’s beside the box.'],
        ['O fea le pule?', 'Where is the boss?'],
        ['O lā e i totonu.', 'He’s inside.'],
        ['O lā e i fafo.', 'He’s outside.'],
      ] },
      { title: 'Who? How many?', phrases: [
        ['O ai lā e i fafo?', 'Who is outside?'],
        ['O Silao lā e i fafo.', 'Silao is outside.'],
        ['O ai lā e i lalo?', 'Who is downstairs?'],
        ['O le ’aveta’avale lā e i lalo.', 'The driver is downstairs.'],
        ['E to’afia lā e i totonu?', 'How many people are inside?'],
        ['E to’atele lā e i totonu.', 'There are lots of people inside.'],
        ['E to’atasi lā e i totonu.', 'There is one person inside.'],
      ] },
      { title: 'Words', phrases: [
        ['i totonu', 'inside'], ['i fafo', 'outside'], ['i luga', 'on, above'], ['i lalo', 'under, below'], ['i tafatafa', 'beside'],
        ['i tua', 'behind'], ['i luma', 'in front'], ['i le vā', 'between'], ['kāpoti', 'cupboard'], ['’aveta’avale', 'driver'], ['pule', 'boss'],
      ] },
    ],
    notes: [['Place words', 'These words follow i (“at, in, on”) and are joined to the thing with o: i luga o le pusa, “on top of the box”; i lalo o le kāpoti, “under the cupboard”.']],
    practice: [
      { type: 'match', prompt: 'Match each word to its meaning', pairs: [['i totonu', 'inside'], ['i fafo', 'outside'], ['i luga', 'on top'], ['i lalo', 'under'], ['i tafatafa', 'beside'], ['i tua', 'behind'], ['i luma', 'in front']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O le peni lā e i ', 'totonu', ' o le pusa. (inside)', ['fafo', 'luga']],
        ['O le tupe lā e i ', 'lalo', ' o le kāpoti. (under)', ['luga', 'tua']],
        ['O ', 'ai', ' lā e i fafo? (who)', ['fea', 'fia']],
        ['E ', 'to’afia', ' lā e i totonu? (how many people)', ['fia', 'to’atele']],
      ] },
    ],
  },
  {
    n: 11, book: 11, id: 'commands', title: 'Giving commands', sm: 'Fa’atonuga',
    topic: 'Commands', competencies: ['Give and follow simple commands', 'Tell someone not to do something', 'Give simple warnings, and pass on what someone said'],
    sections: [
      { title: 'Simple commands', phrases: [
        ['Savali i fafo.', 'Walk outside.'],
        ['Tapuni le faitoto’a.', 'Close the door.'],
        ['Tusi lou igoa i le laupapa.', 'Write your name on the board.'],
        ['’Ave le tusi iā Silao.', 'Take the book to Silao.'],
        ['Tu’u le ’ato i luga o le laulau.', 'Put the bag on the table.'],
      ] },
      { title: 'Don’t!', phrases: [
        ['’Aua le pepelo.', 'Don’t lie.'],
        ['Tāofi le pisa.', 'Stop making noise.'],
        ['Tu’u le paluvale.', 'Stop swearing.'],
        ['Sōia le ta’alo.', 'Don’t play.', '', '’Aua, sōia, tu’u and tāofi all mean “don’t / stop” here.'],
        ['Sōia le tomumu.', 'Stop complaining.'],
        ['Tu’u pea a’u.', 'Leave me alone.'],
      ] },
      { title: 'Warnings', phrases: [
        ['Va’ai ’oe pa’ū!', 'Watch out, you’ll fall!'],
        ['Fa’aeteete i le ’auala.', 'Be careful on the road.'],
        ['Va’ai ’oe lavea i le ta’avale!', 'Watch out or the car will hit you!'],
        ['Va’ai ’oe se’e!', 'Watch out, you’ll slip!'],
      ] },
      { title: 'What did they say?', phrases: [
        ['Na fai mai e ā le faiā’oga?', 'What did the teacher say?'],
        ['O le ā lana tala?', 'What did he / she say?'],
        ['Na fai mai le faiā’oga e tapuni le faitoto’a.', 'The teacher said to close the door.'],
      ] },
      { title: 'Words', phrases: [
        ['savali', 'walk'], ['’ave', 'take'], ['tusi', 'write'], ['tapuni', 'close'], ['tu’u', 'put; stop'], ['aumai', 'bring'],
        ['’aua', 'don’t'], ['sōia', 'stop, don’t'], ['tāofi', 'stop'], ['tope', 'hurry'], ['va’ai', 'look, watch out'],
        ['pepelo', 'lie'], ['gaoi', 'steal'], ['paluvale', 'swear'], ['pisa', 'noise'], ['ta’alo', 'play'], ['fa’aeteete', 'be careful'],
      ] },
    ],
    notes: [['Commands', 'A command is just the verb, with no tense marker: Savali! “Walk!”. For “don’t”, put ’aua, sōia, tu’u or tāofi before le and the action: ’Aua le pepelo, “Don’t lie”.']],
    practice: [
      { type: 'match', prompt: 'Match the commands', pairs: [['Tāofi le pasi.', 'Stop the bus.'], ['Fa’aeteete iā te ia.', 'Watch out for him.'], ['Tu’u pea a’u.', 'Leave me alone.'], ['Sōia le tomumu.', 'Stop complaining.'], ['Va’ai ’oe se’e.', 'Watch out, you’ll slip.']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['', 'Tapuni', ' le faitoto’a. (close)', ['Tusi', '’Ave']],
        ['', '’Aua', ' le pepelo. (don’t)', ['Savali', 'Va’ai']],
        ['', 'Fa’aeteete', ' i le ’auala. (be careful)', ['Tāofi', 'Tusi']],
        ['', 'Tusi', ' lou igoa i le laupapa. (write)', ['Tapuni', 'Tu’u']],
      ] },
    ],
  },
  {
    n: 12, book: 12, id: 'tenses', title: 'Tenses', sm: 'Taimi o veape',
    topic: 'Tenses', competencies: ['Use the tense markers with and without pronouns', 'Ask questions with them', 'Answer yes and no'],
    sections: [
      { title: 'With a name', phrases: [
        ['O le ’ā savali Sione.', 'Sione will walk.'],
        ['Ua savali Sione.', 'Sione has started walking / has walked.'],
        ['O lo’o savali Sione.', 'Sione is walking (still).'],
        ['Sa savali Sione.', 'Sione walked.'],
        ['E savali Sione.', 'Sione walks.'],
      ] },
      { title: 'Questions and answers', phrases: [
        ['’Ā savali Sione?', 'Will Sione walk?'],
        ['Ioe, o le ’ā savali Sione.', 'Yes, Sione will walk.'],
        ['Leai, o le ’ā lē savali Sione.', 'No, Sione won’t walk.'],
        ['Ua savali Sione?', 'Is Sione walking now?'],
        ['Leai, e le’i savali Sione.', 'No, Sione isn’t walking / didn’t walk.'],
        ['Leai, e lē’o savali Sione.', 'No, Sione isn’t walking.'],
        ['Sa savali Sione?', 'Did Sione walk?'],
        ['E savali Sione?', 'Does Sione walk?'],
        ['Leai, e lē savali Sione.', 'No, Sione doesn’t walk.'],
      ] },
      { title: 'With I and you', phrases: [
        ['O le ’ā ’ou savali.', 'I will walk.'],
        ['Ua ’e savali?', 'Have you walked? / Are you walking?'],
        ['Ioe, ua ’ou savali.', 'Yes, I’m walking now.'],
        ['Leai, ou te le’i savali.', 'No, I haven’t walked.'],
        ['O lo’o o’u savali.', 'I am still walking.'],
        ['Sa ’e savali?', 'Did you walk?'],
        ['Ioe, sa ’ou savali.', 'Yes, I walked.'],
        ['E te savali?', 'Do you walk?'],
        ['Leai, ou te lē savali.', 'No, I don’t walk.'],
      ] },
      { title: 'Verbs with a plural', phrases: [
        ['alu / ō', 'go'], ['sau / ōmai', 'come'], ['pese / pepese', 'sing'], ['siva / sisiva', 'dance'], ['ta’alo / ta’a’alo', 'play'],
        ['moe / momoe', 'sleep'], ['’a’au / fe’ausi', 'swim'], ['fāgota / fāgogota', 'fish'], ['galue / galulue', 'work'],
      ] },
      { title: 'Pronouns after tense markers', phrases: [
        ['’ou', 'I'], ['’e', 'you (one)'], ['na', 'he, she'], ['tā', 'we two (you and I)'], ['mā', 'we two (not you)'], ['lua', 'you two'],
        ['lā', 'they two'], ['tātou', 'we all (with you)'], ['mātou', 'we all (not you)'], ['tou', 'you all'], ['lātou', 'they all'],
      ] },
    ],
    notes: [
      ['The tense markers', 'O le ’ā: future. Ua: has just happened or has started. O lo’o: still happening. Sa (and na): past. E: usually, generally.'],
      ['Saying no', 'Lē goes after the marker for “not”: o le ’ā lē savali (won’t walk), e lē savali (doesn’t walk). E le’i is “hasn’t / didn’t”, and e lē’o is “isn’t (now)”.'],
      ['Plural verbs', 'Many verbs change when more than one person does the action: e ō lātou (they go), e pepese (they sing).'],
    ],
    practice: [
      { type: 'match', prompt: 'Match the sentences', pairs: [['O le ’ā savali Sione.', 'Sione will walk.'], ['O lo’o savali Sione.', 'Sione is still walking.'], ['Sa savali Sione.', 'Sione walked.'], ['E savali Sione.', 'Sione walks.']] },
      { type: 'match', prompt: 'Match the questions', pairs: [['Na ’e sau anafea i Sāmoa?', 'When did you come to Samoa?'], ['Ua vela le mea’ai?', 'Is the food cooked?'], ['O ā au mea sa fai?', 'What did you do?'], ['Ua alu Sina?', 'Has Sina gone?']] },
      { type: 'gap', prompt: 'Choose the plural verb', items: [
        ['E ', 'ō', ' lātou i Apia. (go)', ['alu', 'sau']],
        ['Sa ', 'pepese', ' tamaiti. (sing)', ['pese', 'siva']],
        ['O lo’o ', 'momoe', ' lātou. (sleep)', ['moe', 'galue']],
      ] },
    ],
  },
  {
    n: 13, book: 13, id: 'road', title: 'Chatting on the road', sm: 'Talanoaga i le ala',
    situation: 'On the road in the village', topic: 'Socialising',
    competencies: ['Greet and ask where someone has been', 'Say where you’re going and when you’ll be back', 'Take leave and wish others well'],
    sections: [
      { title: 'Where have you been?', phrases: [
        ['Mālō.', 'Hi.'], ['Mālō fo’i.', 'Hi to you too.'],
        ['O fea sa ’e i ai?', 'Where have you been?'],
        ['Sa ’ou alu i le faleoloa.', 'I went to the shop.'],
        ['Sa ’ou fa’atau.', 'I was shopping.'],
        ['Sa ’e fa’atau?', 'Did you go shopping?'],
      ] },
      { title: 'Where are you going?', phrases: [
        ['’Ā ’e alu i fea?', 'Where are you going?'],
        ['’Ā fa’apēfea?', 'Where are you going?', 'how'],
        ['’Ā ’e alu?', 'Are you going now?'],
        ['’Ou te alu i le faleoloa.', 'I’m going to the shop.'],
        ['’Ou te alu atu i ’ō.', 'I’m going over there.'],
        ['’Ou te alu atu i la’u fe’au.', 'I’m going on an errand.'],
      ] },
      { title: 'Coming back', phrases: [
        ['O le ā le taimi ’e te sau ai?', 'What time are you coming back?'],
        ['E te vave sau?', 'Will you be back soon?'],
        ['O le fā.', 'About four.'],
      ] },
      { title: 'Saying goodbye', phrases: [
        ['’Ia, so’u alu.', 'Well, I’m off now.'],
        ['’Ia, ua lelei, alu loa.', 'OK, fine, go then.'],
        ['’Ia, alu loa.', 'OK, go then.'],
        ['Manuia le aso.', 'Have a good day.'],
        ['Manuia fo’i le aso.', 'You too.', 'fine also the day'],
      ] },
      { title: 'Places and things to do', phrases: [
        ['ma’umaga', 'plantation'], ['fe’au', 'errand'], ['falema’i', 'hospital'], ['ā’oga', 'school'], ['lotu', 'church, service'],
        ['galuega', 'work'], ['fono', 'meeting'], ['māketi', 'market'], ['lakapī', 'rugby'], ['voli', 'volleyball'], ['ta’aloga', 'sports'],
        ['tā’ele', 'shower, bathe'], ['tamo’e', 'run'], ['tāmea', 'do the laundry'], ['i ’ō', 'over there'], ['i ’ī', 'here'],
      ] },
    ],
    notes: [
      ['Fea: where', 'Fea can start a question (O fea…?) or end it (…i fea?): ’Ā ’e alu i fea? and O fea e te alu i ai? both mean “Where are you going?”.'],
      ['Sa’u and so’u', 'In speech, sa ’ou (past + I) runs together as sa’u, and se’i o’u as so’u.'],
      ['Atu and mai', 'Atu shows movement away from the speaker, towards the listener: Ou te alu atu, “I’m coming to you”. Mai shows movement towards the speaker: Sau mai, “Come here”; Faitau mai, “Read it to me”.'],
      ['Ai', 'Ai refers back to something already mentioned. It comes straight after the verb in questions starting with a question word: O fea e te alu i ai? ’Aiseā na ’e sau ai?'],
    ],
    practice: [
      { type: 'order', prompt: 'Put the conversation in order', lines: ['Mālō.', 'Mālō fo’i.', 'O fea sa ’e i ai?', 'Sa ’ou alu i le faleoloa.', '’Ā ’e alu i fea?', '’Ou te alu i la’u fe’au.', 'Manuia le aso.', 'Manuia fo’i le aso.'] },
      { type: 'match', prompt: 'Match each place', pairs: [['ma’umaga', 'plantation'], ['falema’i', 'hospital'], ['fe’au', 'errand'], ['māketi', 'market'], ['lotu', 'church service']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O fea sa ’e i ', 'ai', '?', ['fea', 'atu']],
        ['’Ā ’e alu i ', 'fea', '?', ['ai', 'mai']],
        ['Manuia ', 'le', ' aso.', ['fo’i', 'i']],
      ] },
    ],
  },
  {
    n: 14, book: 14, id: 'family', title: 'Talking about your family', sm: 'O lou ’āiga',
    situation: 'Talking with others', topic: 'Socialising',
    competencies: ['Ask about someone’s family', 'Talk about your own family', 'Know the words for brothers, sisters and other relatives'],
    sections: [
      { title: 'Your parents', phrases: [
        ['O ai fo’i lou igoa?', 'What’s your name again?'],
        ['O soifua ou mātua?', 'Are your parents alive?', '', 'Soifua is the polite word for alive.'],
        ['Ioe.', 'Yes.'],
        ['Leai, ua oti lo’u tamā.', 'No, my father has died.'],
        ['Leai, ua feoti uma.', 'No, they have both died.'],
        ['O ai le igoa o lou tinā?', 'What is your mother’s name?'],
      ] },
      { title: 'Brothers and sisters', phrases: [
        ['E to’afia ou uso?', 'How many brothers / sisters do you have?', '', 'Uso: a brother of a boy, or a sister of a girl.'],
        ['E to’atasi.', 'I have one.'],
        ['E to’alua o’u tuagane, to’atasi lo’u uso.', 'I have two brothers and a sister.', '', 'Said by a woman: tuagane is a woman’s brother.'],
        ['E lēai so’u tuagane.', 'I don’t have any brothers.'],
        ['O ai le ulumatua?', 'Who is the eldest?'],
        ['O ai le ui’i?', 'Who is the youngest?'],
        ['O Toma.', 'It’s Toma.'],
      ] },
      { title: 'Your children', phrases: [
        ['E to’afia lau fānau?', 'How many children do you have?'],
        ['E to’atolu la’u fānau.', 'I have three children.'],
        ['E to’afia tama?', 'How many boys?'],
        ['E to’atasi le tama.', 'One boy.'],
        ['E to’alua teine.', 'Two girls.'],
      ] },
      { title: 'Who’s who', phrases: [
        ['O ai le tamā o le ’āiga?', 'Who is the father of the family?'],
        ['O Pili le uso o Siaki.', 'Pili is Siaki’s brother.'],
        ['O Sina le āvā a Siaki.', 'Sina is Siaki’s wife.'],
        ['O lo’u tamā o Ioane.', 'My father is Ioane.'],
        ['O o’u tuafāfine o Kathy ma Joan.', 'Kathy and Joan are my sisters.', '', 'Said by a man: tuafafine is a man’s sister.'],
        ['O ia o lo’u tinā.', 'She is my mother.'],
        ['O ai le matai o le ’āiga?', 'Who is the matai of the family?'],
      ] },
      { title: 'Family words', phrases: [
        ['’āiga', 'family'], ['tamā', 'father'], ['tinā', 'mother'], ['mātua', 'parents'], ['fānau', 'children (of a family)'],
        ['uso', 'brother of a boy; sister of a girl'], ['tuagane', 'brother of a girl'], ['tuafafine', 'sister of a boy'],
        ['atali’i', 'son (of a father)'], ['afafine', 'daughter (of a father)'], ['tama tama', 'son (of a mother)'], ['tama teine', 'daughter (of a mother)'],
        ['ulumatua', 'eldest'], ['ui’i', 'youngest'], ['tama', 'boy'], ['teine', 'girl'], ['tamaitiiti', 'child'],
        ['āvā', 'wife'], ['tane', 'husband'], ['to’alua', 'spouse'], ['ulugāli’i', 'married couple'],
        ['toea’ina', 'old man'], ['lo’omatua', 'old woman'], ['ola', 'alive'], ['oti / feoti', 'dead (one / more)'],
      ] },
    ],
    notes: [
      ['Brothers and sisters', 'Samoan names siblings by who is speaking. Uso is a brother of a boy or a sister of a girl. A girl calls her brother tuagane; a boy calls his sister tuafafine.'],
      ['O', 'O often starts a sentence. It can mark the topic (O Sina lo’u igoa, “My name is Sina”) or stand for “is / are” where there’s no verb (O soifua ou mātua? “Are your parents alive?”).'],
      ['Lou, lo’u, ou, o’u', 'Lou (your) and lo’u (my) are for one thing or person; ou and o’u for more than one: E to’atasi lo’u uso, “I have one brother”; E to’alua o’u uso, “I have two”.'],
      ['O lo’o', 'O lo’o is “-ing”, an action going on now: O lo’o moe Sefo, “Sefo is sleeping”. In a question drop lo’o: O moe Sefo? “Is Sefo asleep?”.'],
    ],
    culture: [
      ['The matai system', 'Samoan society is built on the matai system and the ’āiga, which includes the extended family, their spouses and children, and anyone “adopted” in. The matai heads the family, controls its land and looks after its members, who serve the matai (tautua) by cooking and growing crops. Villages are largely governed by their council of chiefs (ali’i) and orators (tulāfale).'],
      ['Service is the way to leadership', 'Families have a strong say in who becomes matai. Samoans say “O le ala i le pule le tautua”: service is the way to authority. Often the one who has served the matai faithfully takes the title, decided by consensus and marked by a feast, the saofa’i.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each word to its meaning', pairs: [['tamā', 'father'], ['tinā', 'mother'], ['mātua', 'parents'], ['fānau', 'children'], ['ulumatua', 'eldest'], ['ui’i', 'youngest']] },
      { type: 'match', prompt: 'Who are they?', pairs: [['uso', 'brother of a boy / sister of a girl'], ['tuagane', 'brother of a girl'], ['tuafafine', 'sister of a boy'], ['āvā', 'wife']] },
      { type: 'order', prompt: 'Put the conversation in order', lines: ['Mālō.', 'Mālō fo’i.', 'O ai fo’i lou igoa?', 'O Sina.', 'O soifua ou mātua?', 'Ioe.', 'O ai le igoa o lou tamā?', 'O Sefo.'] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['E ', 'to’afia', ' ou uso?', ['fia', 'to’atasi']],
        ['E to’alua ', 'o’u', ' tuagane.', ['lo’u', 'lou']],
        ['O ai le igoa o ', 'lou', ' tamā?', ['ou', 'o’u']],
      ] },
    ],
  },
  {
    n: 15, book: 15, id: 'job', title: 'Talking about your work', sm: 'O lau galuega',
    situation: 'With your family', topic: 'Socialising',
    competencies: ['Ask and say when someone arrived', 'Say why you came to Samoa and what your work is', 'Answer questions about your stay'],
    sections: [
      { title: 'When did you come?', phrases: [
        ['Na ’e sau anafea i Sāmoa?', 'When did you come to Samoa?'],
        ['Na ’ou sau i le aso 1 o Tēsema.', 'I came on the 1st of December.'],
      ] },
      { title: 'Why did you come?', phrases: [
        ['’Aiseā ua ’e sau ai i Sāmoa?', 'Why did you come to Samoa?'],
        ['O a’u o le Pisikoa.', 'I am a Peace Corps volunteer.'],
        ['E faigaluega / fesoasoani i Sāmoa.', 'To work / help in Samoa.'],
      ] },
      { title: 'Work and your stay', phrases: [
        ['O fea e te faigaluega ai?', 'Where do you work?'],
        ['Ou te faiā’oga.', 'I teach.'],
        ['E fia tausaga e te nofo ai i Sāmoa?', 'How many years will you stay in Samoa?'],
        ['E lua.', 'Two.'],
        ['E te fiafia i Sāmoa?', 'Do you like Samoa?'],
        ['Ioe.', 'Yes.'],
      ] },
      { title: 'Months', phrases: [
        ['Ianuari', 'January'], ['Fepuari', 'February'], ['Mati', 'March'], ['Aperila', 'April'], ['Mē', 'May'], ['Iuni', 'June'],
        ['Iulai', 'July'], ['Aokuso', 'August'], ['Sētema', 'September'], ['Oketopa', 'October'], ['Nōvema', 'November'], ['Tēsema', 'December'],
      ] },
      { title: 'Words', phrases: [
        ['anafea', 'when (past)'], ['āfea', 'when (future)'], ['’aiseā', 'why'], ['o fea', 'where'],
        ['faiā’oga', 'teacher; to teach'], ['galue / faigaluega', 'to work'], ['nofo', 'stay, live'], ['fesoasoani', 'help'], ['’inei', 'here'],
      ] },
    ],
    notes: [
      ['Anafea and āfea', 'Both mean “when”. Anafea is for the past (ana = past): Na ’e sau anafea? Āfea is for the future: E te alu āfea?'],
      ['Dates', 'The day comes before the month: le aso 1 o Tēsema, “the 1st of December”.'],
      ['E and te', 'E is the present tense marker: E ta’alo Sione, “Sione plays”. After a pronoun it becomes te: Ou te ta’alo, “I play”.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match the question words', pairs: [['anafea', 'when (past)'], ['āfea', 'when (future)'], ['’aiseā', 'why'], ['o fea', 'where'], ['e fia', 'how many']] },
      { type: 'match', prompt: 'Match the months', pairs: [['Ianuari', 'January'], ['Mati', 'March'], ['Iuni', 'June'], ['Aokuso', 'August'], ['Tēsema', 'December']] },
      { type: 'reveal', prompt: 'Say these in Samoan, then check', items: [['Where do you work?', 'O fea e te faigaluega ai?'], ['When did you come to Samoa?', 'Na ’e sau anafea i Sāmoa?'], ['Do you like Samoa?', 'E te fiafia i Sāmoa?']] },
    ],
  },
  {
    n: 16, book: 16, id: 'rank', title: 'Meeting people of rank', sm: 'Fa’aaloalo',
    situation: 'In the village', topic: 'Socialising',
    competencies: ['Use and answer the formal greetings for ministers, chiefs and orators', 'Ask where a person of rank is going', 'Take leave politely'],
    sections: [
      { title: 'Formal greetings', phrases: [
        ['Susū mai lau susuga.', 'Welcome, sir / madam.', 'come your honour', 'Respectful to anyone: ministers, teachers, guests, or someone whose rank you don’t know.'],
        ['’Ia, lau susuga ma le faletua.', 'Thank you, sir, and your wife.', '', 'The reply'],
        ['Afio mai lau afioga.', 'Welcome, high chief.', '', 'For high chiefs (ali’i)'],
        ['’Ia, lau afioga ma le faletua.', 'Thank you, high chief, and your wife.'],
        ['Maliu mai lau tōfā.', 'Welcome, orator.', '', 'For orators (tulāfale)'],
        ['’Ia, lau tōfā ma le tausi.', 'Thank you, orator, and your wife.'],
        ['Mālō le soifua.', 'Good health to you.', '', 'Always follows the formal greeting'],
        ['Mālō fo’i le soifua.', 'Good health to you too.'],
      ] },
      { title: 'Where are you going?', phrases: [
        ['’Ā fa’apēfea?', 'Where are you going?', '', 'A common greeting, fine for chiefs'],
        ['Ou te alu i ’ō.', 'I’m going over there.', '', 'A vague answer is fine'],
        ['E te maliu i fea?', 'Where are you heading?', '', 'Asking an orator'],
      ] },
      { title: 'Taking leave', phrases: [
        ['’Ia, susū ia.', 'Go on then (to a minister or guest).'],
        ['’Ia, afio ia.', 'Go on then (to a high chief).'],
        ['’Ia, maliu ia.', 'Go on then (to an orator).'],
      ] },
      { title: 'Words', phrases: [
        ['susū / susuga', 'welcome / title for ministers, teachers, guests'], ['afio / afioga', 'welcome / title for high chiefs'],
        ['maliu / tōfā', 'welcome / title for orators'], ['faletua', 'wife of a minister, chief or guest'], ['tausi', 'wife of an orator'],
        ['faife’au', 'minister, pastor'], ['ali’i', 'high chief'], ['tulāfale', 'orator'], ['soifua', 'health, life (polite)'],
      ] },
    ],
    notes: [
      ['Mai and ia', 'Mai shows movement towards the speaker: Susū mai, “come here (welcome)”. Ia adds emphasis: Susū mai ia, “Do come in”.'],
      ['’Ā fa’apēfea?', 'Fa’apēfea on its own means “how?”, but with ’Ā it means “Where are you going?”.'],
    ],
    culture: [
      ['Everyone has their place', 'Samoans say “O Sāmoa o le nu’u ua uma ona tofi”: Samoa is a land where everyone’s place has been settled. People are greeted and spoken to according to their status, and as a volunteer or guest you will be given terms of respect too.'],
      ['Susuga, afioga, tōfā', 'Susuga is a term of great respect. Malietoa Vainu’upo gave it to the missionary John Williams in 1830, which is why ministers, teachers and guests are called susuga today. It’s also right for anyone whose rank you don’t know, and is the one you’ll hear most. Afioga is for high chiefs, the Prime Minister and members of Parliament, Catholic priests and nuns, and heads of missions. Orators are greeted with Maliu mai or Sosopo mai, and called tōfā. Samoans always find out who people are and how to address them before going into a fale. A short reply such as “’Ia, lau susuga” is enough.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match the greeting to the person', pairs: [['Susū mai lau susuga', 'a minister or guest'], ['Afio mai lau afioga', 'a high chief'], ['Maliu mai lau tōfā', 'an orator']] },
      { type: 'match', prompt: 'Match each word', pairs: [['faletua', 'wife of a minister or chief'], ['tausi', 'wife of an orator'], ['tulāfale', 'orator'], ['ali’i', 'high chief'], ['faife’au', 'minister']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['', 'Afio', ' mai lau afioga.', ['Maliu', 'Susū']],
        ['Maliu mai lau ', 'tōfā', '.', ['susuga', 'afioga']],
        ['’Ia, lau tōfā ma le ', 'tausi', '.', ['faletua', 'soifua']],
        ['Mālō le ', 'soifua', '.', ['tōfā', 'susuga']],
      ] },
    ],
  },
  {
    n: 17, book: 17, id: 'dinner', title: 'Dinner with your family', sm: 'O le ’aiga',
    situation: 'With your Samoan family', topic: 'Food',
    competencies: ['Say grace', 'Ask about the food and say how it tastes', 'Accept or turn down more, and thank the cooks'],
    sections: [
      { title: 'Grace', phrases: [
        ['O le ’ā fai le lotu.', 'I will say grace.'],
        ['Se’i fai le fa’amāgalo.', 'Let’s say grace.', '', 'Fa’amāgalo is the polite word.'],
        ['Mālie pule le Tamā e,', 'Thank you, Father,'],
        ['ua mātou maua ai mea lelei.', 'for the good things we have received.'],
        ['O ’oe ia mātou fiafia i ai', 'It is in you we should rejoice'],
        ['’a ’o tumau i le ola nei. Āmene.', 'while we still live on earth. Amen.'],
      ] },
      { title: 'At the meal', phrases: [
        ['Taumafa loa.', 'Go ahead and eat.', '', 'Taumafa is the polite word for eat.'],
        ['’Ai loa.', 'Go ahead and eat.'],
        ['O le ā lea?', 'What’s this?'],
        ['O ā mea e fai ai?', 'What is it made of?'],
        ['E ā?', 'How is it?'],
        ['Mānaia tele.', 'Very nice.'],
      ] },
      { title: 'More? Enough?', phrases: [
        ['Toe avatu?', 'Would you like some more?', 'again give'],
        ['Ioe, fa’amolemole.', 'Yes, please.'],
        ['Leai, ua lava, fa’afetai.', 'No, I’ve had enough, thank you.'],
        ['Ua ’e laulelei?', 'Have you had enough?', '', 'Polite: used to you, not by you'],
        ['Ioe, ua ’ou ma’ona.', 'Yes, I’m full.'],
      ] },
      { title: 'Thanks for the meal', phrases: [
        ['Mālō gasese.', 'Well done with the food.', '', 'Thanks to those who prepared it'],
        ['Mānaia le kuka.', 'Lovely cooking.'],
        ['Fa’afetai le fa’aaloalo.', 'Thank you for your hospitality.'],
      ] },
      { title: 'Food words', phrases: [
        ['fa’alifu talo', 'taro boiled in coconut cream'], ['talo saka', 'boiled taro'], ['talo tao', 'baked taro'], ['pe’epe’e', 'coconut cream'],
        ['palusami', 'taro leaves in coconut cream'], ['fa’iai pusi', 'eel in coconut cream'], ['moa', 'chicken'], ['fasipua’a', 'pork'],
        ['mamoe', 'mutton'], ['i’a', 'fish'], ['ula', 'lobster'], ['pa’a', 'crab'], ['supo', 'soup'],
        ['’ai / taumafa', 'eat / eat (polite)'], ['asu', 'scoop'], ['ligi', 'pour'], ['ma’ona / laulelei', 'full / full (polite)'], ['lava', 'enough'],
      ] },
    ],
    notes: [['Polite words at meals', 'Polite forms are used to you, not by you. Asked “Ua ’e laulelei?”, answer “Ua ’ou ma’ona”. Other polite words you’ll hear at meals are fa’amāgalo (grace) and taumafa or tausami (eat).']],
    culture: [
      ['Eating in Samoa', 'Many events centre on food, and there’s little talk during meals: eating comes first. As a guest you’ll be served first, and may eat with the matai or alone, while others eat elsewhere and those serving eat last. It isn’t appropriate to invite others to share your food, or to offer food to the children fanning you. The large helpings show Samoan hospitality: eat what you want and leave the rest, which someone else will eat. When you’ve finished, push your food mat away a little, and someone will bring a basin for you to wash your hands.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['Taumafa loa.', 'Go ahead and eat.'], ['Toe avatu?', 'Would you like more?'], ['Ua lava, fa’afetai.', 'That’s enough, thanks.'], ['Mālō gasese.', 'Well done with the food.'], ['Mānaia tele.', 'Very nice.']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Ioe, ua ’ou ', 'ma’ona', '.', ['laulelei', 'mānaia']],
        ['Fa’afetai le ', 'fa’aaloalo', '.', ['gasese', 'kuka']],
        ['O ā mea e ', 'fai', ' ai?', ['ai', 'toe']],
      ] },
      { type: 'words', prompt: 'Give the Samoan', items: [['eat (polite)', 'taumafa'], ['chicken', 'moa'], ['coconut cream', 'pe’epe’e'], ['enough', 'lava'], ['full', 'ma’ona']] },
    ],
  },
  {
    n: 18, book: 18, id: 'likes', title: 'Likes and dislikes', sm: 'E te fiafia i ai?',
    topic: 'Food', competencies: ['Ask and say what food you like and don’t like', 'Say why', 'Say what your favourite is'],
    sections: [
      { title: 'What do you like?', phrases: [
        ['O le ā le mea’ai e te fiafia i ai?', 'What food do you like?'],
        ['Ou te fiafia i le palusami.', 'I like palusami.'],
        ['O le ā le mea’ai e te fia ’ai ai?', 'What food do you want to eat?'],
        ['Ou te fia ’ai i le palusami.', 'I want to eat palusami.'],
        ['E te fiafia i fa’ausi?', 'Do you like fa’ausi?', '', 'Fa’ausi: mashed taro with coconut cream'],
        ['Ioe, ou te fiafia i fa’ausi.', 'Yes, I like fa’ausi.'],
        ['Leai, ou te lē fiafia i fa’ausi.', 'No, I don’t like fa’ausi.'],
      ] },
      { title: 'Why?', phrases: [
        ['’Aiseā e te fiafia ai i palusami?', 'Why do you like palusami?'],
        ['Ou te fiafia i palusami ’auā e mānaia.', 'I like palusami because it’s delicious.'],
        ['O le ā le mea e te lē fiafia ai i palusami?', 'Why don’t you like palusami?'],
        ['Ou te lē fiafia i palusami ’auā e lololo.', 'I don’t like palusami because it’s too rich.'],
      ] },
      { title: 'Favourites', phrases: [
        ['O lo’u mālōi o fa’i pula.', 'My favourite is ripe bananas.'],
        ['Ou te fiafia i palusami ’ae ou te lē fiafia i ota.', 'I like palusami but I don’t like raw fish.'],
      ] },
      { title: 'Taste words', phrases: [
        ['fiafia', 'like'], ['lē fiafia', 'don’t like'], ['mālōi', 'favourite'], ['mānaia', 'delicious, nice'], ['tofo', 'taste'],
        ['lololo', 'rich'], ['fefeu', 'tough'], ['ga’oa', 'greasy'], ['manogi', 'smells good'], ['’o’ona', 'salty'], ['suamalie', 'sweet'],
      ] },
      { title: 'Samoan food', phrases: [
        ['palusami', 'young taro leaves cooked in coconut cream'], ['fa’alifu', 'taro, banana or breadfruit boiled in coconut cream'],
        ['fa’ausi', 'mashed taro with coconut cream'], ['suai’a', 'fish boiled with coconut cream'], ['sea', 'sea cucumber'], ['ota', 'raw fish'],
      ] },
    ],
    notes: [['’Auā and ’ae', '’Auā is “because”: … ’auā e mānaia, “because it’s delicious”. ’Ae is “but”: Ou te fiafia i palusami ’ae ou te lē fiafia i ota.']],
    practice: [
      { type: 'match', prompt: 'Match each word to its meaning', pairs: [['mānaia', 'delicious'], ['lololo', 'rich'], ['ga’oa', 'greasy'], ['suamalie', 'sweet'], ['’o’ona', 'salty'], ['mālōi', 'favourite']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Ou te ', 'fiafia', ' i le palusami.', ['fia', 'mālōi']],
        ['Ou te lē fiafia i palusami ', '’auā', ' e lololo.', ['’ae', 'ma']],
        ['Ou te fiafia i palusami ', '’ae', ' ou te lē fiafia i ota.', ['’auā', 'i']],
      ] },
    ],
  },
  {
    n: 19, book: 19, id: 'pronouns', title: 'Personal pronouns', sm: 'O a’u, o ’oe, o ia',
    topic: 'Pronouns', competencies: ['Use the pronouns for one, two and more people', 'Know when “we” includes the listener', 'Ask about someone’s country and job'],
    sections: [
      { title: 'One person', phrases: [
        ['O a’u o Sione.', 'I am Sione.'], ['O ’oe o Sina.', 'You are Sina.'], ['O ia o Mele.', 'She is Mele.'],
      ] },
      { title: 'Two people', phrases: [
        ['O tā’ua o Sina ma Mele.', 'We are Sina and Mele.', '', 'tā’ua: you and I'],
        ['O mā’ua o Sione ma Toma.', 'We are Sione and Toma.', '', 'mā’ua: he and I, not you'],
        ['O ’oulua o Sione ma Sina.', 'You two are Sione and Sina.'],
        ['O lā’ua o Toma ma Mele.', 'They are Toma and Mele.'],
      ] },
      { title: 'Three or more', phrases: [
        ['O tātou o Sione, Simi ma Sina.', 'We are Sione, Simi and Sina.', '', 'tātou: all of us, including you'],
        ['O mātou o Simi, Sina ma Toma.', 'We are Simi, Sina and Toma.', '', 'mātou: us, not you'],
        ['O ’outou o Toma, Sione ma Sina.', 'You are Toma, Sione and Sina.'],
        ['O lātou o Sione, Simi ma Sina.', 'They are Sione, Simi and Sina.'],
      ] },
      { title: 'Who are you?', phrases: [
        ['O ai ia?', 'Who is he / she?'], ['O ia o Sione.', 'He’s Sione.'],
        ['O ’oe o se faiā’oga?', 'Are you a teacher?'],
        ['Ioe, o a’u o le faiā’oga.', 'Yes, I am a teacher.'],
        ['Leai, e le’o a’u o se fōma’i.', 'No, I’m not a doctor.'],
      ] },
      { title: 'Countries and jobs', phrases: [
        ['Amerika', 'America, American'], ['Sāmoa', 'Samoa, Samoan'], ['Niu Sila', 'New Zealand'], ['Ausetalia', 'Australia'],
        ['faiā’oga', 'teacher'], ['fōma’i', 'doctor'], ['teine fōma’i', 'nurse'], ['kāmuta', 'carpenter'], ['fa’atauoloa', 'shopkeeper'],
        ['faipaipa', 'plumber'], ['fōma’i nifo', 'dentist'], ['faife’au', 'church minister'],
      ] },
    ],
    notes: [
      ['One, two, many', 'Samoan has separate pronouns for two people (dual) and for three or more (plural): a’u, ’oe, ia (one); tā’ua, mā’ua, ’oulua, lā’ua (two); tātou, mātou, ’outou, lātou (more).'],
      ['Two kinds of “we”', 'Tā’ua and tātou include the person you’re talking to. Mā’ua and mātou leave them out.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each pronoun', pairs: [['a’u', 'I, me'], ['’oe', 'you (one)'], ['ia', 'he, she'], ['’oulua', 'you two'], ['lā’ua', 'they two'], ['lātou', 'they (three or more)']] },
      { type: 'match', prompt: 'Which “we”?', pairs: [['tā’ua', 'we two (including you)'], ['mā’ua', 'we two (not you)'], ['tātou', 'we all (including you)'], ['mātou', 'we all (not you)']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O ', 'lā’ua', ' o Toma ma Mele. (they two)', ['lātou', 'mā’ua']],
        ['O ', 'mātou', ' o Simi, Sina ma Toma. (we, not you)', ['tātou', '’outou']],
        ['Ioe, o a’u o le ', 'faiā’oga', '.', ['ia', 'ai']],
      ] },
    ],
  },
  {
    n: 20, book: 20, id: 'plans', title: 'Talking about plans', sm: 'O ā au mea e fai taeao?',
    situation: 'With your host family', topic: 'Arrangements',
    competencies: ['Ask about and describe plans', 'Ask if someone is free and when they’ll be back', 'Say why you’ll be away'],
    sections: [
      { title: 'Plans', phrases: [
        ['O le ā lau mea e fai taeao?', 'What are you doing tomorrow?'],
        ['E te ā’oga taeao?', 'Are you going to school tomorrow?'],
        ['E te faigaluega taeao?', 'Are you working tomorrow?'],
        ['Ou te alu i le falema’i.', 'I’m going to the hospital.'],
        ['Ou te lē iloa.', 'I don’t know.'],
        ['Masalo ou te alu i le malae va’alele.', 'Maybe I’ll go to the airport.'],
      ] },
      { title: 'Why do you ask?', phrases: [
        ['’Aiseā ua ’e fesili ai?', 'Why are you asking?'],
        ['E i ai se mea e te mana’o ai?', 'Is there something you want?'],
        ['Malie, ou te lē sau taeao.', 'Sorry, I won’t be coming tomorrow.'],
        ['Malie, ou te lē ’ai mai nānei.', 'Sorry, I won’t be eating here later.'],
      ] },
      { title: 'Being away', phrases: [
        ['’Aiseā e te lē sau ai?', 'Why won’t you come?'],
        ['Ou te alu i le fale o Uini.', 'I’m going to Winnie’s house.'],
        ['Ou te moe i Apia.', 'I’ll spend the night in Apia.'],
        ['Ou te moe iā Stan.', 'I’ll sleep at Stan’s.'],
      ] },
      { title: 'Free? Back when?', phrases: [
        ['E te avanoa i le taeao?', 'Are you free tomorrow?'],
        ['E te moe mai nānei?', 'Will you sleep here tonight?'],
        ['E te toe sau āfea?', 'When are you coming back?'],
        ['Masalo ou te moe mai taeao.', 'I’ll probably sleep here tomorrow.'],
        ['Leai, ou te lē avanoa.', 'No, I’m not free.'],
      ] },
      { title: 'Words', phrases: [
        ['taeao', 'tomorrow; morning'], ['nānei', 'later today'], ['pō taeao', 'tomorrow night'], ['tala atu taeao', 'the day after tomorrow'], ['le vaiaso lea', 'next week'],
        ['aoauli', 'afternoon'], ['pō', 'night'], ['malae va’alele', 'airport'], ['ma’umaga', 'plantation'], ['umukuka', 'kitchen'],
        ['malaga', 'travel'], ['talanoa', 'talk'], ['tafao', 'go out'], ['tīfaga', 'movies'], ['pisi', 'busy'], ['avanoa', 'free'], ['fesili', 'ask'], ['masalo', 'maybe'],
      ] },
      { title: 'Verbs with a plural', phrases: [
        ['savali / sāvavali', 'walk'], ['nofo / nonofo', 'sit, stay'], ['tū / tūtū', 'stand'], ['tafao / tafafao', 'wander'], ['lele / felelei', 'fly'],
        ['ala / feala', 'wake up'], ['togi / fetogi', 'throw'], ['inu / feinu', 'drink'], ['’ai / ’a’ai', 'eat'], ['’ata / fe’ātai', 'laugh'],
        ['tamo’e / tāmomo’e', 'run'], ['ita / feita', 'be angry'], ['alofa / alolofa', 'love'],
      ] },
    ],
    notes: [
      ['“I went with…”', 'English says “I went with Sione”, but Samoan counts everyone first: Sa mā ō ma Sione, literally “we two went, with Sione”. Saying “Sa ’ou alu ma Sione” sounds like you carried Sione!'],
      ['Plural verbs', 'Many verbs change when more than one person acts, but there’s no single rule: savali becomes sāvavali, sau becomes ōmai, ’ai becomes ’a’ai. Some don’t change: fa’atau, tusitusi, faitau.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['Ou te lē iloa.', 'I don’t know.'], ['Masalo…', 'Maybe…'], ['E te avanoa?', 'Are you free?'], ['E te toe sau āfea?', 'When are you coming back?'], ['Ou te moe i Apia.', 'I’ll spend the night in Apia.']] },
      { type: 'gap', prompt: 'Choose the plural verb', items: [
        ['Sa ', 'sāvavali', ' lātou i le ā’oga. (walk)', ['savali', 'tafao']],
        ['O lo’o ', '’a’ai', ' tamaiti. (eat)', ['’ai', 'inu']],
        ['Sa ', 'fe’ātai', ' lātou. (laugh)', ['’ata', 'feita']],
      ] },
    ],
  },
  {
    n: 21, book: 21, id: 'looking', title: 'Looking for someone', sm: 'O inā Sione?',
    situation: 'At a friend’s house', topic: 'Socialising',
    competencies: ['Ask for the person you want to see', 'Ask and say where a place is', 'Invite someone in, and say thank you'],
    sections: [
      { title: 'Is Sione there?', phrases: [
        ['Fa’amolemole, o inā Sione?', 'Is Sione there, please?'],
        ['O fea Sione?', 'Where is Sione?'],
        ['O alu Sione i se mea?', 'Has Sione gone somewhere?'],
        ['Lēai se isi.', 'There’s no one here.'],
        ['E le’i ’ī.', 'He’s not here.'],
        ['O lā e i ’ī.', 'He’s here.'],
      ] },
      { title: 'Where is it?', phrases: [
        ['O fea le fale o Sione?', 'Where is Sione’s house?'],
        ['E fa’afeagai ma le falesā?', 'Is it opposite the church?'],
        ['E i tafatafa o le ’auala?', 'Is it beside the road?'],
        ['O lā e i le vā o le falesā ma le faleā’oga.', 'It’s between the church and the school.'],
        ['I tala atu o le falesā.', 'Past the church.'],
        ['Ioe, lenā.', 'Yes, that’s the one.'],
      ] },
      { title: 'Come in', phrases: [
        ['Susū mai i totonu.', 'Come inside.'],
        ['Sau i totonu e fa’atali ai.', 'Come and wait inside.'],
        ['Fa’afetai lava.', 'Thank you very much.'],
      ] },
      { title: 'Here and there', phrases: [
        ['’inei', 'here'], ['’inā', 'there (near you)'], ['’ī', 'here (very close)'], ['’ō', 'over there (far)'],
        ['tala atu', 'beyond, past'], ['tala mai', 'this side of'], ['tafatafa', 'beside, near'], ['i le vā', 'between'],
        ['fa’afeagai', 'opposite'], ['fa’afesāgai', 'facing'], ['fa’atali', 'wait'], ['falesā', 'church'], ['faleā’oga', 'school'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match each word', pairs: [['tala atu', 'past, beyond'], ['fa’afeagai', 'opposite'], ['i le vā', 'between'], ['tafatafa', 'beside'], ['’inei', 'here']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Fa’amolemole, o ', 'inā', ' Sione?', ['fea', 'ai']],
        ['O lā e i le ', 'vā', ' o le falesā ma le faleā’oga.', ['tala', 'luga']],
        ['Susū mai i ', 'totonu', '.', ['fafo', 'lalo']],
      ] },
    ],
  },
  {
    n: 22, book: 22, id: 'questions', title: 'Question words', sm: 'O ai? O fea? ’Aiseā?',
    topic: 'Asking questions', competencies: ['Know the common question words', 'Use them correctly', 'Answer questions the Samoan way'],
    sections: [
      { title: 'Question words', phrases: [
        ['O fea?', 'Where?'], ['Āfea?', 'When? (future)'], ['Anafea?', 'When? (past)'], ['E fa’apēfea?', 'How?'],
        ['O le ā?', 'What? (one thing)'], ['O ā?', 'What? (more than one)'], ['E fia?', 'How much? How many?'],
        ['O ai?', 'Who?'], ['’Aiseā?', 'Why?'], ['O le ā le mea?', 'Why? (what’s the matter?)'],
      ] },
      { title: 'Questions', phrases: [
        ['O fea lou tamā?', 'Where is your father?'],
        ['O āfea e te alu ai i Savai’i?', 'When will you go to Savai’i?'],
        ['O anafea na ’e sau ai?', 'When did you come?'],
        ['O ai lou tamā?', 'Who is your father?'],
        ['’Aiseā na ’e tagi ai?', 'Why did you cry?'],
      ] },
      { title: 'Answers', phrases: [
        ['O lā e i totonu o le fale.', 'He’s inside the house.'],
        ['Ou te alu i le Aso To’ona’i.', 'I’m going on Saturday.'],
        ['O le aso 5 o Iulai.', 'On the fifth of July.'],
        ['E fai i talo ma le pe’epe’e.', 'It’s made of taro and coconut cream.'],
        ['Na’o le tasi.', 'Only one.'],
        ['Ona ua tīgā lo’u mata.', 'Because my eye hurt.'],
      ] },
      { title: 'Little tags', phrases: [
        ['E te alu i Apia? Ā?', 'You’re going to Apia, aren’t you?'],
        ['Mānaia le pāti anapō, ’a ’ea?', 'It was a nice party last night, wasn’t it?'],
        ['E ā ’ea?', 'What?'],
      ] },
    ],
    notes: [['Ai after the verb', 'When a question starts with a question word like O fea, Āfea, Anafea or ’Aiseā, put ai after the verb: O āfea e te alu ai? ’Aiseā na ’e tagi ai?']],
    culture: [
      ['Asking questions', 'Samoans don’t like too many unnecessary questions or too much talk: fesili so’o and tautala so’o are things you hope not to hear said of you. But people ask a lot of indirect questions about others, so they’ll already know your name and something about you, and formal introductions are rare.'],
      ['Getting a straight answer', 'Samoans want to please, so they may answer the way they think you want, and may stretch rules for palagi. Ask “Do you swim on Sunday?” rather than “Am I allowed to swim on Sunday?”, and ask more than one person about anything important. Watch the face and eyes: an answer with a laugh carries the real message.'],
      ['Yes, no and thank you', 'Asked “E te le’i ’ai?” (Didn’t you eat?), answering “Yes” means you didn’t. If you’re offered tea and say “Fa’afetai”, it’s taken as “No, thank you”: say “Fa’amolemole” to accept. A polite excuse is often preferred to a blunt refusal, and questions about your age, pay or what your watch cost are normal and answered honestly.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each question word', pairs: [['O fea?', 'Where?'], ['Āfea?', 'When? (future)'], ['Anafea?', 'When? (past)'], ['O ai?', 'Who?'], ['’Aiseā?', 'Why?'], ['E fia?', 'How many?']] },
      { type: 'match', prompt: 'Match each question to its answer', pairs: [['O fea le peni?', 'O lā e i luga o le laulau.'], ['O anafea na ’e sau ai?', 'O le aso 1 o Tēsema.'], ['E to’afia teine i le vasega?', 'E to’asefululua teine.'], ['O āfea e fai ai le pāti?', 'O le vaiaso lea.']] },
    ],
  },
  {
    n: 23, book: 23, id: 'conjunctions', title: 'Joining words', sm: '’auā, ’ae, a’o',
    topic: 'Conjunctions', competencies: ['Say “because”, “but”, “if”, “when”', 'Say “before”, “after”, “while” and “and then”', 'Join two ideas in one sentence'],
    sections: [
      { title: 'Because', phrases: [
        ['Ua toe fo’i Sione i Amerika ’auā ua ma’i.', 'Sione has gone back to America because he’s sick.', '', '’auā, leaga and ona ua all mean “because”'],
        ['Ua toe fo’i Sione i Amerika ona o le ma’i.', 'Sione has gone back to America because of illness.'],
        ['Sa tuai Sione ona o le pasi.', 'Sione was late because of the bus.'],
        ['Sa ita Sione ona o Sina.', 'Sione was angry because of Sina.'],
      ] },
      { title: 'When and if', phrases: [
        ['Ou te lē alu pe ’ā timu.', 'I won’t go if it rains.', '', 'pe ’ā: when (future)'],
        ['Ou te le’i alu ina ua timu.', 'I didn’t go when it rained.', '', 'ina ua: when (past)'],
        ['’Ā timu ou te lē alu.', 'When it rains I won’t go.'],
        ['Ou te alu i Apia pe ’āfai e sau Sione.', 'I’ll go to Apia if Sione comes.'],
        ['’Ana lē sau Sione ou te lē alu.', 'If Sione hadn’t come, I wouldn’t have gone.'],
        ['’Ā mafai, sau nānei.', 'If you can, come later.'],
      ] },
      { title: 'But, and then, while', phrases: [
        ['Ou te fia alu ’ae ua ou vaivai.', 'I want to go, but I’m tired.'],
        ['Ou te ’ai muamua ona ’ou alu ai lea i le ā’oga.', 'I eat first, then I go to school.'],
        ['Sa ou taunu’u i le fale a’o fai le lotu.', 'I got home while they were saying prayers.'],
        ['Sa ’ou moe a’o timu.', 'I slept while it rained.'],
      ] },
      { title: 'Before and after', phrases: [
        ['Ou te tā’ele pe ’ā uma le ā’oga.', 'I bathe after school.'],
        ['Sa ou tā’ele ina ua uma le ā’oga.', 'I bathed after school.'],
        ['Sāuni le mea’ai a’o le’i taunu’u mālō.', 'Get the food ready before the guests arrive.'],
        ['Sa ’ou ’ai ’ae ou te le’i sau.', 'I ate before I came.'],
        ['Tā’ele muamua ’ae e te le’i alu.', 'Have a wash before you go.'],
      ] },
      { title: 'Joining words', phrases: [
        ['’auā / leaga', 'because'], ['ona o', 'because of'], ['pe ’ā', 'when (future)'], ['ina ua', 'when (past)'],
        ['pe ’āfai', 'if'], ['pe ’ana', 'if (it had…)'], ['’ae', 'but'], ['ona … ai lea', 'and then'], ['a’o', 'while'],
        ['pe ’ā uma', 'after (future)'], ['ina ua uma', 'after (past)'], ['a’o le’i / ’ae le’i', 'before'],
        ['toe fo’i', 'return'], ['tuai', 'late'], ['timu', 'rain'], ['vaivai', 'tired'], ['taunu’u', 'arrive'], ['sāuni', 'get ready'],
      ] },
    ],
    notes: [
      ['’Ā, ’āfai and ’ana', '’Ā introduces something that may happen now or soon: ’Ā mafai, sau nānei. After the main idea it becomes pe ’ā: Sau nānei pe ’ā mafai. ’Āfai is a firmer “if”, mostly for the future. ’Ana is for things that can’t now happen: ’Ana mafai ona ou alu, ua lelei, “If I could go, it would be good”.'],
      ['A’o: while', 'A’o can start a sentence or join two ideas: Sa fāgota lo’u tamā a’o fai le mea’ai e lo’u tinā, “My father fished while my mother cooked”.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each joining word', pairs: [['’auā', 'because'], ['’ae', 'but'], ['a’o', 'while'], ['pe ’āfai', 'if'], ['a’o le’i', 'before'], ['ina ua uma', 'after (past)']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Ou te fia alu ', '’ae', ' ua ou vaivai.', ['’auā', 'a’o']],
        ['Sa tuai Sione ', 'ona o', ' le pasi.', ['’ae', 'a’o']],
        ['Sa ’ou moe ', 'a’o', ' timu.', ['ona o', '’ae']],
        ['Sāuni le mea’ai ', 'a’o le’i', ' taunu’u mālō.', ['ina ua', '’auā']],
      ] },
    ],
  },
  {
    n: 24, book: 24, id: 'casual-invitations', title: 'Casual invitations', sm: 'Tā ō!',
    situation: 'With your family', topic: 'Socialising',
    competencies: ['Invite someone to go somewhere', 'Accept an invitation', 'Turn one down and say why'],
    sections: [
      { title: 'Inviting', phrases: [
        ['Tā ō tā sāvalivali.', 'Let’s go for a walk.'],
        ['Tā te ō tā te sāvalivali?', 'Shall we go for a walk?'],
        ['E te fia alu e sāvalivali?', 'Do you want to go for a walk?'],
        ['Sau tā ō i le siva nānei.', 'Come, let’s go to the dance tonight.'],
        ['Tā ō taeao i le tīfaga.', 'Let’s go to the movies tomorrow.'],
        ['Sau tā tafafao.', 'Come on, let’s go out.'],
      ] },
      { title: 'Yes', phrases: [['’Ia, lelei.', 'OK, good.'], ['Lelei, tā ō.', 'Fine, let’s go.']] },
      { title: 'No', phrases: [
        ['Malie, alu ’oe.', 'Sorry, you go.'],
        ['Leai, ua ’ou vaivai.', 'No, I’m tired.'],
        ['Ua ’ou fiamoe.', 'I’m sleepy.'],
        ['E iai so’u fa’alavelave.', 'I have something else on.'],
      ] },
      { title: 'Words', phrases: [
        ['sāvalivali', 'go for a walk'], ['tafafao / eva', 'go out, cruise around'], ['fa’alogologo', 'listen'], ['matamata', 'watch'],
        ['siva', 'dance'], ['tīfaga', 'movies'], ['vaivai', 'tired'], ['fiamoe', 'sleepy'], ['ma’i', 'sick'], ['pisi', 'busy'],
        ['fa’alavelave', 'other commitment, problem'],
      ] },
    ],
    notes: [['“Let’s…”', 'For “let’s”, the pronoun takes the place of the tense marker: Tātou ō, “Let’s go”. As a question, te follows the pronoun: Tātou te ō? “Shall we go?”. Commands need no tense marker at all: Aumai le peni.']],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['Tā ō tā sāvalivali.', 'Let’s go for a walk.'], ['’Ia, lelei.', 'OK, good.'], ['Malie, alu ’oe.', 'Sorry, you go.'], ['Leai, ua ’ou vaivai.', 'No, I’m tired.']] },
      { type: 'scramble', prompt: 'Unscramble these words', items: [['ta’afau', 'fa’atau'], ['vais', 'siva'], ['eleil', 'lelei'], ['vaivia', 'vaivai']] },
    ],
  },
  {
    n: 25, book: 25, id: 'prepositions', title: 'Little words: in, to, for, with', sm: 'i, iā, mo, ma',
    topic: 'Prepositions', competencies: ['Use i, iā and iā te', 'Use e for “by”, and o or a for “of”', 'Say “for”, “with”, “since” and “from”'],
    sections: [
      { title: 'i: in, at, to, on', phrases: [
        ['Ou te nofo i Apia.', 'I live in Apia.'],
        ['E faigaluega i le uafu.', 'He works at the wharf.'],
        ['Sa vili iā Sieni i le telefoni.', 'She called Sieni on the phone.'],
        ['Tū i tafatafa o le faitoto’a.', 'Stand by the door.'],
        ['E tu’ua ā’oga i le aso fitu o Tēsema.', 'School breaks up on the 7th of December.'],
      ] },
      { title: 'iā: with names, months and pronouns', phrases: [
        ['E mānaia mea’ai iā Aggies.', 'The food at Aggie’s is delicious.'],
        ['Na laga mai maile iā te a’u.', 'The dogs rushed at me.'],
        ['Sa mātou ōmai iā Tēsema.', 'We came in December.'],
      ] },
      { title: 'e: by', phrases: [
        ['Na palu e le teine le ’ava.', 'The kava was mixed by the girl.'],
        ['Ua ave la’u tupe e tama.', 'My money was taken by the boys.'],
      ] },
      { title: 'o and a: of', phrases: [
        ['O le solosolo o lona tinā.', 'Her mother’s handkerchief.'],
        ['O le matatioata a Sina.', 'Sina’s glasses.'],
      ] },
      { title: 'For, with, since, from', phrases: [
        ['O le ’ofu lea mo ’oe.', 'This dress is for you.'],
        ['E tolu tālā i le lima.', 'It’s three tālā for five.'],
        ['Ou te alu i Fiti mo le Tausaga Fou.', 'I’m going to Fiji for New Year.'],
        ['Mā te ō ma la’u uō i Falese’elā.', 'I’m going with my friend to Falese’elā.'],
        ['E galue ma le fa’amāoni.', 'He works honestly.', 'with honesty'],
        ['Ou te le’i toe alu i ai talu mai le Tūto’atasi.', 'I haven’t been back since Independence.'],
        ['Sa lātou ōmai mai Amerika.', 'They came from America.'],
      ] },
    ],
    notes: [
      ['i, iā, iā te', 'They’re forms of the same word. I goes before ordinary nouns (i le fale). Iā goes before names, months and pronouns (iā Sina, iā Tēsema, iā lātou). Iā te goes before some pronouns (iā te a’u, iā te ’outou).'],
      ['o or a for “of”', 'Use o or a depending on the noun, as with lo’u / la’u: o lona tinā (her mother), a Sina (Sina’s glasses).'],
    ],
    practice: [
      { type: 'gap', prompt: 'Choose the right little word', items: [
        ['Ou te nofo ', 'i', ' Apia.', ['iā', 'e']],
        ['Sa mātou ōmai ', 'iā', ' Tēsema.', ['i', 'mo']],
        ['O le ’ofu lea ', 'mo', ' ’oe.', ['e', 'o']],
        ['Na palu ', 'e', ' le teine le ’ava.', ['i', 'mo']],
        ['Sa lātou ōmai ', 'mai', ' Amerika.', ['mo', 'e']],
      ] },
      { type: 'match', prompt: 'Match each word', pairs: [['mo', 'for'], ['ma', 'with, and'], ['talu mai', 'since'], ['mai', 'from'], ['e', 'by']] },
    ],
  },
  {
    n: 26, book: 26, id: 'helping', title: 'Offering to help', sm: 'Se’i fesoasoani',
    situation: 'With your Samoan family', topic: 'Socialising',
    competencies: ['Ask what someone is doing, and say what you’re doing', 'Offer to help', 'Accept or turn down help'],
    sections: [
      { title: 'What are you doing?', phrases: [
        ['O ā au mea o fai?', 'What are you doing?'],
        ['O ā au mea nā e fai?', 'What are you doing there?'],
        ['O lea e fai le mea’ai.', 'I’m doing the cooking.'],
        ['Leai se mea, na’o le mālōlō.', 'Nothing, just resting.'],
      ] },
      { title: 'Offering to help', phrases: [
        ['Aumai se mea ’ou te faia.', 'Give me something to do.'],
        ['E te mana’o i se fesoasoani?', 'Would you like some help?'],
        ['Se’i ’ou fa’ata’ita’i.', 'Let me have a try.'],
        ['Ou te fia iloa valu popo.', 'I want to learn to scrape coconut.'],
        ['O le ā le isi mea?', 'What else is there?'],
      ] },
      { title: 'Answers', phrases: [
        ['Sau e valu talo.', 'Come and scrape the taro.'],
        ['Leai, ua lava lenā.', 'No, that’s enough.'],
        ['Alu e mālōlō.', 'Go and rest.'],
        ['Alu e tā’ele.', 'Go and have a wash.'],
      ] },
      { title: 'Jobs around the house', phrases: [
        ['saka', 'boiling food'], ['kuka', 'cooking'], ['tāgāmea', 'washing clothes'], ['umu', 'making the earth oven'],
        ['su’isu’i', 'sewing'], ['valu popo', 'scraping coconut'], ['valu talo', 'scraping taro'], ['tātā fafie', 'chopping firewood'],
        ['tatau le niu', 'squeezing the coconut'], ['fu’e le umu', 'opening the oven'], ['faipopo', 'collecting coconuts'],
        ['salu', 'broom'], ['ulo', 'pot'], ['nila', 'needle'], ['filo', 'thread'], ['fa’ata’ita’i', 'try, practise'],
      ] },
    ],
    notes: [['Nā e, lea, lā e', 'In speech these take the place of o lo’o for “-ing”: O lea e fai le mea’ai, “I’m (here) cooking”. They come from lea (this), nā (that, near you) and lā (that, over there).']],
    practice: [
      { type: 'match', prompt: 'Match each job', pairs: [['tāgāmea', 'washing clothes'], ['valu popo', 'scraping coconut'], ['tātā fafie', 'chopping firewood'], ['kuka', 'cooking'], ['su’isu’i', 'sewing']] },
      { type: 'reveal', prompt: 'Say these in Samoan, then check', items: [['What are you doing?', 'O ā au mea o fai?'], ['Let me have a try.', 'Se’i ’ou fa’ata’ita’i.'], ['Go and rest.', 'Alu e mālōlō.'], ['That’s enough.', 'Ua lava lenā.']] },
    ],
  },
  {
    n: 27, book: 27, id: 'weekend', title: 'Talking about the weekend', sm: 'Le fa’ai’uga o le vaiaso',
    situation: 'On a Monday morning', topic: 'Socialising',
    competencies: ['Ask about someone’s weekend', 'Say what you did and didn’t do', 'Say whether you enjoyed it'],
    sections: [
      { title: 'How was it?', phrases: [
        ['E ā le fa’ai’uga o le vaiaso?', 'How was the weekend?'],
        ['Mānaia le fa’ai’uga o le vaiaso?', 'Did you have a nice weekend?'],
        ['O ā au mea sa fai i le Aso To’ona’i?', 'What did you do on Saturday?'],
        ['Sa ’e alu i le lotu?', 'Did you go to church?'],
        ['E te le’i alu i Apia?', 'Didn’t you go to Apia?'],
      ] },
      { title: 'What I did', phrases: [
        ['Sa ’ou fāgota.', 'I went fishing.'],
        ['Sa fai la’u tāgāmea.', 'I did my laundry.'],
        ['Ioe, sa ’ou alu i le lotu.', 'Yes, I went to church.'],
        ['Leai, ’ou te le’i alu i Apia.', 'No, I didn’t go to Apia.'],
        ['Sa ’e fiafia i le lotu?', 'Did you enjoy the service?'],
        ['Ioe, sa ’ou fiafia i ai.', 'Yes, I enjoyed it.'],
        ['Leai, ou te le’i fiafia i ai.', 'No, I didn’t enjoy it.'],
      ] },
      { title: 'Days of the week', phrases: [
        ['Aso Sā', 'Sunday'], ['Aso Gafua', 'Monday'], ['Aso Lua', 'Tuesday'], ['Aso Lulu', 'Wednesday'],
        ['Aso Tofi', 'Thursday'], ['Aso Faraile', 'Friday'], ['Aso To’ona’i', 'Saturday'],
      ] },
      { title: 'Words', phrases: [
        ['fa’ato’aga', 'plantation'], ['ta’aloga', 'game'], ['to’ona’i', 'Sunday meal'], ['malaga', 'trip'], ['tumu', 'full'], ['pisi', 'busy'],
        ['lelei', 'good'], ['leaga', 'bad'], ['feoloolo', 'so-so'], ['umi', 'long'], ['i le taeao', 'in the morning'], ['i le afiafi', 'in the evening'],
      ] },
    ],
    notes: [['Saying you didn’t', 'Sa marks the past. For “didn’t”, use le’i: Ou te le’i alu, “I didn’t go”; E te le’i sau, “You didn’t come”. Without a pronoun it’s e le’i: E le’i sau Sione, “Sione didn’t come”.']],
    practice: [
      { type: 'match', prompt: 'Match the days', pairs: [['Aso Sā', 'Sunday'], ['Aso Gafua', 'Monday'], ['Aso Lulu', 'Wednesday'], ['Aso Faraile', 'Friday'], ['Aso To’ona’i', 'Saturday']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['', 'Sa', ' ’ou fāgota.', ['E', 'O le ’ā']],
        ['Leai, ’ou te ', 'le’i', ' alu i Apia.', ['lē', 'sa']],
        ['Ioe, sa ’ou fiafia i ', 'ai', '.', ['fea', 'ia']],
      ] },
    ],
  },
  {
    n: 28, book: 28, id: 'home', title: 'Coming home', sm: 'Ua ’e sau?',
    situation: 'Arriving home', topic: 'Socialising',
    competencies: ['Answer the greetings when you get home', 'Talk about your day and daily jobs', 'Excuse yourself to rest'],
    sections: [
      { title: 'Welcome home', phrases: [
        ['Ua ’e sau?', 'You’re back?', 'have you come'],
        ['’Ia. / Ioe.', 'Yes.'],
        ['Mālō le ’onosa’i.', 'Well done for your patience.', '', 'Praise for having worked hard all day'],
        ['Mālō fo’i le ’onosa’i.', 'Well done to you too.'],
        ['E ā le aso?', 'How was your day?'],
        ['Mea māsani lava.', 'Same as usual.'],
        ['Pisi tele.', 'Very busy.'], ['Pisi feoloolo.', 'Not too busy.'],
        ['Ua ’e tū’ua?', 'Have you finished school for the day?'], ['Ua ’e mānava?', 'Have you finished work?'],
      ] },
      { title: 'Your day', phrases: [
        ['O ā au mea sa fai?', 'What did you do today?'],
        ['Leai se mea.', 'Nothing much.'],
        ['Sa fai le mea’ai.', 'I did the cooking.'],
        ['Ou te alu ou te mālōlō.', 'I’m going to have a rest.'],
        ['Lelei.', 'OK.'],
      ] },
      { title: 'Daily jobs', phrases: [
        ['fai le mea’ai', 'prepare food'], ['fai le umu', 'make the earth oven'], ['fai le tāgāmea', 'do the laundry'], ['tapena le fale', 'tidy the house'],
        ['fai le ’auli', 'do the ironing'], ['faiva', 'fishing'], ['fai popo', 'collect coconuts'], ['nofo i tamaiti', 'look after the children'],
        ['lalaga ’ietōga', 'weave a fine mat'], ['sasa vao', 'cut the grass'], ['tae le otaota', 'pick up the rubbish'],
      ] },
    ],
    notes: [['Tele after the word', '“Very” (tele) always comes after the word in Samoan: E mānaia tele le fale, “The house is very nice”; E lāpo’a tele le tama, “The boy is too big”.']],
    culture: [['Welcome home', 'When you get home from school or work you’ll be greeted with questions that answer themselves, often with praise for your patience. Asked what you did, it’s normal to start with “nothing” and then list what you did. Samoans recognise when you need rest and will often encourage you to take it.']],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['Ua ’e sau?', 'You’re back?'], ['Mālō le ’onosa’i.', 'Well done for your patience.'], ['Mea māsani lava.', 'Same as usual.'], ['Pisi tele.', 'Very busy.']] },
      { type: 'match', prompt: 'Match the jobs', pairs: [['fai le tāgāmea', 'do the laundry'], ['sasa vao', 'cut the grass'], ['nofo i tamaiti', 'look after the children'], ['fai le umu', 'make the earth oven']] },
    ],
  },
  {
    n: 29, book: 29, id: 'possessives', title: 'My, your, his and her', sm: 'La’u, lou, lana',
    topic: 'Possessive pronouns', competencies: ['Say who owns something, for one thing or many', 'Ask whether something is someone’s', 'Tell “a” words from “o” words'],
    sections: [
      { title: 'One thing', phrases: [
        ['O la’u ’ato.', 'It’s my bag.'], ['O lau ’ato.', 'It’s your bag.'], ['O lana ’ato.', 'It’s his / her bag.'],
        ['O lo’u fale.', 'It’s my house.'], ['O lou fale.', 'It’s your house.'], ['O lona fale.', 'It’s his / her house.'],
      ] },
      { title: 'Is it…?', phrases: [
        ['O sa’u ’ato?', 'Is it my bag?'], ['O sau ’ato?', 'Is it your bag?'], ['O so’u fale?', 'Is it my house?'],
        ['Ioe, o la’u ’ato.', 'Yes, it’s my bag.'],
        ['Leai, e le’o sa’u ’ato.', 'No, it’s not my bag.'],
        ['Leai, e le’o sona fale.', 'No, it’s not his house.'],
      ] },
      { title: 'More than one', phrases: [
        ['O a’u ’ato.', 'They’re my bags.'], ['O au ’ato.', 'They’re your bags.'], ['O ana ’ato.', 'They’re his / her bags.'],
        ['O o’u fale.', 'They’re my houses.'], ['O ou fale.', 'They’re your houses.'], ['O ona fale.', 'They’re his / her houses.'],
        ['O ni au ’ato?', 'Are they your bags?'],
        ['Leai, e le’o ni a’u ’ato.', 'No, they’re not my bags.'],
      ] },
      { title: '“a” words', phrases: [
        ['peni', 'pen'], ['tusi', 'book'], ['ipu', 'plate, cup'], ['uati', 'watch'], ['galuega', 'work'], ['ta’avale', 'car'],
        ['uila', 'bicycle'], ['matatioata', 'glasses'], ['uō', 'friend'], ['malaga', 'trip'], ['tupe', 'money'], ['’ato', 'bag'],
      ] },
      { title: '“o” words', phrases: [
        ['’ofu', 'shirt, dress'], ['se’evae', 'shoes'], ['fale', 'house'], ['to’alua', 'spouse'], ['tamā', 'father'], ['tinā', 'mother'],
        ['uso', 'brother / sister'], ['atunu’u', 'country'], ['nu’u', 'village'], ['nofoa', 'chair'], ['ulu', 'head'], ['lima', 'hand, arm'],
        ['vae', 'leg'], ['mata', 'eye'], ['va’a', 'boat'], ['va’alele', 'aeroplane'],
      ] },
    ],
    notes: [
      ['The pattern', 'For “a” words: la’u, lau, lana (one); a’u, au, ana (many); sa’u, sau, sana (“a… of mine”, in questions and with “not”). For “o” words: lo’u, lou, lona; o’u, ou, ona; so’u, sou, sona.'],
      ['Which is which?', 'Very roughly, “o” words are things you’re part of or that carry you: your body, family, home, village, clothes, chair, boat. “a” words are things you use, make or control: tools, food, money, work, a car, friends. There are many exceptions, so learn the common ones.'],
    ],
    practice: [
      { type: 'gap', prompt: 'Choose the right word', items: [
        ['O ', 'lo’u', ' atunu’u o Amerika.', ['la’u', 'sa’u']],
        ['Ua galo ', 'la’u', ' matatioata.', ['lo’u', 'lou']],
        ['O ', 'lona', ' fale lā e i Pālisi.', ['lana', 'sana']],
        ['Leai, e le’o ', 'sana', ' uō.', ['sona', 'lana']],
        ['Ioe, o ', 'a’u', ' peni.', ['o’u', 'la’u']],
      ] },
      { type: 'match', prompt: '“a” or “o”?', pairs: [['peni (pen)', 'a: la’u peni'], ['fale (house)', 'o: lo’u fale'], ['tupe (money)', 'a: la’u tupe'], ['tinā (mother)', 'o: lo’u tinā'], ['ta’avale (car)', 'a: la’u ta’avale'], ['’ofu (shirt)', 'o: lo’u ’ofu']] },
    ],
  },
  {
    n: 30, book: 31, id: 'faaafe', title: 'Invitations on the road', sm: 'Fa’aafe',
    situation: 'Walking on the road', topic: 'Socialising',
    competencies: ['Answer when people call out to invite you in', 'Accept or decline politely', 'Say where you’re going'],
    sections: [
      { title: 'Invitations you’ll hear', phrases: [
        ['Susū maia i le mea’ai.', 'Come and have something to eat.'],
        ['Susū maia e mālōlō.', 'Come in and rest.'],
        ['Afe maia.', 'Come in (turn in here).'],
      ] },
      { title: 'Accepting or declining', phrases: [
        ['Ua lelei, fa’afetai.', 'OK, thank you.'],
        ['Tautala tū atu.', 'Excuse me for talking while standing.'],
        ['Leai, fa’afetai.', 'No, thank you.'],
      ] },
      { title: 'Where are you going?', phrases: [
        ['’Ā fa’apēfea?', 'Where are you going?'],
        ['O fea e te alu i ai?', 'Where are you going?'],
        ['’Ā ’e alu i le lotu?', 'Are you going to church?'],
        ['Ioe, o le ’ā ou alu i le lotu.', 'Yes, I’m going to church.'],
        ['So’u alu.', 'I’m on my way.'],
        ['’Ia, susū ia.', 'OK, go ahead.'],
      ] },
      { title: 'Words', phrases: [
        ['susū maia / afe maia', 'come in'], ['maliu maia / afio maia', 'come in (to an orator / a chief)'], ['ōmaia', 'come (more than one)'],
        ['mālōlō maia', 'come and rest'], ['āga’i', 'head towards'], ['tī', 'tea, breakfast'], ['mālū taeao', 'breakfast'],
      ] },
    ],
    culture: [['Fa’aafe', 'Samoan hospitality shows in these everyday invitations. As you walk along the road, people will call out to invite you in to rest or eat. Stop, answer politely and carry on. Usually a polite refusal is expected, but if you’re hungry or tired, or know the family well, you can accept: just go in. Few words are needed, and when you decline, you usually give a reason.']],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['Susū maia i le mea’ai.', 'Come and have something to eat.'], ['Leai, fa’afetai.', 'No, thank you.'], ['Tautala tū atu.', 'Excuse me for talking while standing.'], ['’Ia, susū ia.', 'OK, go ahead.']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Susū maia e ', 'mālōlō', '.', ['alu', 'fea']],
        ['O fea e te alu i ', 'ai', '?', ['fea', 'lotu']],
        ['Ua lelei, ', 'fa’afetai', '.', ['susū', 'leai']],
      ] },
    ],
  },
  {
    n: 31, book: 32, id: 'adjectives', title: 'Describing things', sm: 'Upu fa’amatala',
    topic: 'Adjectives', competencies: ['Describe things with one or more words', 'Use describing phrases', 'Ask what someone or something is like'],
    sections: [
      { title: 'After the noun', phrases: [
        ['O Sāmoa le atunu’u vevela.', 'Samoa is a hot country.', 'the country hot'],
        ['Ua mū le fale fou.', 'The new house has burnt down.'],
        ['Ou te fiafia i talo tao.', 'I like baked taro.'],
        ['Ua ma’i le fafine pa’e’e.', 'The thin woman is sick.'],
        ['Na leiloa la’u pua’a pulepule uli.', 'My black spotted pig is lost.'],
        ['Ou te lē fiafia i se ’ofu piniki mālosi.', 'I don’t like a bright pink dress.'],
      ] },
      { title: 'Describing phrases', phrases: [
        ['E fiafia tamaiti i tusi ata.', 'Children like picture books.'],
        ['O le teine ’aulelei o Sose ua alu i Fiti.', 'Sose, the pretty girl, has gone to Fiji.'],
        ['Ua ma’i le tamāloa leoleopō i le falema’i.', 'The night watchman at the hospital is sick.'],
      ] },
      { title: 'What’s it like?', phrases: [
        ['E fa’apēfea le tau?', 'How’s the weather?'],
        ['E ā lou pule?', 'How’s your boss?'],
        ['E fa’apē’ī le fafine?', 'What does the woman look like?'],
        ['E vevela i Aokuso.', 'It’s hot in August.'],
        ['E lelei lo’u pule.', 'My boss is good.'],
        ['E lāpo’a le fafine.', 'The woman is big.'],
        ['E ’umi le fafine.', 'The woman is tall.'],
      ] },
      { title: 'Describing words', phrases: [
        ['vevela', 'hot'], ['mālūlū', 'cold'], ['fou', 'new'], ['tuai', 'old, late'], ['mata', 'raw'], ['vela', 'cooked'], ['tao', 'baked'],
        ['puta', 'fat'], ['pa’e’e', 'thin'], ['mālosi', 'strong'], ['vaivai', 'weak'], ['poto', 'clever'], ['valea', 'silly'],
        ['pu’upu’u', 'short'], ['’umi', 'long, tall'], ['susū', 'wet'], ['mago', 'dry'], ['lelei', 'good'], ['leaga', 'bad'],
        ['agalelei', 'kind'], ['agaleaga', 'unkind'], ['agamalū', 'gentle'], ['fa’anoanoa', 'sad'], ['’aulelei', 'good-looking'],
        ['mūmū', 'red'], ['lanumoana', 'blue'], ['lanumeamata', 'green'], ['samasama', 'yellow'], ['pa’epa’e', 'white'], ['uliuli', 'black'],
      ] },
    ],
    notes: [
      ['Describing words come after', 'Describing words come after the noun: le fale fou, “the new house”; talo tao, “baked taro”.'],
      ['Three ways to ask', 'E ā? asks how something is. E fa’apēfea? is often about someone’s personality, and E fa’apē’ī? about how they look.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match the opposites', pairs: [['vevela', 'mālūlū'], ['fou', 'tuai'], ['puta', 'pa’e’e'], ['susū', 'mago'], ['lelei', 'leaga'], ['agalelei', 'agaleaga']] },
      { type: 'match', prompt: 'Match the colours', pairs: [['mūmū', 'red'], ['lanumoana', 'blue'], ['lanumeamata', 'green'], ['samasama', 'yellow'], ['uliuli', 'black']] },
    ],
  },
  {
    n: 32, book: 33, id: 'invitations', title: 'Making and answering invitations', sm: 'Vala’aulia',
    topic: 'Socialising', competencies: ['Ask if someone is free', 'Invite them', 'Accept, or say no and give a reason'],
    sections: [
      { title: 'Are you free?', phrases: [
        ['O ā au mea e fai nānei?', 'What are you doing later?'],
        ['E te avanoa taeao?', 'Are you free tomorrow?'],
        ['E lē iloa. E ā?', 'Don’t know. Why?'],
        ['’Aiseā ua ’e fesili ai?', 'Why do you ask?'],
      ] },
      { title: 'Inviting', phrases: [
        ['E te sau i lo’u asofānau?', 'Will you come to my birthday?'],
        ['Tā te lē tafafao?', 'Shall we sit and chat?', 'why don’t we'],
      ] },
      { title: 'Yes or no', phrases: [
        ['Mānaia fo’i.', 'That would be nice.'],
        ['Oi, ’ia lelei.', 'Oh, OK, good.'],
        ['Ua lelei, ’ou te alu atu.', 'OK, I’ll come.'],
        ['Malie, ou te lē avanoa.', 'Sorry, I’m not free.'],
        ['Malie, e fai la’u ā’oga.', 'Sorry, I have a class.'],
      ] },
      { title: 'Words', phrases: [
        ['nānei', 'later today'], ['taeao', 'tomorrow'], ['afiafi', 'evening'], ['pō taeao', 'tomorrow night'], ['tala atu taeao', 'the day after tomorrow'],
        ['asofānau', 'birthday'], ['pāti', 'party'], ['tafaoga', 'picnic, outing'], ['fa’alavelave', 'family occasion'],
        ['nofonofo', 'sit around'], ['tafafao / eva', 'go out, chat'], ['matamata', 'watch'], ['leo', 'look after the house'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['E te avanoa taeao?', 'Are you free tomorrow?'], ['Malie, ou te lē avanoa.', 'Sorry, I’m not free.'], ['Ua lelei, ’ou te alu atu.', 'OK, I’ll come.'], ['E te sau i lo’u asofānau?', 'Will you come to my birthday?']] },
      { type: 'order', prompt: 'Put the conversation in order', lines: ['O ā au mea e fai nānei?', 'E lē iloa. E ā?', 'E te sau i lo’u asofānau?', 'Ua lelei, ’ou te alu atu.'] },
    ],
  },
  {
    n: 33, book: 34, id: 'transport', title: 'Buses and taxis', sm: 'Pasi ma ta’avale la’itiiti',
    topic: 'Transport', competencies: ['Ask which bus goes where, the fare and the time', 'Take a taxi and give directions', 'Pay and say goodbye'],
    sections: [
      { title: 'Which bus?', phrases: [
        ['Fa’amolemole, o le fea pasi e alu i Moto’otua?', 'Excuse me, which bus goes to Moto’otua?'],
        ['O le pasi lanumeamata.', 'The green bus.'],
        ['O le pasi a Simi.', 'Simi’s bus.'],
        ['O fea e alu i ai le pasi lale?', 'Where does that bus go?'],
        ['E fia le pāsese i Alafua?', 'How much is the fare to Alafua?'],
        ['E 50 sene.', 'It’s 50 sene.'],
      ] },
      { title: 'When does it go?', phrases: [
        ['O le ā le taimi o le pasi i Sāfata?', 'What time is the bus to Sāfata?'],
        ['E alu pe ’ā tā le lua.', 'It goes at two o’clock.'],
        ['E alu pe ’ā tumu.', 'It goes when it’s full.'],
        ['E alu pe ’ā sau le ’aveta’avale.', 'It goes when the driver comes.'],
      ] },
      { title: 'Taking a taxi', phrases: [
        ['E iai sau pāsese, fa’amolemole?', 'Have you got a passenger, please?', '', 'Asking if a taxi is free'],
        ['Leai.', 'No.'],
        ['Tā ō atu i Moto’otua, fa’amolemole.', 'Let’s go to Moto’otua, please.'],
        ['Afe i lou itū tauagavale.', 'Turn left.'],
        ['Afe i lou itū taumatau.', 'Turn right.'],
        ['Le fale pālagi pa’epa’e lenā.', 'That white house there.'],
        ['E fia le pāsese?', 'How much is it?'],
        ['E lua tālā.', 'Two tālā.'],
        ['Fa’afetai lava. Tōfā soifua.', 'Thank you very much. Goodbye.'],
      ] },
      { title: 'Words', phrases: [
        ['pasi', 'bus'], ['ta’avale la’itiiti', 'taxi'], ['’aveta’avale', 'driver'], ['pāsese', 'fare; passenger'], ['ītūlā', 'hour'],
        ['totogi', 'pay'], ['tāofi', 'stop (a car)'], ['fa’atali', 'wait'], ['ui', 'pass by'], ['tatala', 'open'], ['tapuni', 'close'], ['o le fea', 'which'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['E fia le pāsese?', 'How much is the fare?'], ['E alu pe ’ā tumu.', 'It goes when it’s full.'], ['Afe i lou itū tauagavale.', 'Turn left.'], ['O le fea pasi?', 'Which bus?']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O le ', 'fea', ' pasi e alu i Moto’otua?', ['fia', 'ā']],
        ['E ', 'fia', ' le pāsese i Alafua?', ['fea', 'ai']],
        ['E alu pe ’ā ', 'tā', ' le lua.', ['tumu', 'sau']],
      ] },
    ],
  },
  {
    n: 34, book: 35, id: 'spoken', title: 'Everyday spoken Samoan', sm: 'Gagana tautala',
    topic: 'Spoken language', competencies: ['Understand the short forms people use when talking', 'Answer everyday spoken greetings', 'Know some common sayings'],
    sections: [
      { title: 'Short forms', phrases: [
        ['ua’e', 'ua ’e: have you', '', 'Spoken / written'], ['la’u', 'o le ’ā ’ou: I will'], ['so’u', 'se’i o’u: let me, I have to'],
        ['sa’u', 'sa ’ou: I did'], ['la’a', 'o le ’ā: it will'], ['sa’e', 'sa ’e: did you'], ['te', 'e te: do you'],
        ['no’u', 'na ou: I did'], ['la', 'o le ā: what'], ['fa’afefea', 'fa’apēfea: how'], ['ta’i / matua’i', 'very'], ['ū', '’ai: eat'],
      ] },
      { title: 'Spoken greetings', phrases: [
        ['O ā mai lau susuga?', 'How are you, sir / madam?'],
        ['O ā mai ’oe le tama faigatā?', 'How are you, tough guy?', '', 'A joking greeting'],
        ['O fa’afefea mai tātou?', 'How are we all?'],
        ['O ā mai lou ola?', 'How’s life?'],
        ['O tātā lou fatu?', 'Is your heart still beating?', '', 'A joking “are you alive?”'],
        ['Manuia lava vatu lau susuga.', 'Fine, thanks, sir.'],
        ['Tātā le fatu.', 'The heart’s still beating.'],
        ['Manuia mea uma.', 'Everything’s fine.'],
        ['Lelei lava le Atua ’ae leaga le tagata.', 'God is good, but people are bad.', '', 'A joking reply'],
      ] },
      { title: 'In the morning', phrases: [
        ['Ua’e usu mai?', 'You’re up and about early?'],
        ['Ī, ua ’ou sau.', 'Yes, I’m here.'],
        ['Fa’afefea na’e sau?', 'How did you get here?'],
        ['No’u sau i le pasi.', 'I came by bus.'],
        ['Te alu i fea?', 'Where are you going?'],
        ['Te alu te fa’atau.', 'I’m going shopping.'],
      ] },
      { title: 'What did you do?', phrases: [
        ['O au mea sa fai?', 'What did you do?'],
        ['Sa’u moe.', 'I slept.'], ['Sa’u alu i Apia.', 'I went to Apia.'], ['Sa’u tāmea.', 'I did the washing.'],
        ['Sa’e faigaluega?', 'Did you work today?'], ['Ī, sa’u faigaluega.', 'Yes, I worked.'],
        ['La lau mea e fai taeao?', 'What are you doing tomorrow?'],
      ] },
      { title: 'Leaving and sayings', phrases: [
        ['La’u alu, la’a timu.', 'I’m going, it’s going to rain.'],
        ['Tā ō, la’a timu.', 'Let’s go, it’s going to rain.'],
        ['Se ’aua te alu.', 'Please don’t go.'],
        ['Ta’i ’aulelei lau uō.', 'Your friend is really good-looking.'],
        ['Tuai ’e faigatā tele.', 'You’re very late.'],
        ['Ua uma lā! / Ua uma lālā!', 'That’s great!'],
        ['Ua ifi tātou.', 'We’re finished.'],
        ['Tātou mālepe.', 'Let’s break up (and go home).'],
        ['Taimi o le ū.', 'Time to eat.'],
      ] },
    ],
    notes: [['Spoken and written', 'Everyday speech runs words together: sa ’ou becomes sa’u, o le ’ā ’ou becomes la’u, e te alu becomes te alu. You’ll hear these all the time, but write the full forms.']],
    practice: [
      { type: 'match', prompt: 'Match the short form to the full form', pairs: [['la’u', 'o le ’ā ’ou'], ['sa’u', 'sa ’ou'], ['so’u', 'se’i o’u'], ['la’a', 'o le ’ā'], ['no’u', 'na ou'], ['ua’e', 'ua ’e']] },
      { type: 'reveal', prompt: 'Say these in English, then check', items: [['Sa’u moe.', 'I slept.'], ['La’u alu, la’a timu.', 'I’m going, it’s going to rain.'], ['Ua uma lā!', 'That’s great!'], ['Taimi o le ū.', 'Time to eat.']] },
    ],
  },
  {
    n: 35, book: 36, id: 'ai', title: 'The little word “ai”', sm: 'Ai',
    topic: 'Grammar', competencies: ['Use ai in questions with when, why, who and what', 'Use i ai for “to it / to whom”', 'Answer these questions'],
    sections: [
      { title: 'Ai after the verb', phrases: [
        ['O le ā le mea ua ’e vaivai ai?', 'What made you tired?'],
        ['O la’u galuega ua ’ou vaivai ai.', 'My work made me tired.'],
        ['Ua ’ou vaivai i la’u galuega.', 'I’m tired from my work.'],
        ['O anafea na ’e sau ai i Sāmoa?', 'When did you come to Samoa?'],
        ['Na ou sau i le aso 18 o Tēsema.', 'I came on the 18th of December.'],
        ['O āfea e te toe alu ai?', 'When will you go back?'],
      ] },
      { title: 'I ai: to it, to whom', phrases: [
        ['O fea sa ’e alu i ai?', 'Where did you go?'],
        ['Sa ou alu i Apia.', 'I went to Apia.'],
        ['O ai e te alofa i ai?', 'Who do you love?'],
        ['Ou te alofa iā Sina.', 'I love Sina.'],
        ['O ai na ’e ’avea i ai le peni?', 'Who did you give the pen to?'],
        ['Na ’ou ’avea le peni iā Toma.', 'I gave the pen to Toma.'],
      ] },
      { title: 'Words', phrases: [
        ['vaivai', 'tired'], ['fiafia', 'happy'], ['fa’anoanoa', 'sad'], ['tagi', 'cry'], ['ita', 'angry'], ['’ata', 'laugh'], ['alofa', 'love'],
        ['moe ’umi', 'sleep in'], ['alapō', 'get up early'], ['su’esu’e ’umi', 'study for a long time'],
      ] },
    ],
    notes: [
      ['When to use ai', 'Ai points back to something already mentioned: a time, a place, a person or an idea. Questions starting with O āfea, O anafea, O le ā le mea, ’Aiseā and O ai take ai after the verb.'],
      ['I ai', 'When the action is directed at something or someone, ai comes with i: O fea sa ’e alu i ai? “Where did you go (to)?”.'],
    ],
    practice: [
      { type: 'gap', prompt: 'ai or i ai?', items: [
        ['O anafea na ’e sau ', 'ai', ' i Sāmoa?', ['i ai', 'iā']],
        ['O fea sa ’e alu ', 'i ai', '?', ['ai', 'iā']],
        ['’Aiseā na ’e tagi ', 'ai', '?', ['i ai', 'fea']],
        ['O ai e te alofa ', 'i ai', '?', ['ai', 'mai']],
      ] },
    ],
  },
  {
    n: 36, book: 37, id: 'transitive', title: 'Verbs with an object', sm: 'Veape',
    topic: 'Grammar', competencies: ['Know when to add -a or -ina to a verb', 'Use the passive with e', 'Make verbs like “put to sleep” with fa’a-'],
    sections: [
      { title: 'With an object', phrases: [
        ['Ou te tusia le tusi.', 'I’m writing the letter.'],
        ['Ou te tusiina le tusi.', 'I’m writing the letter.', '', '-a and -ina mean the same'],
        ['Ou te tusi i lo’u tamā.', 'I’m writing to my father.', '', 'No object: no ending, and i after the verb'],
        ['E le’i tapunia.', 'It isn’t closed.'],
        ['Na tusi e Toma le tusi.', 'Toma wrote the letter.', '', 'e marks who did it'],
      ] },
      { title: 'Commands and questions', phrases: [
        ['Tusi le tusi.', 'Write the letter.', '', 'Commands never take the ending'],
        ['’Ai le talo.', 'Eat the taro.'],
        ['O ai na tusiina le tusi?', 'Who wrote the letter?'],
        ['O anafea sa ’e mauaina ai le tusi?', 'When did you get the letter?'],
      ] },
      { title: 'Making verbs with fa’a-', phrases: [
        ['Sa ’ou ’aia le talo.', 'I ate the taro.'],
        ['Sa mātou ’a’ai i le Tusitala.', 'We ate at the Tusitala.', '', 'Plural verbs don’t take the ending'],
        ['Ou te fa’amoeina le pepe.', 'I’m putting the baby to sleep.'],
        ['Sa ’ou fa’atā’elea le pepe.', 'I bathed the baby.'],
        ['Ou te tatalaina le faitoto’a.', 'I’m opening the door.'],
      ] },
    ],
    notes: [
      ['-a and -ina', 'Add -a or -ina when a verb acts on an object: tusi → tusia / tusiina. Leave it off when there’s no object, in commands, and with plural verbs.'],
      ['Verbs ending in a', 'If the verb already ends in a, add -ina (tatalaina), not another a.'],
      ['Fa’a-', 'Fa’a- before some verbs means “make someone do it”: moe (sleep) → fa’amoeina (put to sleep); tā’ele (bathe) → fa’atā’elea (bathe someone).'],
    ],
    practice: [
      { type: 'gap', prompt: 'Choose the right verb', items: [
        ['Ou te ', 'tusia', ' le tusi.', ['tusi i', 'tusitusi']],
        ['', 'Tusi', ' le tusi! (command)', ['Tusia', 'Tusiina']],
        ['Ou te ', 'tatalaina', ' le faitoto’a.', ['tatalaa', 'tatala i']],
        ['Sa ’ou ', 'fa’atā’elea', ' le pepe.', ['tā’ele', 'tā’elea']],
      ] },
    ],
  },
  {
    n: 37, book: 38, id: 'geography', title: 'Places and directions', sm: 'Fa’afanua',
    topic: 'Geography', competencies: ['Use north, south, east and west', 'Name countries, continents and oceans', 'Say where places are'],
    sections: [
      { title: 'Directions', phrases: [
        ['mātū', 'north'], ['sāute', 'south'], ['sasa’e', 'east'], ['sisifo', 'west'], ['ekueta', 'equator'],
        ['konetineta', 'continent'], ['vasa', 'ocean'], ['sami', 'sea'], ['atunu’u', 'country'], ['motu', 'island'], ['fa’afanua', 'map'],
      ] },
      { title: 'Where is it?', phrases: [
        ['O fea le atunu’u o Toga?', 'Where is Tonga?'],
        ['O Toga lā e i sasa’e o Fiti.', 'Tonga is east of Fiji.'],
        ['’Aiseā e vevela ai Sāmoa?', 'Why is Samoa hot?'],
        ['E vevela Sāmoa ’auā e latalata i le ekueta.', 'Samoa is hot because it’s close to the equator.'],
        ['O Sāmoa e i le sāute o le ekueta.', 'Samoa is south of the equator.'],
      ] },
      { title: 'Countries and oceans', phrases: [
        ['Toga', 'Tonga'], ['Fiti', 'Fiji'], ['Tūvalu', 'Tuvalu'], ['Niu Sila', 'New Zealand'], ['Ausetālia', 'Australia'],
        ['Unaite Setete', 'United States'], ['Saina', 'China'], ['Iāpani', 'Japan'], ['Siāmani', 'Germany'], ['Peretānia', 'Britain'], ['Kānata', 'Canada'],
        ['Amerika i Mātū', 'North America'], ['Europa', 'Europe'], ['’Āsia', 'Asia'], ['Aferika', 'Africa'],
        ['Vasa Pasefika', 'Pacific Ocean'], ['Vasa Atalani', 'Atlantic Ocean'], ['Vasa Initia', 'Indian Ocean'],
      ] },
      { title: 'Land words', phrases: [
        ['laumua', 'capital'], ['taulaga', 'town, harbour'], ['mauga', 'mountain'], ['vaitafe', 'river'], ['faga', 'bay'], ['vanu', 'valley'],
        ['talafātai', 'coast'], ['itūmālō', 'district'], ['mamao', 'far'], ['latalata', 'near'], ['maualuga', 'high'], ['mafola', 'flat'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match the directions', pairs: [['mātū', 'north'], ['sāute', 'south'], ['sasa’e', 'east'], ['sisifo', 'west']] },
      { type: 'match', prompt: 'Match the places', pairs: [['Fiti', 'Fiji'], ['Toga', 'Tonga'], ['Peretānia', 'Britain'], ['Vasa Pasefika', 'Pacific Ocean'], ['Saina', 'China']] },
    ],
  },
  {
    n: 38, book: 39, id: 'peace-corps', title: 'Explaining why you’re here', sm: 'Pisikoa',
    topic: 'Talking about your work', competencies: ['Explain the aims of the Peace Corps', 'Say what volunteers do', 'Answer questions about your stay'],
    sections: [
      { title: 'What is the Peace Corps?', phrases: [
        ['O le ā le uiga o le upu Peace Corps?', 'What does “Peace Corps” mean?'],
        ['O le fesoasoani alofa.', 'Kind help.'],
        ['’Aiseā e ōmai ai Pisikoa i Sāmoa?', 'Why do Peace Corps volunteers come to Samoa?'],
        ['E fesoasoani e a’oa’o tagata.', 'To help teach people.'],
      ] },
      { title: 'What do volunteers do?', phrases: [
        ['O ā galuega a Pisikoa e fai?', 'What jobs do volunteers do?'],
        ['O le to’atele o faiā’oga.', 'Many are teachers.'],
        ['E fa’alagolago i agava’a o Pisikoa.', 'It depends on the volunteers’ skills.'],
        ['Na fa’apēfea ona ’avea ’oe ma Pisikoa?', 'How did you become a volunteer?'],
        ['Sa ’ou tusi talosaga i Uosigitone.', 'I sent an application to Washington.'],
      ] },
      { title: 'Your stay', phrases: [
        ['O le ā le ’umi e galue ai se Pisikoa?', 'How long does a volunteer work?'],
        ['E lua tausaga.', 'Two years.'],
        ['’Aiseā tou te a’oina ai le fa’asāmoa?', 'Why do you learn Samoan?'],
        ['E aogā pe ’ā talanoa ma tagata Sāmoa.', 'It’s useful for talking with Samoans.'],
        ['Fa’afetai tele, ua ’ou mālamalama.', 'Thank you very much, I understand.'],
      ] },
      { title: 'Words', phrases: [
        ['upu', 'word'], ['uiga', 'meaning'], ['fesoasoani', 'help'], ['aganu’u', 'culture'], ['mālamalamaga', 'understanding'],
        ['tusi talosaga', 'application'], ['totōgi', 'pay'], ['fa’alagolago', 'depend'], ['vāega', 'group'], ['agava’a', 'skills'],
      ] },
    ],
    notes: [['Adapting this lesson', 'This lesson was written for Peace Corps volunteers. The same patterns work for explaining any reason you’re in Samoa: O a’u o le faiā’oga (I’m a teacher), Ou te fesoasoani i le Ekalesia (I help at the Church).']],
    practice: [
      { type: 'match', prompt: 'Match each phrase', pairs: [['O le fesoasoani alofa.', 'Kind help.'], ['O le to’atele o faiā’oga.', 'Many are teachers.'], ['E lua tausaga.', 'Two years.'], ['Ua ’ou mālamalama.', 'I understand.']] },
    ],
  },
  {
    n: 39, book: 40, id: 'weather', title: 'The weather', sm: 'O le tau',
    topic: 'Weather', competencies: ['Ask about and describe the weather', 'Talk about yesterday’s weather', 'Know Samoa’s two seasons'],
    sections: [
      { title: 'How’s the weather?', phrases: [
        ['E fa’apēfea le tau i Sāmoa?', 'What’s the weather like in Samoa?'],
        ['E timu ma vevela.', 'It’s wet and hot.'],
        ['Fa’amata e timu?', 'Do you think it will rain?'],
        ['Masalo.', 'Maybe.'],
        ['Ua lagilelei le tau.', 'The weather is fine.'],
        ['Ua lelei lava le tau.', 'The weather has been really good.'],
        ['Ua loulouā le tau i lenei vaiaso.', 'It’s been stormy this week.'],
      ] },
      { title: 'Last night', phrases: [
        ['Na matagi anapō?', 'Was it windy last night?'],
        ['Na matagi tele anapō.', 'It was very windy last night.'],
        ['Na malū lava anapō.', 'It was very calm last night.'],
      ] },
      { title: 'Seasons', phrases: [
        ['O ā māsina e māsani ona afā ai Sāmoa?', 'When is the cyclone season?'],
        ['E māsani ona afā iā Ianuari, Fepuari po’o Mati.', 'Cyclones usually come in January, February or March.'],
        ['E fia tau i Sāmoa?', 'How many seasons are there in Samoa?'],
        ['Na’o le lua.', 'Only two.'],
        ['O le tau vevela ma le tau susū.', 'The hot season and the wet season.'],
      ] },
      { title: 'Weather words', phrases: [
        ['lā', 'sunny'], ['timu', 'rain'], ['tīmuga', 'heavy rain'], ['ma’ulu’ulu', 'shower'], ['vevela', 'hot'], ['mālūlū', 'cold'],
        ['matagi', 'wind, windy'], ['malū', 'calm'], ['lagilelei', 'fine'], ['loulouā', 'stormy'], ['afā', 'cyclone'], ['’auaoa', 'cloudy'],
        ['paolo', 'shady'], ['pogisā', 'dark'], ['mālamalama', 'bright'], ['Vaito’elau', 'the dry season'], ['Vaipalolo', 'the wet season'],
        ['anapō', 'last night'], ['anataeao', 'this morning'], ['nei aso', 'these days'],
      ] },
    ],
    culture: [
      ['Samoa’s climate', 'Samoa lies about fourteen degrees south of the equator. The trade winds blow most of the year and keep it cool for the latitude. The seasons are wet (Vaipalolo), roughly November to April and hotter and more humid, and dry (Vaito’elau), May to October. The winds have names: the Tuaoloa (south-east trades), the Toelau (north-east), the Mātū (north) and the Toga (south-west).'],
      ['Weather signs', 'Samoans have many weather sayings. Cockroaches flying at night mean the weather will change. The cry of the ti’otala (kingfisher) means rain. A rainbow means some rain, but not much. A ring around the moon means plenty of fish and a good night for fishing. And, as everywhere, after the storm comes the calm.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each word', pairs: [['timu', 'rain'], ['matagi', 'wind'], ['afā', 'cyclone'], ['lagilelei', 'fine weather'], ['malū', 'calm'], ['vevela', 'hot']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['Na ', 'matagi', ' tele anapō.', ['afā', 'lā']],
        ['Fa’amata e ', 'timu', '?', ['matagi', 'malū']],
        ['O le tau vevela ma le tau ', 'susū', '.', ['mālūlū', 'lelei']],
      ] },
    ],
  },
  {
    n: 40, book: 41, id: 'gift', title: 'Presenting a gift', sm: 'O le oso ma le meālofa',
    situation: 'With your Samoan family', topic: 'Socialising',
    competencies: ['Give a short speech presenting a food gift (oso)', 'Give a speech of thanks when you leave', 'Answer the family’s thanks'],
    sections: [
      { title: 'Presenting an oso', phrases: [
        ['O si oso lea mo lō tātou ’āiga.', 'Here’s a little food gift for our family.'],
        ['’Ia manuia lā tātou mafutaga.', 'May our time together be blessed.'],
        ['Fa’afetai i le Atua ua tātou fe’iloa’i manuia.', 'Thank God we have met in good health.'],
        ['Talia mai lo’u oso itiiti lea mo le ’āiga.', 'Please accept my small gift for the family.'],
        ['’Ia manuia.', 'Every blessing.'],
      ] },
      { title: 'Thanks when you leave', phrases: [
        ['O se taimi fa’anoanoa lenei iā te a’u.', 'This is a sad time for me,'],
        ['ona ua lata mai le taimi tātou te taumāvae ai.', 'because it’s nearly time for us to say goodbye.'],
        ['E suamalie feiloa’iga ’ae ’o’ona tēte’aga.', 'Meeting is sweet, but parting is bitter.', '', 'A Samoan saying'],
        ['Fa’afetai le alofa, fa’afetai le agalelei.', 'Thank you for your love and your kindness.'],
        ['O le ā sou sesē, fa’amāgalo mai.', 'If I have done anything wrong, forgive me.'],
        ['O si a’u meālofa fa’atauva’a lea.', 'Here is my humble gift.'],
        ['E le’o se taui. Alofa ma talia mai.', 'It isn’t payment. Please accept it.'],
        ['Soifua.', 'Goodbye (and good health).'],
      ] },
      { title: 'Answering thanks', phrases: [
        ['Fa’afetai lava.', 'Thank you very much.'],
        ['E lē āfāina.', 'You’re welcome.', 'it doesn’t matter'],
      ] },
      { title: 'Words', phrases: [
        ['oso', 'food gift (brought on a visit)'], ['meālofa', 'gift'], ['mafutaga', 'fellowship, time together'], ['feiloa’i', 'meet'],
        ['taumāvae', 'say goodbye'], ['tēte’aga', 'parting'], ['talia', 'accept'], ['talosia', 'hope, pray'], ['itiiti', 'small'],
        ['fa’atauva’a', 'humble, small'], ['agalelei', 'kindness'], ['sesē', 'wrong'], ['fa’amāgalo', 'forgive'], ['taui', 'payment, reward'],
      ] },
    ],
    culture: [
      ['The oso', 'Samoans are some of the most generous hosts in the world, and hospitality goes hand in hand with giving back. An oso is a food gift you bring when you visit another family. Visitors from the country bring things their hosts seldom get, such as fish, palolo, taro or a cooked umu; visitors from overseas bring tinned food, biscuits and sweets. People also often bring an oso home for the children after work or shopping. When a group brings a gift to a village, it’s announced loudly for everyone to hear.'],
      ['Other presentations', 'Other traditional gifts include the sua, a set of gifts led by a drinking coconut and including food and a fine mat, given to honour guests or at weddings, births, church openings and chiefs’ funerals; the laulautasi, baskets of food presented to guests; and the ta’alolo, a procession bringing fine mats, food and money to welcome important visitors.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each word', pairs: [['oso', 'food gift'], ['meālofa', 'gift'], ['talia', 'accept'], ['fa’amāgalo', 'forgive'], ['agalelei', 'kindness']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['O si ', 'oso', ' lea mo lō tātou ’āiga.', ['taui', 'sesē']],
        ['E suamalie feiloa’iga ’ae ', '’o’ona', ' tēte’aga.', ['lelei', 'fiafia']],
        ['E lē ', 'āfāina', '.', ['talia', 'manuia']],
      ] },
    ],
  },
  {
    n: 41, book: 42, id: 'feelings', title: 'Expressing feelings', sm: 'Lagona',
    topic: 'Feelings', competencies: ['Ask how someone is feeling and why', 'Describe your feelings', 'Say how something made you feel'],
    sections: [
      { title: 'What’s wrong?', phrases: [
        ['’Aiseā ua ’e fa’anoanoa ai?', 'Why are you sad?'],
        ['’Aiseā ua ’e ita ai?', 'Why are you angry?'],
        ['O le ā le mea ua tupu?', 'What’s happened?'],
        ['O le ā le mea e te tagi ai?', 'Why are you crying?'],
      ] },
      { title: 'Because…', phrases: [
        ['Leaga e tautalaititi le tama.', 'Because the boy is cheeky.'],
        ['’Auā ua leiloa la’u maile.', 'Because I’ve lost my dog.'],
        ['Ou te lē fiafia i lou tuai so’o.', 'I’m not happy that you’re always late.'],
        ['Ua ’ou vaivai tele i lenei aso.', 'I’m very tired today.'],
        ['Ou te fiafia tele i le pese lenā.', 'I really like that song.'],
        ['Ua ’ou popole tele.', 'I’m very worried.'],
        ['Ua ’ou ita tele.', 'I’m really angry.'],
      ] },
      { title: 'A conversation', phrases: [
        ['E te fa’ama’ima’i?', 'Are you feeling sick?'],
        ['Leai, lē fiafia.', 'No, just not happy.'],
        ['Ua pa’ū lo’u fale.', 'My house has fallen down.'],
        ['Tālofa e!', 'Oh, I’m sorry!', '', 'An expression of sympathy'],
        ['Ua ou ita i lo’u atali’i.', 'I’m angry with my son.'],
        ['Ua nonoa le solofanua i le pou o le fale.', 'He tied the horse to the house post.'],
        ['E ōmai taeao mālō.', 'Guests are coming tomorrow.'],
        ['Ou te alu e fa’atau ni fao.', 'I’m going to buy some nails.'],
      ] },
      { title: 'Feeling words', phrases: [
        ['fiafia', 'happy'], ['fa’anoanoa', 'sad'], ['ita', 'angry'], ['popole', 'worried'], ['fa’ama’ima’i', 'feeling sick'], ['vaivai', 'tired'],
        ['tagi', 'cry'], ['tupu', 'happen'], ['tautalaititi', 'cheeky'], ['Tālofa e!', 'Oh, I’m sorry!'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match each feeling', pairs: [['fiafia', 'happy'], ['fa’anoanoa', 'sad'], ['ita', 'angry'], ['popole', 'worried'], ['vaivai', 'tired']] },
      { type: 'gap', prompt: 'Fill the gap', items: [
        ['’Aiseā ua ’e fa’anoanoa ', 'ai', '?', ['i ai', 'fea']],
        ['O le ā le mea ua ', 'tupu', '?', ['tagi', 'ita']],
        ['Ua ’ou ', 'popole', ' tele.', ['tupu', 'tagi']],
      ] },
    ],
  },
  {
    n: 42, book: 43, id: 'samoan-medicine', title: 'Samoan medicine', sm: 'Vai Sāmoa',
    topic: 'Culture', competencies: ['Know the words for Samoan healers and treatments', 'Understand questions about medicine and how often to take it', 'Learn some plant names'],
    sections: [
      { title: 'Asking about plants', phrases: [
        ['O ā lā’au nā?', 'What are those plants?'],
        ['E aogā i ma’i o tamaiti.', 'It’s used for children’s illnesses.'],
        ['O ā laulā’au e fa’aaogā?', 'What leaves do you use?'],
      ] },
      { title: 'How often?', phrases: [
        ['E inu fa’afia i le aso?', 'How many times a day do you drink it?'],
        ['Fa’alua i le aso.', 'Twice a day.'],
        ['Tasi i le taeao, tasi i le afiafi.', 'Once in the morning and once in the evening.'],
        ['E fofō fa’afia i le aso?', 'How many times a day is the massage?'],
      ] },
      { title: 'A conversation', phrases: [
        ['E te ma’i?', 'Are you sick?'],
        ['Ua tīgā lo’u ulu.', 'I have a headache.'],
        ['E te mana’o e fofō?', 'Would you like a massage?'],
      ] },
      { title: 'Words', phrases: [
        ['taulāsea', 'traditional healer (herbal medicine)'], ['fofō', 'traditional healer; massage'], ['vai mili', 'massage oil'],
        ['vai inu', 'medicine to drink'], ['mumu', 'a childhood illness with red skin'], ['lā’au', 'plant, tree'], ['laulā’au', 'leaves'],
        ['lautī', 'ti leaf'], ['nonu', 'noni'], ['fiu', 'ginger'], ['suāu’u Sāmoa', 'Samoan coconut oil'], ['fa’aaogā', 'use'],
        ['fufulu', 'wash'], ['fa’apuna', 'boil'], ['fa’ama’alili', 'let it cool'], ['tīgā', 'pain, sore'], ['ma’i', 'sick'],
      ] },
    ],
    notes: [['About this lesson', 'The original handbook lesson also listed traditional remedies for particular illnesses. GSAL leaves those out: it teaches the language, and isn’t a guide to treatment.']],
    culture: [
      ['Samoan healers', 'Doctors, prescription medicine and hospitals came to Samoa fairly late in the twentieth century, and life, sickness and death were long handled by Samoan healers using herbs, leaves and nature. The taulāsea is a healer of herbal medicine, especially for illnesses linked to spirits. Fofō is the general word for a Samoan healer. Some specialise in sprains and fractures or children’s illnesses, and most have their own massage oils (vai mili) and medicines to drink (vai inu). Remedies are usually passed down within a family, so each fofō treats things a little differently.'],
      ['Still in use', 'Many childhood illnesses, especially mumu in its many kinds, are seen as the fofō’s area, and many Samoans believe no child of Samoan blood escapes them. Modern medicine hasn’t much reduced the use of Samoan medicine, and during your time in Samoa you may well be offered a Samoan massage.'],
    ],
    practice: [
      { type: 'match', prompt: 'Match each word', pairs: [['fofō', 'healer; massage'], ['taulāsea', 'herbal healer'], ['fiu', 'ginger'], ['fa’alua', 'twice'], ['tīgā', 'pain, sore']] },
      { type: 'reveal', prompt: 'Say these in English, then check', items: [['Ua tīgā lo’u ulu.', 'I have a headache.'], ['E te mana’o e fofō?', 'Would you like a massage?'], ['Fa’alua i le aso.', 'Twice a day.']] },
    ],
  },
  {
    n: 43, book: 44, id: 'wedding', title: 'Weddings', sm: 'Fa’aipoipoga',
    topic: 'Weddings', competencies: ['Know the people and events at a Samoan wedding', 'Talk about a wedding', 'Compare Samoan weddings with those you know'],
    sections: [
      { title: 'People', phrases: [
        ['teine fa’aipoipo', 'bride'], ['tama fa’aipoipo', 'groom'], ['uōsili (tama)', 'best man'], ['uōsili (teine)', 'bridesmaid'],
        ['teine ’ave fugālā’au', 'flower girl'], ['’aumeamamae', 'bridal party'], ['molimau', 'witness'], ['ulugāli’i fou', 'the new couple'],
        ['fai fa’aipoipoga', 'minister who marries them'],
      ] },
      { title: 'Things and events', phrases: [
        ['falesā', 'church'], ['pese lotu', 'hymns'], ['lauga', 'sermon'], ['ta’utinoga', 'vows'], ['mama', 'ring'], ['veli', 'veil'],
        ['’ofu fa’aipoipo', 'wedding dress'], ['keke fa’aipoipo', 'wedding cake'], ['fogāfale', 'tiers (of a cake)'], ['pepa fa’aipoipo', 'marriage certificate'],
        ['tūsiga', 'registration'], ['meālofa', 'gifts'], ['vala’aulia', 'invitation'], ['’aiga / ta’umafataga', 'feast'],
        ['si’i', 'presentation of fine mats, money and food'], ['ulumoega', 'pile of sleeping mats'], ['fa’alumaga', 'food you take home from the wedding'],
      ] },
      { title: 'Verbs', phrases: [
        ['vala’au', 'invite'], ['laulau', 'serve the food'], ['sui', 'change'], ['fa’asoa', 'share out'], ['fōa’i', 'give away'],
        ['saini', 'sign'], ['faitau', 'read'], ['lāuga', 'preach'], ['fetāgisi', 'cry (many people)'],
      ] },
      { title: 'Questions about a wedding', phrases: [
        ['O ai le igoa o le teine fa’aipoipo?', 'What is the bride’s name?'],
        ['E fia ona tausaga?', 'How old is she?'],
        ['E to’afia lana ’aumeamamae?', 'How many are in her bridal party?'],
        ['E fia fogāfale o le keke?', 'How many tiers does the cake have?'],
        ['O le ā lau meālofa na ’ave i le ulugāli’i fou?', 'What gift did you give the new couple?'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match the people', pairs: [['teine fa’aipoipo', 'bride'], ['tama fa’aipoipo', 'groom'], ['uōsili (tama)', 'best man'], ['teine ’ave fugālā’au', 'flower girl']] },
      { type: 'match', prompt: 'Match each word', pairs: [['mama', 'ring'], ['veli', 'veil'], ['meālofa', 'gifts'], ['vala’aulia', 'invitation'], ['ta’utinoga', 'vows']] },
      { type: 'scramble', prompt: 'Unscramble these words', items: [['poiigoapafa', 'fa’aipoipoga'], ['afamelo', 'meālofa'], ['aulga', 'lāuga'], ['amam', 'mama']] },
    ],
  },
  {
    n: 44, book: 45, id: 'funeral', title: 'Funerals', sm: 'Falelauasiga',
    topic: 'Funerals', competencies: ['Know what happens after a death in Samoa', 'Know the words for a Samoan funeral', 'Talk about a funeral respectfully'],
    sections: [
      { title: 'What happens', phrases: [
        ['fa’ailo', 'announcing the death'], ['lotu', 'service'], ['osi le lagi', 'women staying all night to sing'],
        ['si’ialofa', 'presenting gifts to the family'], ['’auala', 'orators paying tribute to the dead'], ['lau’ava', 'funeral feast'],
        ['lagi', 'the traditional funeral ceremony'], ['tanu', 'bury'], ['toe sauniga', 'final service'], ['teu tu’ugamau', 'decorating the grave'],
      ] },
      { title: 'Words', phrases: [
        ['falelauasiga', 'funeral'], ['fanuamau', 'cemetery'], ['tu’ugamau', 'grave'], ['pusaoti / pusamaliu', 'coffin'],
        ['oti / maliu', 'die'], ['tu’umālō', 'die (a high chief)'], ['usufono', 'die (an orator)'], ['paolo', 'relatives by marriage'],
        ['gafa', 'relatives by descent'], ['leo', 'groups who sing the night before the burial'], ['mālō / tōga', 'fine mats'],
        ['fa’anoanoa', 'sad, sorrow'], ['fa’avauvau', 'mourn'], ['fa’amāvae', 'farewell'], ['māvaega', 'last wishes'], ['meālofa', 'gift'],
      ] },
      { title: 'Food', phrases: [
        ['manufata / pua’a', 'pig'], ['povi', 'cow'], ['paelo', 'keg (of beef)'], ['pusa ’apa', 'carton of tinned fish'],
        ['pusa māmoe', 'carton of mutton'], ['falaoa', 'bread'], ['talo', 'taro'], ['vaiinu', 'soft drinks'],
      ] },
      { title: 'A conversation', phrases: [
        ['’Ā fa’apēfea?', 'Where are you going?'],
        ['Ma te ō i le tu’umālō o Su’a.', 'We’re going to Su’a’s funeral.'],
        ['Na tu’umālō anafea?', 'When did he die?'],
        ['O le ono i le afiafi ananafi.', 'At six yesterday evening.'],
        ['O āfea le falelauasiga?', 'When is the funeral?'],
        ['E le iloa. O lo’o fa’atali le fānau mai Niu Sila.', 'Not yet known. They’re waiting for the children from New Zealand.'],
      ] },
    ],
    notes: [['Respectful words for death', 'Samoan uses different words for death depending on rank. Oti and maliu are general (maliu is more respectful). Tu’umālō is used for a high chief, and usufono for an orator.']],
    practice: [
      { type: 'match', prompt: 'Match each word', pairs: [['falelauasiga', 'funeral'], ['tu’ugamau', 'grave'], ['fanuamau', 'cemetery'], ['si’ialofa', 'presentation of gifts'], ['fa’anoanoa', 'sad']] },
      { type: 'order', prompt: 'Put the conversation in order', lines: ['’Ā fa’apēfea?', 'Ma te ō i le tu’umālō o Su’a.', 'Na tu’umālō anafea?', 'O le ono i le afiafi ananafi.', 'O āfea le falelauasiga?', 'E le iloa. O lo’o fa’atali le fānau mai Niu Sila.'] },
    ],
  },
  {
    n: 45, book: 46, id: 'cricket', title: 'Samoan cricket', sm: 'Kirikiti',
    topic: 'Sport', competencies: ['Know the words for Samoan cricket', 'Understand what people call out on the field', 'Know how it differs from English cricket'],
    sections: [
      { title: 'The game', phrases: [
        ['kirikiti', 'cricket'], ['tagata tā', 'batter'], ['fa’ate’a', 'bowler'], ['talitua’ā', 'fielders'], ['mulumu', 'wicket keeper'],
        ['fa’amasino', 'umpire'], ['pate', 'bat'], ['’olo', 'wickets'], ['malae simā', 'cement pitch'], ['malae kirikiti', 'cricket field'],
        ['’ai', 'points, score'], ['laina tā', 'batting line'], ['tūlāfono', 'rules'],
      ] },
      { title: 'Actions', phrases: [
        ['pē', 'out'], ['ola', 'safe'], ['sapo', 'catch'], ['togi le polo', 'throw the ball'], ['tā', 'hit'], ['’ova', 'over the boundary'],
      ] },
      { title: 'On the field', phrases: [
        ['Sapo le polo!', 'Catch the ball!'],
        ['Togi mai le polo!', 'Throw me the ball!'],
        ['Lua ’ai!', 'Two points!'],
        ['Tasi le pē!', 'One out!'],
        ['Tuli le ’ai!', 'Run for a point!'],
        ['Va’ai le polo!', 'Watch the ball!'],
      ] },
    ],
    culture: [['Samoan cricket', 'Kirikiti is one of Samoa’s favourite sports to play and watch, with a national league once a year. It’s like English cricket but different in places. Each village has its own pitch and rules. In the national league each team has twenty players; there’s a bowler and wicket keeper at both ends and two batters at once; once you step onto the cement pitch you can’t step off unless you’re out; and a ball hit over the boundary in the air scores two points, along the ground one.']],
    practice: [
      { type: 'match', prompt: 'Match each word', pairs: [['pate', 'bat'], ['fa’ate’a', 'bowler'], ['fa’amasino', 'umpire'], ['pē', 'out'], ['sapo', 'catch']] },
      { type: 'match', prompt: 'What are they calling out?', pairs: [['Sapo le polo!', 'Catch the ball!'], ['Tasi le pē!', 'One out!'], ['Lua ’ai!', 'Two points!'], ['Va’ai le polo!', 'Watch the ball!']] },
    ],
  },
  {
    n: 46, book: 47, id: 'calendar', title: 'Days, months and dates', sm: 'Kālena',
    topic: 'Calendar', competencies: ['Say the days and months', 'Ask and give dates, including your birthday', 'Name holidays and special occasions'],
    sections: [
      { title: 'Days', phrases: [
        ['Aso Sā', 'Sunday'], ['Aso Gafua', 'Monday'], ['Aso Lua', 'Tuesday'], ['Aso Lulu', 'Wednesday'],
        ['Aso Tofi', 'Thursday'], ['Aso Faraile', 'Friday'], ['Aso To’ona’i', 'Saturday'],
        ['E fia aso i le vaiaso?', 'How many days are in a week?'], ['E fitu aso i le vaiaso.', 'There are seven days in a week.'],
      ] },
      { title: 'Months', phrases: [
        ['Ianuari', 'January'], ['Fepuari', 'February'], ['Mati', 'March'], ['Aperila', 'April'], ['Mē', 'May'], ['Iuni', 'June'],
        ['Iulai', 'July'], ['Aokuso', 'August'], ['Sētema', 'September'], ['Oketopa', 'October'], ['Nōvema', 'November'], ['Tēsema', 'December'],
        ['E fia aso o Mati?', 'How many days does March have?'], ['E 31 aso o Mati.', 'March has 31 days.'],
      ] },
      { title: 'Dates', phrases: [
        ['O le aso fia le fono?', 'What date is the meeting?'],
        ['O le aso fia lou asofānau?', 'When is your birthday?'],
        ['O le aso 13 o Nōvema.', 'The 13th of November.'],
        ['O le ā le aso?', 'What day is it?'],
        ['O le aso fia le asō?', 'What’s the date today?'],
      ] },
      { title: 'Holidays and occasions', phrases: [
        ['aso mālōlō', 'holiday'], ['tu’uaga', 'school holidays'], ['Aso Maliu', 'Good Friday, Easter'], ['Tūto’atasi', 'Independence'],
        ['Lotu Tamaiti', 'White Sunday'], ['Aso o Tamā', 'Father’s Day'], ['Aso o Tinā', 'Mother’s Day'], ['Kerisimasi', 'Christmas'],
        ['Tausaga Fou', 'New Year'], ['asofānau', 'birthday'], ['fa’aipoipoga', 'wedding'], ['fa’aulufalega', 'opening of a new church'],
      ] },
      { title: 'Time words', phrases: [
        ['kālena', 'calendar'], ['vaiaso', 'week'], ['māsina', 'month'], ['tausaga', 'year'], ['muamua', 'first'], ['mulimuli', 'last'],
        ['le asō', 'today'], ['taeao', 'tomorrow'], ['ananafi', 'yesterday'], ['tala atu taeao', 'the day after tomorrow'],
        ['tala atu ananafi', 'the day before yesterday'], ['āfea', 'when (future)'], ['anafea', 'when (past)'], ['toeitiiti', 'soon'],
      ] },
    ],
    practice: [
      { type: 'match', prompt: 'Match the days', pairs: [['Aso Sā', 'Sunday'], ['Aso Gafua', 'Monday'], ['Aso Lua', 'Tuesday'], ['Aso Tofi', 'Thursday'], ['Aso To’ona’i', 'Saturday']] },
      { type: 'match', prompt: 'Match the holidays', pairs: [['Kerisimasi', 'Christmas'], ['Tausaga Fou', 'New Year'], ['Lotu Tamaiti', 'White Sunday'], ['Tūto’atasi', 'Independence'], ['Aso o Tinā', 'Mother’s Day']] },
      { type: 'words', prompt: 'Give the Samoan', items: [['week', 'vaiaso'], ['month', 'māsina'], ['year', 'tausaga'], ['birthday', 'asofānau'], ['tomorrow', 'taeao']] },
    ],
  },
  {
    n: 47, book: 48, id: 'humour', title: 'Samoan humour', sm: 'Tala malie',
    topic: 'Humour', competencies: ['Understand some everyday joking expressions', 'Join in the teasing good-naturedly'],
    sections: [
      { title: 'Joking expressions', phrases: [
        ['Ua alu lava lou tino.', 'You’ve lost weight.'],
        ['Kamāloa e kelē!', 'What a big (important) man!', '', 'Spoken “k” form of tamāloa e telē'],
        ['Tama faigatā.', 'Difficult man.', '', 'A teasing greeting'],
        ['Ua ’uma upu.', 'I’m lost for words.', 'words are finished'],
        ['Mānaia le tape recorder.', 'He / she never stops talking.'],
        ['E mānaia ai ā ’oe.', 'You’re still the best.'],
        ['Fia kīgā lou gutu.', 'I’d like to smack your mouth.', '', 'Joking, among friends'],
        ['Ua uma lālā!', 'Fantastic!'],
        ['Popole fua.', 'Why worry?'],
        ['Fa’aoso le mea.', 'Let’s get it started.'],
        ['Sa’o ’ae ā.', 'That’s right.'],
        ['Sa’u mea.', 'Give me some.'],
      ] },
    ],
    notes: [['About this lesson', 'This was the faintest page in the scanned handbook, so a few expressions that couldn’t be read with confidence have been left out. Teasing is a big part of Samoan humour: respectful words can be used jokingly, and the eyes and tone show what’s really meant.']],
    practice: [
      { type: 'match', prompt: 'Match each expression', pairs: [['Ua uma lālā!', 'Fantastic!'], ['Popole fua.', 'Why worry?'], ['Fa’aoso le mea.', 'Let’s get it started.'], ['Ua ’uma upu.', 'I’m lost for words.'], ['Sa’u mea.', 'Give me some.']] },
      { type: 'scramble', prompt: 'Unscramble these words', items: [['puu', 'upu'], ['āllā', 'lālā'], ['loepop', 'popole']] },
    ],
  },

  {
    n: 48, book: 30, id: 'rude-words', title: 'Responding to rude words', sm: 'Upu leaga', optional: 'rude',
    topic: 'Rude words', competencies: ['Recognise when someone is being rude', 'Answer rudeness appropriately'],
    sections: [
      { title: 'What to say', phrases: [
        ['Tautala ma le fa’aaloalo.', 'Speak with respect.'],
        ['Sōia e te palauvale.', 'Don’t swear.'],
        ['Sōia e te gutu pua’a.', 'Don’t use dirty language.', 'don’t you pig mouth'],
        ['Fa’apea a’u e te iloa fa’aaloalo.', 'I thought you knew respect.'],
        ['Mānaia a’oa’oga a ou mātua.', 'Your parents taught you well!', '', 'Said ironically'],
        ['Alu e fai i lou tamā.', 'Go and say that to your father.'],
        ['Tu’u i lou gutu.', 'Keep it in your mouth.'],
        ['’Ai ma ’oe.', 'Eat your words.', 'eat it yourself'],
        ['E te māsani ai?', 'Is that how you usually talk?'],
        ['E lē fa’apēnā se tamaititi a’oa’oina.', 'A well-brought-up child doesn’t talk like that.'],
      ] },
    ],
    notes: [['About this lesson', 'In the original handbook, learners were taught to recognise rude words in class with a teacher. GSAL includes only the respectful ways to respond.']],
    practice: [
      { type: 'match', prompt: 'Match each response', pairs: [['Tautala ma le fa’aaloalo.', 'Speak with respect.'], ['Sōia e te palauvale.', 'Don’t swear.'], ['Alu e fai i lou tamā.', 'Go and say that to your father.'], ['E te māsani ai?', 'Is that how you usually talk?']] },
    ],
  },
];
