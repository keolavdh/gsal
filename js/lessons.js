// Lessons adapted from the Peace Corps Samoan Language Handbook
// ("Gagana Samoa mo Pisikoa"), compiled by Auimatagi S. Kasiano, Peace Corps
// Western Samoa, 1991. Transcribed for GSAL from the scanned book (ERIC ED402740).
// Glottal stops are written ’ and long vowels with a macron (ā ē ī ō ū), as in the
// rest of GSAL. The book has no answer key: the answers below were written for GSAL.
// NEEDS CHECKING by a Samoan speaker before release (see `checked`).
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
    n: 1, id: 'language', title: 'The Samoan language', sm: 'O le gagana Sāmoa',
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
    n: 2, id: 'greetings', title: 'Meeting people briefly', sm: 'Fa’afeiloa’iga',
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
    n: 3, id: 'this-that', title: 'This and that', sm: 'O le ā lenei?',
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
    n: 4, id: 'introductions', title: 'Introducing yourself', sm: 'Fa’ailoa oe',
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
    n: 5, id: 'small-talk', title: 'Making small talk', sm: 'Talanoaga',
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
];
