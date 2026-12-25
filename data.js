const TOPIC_LABELS = {
  all: 'All Topics',
  phonetics: 'Phonetics & Phonology',
  morphology: 'Morphology',
  categories: 'Word Classes & Categories',
  syntax: 'Syntax (Phrases & Clauses)'
};

const TF_DATA = [
  {
    "topic": "phonetics",
    "statement": "The larynx is located between the pharynx and the trachea and contains the vocal cords.",
    "answer": true,
    "explanation": "True. The larynx (voice box / Adam's apple) is a tube-shaped organ in the neck between the pharynx and trachea housing the vocal cords."
  },
  {
    "topic": "phonetics",
    "statement": "The lower front teeth are more frequently used in English speech production than the upper front teeth.",
    "answer": false,
    "explanation": "False. The upper front teeth are frequently used in English (e.g., labio-dental and dental sounds), while the lower front teeth are not very important."
  },
  {
    "topic": "phonetics",
    "statement": "The tongue is divided into five parts: tip, blade, front, back, and root.",
    "answer": true,
    "explanation": "True. The tongue is the most important speech organ due to its variety of movement and is divided into tip, blade, front, back, and root."
  },
  {
    "topic": "phonetics",
    "statement": "When producing oral sounds, the soft palate (velum) is lowered so that air escapes through the mouth.",
    "answer": false,
    "explanation": "False. For oral sounds, the soft palate is RAISED to block off the nasal cavity so air escapes only through the mouth."
  },
  {
    "topic": "phonetics",
    "statement": "There are only three nasal consonant phonemes in standard British English (RP): /m/, /n/, and /ŋ/.",
    "answer": true,
    "explanation": "True. English has exactly three nasal sounds (/m, n, ŋ/), produced with a lowered soft palate and oral closure."
  },
  {
    "topic": "phonetics",
    "statement": "All English vowels are normally produced with vocal cord vibration (voiced) and open articulation.",
    "answer": true,
    "explanation": "True. Vowels have no close obstruction to airflow and are normally voiced."
  },
  {
    "topic": "phonetics",
    "statement": "Voiceless sounds are produced when the vocal cords are brought tightly together and vibrate.",
    "answer": false,
    "explanation": "False. Voiceless sounds are produced when the vocal cords are drawn apart (open) so air passes freely without vibration."
  },
  {
    "topic": "phonetics",
    "statement": "The initial sounds of 'hay' (/h/) and 'way' (/w/) show why consonants and vowels must also be classified by their distribution in the syllable.",
    "answer": true,
    "explanation": "True. /h/ and /w/ do not obstruct airflow more than vowels do, so syllable distribution (edges vs. center) is needed to classify them as consonants."
  },
  {
    "topic": "phonetics",
    "statement": "For every oral stop place of articulation in English, there is a corresponding nasal consonant articulated at the same place.",
    "answer": true,
    "explanation": "True. Bilabial (/p, b/ – /m/), Alveolar (/t, d/ – /n/), and Velar (/k, g/ – /ŋ/)."
  },
  {
    "topic": "phonetics",
    "statement": "Fricatives are continuant consonants, meaning you can sustain them as long as you have air in your lungs.",
    "answer": true,
    "explanation": "True. Fricatives (/f, v, θ, ð, s, z, ʃ, ʒ, h/) are continuants because the airstream is narrowed rather than completely blocked."
  },
  {
    "topic": "phonetics",
    "statement": "An affricate consists of a stop immediately followed by a homorganic fricative.",
    "answer": true,
    "explanation": "True. English has two affricates: /tʃ/ and /dʒ/, where the stop and fricative share the same place of articulation (homorganic)."
  },
  {
    "topic": "phonetics",
    "statement": "The sound /ŋ/ is described as a voiceless velar nasal.",
    "answer": false,
    "explanation": "False. All English nasals (/m, n, ŋ/) are VOICED. /ŋ/ is a voiced velar nasal."
  },
  {
    "topic": "phonetics",
    "statement": "The consonant description order in phonetic notation is: Place of articulation + Voicing + Manner of articulation.",
    "answer": false,
    "explanation": "False. The standard order is Voicing + Place of articulation + Manner of articulation (V-P-M), e.g., /s/ = voiceless alveolar fricative."
  },
  {
    "topic": "phonetics",
    "statement": "Long vowels in English differ from short vowels only in duration, not in vowel quality.",
    "answer": false,
    "explanation": "False. Long vowels differ from short vowels in BOTH length and quality (resulting from differences in tongue shape and lip position)."
  },
  {
    "topic": "phonetics",
    "statement": "In RP English, there are 44 phonemes: 24 consonants and 20 vowels (12 monophthongs and 8 diphthongs).",
    "answer": true,
    "explanation": "True. RP has 24 consonants, 12 monophthongs (5 long + 7 short), and 8 diphthongs."
  },
  {
    "topic": "phonetics",
    "statement": "Centring diphthongs in RP English all glide toward the central vowel /ə/.",
    "answer": true,
    "explanation": "True. The three centring diphthongs are /ɪə/, /eə/, and /ʊə/, all ending in /ə/."
  },
  {
    "topic": "phonetics",
    "statement": "The vowel /uː/ is classified as a long high back rounded vowel.",
    "answer": true,
    "explanation": "True. /uː/ is long, high (close), back, and rounded."
  },
  {
    "topic": "phonetics",
    "statement": "A phoneme is meaningful in isolation.",
    "answer": false,
    "explanation": "False. A phoneme is meaningless in isolation; it only distinguishes meaning when combined with other phonemes in words."
  },
  {
    "topic": "phonetics",
    "statement": "While phonemes are limited in number (44 in RP), allophones in actual speech are countless.",
    "answer": true,
    "explanation": "True. Phonemes are a finite set of abstract units, whereas allophones are concrete speech realizations that vary endlessly by context."
  },
  {
    "topic": "phonetics",
    "statement": "Substituting one allophone for another changes both the pronunciation and the meaning of a word.",
    "answer": false,
    "explanation": "False. Substituting allophones only changes the pronunciation of the SAME word; substituting phonemes changes the meaning."
  },
  {
    "topic": "phonetics",
    "statement": "The words 'knight' and 'night' form a minimal pair in English.",
    "answer": false,
    "explanation": "False. They are homophones with identical pronunciation (/naɪt/). Minimal pairs must differ by exactly one phoneme in the same position."
  },
  {
    "topic": "phonetics",
    "statement": "The words 'sight' (/saɪt/) and 'tight' (/taɪt/) form a minimal pair proving /s/ and /t/ are distinct phonemes.",
    "answer": true,
    "explanation": "True. They differ by only one phoneme in the identical word-initial position and have different meanings."
  },
  {
    "topic": "phonetics",
    "statement": "Phonetic (narrow) transcription uses square brackets [ ] and diacritics to show exact phonetic details such as aspiration and nasalization.",
    "answer": true,
    "explanation": "True. Broad (phonemic) transcription uses / /, whereas narrow (phonetic) transcription uses [ ] with diacritics like [ʰ, ˜, ̪, ɫ]."
  },
  {
    "topic": "phonetics",
    "statement": "In the structure of an English syllable, both the onset and the coda are optional, while the nucleus is obligatory.",
    "answer": true,
    "explanation": "True. A minimum syllable can consist of a single vowel (nucleus) in isolation, such as 'are' /ɑː/."
  },
  {
    "topic": "phonetics",
    "statement": "A syllabic consonant (such as /l/ in 'apple' or /n/ in 'button') can function as the nucleus of a syllable in place of a vowel.",
    "answer": true,
    "explanation": "True. Consonants like /l, n, m, ŋ/ can occasionally serve as the whole syllable nucleus (e.g., button /ˈbʌtn̩/, apple /ˈæpl̩/)."
  },
  {
    "topic": "phonetics",
    "statement": "According to English phonotactic restrictions, a syllable can begin with up to four consonants.",
    "answer": false,
    "explanation": "False. No English word begins with more than THREE consonants (max onset = 3; max coda = 4)."
  },
  {
    "topic": "phonetics",
    "statement": "According to the Maximum Onset Principle, the word 'extra' (/ekstrə/) is divided as ek.strə.",
    "answer": true,
    "explanation": "True. Assigning 'str-' to the right-hand syllable maximizes the legal 3-consonant onset and avoids ending the first syllable in a short vowel."
  },
  {
    "topic": "phonetics",
    "statement": "Ambisyllabicity occurs when a single consonant functions as both the coda of the first syllable and the onset of the second syllable.",
    "answer": true,
    "explanation": "True. For example, intervocalic /r/ in 'carry' or 'berry' is ambisyllabic."
  },
  {
    "topic": "phonetics",
    "statement": "Sentence stress in English is fixed and never changes regardless of the speaker's attitude.",
    "answer": false,
    "explanation": "False. Word stress is usually fixed, whereas sentence stress is flexible and depends on the speaker's feelings, attitude, and focus."
  },
  {
    "topic": "phonetics",
    "statement": "From the perception point of view, four factors make a stressed syllable prominent: loudness, length, pitch, and vowel quality.",
    "answer": true,
    "explanation": "True. These four perceptual factors work together (or in combination) to create prominence."
  },
  {
    "topic": "phonetics",
    "statement": "English is a tone language like Vietnamese, where changing the pitch on a single syllable creates a completely different lexical word.",
    "answer": false,
    "explanation": "False. Vietnamese is a TONE language (ba – bà – bá = different words), whereas English is an INTONATION language (pitch conveys attitude, focus, or sentence type)."
  },
  {
    "topic": "phonetics",
    "statement": "A falling tone usually indicates questioning, lack of finality, or continuation after listing.",
    "answer": false,
    "explanation": "False. A falling tone indicates finality, assertion, or definiteness. Rising tones indicate Y/N questions, listing, or continuation."
  },
  {
    "topic": "phonetics",
    "statement": "A falling-rising intonation pattern typically expresses skepticism, doubt, hesitation, or reservation.",
    "answer": true,
    "explanation": "True. Falling-rising signals doubt/hesitation/skepticism; rising-falling signals finality with strong emotion."
  },
  {
    "topic": "phonetics",
    "statement": "Dividing 'He washed and fed the dog' into one vs. two tone groups can change how information units are grouped.",
    "answer": true,
    "explanation": "True. Each tone group (intonation phrase) represents a distinct unit of information with its own tonic syllable."
  },
  {
    "topic": "phonetics",
    "statement": "In neutral sentences, the tonic syllable is typically the stressed syllable of the final content word.",
    "answer": true,
    "explanation": "True. Unless contrastive focus shifts it earlier, the tonic syllable (where the major pitch change starts) lands on the last content word."
  },
  {
    "topic": "phonetics",
    "statement": "A consonant cluster like /smk-/ is a permissible word-initial onset in English.",
    "answer": false,
    "explanation": "False. While 3-consonant clusters like /spl-/, /spr-/, /str-/, /skr-/ are legal in English, /smk-/ violates English phonotactics."
  },
  {
    "topic": "morphology",
    "statement": "A morpheme is the smallest meaningful unit in a language and cannot be further subdivided into smaller meaningful units.",
    "answer": true,
    "explanation": "True. Morphemes are internally indivisible, internally stable, and externally transportable."
  },
  {
    "topic": "morphology",
    "statement": "The sentences 'The hunter tracks the tiger' and 'A hunter tracked a tiger' share the same lexical words but differ in grammatical meaning.",
    "answer": true,
    "explanation": "True. Lexical meaning carries content (hunter, track, tiger), while grammatical meaning (-s, -ed, a, the) structures the scene."
  },
  {
    "topic": "morphology",
    "statement": "The classification of morphemes into Grammatical and Lexical is based primarily on FORM.",
    "answer": false,
    "explanation": "False. Morphemes (Grammatical vs. Lexical) are classified primarily on MEANING; Morphs (Free vs. Bound) are classified primarily on FORM."
  },
  {
    "topic": "morphology",
    "statement": "Grammatical morphemes constitute closed word classes whose members can be exhaustively listed.",
    "answer": true,
    "explanation": "True. Function words and inflectional affixes form closed classes, whereas lexical morphemes (content words) form open classes."
  },
  {
    "topic": "morphology",
    "statement": "Derivational affixes create new words (changing lexical meaning), whereas inflectional affixes create new grammatical forms of the same word.",
    "answer": true,
    "explanation": "True. E.g., teach → teacher (derivational = new word) vs. teacher → teachers (inflectional = plural form of the same word)."
  },
  {
    "topic": "morphology",
    "statement": "A circumfix attaches simultaneously to both the beginning and the end of a root, as in 'enlighten' (en- + light + -en).",
    "answer": true,
    "explanation": "True. Alongside prefixes and suffixes, circumfixes surround a root (e.g., en-light-en)."
  },
  {
    "topic": "morphology",
    "statement": "A free morph is always a root morpheme and can stand by itself as a single word.",
    "answer": true,
    "explanation": "True. Free morphs stand alone as independent words and carry principal lexical or grammatical meaning."
  },
  {
    "topic": "morphology",
    "statement": "Roots in English are always free morphs and can never be bound.",
    "answer": false,
    "explanation": "False. Roots are occasionally bound morphs (bound roots), such as -vert (convert/subvert), -mit (permit/submit), and -ceive (receive)."
  },
  {
    "topic": "morphology",
    "statement": "In English, inflectional affixes can be either prefixes or suffixes.",
    "answer": false,
    "explanation": "False. In English, inflectional affixes are ALWAYS suffixes, and they always occur last (after derivational affixes)."
  },
  {
    "topic": "morphology",
    "statement": "A word can contain more than one derivational affix, and derivational affixes always precede inflectional affixes.",
    "answer": true,
    "explanation": "True. For example, 'un-help-ful-ness' has multiple derivational affixes, and in 'engagements', '-ment' precedes inflectional '-s'."
  },
  {
    "topic": "morphology",
    "statement": "An enclitic is a bound form derived from an independent word that attaches to the preceding word, such as 'll or -n't.",
    "answer": true,
    "explanation": "True. English has two kinds of enclitics: auxiliary contractions (He'll, I've) and the negative contraction -n't (won't, hasn't)."
  },
  {
    "topic": "morphology",
    "statement": "A stem is a root plus associated derivational affixes to which inflectional affixes are added.",
    "answer": true,
    "explanation": "True. In 'engagements', 'gage' is the root, 'engage' is a base (for derivational -ment), and 'engagement' is the stem (for inflectional -s)."
  },
  {
    "topic": "morphology",
    "statement": "There is always a strict one-to-one correspondence between morphs and morphemes in English words.",
    "answer": false,
    "explanation": "False. Irregular forms like 'mice', 'wrote', 'better', and pronouns like 'him' have 1 morph but multiple morphemes."
  },
  {
    "topic": "morphology",
    "statement": "The word 'men's' consists of 2 morphs and 3 morphemes: {MAN} + {pl} + {poss}.",
    "answer": true,
    "explanation": "True. Morphological analysis: men/'s (2 morphs). Morphemic analysis: {MAN} + {pl} + {poss} (3 morphemes)."
  },
  {
    "topic": "morphology",
    "statement": "The pronoun 'him' consists of 1 morph and 4 morphemes: {3rd p} + {sg} + {m} + {obj}.",
    "answer": true,
    "explanation": "True. 'him' cannot be physically divided (1 morph), but it encodes person, number, gender, and case (4 morphemes)."
  },
  {
    "topic": "morphology",
    "statement": "In English derivation, most prefixes change the part of speech of the root.",
    "answer": false,
    "explanation": "False. Most prefixes change only the meaning of the root. Only three prefixes change part of speech: a-, be-, and en-."
  },
  {
    "topic": "morphology",
    "statement": "The three class-changing prefixes in English are a- (asleep), be- (befriend), and en- (enlarge).",
    "answer": true,
    "explanation": "True. a- (N/V → Adj), be- (N → V), and en- (Adj/N → V) are the only three class-changing prefixes."
  },
  {
    "topic": "morphology",
    "statement": "The words 'flip-flop', 'tick-tock', and 'wishy-washy' are examples of rhyme reduplication.",
    "answer": false,
    "explanation": "False. They are ABLAUT reduplication (vowels alternate while consonants stay identical). Rhyme reduplication changes consonants (e.g., roly-poly)."
  },
  {
    "topic": "morphology",
    "statement": "The word 'fifty-fifty' is an example of exact reduplication.",
    "answer": true,
    "explanation": "True. Exact reduplication repeats the exact form without phonological change (e.g., papa, mama, so-so, fifty-fifty)."
  },
  {
    "topic": "morphology",
    "statement": "Conversion (function shift) changes the part of speech of a word by adding a zero derivational suffix.",
    "answer": true,
    "explanation": "True. Conversion shifts a word's class without adding an overt affix (e.g., 'shoulder' N → 'to shoulder' V; 'down' Particle → 'to down' V)."
  },
  {
    "topic": "morphology",
    "statement": "Conversion is the word formation process by which an ending is removed from an original word.",
    "answer": false,
    "explanation": "False. Removing a real or supposed affix to create a new word of another class is BACK FORMATION (e.g., editor → edit), not conversion."
  },
  {
    "topic": "morphology",
    "statement": "Commonization is a special kind of function shift in which a proper noun is converted into a common word (e.g., cashmere, china).",
    "answer": true,
    "explanation": "True. Commonization turns proper nouns into common words, either unchanged (cashmere) or with a suffix (pasteurize)."
  },
  {
    "topic": "morphology",
    "statement": "In English compounds, the word class is generally determined by the rightmost head, while primary stress falls on the leftmost element.",
    "answer": true,
    "explanation": "True. Rightmost element = head (determines word class); leftmost element = primary stress (converted compounds are exceptions)."
  },
  {
    "topic": "morphology",
    "statement": "Compounds are modified internally (e.g., *menhole), whereas phrases are modified externally.",
    "answer": false,
    "explanation": "False. It is the reverse: compounds are modified EXTERNALLY (manholes), while phrases are modified INTERNALLY (men-of-war)."
  },
  {
    "topic": "morphology",
    "statement": "Blending combines the beginning of one word with the end of another, such as 'smog' (smoke + fog) and 'motel' (motor + hotel).",
    "answer": true,
    "explanation": "True. Blending fuses non-morphemic parts of two words (occasionally leaving one morpheme intact, as in 'docudrama')."
  },
  {
    "topic": "morphology",
    "statement": "Back formation is the opposite of derivation and changes a word of one class into another (e.g., emotion → emote).",
    "answer": true,
    "explanation": "True. Back formation reduces a longer word (often a noun) to form a shorter word of another class (usually a verb)."
  },
  {
    "topic": "morphology",
    "statement": "Clipping deliberately drops part of a word while retaining the same meaning and the same word class.",
    "answer": true,
    "explanation": "True. Examples: fanatic → fan, hamburger → burger, refrigerator → fridge (all remain nouns with the same meaning)."
  },
  {
    "topic": "morphology",
    "statement": "Acronyms are pronounced as individual letters (e.g., COD, KPI, B.C.), whereas initialisms are pronounced as whole words (e.g., IELTS, NATO, SIM).",
    "answer": false,
    "explanation": "False. It is the reverse: ACRONYMS are pronounced as words (IELTS, NATO, SIM, laser), while INITIALISMS are pronounced letter by letter (COD, KPI, B.C.)."
  },
  {
    "topic": "morphology",
    "statement": "With literary coinages (such as Shakespeare's 'dwindle' or Milton's 'oblivious'), it is often difficult to tell whether the author invented the word or was simply the first to record it in writing.",
    "answer": true,
    "explanation": "True. Historical records only show the earliest surviving written attestation, not necessarily the moment of invention."
  },
  {
    "topic": "morphology",
    "statement": "In 'to down a drink' and 'to up the price', particles have undergone function shift (conversion) into verbs.",
    "answer": true,
    "explanation": "True. Particle → Verb is one of the recognized types of conversion/function shift."
  },
  {
    "topic": "categories",
    "statement": "There is a strict one-to-one relationship between the linguistic world (e.g., tense, grammatical gender) and the real world (e.g., physical time, biological sex).",
    "answer": false,
    "explanation": "False. There is NO 1-to-1 relationship: past tense doesn't always mean past time (e.g., 'had better', 2nd conditional), and French assigns gender to sexless objects like 'table'."
  },
  {
    "topic": "categories",
    "statement": "Grammatical categories in English can be expressed through three main means: inflection, periphrasis (function words/phrases), and word order.",
    "answer": true,
    "explanation": "True. E.g., 'The Queen's arrival' (inflection), 'The arrival of the Queen' (periphrasis), and 'The dog bit Bao' vs. 'Bao bit the dog' (word order)."
  },
  {
    "topic": "categories",
    "statement": "In 'The dog bit Bao' versus 'Bao bit the dog', word order is the grammatical means that distinguishes subjective (nominative) case from objective case.",
    "answer": true,
    "explanation": "True. Because English nouns lack distinct subject/object case endings, word order signals who is the subject and who is the object."
  },
  {
    "topic": "categories",
    "statement": "The eight traditional word classes include four content word classes (Noun, Verb, Adjective, Adverb) and four function word classes (Pronoun, Preposition, Conjunction, Determiner).",
    "answer": true,
    "explanation": "True. Content words belong to open classes; function words belong to closed classes."
  },
  {
    "topic": "categories",
    "statement": "Determiners include four main subtypes: articles (a/an/the), quantifiers (some/every/both), demonstratives (this/these), and possessives (my/our/his).",
    "answer": true,
    "explanation": "True. All four subtypes precede nouns to specify or delimit their reference."
  },
  {
    "topic": "categories",
    "statement": "Generic number incorporates both singular and plural when a speaker does not want to specify number.",
    "answer": true,
    "explanation": "True. Generic number refers to a class as a whole without specifying one vs. more than one."
  },
  {
    "topic": "categories",
    "statement": "English has a grammatical gender system rather than a natural gender system.",
    "answer": false,
    "explanation": "False. English has a NATURAL gender system (based on biological sex/animacy), not grammatical gender."
  },
  {
    "topic": "categories",
    "statement": "In English, gender is expressed by inflection only in personal pronouns, and only in the 3rd person.",
    "answer": true,
    "explanation": "True. Only 3rd-person singular pronouns (he, she, it) inflect for gender; in nouns, gender is mostly a covert category."
  },
  {
    "topic": "categories",
    "statement": "The three grammatical cases in English are Nominative, Genitive, and Objective.",
    "answer": true,
    "explanation": "True. Nominative (I, he, who), Genitive (my/mine, 's, of NP), and Objective (me, him, whom)."
  },
  {
    "topic": "categories",
    "statement": "Inflectional genitive ('s) and periphrastic genitive (of NP) can always be substituted for each other.",
    "answer": false,
    "explanation": "False. The two forms are NOT always interchangeable due to semantic and structural constraints."
  },
  {
    "topic": "categories",
    "statement": "In a double genitive (e.g., 'a friend of Rosa's'), the noun with 'of' must be indefinite and the noun with 's must be human.",
    "answer": true,
    "explanation": "True. Both rules are required: 'a friend' (indefinite) + 'Rosa's' (human)."
  },
  {
    "topic": "categories",
    "statement": "A noun is said to be definite when the speaker believes the hearer can identify the referent.",
    "answer": true,
    "explanation": "True. Definite ('the') = hearer can identify; Indefinite ('a/an') = referent is novel or unfamiliar to the hearer."
  },
  {
    "topic": "categories",
    "statement": "The definite article 'the' is used for a referent that is novel, unfamiliar, or mentioned for the first time.",
    "answer": false,
    "explanation": "False. 'The' denotes a known/familiar/identified referent; 'a/an' (indefinite) denotes a novel or unfamiliar referent."
  },
  {
    "topic": "categories",
    "statement": "Both 'the' and 'a/an' can be used for a generic referent or to convert a proper noun into a common noun.",
    "answer": true,
    "explanation": "True. Both definite and indefinite articles share these two functions (e.g., 'The tiger is fierce' / 'A tiger is fierce'; 'a Picasso' / 'the Smiths')."
  },
  {
    "topic": "categories",
    "statement": "All English adjectives can be inflected for comparative and superlative degree.",
    "answer": false,
    "explanation": "False. For semantic reasons, non-gradable adjectives (e.g., dead, unique, wooden) cannot be inflected for degree."
  },
  {
    "topic": "categories",
    "statement": "The only tense distinction expressed inflectionally in English is between present and past; future is expressed periphrastically.",
    "answer": true,
    "explanation": "True. English has no inflectional future tense suffix; future time is expressed using modals, simple present, progressive, or 'be going to'."
  },
  {
    "topic": "categories",
    "statement": "The simple present tense in English can be used to express future statements, instantaneous commentary, and plot summaries.",
    "answer": true,
    "explanation": "True. Examples: 'We leave tomorrow', 'He shoots, he scores', 'Hamlet dies at the end of the play'."
  },
  {
    "topic": "categories",
    "statement": "The past tense in English is only ever used to denote events that happened in past time.",
    "answer": false,
    "explanation": "False. Past tense can also be used non-temporally for politeness ('Could you help me?', 'I wanted to ask...') or for hypothetical/unreal situations ('If I knew...')."
  },
  {
    "topic": "categories",
    "statement": "In 'past continuous', 'past' indicates tense while 'continuous' indicates aspect.",
    "answer": true,
    "explanation": "True. Tense locates time (past/present), whereas aspect expresses the speaker's view of the action (progressive/perfect)."
  },
  {
    "topic": "categories",
    "statement": "The progressive aspect (be + present participle) can denote a continuous activity, a repeated activity ('The light was flashing'), or a process leading up to an endpoint ('The child is finishing the puzzle').",
    "answer": true,
    "explanation": "True. These are the three core semantic uses of the progressive aspect."
  },
  {
    "topic": "categories",
    "statement": "The perfect aspect (have + past participle) presents the 'current relevance' of a past event.",
    "answer": true,
    "explanation": "True. It is relevant either through continuation to the present (continuative) or through its present results (resultative)."
  },
  {
    "topic": "categories",
    "statement": "The sentence 'I have lived here since childhood' illustrates the resultative perfect.",
    "answer": false,
    "explanation": "False. It illustrates the CONTINUATIVE perfect (continuing into the present). 'She has recovered from the flu' is resultative."
  },
  {
    "topic": "categories",
    "statement": "Mood is a grammatical category indicating the speaker's attitude toward fact (indicative) versus non-fact (subjunctive, imperative).",
    "answer": true,
    "explanation": "True. Indicative = fact (normal S-V agreement); Subjunctive & Imperative = non-fact."
  },
  {
    "topic": "categories",
    "statement": "Remnant forms of the English subjunctive include the lack of -s for 3rd person singular, 'be' for all persons, and 'were' for past tense.",
    "answer": true,
    "explanation": "True. Examples: 'It's essential that he go', 'Far be it from me', 'God save the King', 'If I were you'."
  },
  {
    "topic": "categories",
    "statement": "The imperative mood is a subclass of the subjunctive that expresses direct commands using a subjectless sentence and bare verb.",
    "answer": true,
    "explanation": "True. E.g., 'Get out!' (= You get out!) has no overt subject and uses the bare verb."
  },
  {
    "topic": "categories",
    "statement": "Passive voice in English can only be formed with 'be + past participle' and never with 'get + past participle'.",
    "answer": false,
    "explanation": "False. Passive voice is expressed by BOTH 'be + past participle' and 'get + past participle'."
  },
  {
    "topic": "categories",
    "statement": "In the active voice, the grammatical subject is being affected by or acted upon by the verb.",
    "answer": false,
    "explanation": "False. In the active voice, the subject performs the action; in the PASSIVE voice, the subject is affected by the action."
  },
  {
    "topic": "syntax",
    "statement": "In a Noun Phrase (NP), every constituent except the head noun or pronoun is optional.",
    "answer": true,
    "explanation": "True. Pre-modifiers and post-modifiers are optional; only the head is obligatory."
  },
  {
    "topic": "syntax",
    "statement": "A Prepositional Phrase (PrepP) can contain up to three stacked prepositions before an NP (e.g., 'out from under the table').",
    "answer": true,
    "explanation": "True. PrepP can expand as Prep NP, 2Prep NP ('from behind the door'), or 3Prep NP ('out from under the table')."
  },
  {
    "topic": "syntax",
    "statement": "The sentence 'He put the vase on the table' follows the SVO clause pattern because 'on the table' is optional.",
    "answer": false,
    "explanation": "False. 'On the table' is an OBLIGATORY adverbial (*He put the vase is ungrammatical), so the pattern is SVOA."
  },
  {
    "topic": "syntax",
    "statement": "The sentence 'He found the play boring' is an example of a complex-transitive verb with the pattern SVOCo.",
    "answer": true,
    "explanation": "True. 'the play' = Od, 'boring' = Object Complement (Co) describing 'the play'."
  },
  {
    "topic": "syntax",
    "statement": "The sentence 'He sent me an e-mail' follows the SVOCo pattern.",
    "answer": false,
    "explanation": "False. 'sent' is di-transitive (SVOO): 'me' (Oi) and 'an e-mail' (Od) refer to two different entities."
  },
  {
    "topic": "syntax",
    "statement": "A finite clause contains a verb phrase showing tense, person and number concord, and mood.",
    "answer": true,
    "explanation": "True. Non-finite clauses lack tense and subject-verb agreement."
  },
  {
    "topic": "syntax",
    "statement": "The four types of non-finite clauses are: to-infinitive, bare infinitive, -ing participle, and -ed participle.",
    "answer": true,
    "explanation": "True. All four lack finite tense marking."
  },
  {
    "topic": "syntax",
    "statement": "Verbless clauses can result from either the ellipsis of the verb 'be' or the reduction of non-finite clauses.",
    "answer": true,
    "explanation": "True. E.g., 'Whether right or wrong, ...' (ellipsis of be) and 'Too nervous to reply, ...' (reduction of non-finite clause)."
  },
  {
    "topic": "syntax",
    "statement": "A complex sentence may contain more than one dependent clause.",
    "answer": true,
    "explanation": "True. A complex sentence has 1 independent clause and 1 OR MORE dependent clauses."
  },
  {
    "topic": "syntax",
    "statement": "In 'The fact that he lied shocked us', the clause 'that he lied' functions as an Adjectival (Relative) clause.",
    "answer": false,
    "explanation": "False. It is a Complement of NP (Appositive nominal clause) because 'he lied' is complete and 'that' cannot be replaced by 'which'."
  }
];

const MATCH_DATA = [
  {
    "topic": "phonetics",
    "term": "Larynx",
    "def": "The tube-shaped organ in the neck (voice box) that contains the vocal cords."
  },
  {
    "topic": "phonetics",
    "term": "Pharynx",
    "def": "The space behind the tongue, immediately above the larynx, reaching toward the nasal cavity."
  },
  {
    "topic": "phonetics",
    "term": "Soft Palate (Velum)",
    "def": "The flexible back part of the palate that raises for oral sounds and lowers for nasal sounds."
  },
  {
    "topic": "phonetics",
    "term": "Hard Palate",
    "def": "The hard, bony front part of the roof of the mouth behind the alveolar ridge."
  },
  {
    "topic": "phonetics",
    "term": "Phonetics",
    "def": "The study of the physical characteristics and production of speech sounds."
  },
  {
    "topic": "phonetics",
    "term": "Phonology",
    "def": "The study of the abstract system and patterns of speech sounds in a language."
  },
  {
    "topic": "phonetics",
    "term": "Stop (Plosive)",
    "def": "A consonant produced by completely blocking the airflow and then suddenly releasing it."
  },
  {
    "topic": "phonetics",
    "term": "Fricative (Spirant)",
    "def": "A continuant consonant produced by forcing air through a narrow constriction, creating friction."
  },
  {
    "topic": "phonetics",
    "term": "Affricate",
    "def": "A consonant produced by a stop immediately followed by a homorganic fricative (/tʃ, dʒ/)."
  },
  {
    "topic": "phonetics",
    "term": "Approximant",
    "def": "A frictionless continuant consonant such as a lateral (/l/), retroflex (/r/), or glide (/w, j/)."
  },
  {
    "topic": "phonetics",
    "term": "Velar Consonant",
    "def": "A consonant produced by raising the back of the tongue against the soft palate (/k, g, ŋ/)."
  },
  {
    "topic": "phonetics",
    "term": "Dental Consonant",
    "def": "A consonant produced with the tongue tip against or between the upper front teeth (/θ, ð/)."
  },
  {
    "topic": "phonetics",
    "term": "Glottis",
    "def": "The space or opening between the vocal cords in the larynx."
  },
  {
    "topic": "phonetics",
    "term": "Diphthong",
    "def": "A glide from one vowel position to another within a single syllable, acting like a long vowel."
  },
  {
    "topic": "phonetics",
    "term": "Phoneme",
    "def": "The smallest abstract, meaning-distinguishing sound unit in a language (/ /)."
  },
  {
    "topic": "phonetics",
    "term": "Phone",
    "def": "A single physically produced speech sound event, transcribed in square brackets [ ]."
  },
  {
    "topic": "phonetics",
    "term": "Allophone",
    "def": "One of the concrete phonetic variants of a phoneme conditioned by its environment ([ ])."
  },
  {
    "topic": "phonetics",
    "term": "Minimal Pair",
    "def": "Two words with different meanings that differ by only one phoneme in the identical position."
  },
  {
    "topic": "phonetics",
    "term": "Broad Transcription",
    "def": "Phonemic transcription (/ /) using one symbol per phoneme without fine phonetic detail."
  },
  {
    "topic": "phonetics",
    "term": "Narrow Transcription",
    "def": "Phonetic transcription ([ ]) using diacritics to record exact sound quality like aspiration."
  },
  {
    "topic": "phonetics",
    "term": "Onset",
    "def": "The optional consonant(s) occurring before the vowel nucleus in a syllable."
  },
  {
    "topic": "phonetics",
    "term": "Rhyme",
    "def": "The part of a syllable consisting of the vowel nucleus plus any following coda consonants."
  },
  {
    "topic": "phonetics",
    "term": "Coda",
    "def": "The optional consonant(s) occurring after the vowel nucleus at the end of a syllable."
  },
  {
    "topic": "phonetics",
    "term": "Syllabic Consonant",
    "def": "A consonant (/l, n, m, ŋ/) that acts as the entire nucleus of a syllable (e.g., button, apple)."
  },
  {
    "topic": "phonetics",
    "term": "Consonant Cluster",
    "def": "A sequence of two, three, or four consonants occurring together within a syllable (e.g., split, text)."
  },
  {
    "topic": "phonetics",
    "term": "Ambisyllabicity",
    "def": "When a consonant between vowels functions as both coda of syllable 1 and onset of syllable 2."
  },
  {
    "topic": "phonetics",
    "term": "Tone Group",
    "def": "The stretch of a sentence (intonation phrase) over which a particular intonation pattern extends."
  },
  {
    "topic": "phonetics",
    "term": "Tonic Syllable",
    "def": "The standout syllable in a tone group where the major pitch change starts, carrying new info."
  },
  {
    "topic": "morphology",
    "term": "Morphology",
    "def": "The study and analysis of the internal structure of words (morph = form, logy = study of)."
  },
  {
    "topic": "morphology",
    "term": "Morpheme",
    "def": "The smallest meaningful, indivisible abstract unit in a language."
  },
  {
    "topic": "morphology",
    "term": "Morph",
    "def": "The concrete physical realization of a morpheme in speech or writing."
  },
  {
    "topic": "morphology",
    "term": "Lexical Meaning",
    "def": "Dictionary/content meaning carried by N, V, Adj, Adv, and derivational affixes."
  },
  {
    "topic": "morphology",
    "term": "Grammatical Meaning",
    "def": "Structuring meaning carried by function words and inflectional affixes (-s, -ed, a, the)."
  },
  {
    "topic": "morphology",
    "term": "Free Morph",
    "def": "A morph that can stand by itself as an independent single word (always a root)."
  },
  {
    "topic": "morphology",
    "term": "Bound Root",
    "def": "A root morpheme that cannot stand alone and must attach to an affix (e.g., -ceive, -vert, -mit)."
  },
  {
    "topic": "morphology",
    "term": "Circumfix",
    "def": "An affix attached simultaneously to both the beginning and end of a root (e.g., enlighten)."
  },
  {
    "topic": "morphology",
    "term": "Inflectional Suffix",
    "def": "A bound ending carrying grammatical meaning (new forms of the same word) without changing class."
  },
  {
    "topic": "morphology",
    "term": "Derivational Affix",
    "def": "A prefix or suffix that creates a new word by changing lexical meaning and/or part of speech."
  },
  {
    "topic": "morphology",
    "term": "Enclitic",
    "def": "A contracted bound form derived from an independent word attached to the preceding word ('ll, -n't)."
  },
  {
    "topic": "morphology",
    "term": "Base",
    "def": "A root plus associated derivational affixes to which further derivational affixes are added."
  },
  {
    "topic": "morphology",
    "term": "Stem",
    "def": "A root plus associated derivational affixes to which inflectional affixes are added."
  },
  {
    "topic": "morphology",
    "term": "Morphological Analysis",
    "def": "Analyzing words into concrete morphs following formal physical divisions."
  },
  {
    "topic": "morphology",
    "term": "Morphemic Analysis",
    "def": "Analyzing words into abstract units of meaning represented in curly braces { }."
  },
  {
    "topic": "morphology",
    "term": "Derivation",
    "def": "Word formation by adding a derivational prefix or suffix to a root."
  },
  {
    "topic": "morphology",
    "term": "Exact Reduplication",
    "def": "Reduplication repeating the exact syllable or word without sound change (papa, fifty-fifty)."
  },
  {
    "topic": "morphology",
    "term": "Ablaut Reduplication",
    "def": "Reduplication in which the vowel alternates while the consonants stay identical (flip-flop, tick-tock)."
  },
  {
    "topic": "morphology",
    "term": "Rhyme Reduplication",
    "def": "Reduplication in which the consonants change while the vowel stays the same (roly-poly)."
  },
  {
    "topic": "morphology",
    "term": "Conversion (Function Shift)",
    "def": "Changing a word's part of speech without adding any overt affix (zero derivation)."
  },
  {
    "topic": "morphology",
    "term": "Commonization",
    "def": "A special function shift converting a proper noun into a common word (e.g., cashmere)."
  },
  {
    "topic": "morphology",
    "term": "Compounding",
    "def": "Combining two or more free roots (plus associated affixes) into one syntactic unit."
  },
  {
    "topic": "morphology",
    "term": "Blending",
    "def": "Joining the beginning of one word to the end of another (e.g., smog, motel)."
  },
  {
    "topic": "morphology",
    "term": "Back Formation",
    "def": "Reducing a word of one class to form a word of another class (opposite of derivation; e.g., edit)."
  },
  {
    "topic": "morphology",
    "term": "Clipping",
    "def": "Deliberately dropping part of a word while keeping the same meaning and word class (e.g., fridge)."
  },
  {
    "topic": "morphology",
    "term": "Acronym",
    "def": "Initial letters of words in a phrase pronounced together as a single word (IELTS, NATO, SIM)."
  },
  {
    "topic": "morphology",
    "term": "Initialism",
    "def": "Initial letters of words in a phrase pronounced as individual alphabet letters (COD, KPI, B.C.)."
  },
  {
    "topic": "morphology",
    "term": "Root Creation",
    "def": "The invention of an entirely new root morpheme (brand names, onomatopoeia, literary coinages)."
  },
  {
    "topic": "categories",
    "term": "Inflection",
    "def": "A grammatical means modifying a word's form to express categories (e.g., The Queen's arrival)."
  },
  {
    "topic": "categories",
    "term": "Periphrasis",
    "def": "Expressing a grammatical category via a phrase or function word (e.g., The arrival of the Queen)."
  },
  {
    "topic": "categories",
    "term": "Determiner",
    "def": "A closed function word class (articles, quantifiers, demonstratives, possessives) specifying a noun."
  },
  {
    "topic": "categories",
    "term": "Quantifier",
    "def": "A subtype of determiner indicating quantity, such as some, all, every, both, each."
  },
  {
    "topic": "categories",
    "term": "Generic Number",
    "def": "A number category incorporating both singular and plural when number is unspecified."
  },
  {
    "topic": "categories",
    "term": "Natural Gender",
    "def": "English's gender system based on biological sex/animacy, mostly covert in nouns."
  },
  {
    "topic": "categories",
    "term": "Nominative Case",
    "def": "The grammatical case used for subjects (I, we, he, she, they, who)."
  },
  {
    "topic": "categories",
    "term": "Genitive (Possessive) Case",
    "def": "The function of a noun phrase in relation to another noun, marked by 's, of NP, or my/mine."
  },
  {
    "topic": "categories",
    "term": "Objective Case",
    "def": "The grammatical case used for direct, indirect, and prepositional objects (me, him, whom)."
  },
  {
    "topic": "categories",
    "term": "Double Genitive",
    "def": "Co-occurrence of periphrastic 'of' and inflectional 's (e.g., a friend of Rosa's)."
  },
  {
    "topic": "categories",
    "term": "Definiteness",
    "def": "Category distinguishing a referent the hearer can identify ('the') from a novel one ('a/an')."
  },
  {
    "topic": "categories",
    "term": "Degree",
    "def": "Adjectival/adverbial category with positive, comparative (-er/more), and superlative (-est/most)."
  },
  {
    "topic": "categories",
    "term": "Tense",
    "def": "Linguistic indication of the time of an event relative to the moment of speaking."
  },
  {
    "topic": "categories",
    "term": "Progressive Aspect",
    "def": "Formed with 'be + present participle' to present an action as ongoing and incomplete."
  },
  {
    "topic": "categories",
    "term": "Perfect Aspect",
    "def": "Formed with 'have + past participle' to present the 'current relevance' of a past event."
  },
  {
    "topic": "categories",
    "term": "Continuative Perfect",
    "def": "Perfect aspect showing a past state continuing up to the present (I have lived here since childhood)."
  },
  {
    "topic": "categories",
    "term": "Resultative Perfect",
    "def": "Perfect aspect showing a completed past event with present results (She has recovered)."
  },
  {
    "topic": "categories",
    "term": "Indicative Mood",
    "def": "The mood expressing fact, realized by normal subject-verb agreement."
  },
  {
    "topic": "categories",
    "term": "Subjunctive Mood",
    "def": "Non-fact mood with remnant forms (no -s in 3rd sg, bare 'be', past 'were')."
  },
  {
    "topic": "categories",
    "term": "Imperative Mood",
    "def": "A subclass of subjunctive expressing direct commands in subjectless sentences with a bare verb."
  },
  {
    "topic": "categories",
    "term": "Active Voice",
    "def": "Voice in which the grammatical subject performs the action of the verb."
  },
  {
    "topic": "categories",
    "term": "Passive Voice",
    "def": "Voice formed with 'be/get + past participle' where the subject is affected by the action."
  },
  {
    "topic": "syntax",
    "term": "Syntax",
    "def": "The study of rules by which words are combined into phrases, clauses, and sentences."
  },
  {
    "topic": "syntax",
    "term": "Noun Phrase (NP)",
    "def": "A phrase headed by a noun or pronoun that functions as S, O, C, or A."
  },
  {
    "topic": "syntax",
    "term": "Intensive Verb",
    "def": "A linking verb requiring a subject complement (SVCs) or obligatory adverbial (SVA)."
  },
  {
    "topic": "syntax",
    "term": "Di-transitive Verb",
    "def": "A transitive verb taking two objects: an indirect object and a direct object (SVOO)."
  },
  {
    "topic": "syntax",
    "term": "Complex-transitive Verb",
    "def": "A transitive verb taking an object plus an object complement (SVOCo) or obligatory adverbial (SVOA)."
  },
  {
    "topic": "syntax",
    "term": "Finite Clause",
    "def": "A clause containing a subject and a verb phrase with tense, person/number concord, and mood."
  },
  {
    "topic": "syntax",
    "term": "Non-finite Clause",
    "def": "A clause headed by a to-infinitive, bare infinitive, -ing participle, or -ed participle."
  },
  {
    "topic": "syntax",
    "term": "Verbless Clause",
    "def": "A clause lacking a verb due to ellipsis of 'be' or reduction of a non-finite clause."
  },
  {
    "topic": "syntax",
    "term": "Independent Clause",
    "def": "A clause that can stand alone as a complete sentence or be coordinated with another."
  },
  {
    "topic": "syntax",
    "term": "Nominal Clause",
    "def": "A dependent clause functioning like a noun phrase (as S, Od, Cs, Co, or complement)."
  },
  {
    "topic": "syntax",
    "term": "Adverbial Clause",
    "def": "A dependent clause functioning as an adverbial (time, reason, condition, concession)."
  },
  {
    "topic": "syntax",
    "term": "Adjectival (Relative) Clause",
    "def": "A dependent clause functioning as a post-modifier of a noun phrase."
  }
];

const MCQ_DATA = [
  {
    "topic": "phonetics",
    "category": "Phonetic Description",
    "question": "Which IPA symbol is described as a 'voiced palato-alveolar affricate'?",
    "options": [
      "/tʃ/",
      "/dʒ/",
      "/ʒ/",
      "/ʃ/"
    ],
    "answer": 1,
    "explanation": "/dʒ/ is voiced, palato-alveolar, and an affricate (e.g., 'judge'). /tʃ/ is voiceless; /ʒ/ and /ʃ/ are fricatives."
  },
  {
    "topic": "phonetics",
    "category": "Phonetic Description",
    "question": "Which IPA symbol is described as a 'voiceless (inter-)dental fricative'?",
    "options": [
      "/ð/",
      "/θ/",
      "/s/",
      "/f/"
    ],
    "answer": 1,
    "explanation": "/θ/ (as in 'thin', 'cloth') is a voiceless dental fricative. /ð/ (as in 'this', 'clothe') is voiced."
  },
  {
    "topic": "phonetics",
    "category": "Vowel Description",
    "question": "How is the diphthong /əʊ/ described in terms of tongue glide?",
    "options": [
      "Low central to high front diphthong",
      "Mid central to high back diphthong",
      "Mid front to mid central diphthong",
      "Low central to high back diphthong"
    ],
    "answer": 1,
    "explanation": "/əʊ/ starts at mid central /ə/ and glides toward high back /ʊ/ (a closing diphthong)."
  },
  {
    "topic": "phonetics",
    "category": "Odd One Out",
    "question": "Find the ODD ONE OUT among these sounds: /p/, /t/, /k/, /m/",
    "options": [
      "/p/",
      "/t/",
      "/k/",
      "/m/"
    ],
    "answer": 3,
    "explanation": "/m/ is a voiced nasal, whereas /p, t, k/ are all voiceless oral stops (plosives)."
  },
  {
    "topic": "phonetics",
    "category": "Odd One Out",
    "question": "Find the ODD ONE OUT among these vowels: /uː/, /ʊ/, /ɔː/, /iː/",
    "options": [
      "/uː/",
      "/ʊ/",
      "/ɔː/",
      "/iː/"
    ],
    "answer": 3,
    "explanation": "/iː/ is a FRONT UNROUNDED vowel, while /uː, ʊ, ɔː/ are all BACK ROUNDED vowels."
  },
  {
    "topic": "phonetics",
    "category": "Minimal Pairs",
    "question": "Which of the following pairs is a TRUE minimal pair in RP English?",
    "options": [
      "knight – night",
      "pin – spin",
      "map – nap",
      "cat – acts"
    ],
    "answer": 2,
    "explanation": "map (/mæp/) and nap (/næp/) differ by exactly one phoneme (/m/ vs /n/) in the identical initial position."
  },
  {
    "topic": "phonetics",
    "category": "Allophones",
    "question": "In the phrase 'get there', the /t/ is pronounced as [t̪]. Which phonetic detail does this diacritic show?",
    "options": [
      "Aspiration",
      "Dentalization",
      "Nasalization",
      "Devoicing"
    ],
    "answer": 1,
    "explanation": "Before the dental fricative /ð/, alveolar /t/ assimilates to dental [t̪] (dentalization)."
  },
  {
    "topic": "phonetics",
    "category": "Syllable Structure",
    "question": "In the word 'button' (/ˈbʌtn̩/), what special role does /n/ play in the second syllable?",
    "options": [
      "Zero onset",
      "Syllabic consonant (nucleus)",
      "Ambisyllabic coda",
      "Consonant cluster"
    ],
    "answer": 1,
    "explanation": "/n/ acts as a syllabic consonant—forming the nucleus of the second syllable without a vowel."
  },
  {
    "topic": "phonetics",
    "category": "Stress Functions",
    "question": "The contrast between ˈblackboard (compound) and ˈblack ˈboard (phrase) illustrates which function of stress?",
    "options": [
      "Distinguishing parts of speech",
      "Distinguishing a word from a phrase",
      "Distinguishing derivationally related words",
      "Signaling new vs. old information"
    ],
    "answer": 1,
    "explanation": "Compounds carry one primary stress on the leftmost element (ˈblackboard), while phrases carry two primary stresses (ˈblack ˈboard)."
  },
  {
    "topic": "phonetics",
    "category": "Intonation",
    "question": "Which intonation pattern is typically used for Yes/No questions, listing items, and signaling continuity?",
    "options": [
      "Long falling",
      "Rising",
      "Rising-falling",
      "Short falling"
    ],
    "answer": 1,
    "explanation": "Rising intonation signals questioning, lack of finality, listing, continuity, or encouragement."
  },
  {
    "topic": "phonetics",
    "category": "Syllabification",
    "question": "Using the Maximum Onset Principle, how should 'extreme' (/ɪkstriːm/) be divided?",
    "options": [
      "ɪ.kstriːm",
      "ɪk.striːm",
      "ɪks.triːm",
      "ɪkst.riːm"
    ],
    "answer": 1,
    "explanation": "ɪk.striːm maximizes the legal 3-consonant onset 'str-' and avoids the illegal 4-consonant onset 'kstr-'."
  },
  {
    "topic": "phonetics",
    "category": "Speech Organs",
    "question": "Which articulator is considered the most important speech organ because it has the greatest variety of movement?",
    "options": [
      "The lips",
      "The soft palate",
      "The tongue",
      "The larynx"
    ],
    "answer": 2,
    "explanation": "The tongue (tip, blade, front, back, root) has the greatest mobility and shapes almost all consonants and vowels."
  },
  {
    "topic": "morphology",
    "category": "Word Formation",
    "question": "Which word formation process produced the word 'brunch' (breakfast + lunch)?",
    "options": [
      "Compounding",
      "Blending",
      "Clipping",
      "Back formation"
    ],
    "answer": 1,
    "explanation": "Blending joins the beginning of one word (br-) with the end of another (-unch)."
  },
  {
    "topic": "morphology",
    "category": "Word Formation",
    "question": "Which word formation process produced 'emote' (from 'emotion') and 'edit' (from 'editor')?",
    "options": [
      "Clipping",
      "Conversion",
      "Back formation",
      "Derivation"
    ],
    "answer": 2,
    "explanation": "Back formation removes a real or supposed affix to create a word of a DIFFERENT word class (N → V)."
  },
  {
    "topic": "morphology",
    "category": "Word Formation",
    "question": "Which word formation process produced 'fridge' (from 'refrigerator') and 'flu' (from 'influenza')?",
    "options": [
      "Back formation",
      "Clipping",
      "Blending",
      "Initialism"
    ],
    "answer": 1,
    "explanation": "Clipping drops part of a word while keeping the SAME meaning and the SAME word class (noun)."
  },
  {
    "topic": "morphology",
    "category": "Word Formation",
    "question": "Which of the following is an INITIALISM (pronounced letter by letter) rather than an acronym?",
    "options": [
      "NATO",
      "IELTS",
      "radar",
      "COD"
    ],
    "answer": 3,
    "explanation": "COD (Cash on Delivery) is pronounced /siː əʊ diː/ (letter by letter). NATO, IELTS, and radar are pronounced as words (acronyms)."
  },
  {
    "topic": "morphology",
    "category": "Word Formation",
    "question": "Which of the following pairs illustrates RHYME reduplication?",
    "options": [
      "flip-flop",
      "fifty-fifty",
      "roly-poly",
      "tick-tock"
    ],
    "answer": 2,
    "explanation": "In 'roly-poly', the initial consonant changes while the vowel stays the same (rhyme reduplication). 'flip-flop' & 'tick-tock' are ablaut; 'fifty-fifty' is exact."
  },
  {
    "topic": "morphology",
    "category": "Word Formation",
    "question": "The word 'cashmere' (from the region Kashmir) is an example of:",
    "options": [
      "Commonization",
      "Back formation",
      "Blending",
      "Root creation"
    ],
    "answer": 0,
    "explanation": "Commonization is a special type of function shift converting a proper noun into a common word."
  },
  {
    "topic": "morphology",
    "category": "Derivation",
    "question": "Which prefix below is one of the ONLY THREE English prefixes that can change a root's part of speech?",
    "options": [
      "un-",
      "dis-",
      "re-",
      "be-"
    ],
    "answer": 3,
    "explanation": "Only a- (asleep), be- (befriend), and en- (enlarge) change part of speech; un-, dis-, and re- only change meaning."
  },
  {
    "topic": "morphology",
    "category": "Root / Base / Stem",
    "question": "In the word 'engagements' (en-gage-ment-s), what is the STEM to which the inflectional suffix '-s' attaches?",
    "options": [
      "gage",
      "engage",
      "engagement",
      "en-"
    ],
    "answer": 2,
    "explanation": "'gage' = Root; 'engage' = Base (for derivational -ment); 'engagement' = Stem (for inflectional -s)."
  },
  {
    "topic": "morphology",
    "category": "Morphs & Morphemes",
    "question": "Which analysis is correct for the irregular plural noun 'mice'?",
    "options": [
      "2 morphs, 2 morphemes",
      "1 morph, 2 morphemes: {MOUSE} + {pl}",
      "1 morph, 1 morpheme: {MICE}",
      "2 morphs, 1 morpheme"
    ],
    "answer": 1,
    "explanation": "'mice' cannot be physically sliced into separate morphs (1 morph), but it expresses two abstract units of meaning: {MOUSE} + {pl}."
  },
  {
    "topic": "morphology",
    "category": "Morphs & Morphemes",
    "question": "Which of the following contains a BOUND ROOT?",
    "options": [
      "unhappy",
      "teachers",
      "permit",
      "blackboard"
    ],
    "answer": 2,
    "explanation": "In 'permit', '-mit' (as in submit, transmit) is a bound root that cannot stand alone as an English word."
  },
  {
    "topic": "morphology",
    "category": "Word Structure",
    "question": "Which word matches the structure: 'Bound prefix + Free root + Bound derivational suffix'?",
    "options": [
      "rewrite",
      "teachers",
      "misalignment",
      "workers"
    ],
    "answer": 2,
    "explanation": "mis- (bound prefix) + align (free root) + -ment (bound derivational suffix). 'rewrite' has no suffix; 'teachers' and 'workers' have no prefix and end in an inflectional suffix."
  },
  {
    "topic": "morphology",
    "category": "Compounds vs. Phrases",
    "question": "Why is 'manholes' (not *menhole) proof that 'manhole' is a compound rather than a phrase?",
    "options": [
      "Compounds are modified externally at the end of the whole unit",
      "Compounds carry two primary stresses",
      "Compounds have no head",
      "Compounds are modified internally"
    ],
    "answer": 0,
    "explanation": "Compounds act as a single syntactic unit and take external inflection (manholes), unlike phrases such as 'men-of-war' (internal modification)."
  },
  {
    "topic": "categories",
    "category": "Means of Expression",
    "question": "Compare 'The Queen's arrival' vs. 'The arrival of the Queen'. What grammatical means is used in 'The arrival of the Queen'?",
    "options": [
      "Inflection",
      "Periphrasis",
      "Conversion",
      "Compounding"
    ],
    "answer": 1,
    "explanation": "Periphrasis expresses a grammatical category (genitive case) using a phrase/function word ('of') instead of an inflectional ending ('s)."
  },
  {
    "topic": "categories",
    "category": "Word Classes",
    "question": "Which of the following words belongs to the QUANTIFIER subtype of Determiners?",
    "options": [
      "those",
      "every",
      "their",
      "the"
    ],
    "answer": 1,
    "explanation": "'every' (like some, all, both, each) is a quantifier. 'those' = demonstrative, 'their' = possessive, 'the' = article."
  },
  {
    "topic": "categories",
    "category": "Case (Double Genitive)",
    "question": "Which phrase violates the rules of the English Double Genitive?",
    "options": [
      "a friend of Rosa's",
      "a book of John's",
      "a leg of the table's",
      "some relatives of my mother's"
    ],
    "answer": 2,
    "explanation": "In a double genitive, the noun with 's must be HUMAN. 'the table' is inanimate, so '*a leg of the table's' is ungrammatical."
  },
  {
    "topic": "categories",
    "category": "Tense Uses",
    "question": "In 'Hamlet dies at the end of the play', what use of the simple present tense is illustrated?",
    "options": [
      "Habitual",
      "Plot summary",
      "Instantaneous commentary",
      "Information present"
    ],
    "answer": 1,
    "explanation": "Retelling the events of a book, film, or play in the simple present is called the 'plot summary' use."
  },
  {
    "topic": "categories",
    "category": "Tense Uses",
    "question": "In 'I was wondering if you could help me', why is the past tense used?",
    "options": [
      "To denote a past habit",
      "To express non-temporal politeness",
      "To express timeless truth",
      "To denote a completed past event"
    ],
    "answer": 1,
    "explanation": "English uses past tense forms (was wondering, wanted, could) non-temporally to soften requests and sound more polite."
  },
  {
    "topic": "categories",
    "category": "Aspect",
    "question": "Which sentence illustrates the RESULTATIVE perfect aspect?",
    "options": [
      "I have lived here since childhood.",
      "She has sung in the choir for 10 years.",
      "She has recovered from the flu.",
      "The child is finishing the puzzle."
    ],
    "answer": 2,
    "explanation": "'She has recovered from the flu' highlights the present RESULT of a completed past event (she is healthy now). The first two are continuative."
  },
  {
    "topic": "categories",
    "category": "Aspect",
    "question": "In 'The light was flashing', what specific meaning of the progressive aspect is expressed?",
    "options": [
      "A continuous single state",
      "A repeated activity",
      "A process leading to an endpoint",
      "A timeless generic fact"
    ],
    "answer": 1,
    "explanation": "With punctual verbs like 'flash', the progressive denotes a repeated activity occurring at that moment."
  },
  {
    "topic": "categories",
    "category": "Mood",
    "question": "Identify the mood of the verb 'go' in: 'It is essential that he go immediately.'",
    "options": [
      "Indicative",
      "Imperative",
      "Subjunctive",
      "Passive"
    ],
    "answer": 2,
    "explanation": "The bare verb (lack of 3rd-person -s) in a 'that'-clause after 'essential' is a classic remnant of the Subjunctive mood."
  },
  {
    "topic": "categories",
    "category": "Definiteness",
    "question": "In 'He is an Einstein', what function does the indefinite article 'an' perform?",
    "options": [
      "Anaphoric reference",
      "Converting a proper noun into a common noun",
      "Immediate socio-physical context",
      "Unique referent"
    ],
    "answer": 1,
    "explanation": "Using 'a/an' before a proper name ('an Einstein', 'a Picasso') converts it into a common noun meaning 'someone like Einstein'."
  },
  {
    "topic": "categories",
    "category": "Grammatical Categories",
    "question": "Which group of grammatical categories belongs specifically to VERBS in English?",
    "options": [
      "Number, Gender, Case, Definiteness",
      "Tense, Aspect, Mood, Voice",
      "Degree, Case, Person, Definiteness",
      "Gender, Degree, Voice, Number"
    ],
    "answer": 1,
    "explanation": "Verbs carry Tense, Aspect, Mood, and Voice (plus limited Number/Person agreement). Degree is for Adj/Adv; Gender/Case/Definiteness are for Nouns/Pronouns."
  },
  {
    "topic": "syntax",
    "category": "Clause Patterns",
    "question": "Identify the clause pattern of: 'He is out of the office.'",
    "options": [
      "SVCs",
      "SVA (obligatory)",
      "SVO",
      "SVOA"
    ],
    "answer": 1,
    "explanation": "'is' is an intensive verb followed by an obligatory place adverbial ('out of the office') → SVA."
  },
  {
    "topic": "syntax",
    "category": "Clause Patterns",
    "question": "Identify the clause pattern of: 'The jury declared the defendant guilty.'",
    "options": [
      "SVO",
      "SVOO",
      "SVOCo",
      "SVOA"
    ],
    "answer": 2,
    "explanation": "'the defendant' = Direct Object (Od) and 'guilty' = Object Complement (Co) describing the defendant → SVOCo."
  },
  {
    "topic": "syntax",
    "category": "Dependent Clause Function",
    "question": "What is the function of the clause in brackets: 'The rumor [that he resigned] spread fast'?",
    "options": [
      "Post-modifier of NP (Relative)",
      "Complement of NP (Appositive)",
      "Subject Complement (Cs)",
      "Direct Object (Od)"
    ],
    "answer": 1,
    "explanation": "'he resigned' is structurally complete and 'that' cannot be replaced by 'which' → Complement of NP (Appositive)."
  },
  {
    "topic": "syntax",
    "category": "Dependent Clause Function",
    "question": "What is the function of the clause in brackets: 'The rumor [that he spread yesterday] was false'?",
    "options": [
      "Complement of NP (Appositive)",
      "Post-modifier of NP (Adjectival)",
      "Direct Object (Od)",
      "Adverbial (A)"
    ],
    "answer": 1,
    "explanation": "'that' acts as the object of 'spread' and can be replaced by 'which' ('The rumor which he spread') → Post-modifier of NP (Adjectival)."
  },
  {
    "topic": "syntax",
    "category": "Clause Types (Verb Phrase)",
    "question": "Classify the bolded clause in: 'Whether right or wrong, he always dominates the argument.'",
    "options": [
      "Finite clause",
      "Non-finite -ing clause",
      "Verbless clause (ellipsis of 'be')",
      "Independent clause"
    ],
    "answer": 2,
    "explanation": "It omits 'he is' (ellipsis of 'be'), making it a Verbless clause."
  },
  {
    "topic": "syntax",
    "category": "Sentence Types",
    "question": "Classify this sentence: 'Although she was exhausted, she finished the race, and she won gold.'",
    "options": [
      "Simple",
      "Compound",
      "Complex",
      "Compound-Complex"
    ],
    "answer": 3,
    "explanation": "It contains 2 independent clauses ('she finished...', 'she won...') + 1 dependent clause ('Although she was exhausted') → Compound-Complex."
  }
];
