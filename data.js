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
    "statement": "A falling tone usually indicates questioning, lack of finality, or continuation after listing.",
    "answer": false,
    "explanation": "False. A falling tone indicates finality, conclusion, or affirmation. Rising tones indicate questioning or continuation."
  },
  {
    "topic": "phonetics",
    "statement": "A falling-rising intonation pattern typically expresses skepticism, reservation, or querulousness.",
    "answer": true,
    "explanation": "True. Falling-rising signals skepticism/reservation; rising-falling signals finality with added emotion."
  },
  {
    "topic": "morphology",
    "statement": "A morpheme is the smallest meaningful unit in a language and cannot be further subdivided into smaller meaningful units.",
    "answer": true,
    "explanation": "True. Morphemes are internally indivisible, internally stable, and externally transportable."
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
    "statement": "A free morph is always a root morpheme and can stand by itself as a single word.",
    "answer": true,
    "explanation": "True. Free morphs stand alone as independent words and carry principal lexical or grammatical meaning."
  },
  {
    "topic": "morphology",
    "statement": "Roots in English are always free morphs and can never be bound.",
    "answer": false,
    "explanation": "False. Roots are occasionally bound morphs (bound roots), such as -vert (convert), -mit (transmit), and -ceive (receive)."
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
    "statement": "The words 'flip-flop', 'zig-zag', and 'wishy-washy' are examples of rhyme reduplication.",
    "answer": false,
    "explanation": "False. They are ABLAUT reduplication (vowels alternate while consonants stay identical). Rhyme reduplication changes consonants (e.g., roly-poly)."
  },
  {
    "topic": "morphology",
    "statement": "Conversion (function shift) changes the part of speech of a word by adding a zero derivational suffix.",
    "answer": true,
    "explanation": "True. Conversion shifts a word's class without adding an overt affix (e.g., 'bottle' N → 'to bottle' V)."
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
    "statement": "Acronyms are pronounced as individual letters (e.g., a.m., B.C.), whereas initialisms are pronounced as whole words (e.g., NATO, radar).",
    "answer": false,
    "explanation": "False. It is the reverse: ACRONYMS are pronounced as words (NATO, radar), while INITIALISMS are pronounced letter by letter (a.m., B.C.)."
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
    "explanation": "False. Past tense can also be used non-temporally for politeness ('I wanted to ask...') or for hypothetical/unreal situations ('If I knew...')."
  },
  {
    "topic": "categories",
    "statement": "The progressive aspect (be + present participle) presents an action as ongoing, in progress, and incomplete.",
    "answer": true,
    "explanation": "True. It can denote a continuous activity, a repeated activity, or a process leading up to an endpoint."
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
    "explanation": "True. Indicative = fact; Subjunctive & Imperative = non-fact."
  },
  {
    "topic": "categories",
    "statement": "Remnant forms of the English subjunctive include the lack of -s for 3rd person singular, 'be' for all persons, and 'were' for past tense.",
    "answer": true,
    "explanation": "True. Examples: 'She insisted that he leave', 'It is vital that she be here', 'If I were rich'."
  },
  {
    "topic": "categories",
    "statement": "The imperative mood is a subclass of the subjunctive that expresses direct commands using a subjectless sentence and bare verb.",
    "answer": true,
    "explanation": "True. E.g., 'Close the door!' (no overt subject + bare infinitive)."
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
    "term": "Ambisyllabicity",
    "def": "When a consonant between vowels cannot be cleanly assigned to only one syllable (e.g., carry)."
  },
  {
    "topic": "phonetics",
    "term": "Tonic Syllable",
    "def": "The standout syllable in a tone group that carries the major pitch change."
  },
  {
    "topic": "morphology",
    "term": "Morphology",
    "def": "The study and analysis of the internal structure of words."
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
    "term": "Free Morph",
    "def": "A morph that can stand by itself as an independent single word (always a root)."
  },
  {
    "topic": "morphology",
    "term": "Bound Root",
    "def": "A root morpheme that cannot stand alone and must attach to an affix (e.g., -ceive, -vert)."
  },
  {
    "topic": "morphology",
    "term": "Inflectional Suffix",
    "def": "A bound ending carrying grammatical meaning (tense, plural, comparison) without changing word class."
  },
  {
    "topic": "morphology",
    "term": "Derivational Affix",
    "def": "A prefix or suffix that creates a new word by changing meaning and/or part of speech."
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
    "term": "Ablaut Reduplication",
    "def": "Reduplication in which the vowel alternates while the consonants stay identical (flip-flop)."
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
    "def": "Initial letters of words in a phrase pronounced together as a single word (e.g., NATO, radar)."
  },
  {
    "topic": "morphology",
    "term": "Initialism",
    "def": "Initial letters of words in a phrase pronounced as individual alphabet letters (e.g., a.m., B.C.)."
  },
  {
    "topic": "morphology",
    "term": "Root Creation",
    "def": "The invention of an entirely new root morpheme (brand names, onomatopoeia, literary coinages)."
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
    "def": "Category distinguishing a known/identified referent ('the') from a novel/unfamiliar one ('a/an')."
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
    "def": "The mood expressing fact, realized by the simple form of the verb."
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
