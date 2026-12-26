const TOPIC_LABELS = {
  all: 'All Topics',
  phonetics: 'Phonetics & Phonology',
  morphology: 'Morphology',
  categories: 'Word Classes & Categories',
  syntax: 'Syntax (Phrases & Clauses)'
};

const THEORY_DATA = [
  {
    "id": "p1",
    "topic": "phonetics",
    "title": "Week 1: Articulators, Airflow & Basic Sound Distinctions",
    "html": "\n        <h4>1. Speech Organs (Articulators)</h4>\n        <ul>\n          <li><span class=\"kw\">Larynx</span> (voice box / Adam's apple): tube-shaped organ between the <span class=\"kw\">pharynx</span> and <span class=\"kw\">trachea</span> containing the <span class=\"kw\">vocal cords</span>.</li>\n          <li><span class=\"kw\">Pharynx</span>: space behind the tongue, immediately above the larynx, reaching toward the nasal cavity.</li>\n          <li><strong>Palate</strong> (roof of the mouth): separates oral &amp; nasal cavities → <span class=\"kw\">alveolar ridge</span>, <span class=\"kw\">hard palate</span>, <span class=\"kw\">soft palate (velum)</span>, and <span class=\"kw\">uvula</span>.</li>\n          <li><strong>Teeth:</strong> <span class=\"kw\">upper front teeth</span> are frequently used in English; lower front teeth are not very important.</li>\n          <li><span class=\"kw\">Tongue</span>: most important speech organ (greatest variety of movement); 5 parts: <span class=\"kw\">tip, blade, front, back, root</span>.</li>\n          <li><strong>Lips:</strong> closed completely (/p, b, m/), lower lip to upper teeth (/f, v/), spread/rounded, or protruded.</li>\n        </ul>\n        <h4>2. The Three Binary Distinctions</h4>\n        <table class=\"theory-table\">\n          <thead><tr><th>Distinction</th><th>Production Mechanism</th><th>Examples</th></tr></thead>\n          <tbody>\n            <tr><td><strong>Oral vs. Nasal</strong></td><td>Oral: soft palate <span class=\"kw\">raised</span> (air out mouth). Nasal: soft palate <span class=\"kw\">lowered</span> (air out nose).</td><td>Only <strong>3 nasals</strong> in English: <span class=\"kw\">/m, n, ŋ/</span></td></tr>\n            <tr><td><strong>Consonant vs. Vowel</strong></td><td>Consonant: <span class=\"kw\">stricture / closure</span> of airstream. Vowel: <span class=\"kw\">open articulation</span> (no obstruction).</td><td>Problem: <em>hay</em> (/h/) &amp; <em>way</em> (/w/) → also classify by <span class=\"kw\">syllable distribution</span>.</td></tr>\n            <tr><td><strong>Voiced vs. Voiceless</strong></td><td>Voiced: vocal cords <span class=\"kw\">together &amp; vibrate</span>. Voiceless: vocal cords <span class=\"kw\">apart / open</span> (no vibration).</td><td>Voiced: /d, v, m/ + all vowels. Voiceless: /s, t, f/.</td></tr>\n          </tbody>\n        </table>\n        "
  },
  {
    "id": "p2",
    "topic": "phonetics",
    "title": "Week 2: Classification of Consonants (24) & Vowels (20)",
    "html": "\n        <h4>1. Consonants (24 in RP) — Formula: <span class=\"kw\">Voicing + Place + Manner</span></h4>\n        <ul>\n          <li><strong>8 Places (ULIS slides):</strong> <span class=\"kw\">Bilabial</span> (/p, b, m, w/), <span class=\"kw\">Labio-dental</span> (/f, v/), <span class=\"kw\">Dental</span> (/θ, ð/), <span class=\"kw\">Alveolar</span> (/t, d, s, z, l, n/), <span class=\"kw\">Palato-alveolar</span> (/ʃ, ʒ, tʃ, dʒ, r/), <span class=\"kw\">Palatal</span> (/j/), <span class=\"kw\">Velar</span> (/k, g, ŋ/), <span class=\"kw\">Glottal</span> (/h/).</li>\n          <li><strong>5 Manners:</strong>\n            <span class=\"kw\">Stop / Plosive</span> (/p, t, k, b, d, g/),\n            <span class=\"kw\">Nasal</span> (/m, n, ŋ/ — matches every stop place!),\n            <span class=\"kw\">Fricative / Spirant</span> (/f, v, θ, ð, s, z, ʃ, ʒ, h/ — continuants),\n            <span class=\"kw\">Affricate</span> (stop + <span class=\"kw\">homorganic</span> fricative: /tʃ, dʒ/),\n            <span class=\"kw\">Approximant</span> (lateral /l/, retroflex /r/, glides /w, j/).\n          </li>\n        </ul>\n        <h4>2. Vowels (12 Monophthongs + 8 Diphthongs) — Formula: <span class=\"kw\">Length + Height + Backness + Lip Rounding</span></h4>\n        <ul>\n          <li><strong>Length:</strong> 5 Long (/iː, uː, ɜː, ɔː, ɑː/) vs. 7 Short (/ɪ, e, æ, ʌ, ɒ, ʊ, ə/). Differ in both <span class=\"kw\">length</span> and <span class=\"kw\">quality</span>.</li>\n          <li><strong>Height:</strong> High (/iː, ɪ, uː, ʊ/), Mid (/e, ə, ɜː, ɔː/), Low (/æ, ʌ, ɑː, ɒ/).</li>\n          <li><strong>Backness:</strong> Front (/iː, ɪ, e, æ/), Central (/ə, ɜː, ʌ/), Back (/uː, ʊ, ɔː, ɒ, ɑː/).</li>\n          <li><strong>Lip Rounding:</strong> Rounded (/ʊ, ɒ, uː, ɔː/), Unrounded (/iː, ɪ, e/), Neutral (/ɜː, ə, ɑː, ʌ, æ/).</li>\n          <li><strong>8 Diphthongs:</strong> <span class=\"kw\">Centring</span> (ending in /ə/: /ɪə, eə, ʊə/) and <span class=\"kw\">Closing</span> (ending in /ɪ/: /eɪ, aɪ, ɔɪ/; ending in /ʊ/: /əʊ, aʊ/).</li>\n        </ul>\n        "
  },
  {
    "id": "p3",
    "topic": "phonetics",
    "title": "Week 3: Phonemes, Allophones, Minimal Pairs & Transcription",
    "html": "\n        <h4>1. Phonemes vs. Allophones</h4>\n        <ul>\n          <li><span class=\"kw\">Phoneme</span> (/ /): smallest abstract, <span class=\"kw\">meaning-distinguishing</span> sound unit (44 in RP: 24C + 20V). Meaningless in isolation.</li>\n          <li><span class=\"kw\">Minimal Pair</span>: two words with different meanings differing by <span class=\"kw\">only one phoneme</span> in the <span class=\"kw\">identical environment</span> (e.g., <em>pit/bit</em>, <em>sight/tight</em>; NOT <em>knight/night</em>).</li>\n          <li><span class=\"kw\">Allophone</span> ([ ]): concrete <span class=\"kw\">variants</span> of a phoneme conditioned by surrounding sounds or word position (countless in speech). E.g., /t/ → [tʰ] <em>tea</em> (aspirated), [t°] <em>stay</em> (unaspirated), [t̪] <em>get there</em> (dentalized).</li>\n          <li><strong>Substitution Test:</strong> swapping a phoneme changes <span class=\"kw\">both meaning and pronunciation</span>; swapping an allophone changes <span class=\"kw\">pronunciation only</span>.</li>\n        </ul>\n        <h4>2. Broad vs. Narrow Transcription</h4>\n        <ul>\n          <li><span class=\"kw\">Broad (Phonemic) Transcription</span> (/ /): uses exactly 44 phonemic symbols; omits predictable phonetic detail.</li>\n          <li><span class=\"kw\">Narrow (Phonetic) Transcription</span> ([ ]): uses <span class=\"kw\">diacritics</span> (ʰ aspiration, ˜ nasalization, ̪ dentalization, ɫ dark L, ʔ glottal stop) to record precise phonetic values.</li>\n        </ul>\n        "
  },
  {
    "id": "p4",
    "topic": "phonetics",
    "title": "Week 4: Syllable Structure, Stress & Intonation",
    "html": "\n        <h4>1. Syllable Structure &amp; Maximum Onset Principle (MOP)</h4>\n        <ul>\n          <li>Structure: <span class=\"kw\">Onset</span> (optional, max 3 C) + <span class=\"kw\">Rhyme</span> [<span class=\"kw\">Nucleus</span> (obligatory vowel or <span class=\"kw\">syllabic consonant</span> /l, n, m, ŋ/) + <span class=\"kw\">Coda</span> (optional, max 4 C)].</li>\n          <li><span class=\"kw\">Maximum Onset Principle</span>: assign intervocalic consonants to the <span class=\"kw\">right-hand syllable</span> as far as legal (no >3 onset C, no >4 coda C, no one-syllable word ending in a short vowel) → <em>extra</em> = <span class=\"kw\">ek.strə</span>.</li>\n          <li><span class=\"kw\">Ambisyllabicity</span>: intervocalic consonant belonging to both syllables (e.g., /r/ in <em>carry, berry</em>).</li>\n        </ul>\n        <h4>2. Stress &amp; Intonation</h4>\n        <ul>\n          <li><strong>Nature of Stress:</strong> Production = greater <span class=\"kw\">muscular energy</span>. Perception = <span class=\"kw\">prominence</span> via 4 factors: <span class=\"kw\">loudness, length, pitch, vowel quality</span>.</li>\n          <li><strong>3 Levels:</strong> Primary (/ˈ/), Secondary (/ˌ/), Unstressed. <strong>Types:</strong> Word stress (usually fixed) vs. Sentence stress (flexible).</li>\n          <li><strong>6 Functions of Stress:</strong> (1) Distinguish POS (<em>ˈrecord</em> N / <em>reˈcord</em> V), (2) Word vs. phrase (<em>ˈblackboard</em> / <em>ˈblack ˈboard</em>), (3) Derivationally related words (<em>ˈphotograph → phoˈtography → ˌphotoˈgraphic</em>), (4) Function (weak) vs. content words, (5) Contrastive emphasis, (6) New vs. given information.</li>\n          <li><strong>Intonation:</strong> English is an <span class=\"kw\">intonation language</span> (not a tone language like Vietnamese). Patterns: <span class=\"kw\">Long falling</span> (finality), <span class=\"kw\">Long rising</span> (question/lack of finality), <span class=\"kw\">Short rising</span> (continuation/listing), <span class=\"kw\">Rising-falling</span> (finality + emotion), <span class=\"kw\">Falling-rising</span> (skepticism/reservation).</li>\n          <li><span class=\"kw\">Tone Group</span>: stretch over which one pitch pattern extends; <span class=\"kw\">Tonic Syllable</span>: carries the major pitch change (typically new/focused info).</li>\n        </ul>\n        "
  },
  {
    "id": "m1",
    "topic": "morphology",
    "title": "Week 5: Morphemes, Morphs, Root / Base / Stem & Analysis",
    "html": "\n        <h4>1. Morphemes (Classified by <span class=\"kw\">MEANING</span>) vs. Morphs (Classified by <span class=\"kw\">FORM</span>)</h4>\n        <ul>\n          <li><span class=\"kw\">Morpheme</span>: smallest <span class=\"kw\">meaningful</span> unit (abstract). 3 traits: internally indivisible, internally stable, externally transportable.\n            <ul>\n              <li><strong>Grammatical</strong> (<span class=\"kw\">closed</span> class, predictable by grammar): Function words + Inflectional affixes.</li>\n              <li><strong>Lexical</strong> (<span class=\"kw\">open</span> class, dictionary meaning): Content words (N, V, Adj, Adv) + Derivational affixes + Bound roots.</li>\n            </ul>\n          </li>\n          <li><span class=\"kw\">Morph</span>: <span class=\"kw\">concrete</span> realization of a morpheme.\n            <ul>\n              <li><strong>Free morphs:</strong> stand alone as single words (always a root).</li>\n              <li><strong>Bound morphs:</strong> must attach to another morph → Affixes (prefix, suffix, <span class=\"kw\">circumfix</span> e.g. <em>enlighten</em>), <span class=\"kw\">Bound roots</span> (<em>-vert, -mit, -ceive</em>), and <span class=\"kw\">Enclitics</span> (auxiliary <em>'ll, 've</em> &amp; negative <em>-n't</em>).</li>\n            </ul>\n          </li>\n        </ul>\n        <h4>2. Derivational vs. Inflectional &amp; Root / Base / Stem</h4>\n        <ul>\n          <li><strong>Derivational:</strong> prefix or suffix, >1 per word, creates <span class=\"kw\">new words</span> (changes meaning and/or POS), always <span class=\"kw\">precedes</span> inflectional affixes.</li>\n          <li><strong>Inflectional:</strong> always a <span class=\"kw\">suffix</span>, usually only 1 per word, creates <span class=\"kw\">new grammatical forms</span> of the same word (never changes POS), always occurs <span class=\"kw\">last</span>.</li>\n          <li>In <em>en-gage-ment-s</em>: <span class=\"kw\">Root</span> = <em>gage</em> | <span class=\"kw\">Base</span> (for derivational affixes) = <em>engage</em> | <span class=\"kw\">Stem</span> (for inflectional affixes) = <em>engagement</em>.</li>\n          <li><strong>Morphological vs. Morphemic Analysis:</strong> Not always 1-to-1! E.g., <em>mice</em> = 1 morph, 2 morphemes <code>{MOUSE}+{pl}</code>; <em>men's</em> = 2 morphs, 3 morphemes <code>{MAN}+{pl}+{poss}</code>; <em>him</em> = 1 morph, 4 morphemes <code>{3rd p}+{sg}+{m}+{obj}</code>.</li>\n        </ul>\n        "
  },
  {
    "id": "m2",
    "topic": "morphology",
    "title": "Weeks 6 & 7: The 8 Word Formation Processes",
    "html": "\n        <table class=\"theory-table\">\n          <thead><tr><th>Process</th><th>Key Rules &amp; Subtypes</th><th>Examples</th></tr></thead>\n          <tbody>\n            <tr><td><strong>1. Derivation</strong></td><td>Adds derivational prefix/suffix (causes phonological, orthographic, semantic, or POS change). Only <strong>3 class-changing prefixes</strong>: <span class=\"kw\">a-, be-, en-</span>.</td><td><em>asleep, befriend, enlarge, misalignment</em></td></tr>\n            <tr><td><strong>2. Reduplication</strong></td><td><span class=\"kw\">Exact</span> (no change), <span class=\"kw\">Ablaut</span> (vowel alternates), <span class=\"kw\">Rhyme</span> (consonant changes).</td><td><em>so-so / flip-flop / roly-poly</em></td></tr>\n            <tr><td><strong>3. Conversion</strong></td><td>Function shift via <span class=\"kw\">zero</span> derivational suffix (stress may shift). Special type: <span class=\"kw\">Commonization</span> (proper N → common word).</td><td><em>to bottle, to down, cashmere, pasteurize</em></td></tr>\n            <tr><td><strong>4. Compounding</strong></td><td>2+ free roots joined as <strong>one unit</strong>. <span class=\"kw\">Rightmost</span> head = POS; <span class=\"kw\">leftmost</span> = primary stress. Modified <span class=\"kw\">externally</span> (<em>manholes</em>), unlike phrases (<em>men-of-war</em>).</td><td><em>bookcase, sunburn, manhole</em></td></tr>\n            <tr><td><strong>5. Blending</strong></td><td><span class=\"kw\">Beginning</span> of word 1 + <span class=\"kw\">end</span> of word 2 (sometimes 1 morpheme stays intact).</td><td><em>smog, motel, brunch, docudrama</em></td></tr>\n            <tr><td><strong>6. Back Formation</strong></td><td>Opposite of <span class=\"kw\">derivation</span>: removes a real/supposed affix and <span class=\"kw\">changes word class</span>.</td><td><em>emotion → emote, editor → edit</em></td></tr>\n            <tr><td><strong>7. Shortening</strong></td><td><span class=\"kw\">Clipping</span> (drops part, <strong>same</strong> meaning &amp; POS), <span class=\"kw\">Acronym</span> (pronounced as a word), <span class=\"kw\">Initialism</span> (pronounced letter by letter).</td><td><em>fridge / NATO, IELTS / COD, B.C.</em></td></tr>\n            <tr><td><strong>8. Root Creation</strong></td><td>Invention of an <span class=\"kw\">entirely new</span> root: brand names, <span class=\"kw\">onomatopoeia</span>, literary coinages.</td><td><em>Kodak, meow, hobbit</em></td></tr>\n          </tbody>\n        </table>\n        "
  },
  {
    "id": "c1",
    "topic": "categories",
    "title": "Week 10 (Part A): Word Classes & Nominal / Adjectival Categories (1–6)",
    "html": "\n        <h4>Core Principles &amp; Word Classes</h4>\n        <ul>\n          <li><strong>No 1-to-1 link</strong> between linguistic world (tense, grammatical gender) and real world (physical time, biological sex).</li>\n          <li><strong>3 Grammatical Means:</strong> <span class=\"kw\">Inflection</span> (<em>The Queen's arrival</em>), <span class=\"kw\">Periphrasis</span> (<em>The arrival of the Queen</em>), and <span class=\"kw\">Word Order</span> (<em>The dog bit Bao</em> vs. <em>Bao bit the dog</em>).</li>\n          <li><strong>8 Word Classes:</strong> 4 Content (N, V, Adj, Adv) + 4 Function (Pronoun, Preposition, Conjunction, <span class=\"kw\">Determiner</span> — subtypes: articles, <span class=\"kw\">quantifiers</span>, demonstratives, possessives).</li>\n        </ul>\n        <h4>Categories 1–6</h4>\n        <ul>\n          <li><strong>1. Number:</strong> Singular, Plural, and <span class=\"kw\">Generic number</span> (incorporates both sg &amp; pl).</li>\n          <li><strong>2. Gender:</strong> English uses <span class=\"kw\">natural gender</span>; inflected only in <span class=\"kw\">3rd-person</span> personal pronouns; mostly <span class=\"kw\">covert</span> in nouns.</li>\n          <li><strong>3. Person:</strong> 1st (speaker), 2nd (addressee), 3rd (spoken about).</li>\n          <li><strong>4. Case:</strong> <span class=\"kw\">Nominative</span> (I, who), <span class=\"kw\">Genitive</span> (my/mine, 's, of NP — not always interchangeable), <span class=\"kw\">Objective</span> (me, whom).\n            <br/><strong>Double Genitive</strong> (<em>a friend of Rosa's</em>): (1) noun with <em>of</em> must be <span class=\"kw\">indefinite</span>; (2) noun with <em>'s</em> must be <span class=\"kw\">human</span>.</li>\n          <li><strong>5. Definiteness:</strong> Definite (<em>the</em> = hearer can identify) vs. Indefinite (<em>a/an</em> = novel/unfamiliar). Both can express <span class=\"kw\">generic</span> reference or convert a <span class=\"kw\">proper noun to a common noun</span>.</li>\n          <li><strong>6. Degree:</strong> Positive (root), Comparative (-er/more, 1 of 2), Superlative (-est/most, 1 of 3+). Non-gradable adjectives cannot inflect for <span class=\"kw\">semantic</span> reasons.</li>\n        </ul>\n        "
  },
  {
    "id": "c2",
    "topic": "categories",
    "title": "Week 10 (Part B): Verbal Grammatical Categories (7–10)",
    "html": "\n        <ul>\n          <li><strong>7. Tense:</strong> Only <span class=\"kw\">Present vs. Past</span> are inflectional; <span class=\"kw\">Future</span> is expressed <span class=\"kw\">periphrastically</span>.\n            <ul>\n              <li><em>Present (10 uses):</em> habits, states, generic, timeless, proverbial, future statements (<em>We leave tomorrow</em>), instantaneous commentary, plot summary, narration in present, information present.</li>\n              <li><em>Past (4 uses):</em> past event/state, past habit, non-temporal <span class=\"kw\">politeness</span> (<em>I wanted to ask...</em>), <span class=\"kw\">hypothetical/unreal</span> (<em>If I knew...</em>).</li>\n            </ul>\n          </li>\n          <li><strong>8. Aspect:</strong>\n            <ul>\n              <li><span class=\"kw\">Progressive</span> (<code>be + V-ing</code>): ongoing/incomplete — continuous activity, repeated activity (<em>was flashing</em>), or process leading to an endpoint.</li>\n              <li><span class=\"kw\">Perfect</span> (<code>have + past participle</code>): presents <span class=\"kw\">current relevance</span> of a past event → <span class=\"kw\">Continuative</span> (<em>have lived here since childhood</em>) vs. <span class=\"kw\">Resultative</span> (<em>has recovered from the flu</em>).</li>\n            </ul>\n          </li>\n          <li><strong>9. Mood:</strong> Speaker's attitude toward fact (<span class=\"kw\">Indicative</span>) vs. non-fact (<span class=\"kw\">Subjunctive</span> &amp; <span class=\"kw\">Imperative</span>).\n            <ul>\n              <li><em>Subjunctive remnant forms:</em> lack of <code>-s</code> in 3rd sg, bare <code>be</code> for all persons, <code>were</code> for past tense.</li>\n              <li><em>Imperative:</em> subclass of subjunctive; direct commands in subjectless sentences with a bare verb.</li>\n            </ul>\n          </li>\n          <li><strong>10. Voice:</strong> <span class=\"kw\">Active</span> (subject performs action) vs. <span class=\"kw\">Passive</span> (<code>be</code> or <span class=\"kw\">get</span> + past participle; subject is affected).</li>\n        </ul>\n        "
  },
  {
    "id": "s1",
    "topic": "syntax",
    "title": "Week 11: Phrasal Structure (5 Types) & Verb Complementation (7 Patterns)",
    "html": "\n        <h4>1. Five Phrase Types</h4>\n        <ul>\n          <li><strong>NP:</strong> Head = Noun/Pronoun (only <span class=\"kw\">obligatory</span> element); functions as S, O, C, or A.</li>\n          <li><strong>VP:</strong> Head = Main verb (alone or + auxiliaries: <em>will have been being called</em>).</li>\n          <li><strong>AdjP:</strong> <code>Adj</code>, <code>Deg Adj</code>, <code>Adv Adj</code>, <code>Adj PrepP</code> (<em>tired of him</em>).</li>\n          <li><strong>AdvP:</strong> <code>Adv</code>, <code>Deg Adv</code> (<em>very quickly</em>).</li>\n          <li><strong>PrepP:</strong> Prep + NP / wh-clause / V-ing clause; can stack up to <span class=\"kw\">3 prepositions</span> (<em>out from under the table</em>).</li>\n        </ul>\n        <h4>2. Seven Basic Clause Patterns (Verb Complementation)</h4>\n        <table class=\"theory-table\">\n          <thead><tr><th>Verb Type</th><th>Pattern</th><th>Example</th></tr></thead>\n          <tbody>\n            <tr><td><strong>Intensive</strong></td><td><span class=\"kw\">SVCs</span> / <span class=\"kw\">SVA</span> (oblig.)</td><td><em>He is lovely.</em> / <em>He is out of the office.</em></td></tr>\n            <tr><td><strong>Extensive: Intransitive</strong></td><td><span class=\"kw\">SV</span></td><td><em>He is crying.</em></td></tr>\n            <tr><td><strong>Extensive: Mono-transitive</strong></td><td><span class=\"kw\">SVO</span></td><td><em>He broke the vase.</em></td></tr>\n            <tr><td><strong>Extensive: Di-transitive</strong></td><td><span class=\"kw\">SVOO</span></td><td><em>He sent me an e-mail.</em> (me ≠ e-mail)</td></tr>\n            <tr><td><strong>Extensive: Complex-transitive</strong></td><td><span class=\"kw\">SVOCo</span> / <span class=\"kw\">SVOA</span> (oblig.)</td><td><em>He found the play boring.</em> / <em>He put the vase on the table.</em></td></tr>\n          </tbody>\n        </table>\n        "
  },
  {
    "id": "s2",
    "topic": "syntax",
    "title": "Week 12: Types of Clauses & Sentence Structure",
    "html": "\n        <h4>1. Four Classifications of Clauses</h4>\n        <ul>\n          <li><strong>By Clause Pattern:</strong> SV, SVC, SVA, SVO, SVOO, SVOC, SVOA.</li>\n          <li><strong>By Verb Phrase:</strong>\n            <ul>\n              <li><span class=\"kw\">Finite</span>: VP shows tense, person &amp; number concord, and mood.</li>\n              <li><span class=\"kw\">Non-finite</span> (4 subtypes): <code>to-infinitive</code>, <code>bare infinitive</code>, <code>-ing participle</code>, <code>-ed participle</code>.</li>\n              <li><span class=\"kw\">Verbless</span> (2 origins): <span class=\"kw\">ellipsis of 'be'</span> (<em>Whether right or wrong...</em>) or <span class=\"kw\">reduction of non-finite clauses</span> (<em>Too nervous to reply...</em>).</li>\n            </ul>\n          </li>\n          <li><strong>By Connection:</strong> Independent vs. Dependent (Subordinate — functions as S, Od, Cs, Co, A, Complement of NP, Complement of Adj, or Post-modifier of NP).</li>\n          <li><strong>By Function:</strong> <span class=\"kw\">Nominal</span>, <span class=\"kw\">Adverbial</span>, <span class=\"kw\">Adjectival (Relative)</span>.</li>\n        </ul>\n        <div class=\"theory-note\">\n          <strong>Key Exam Trap — Complement of NP vs. Adjectival Clause:</strong> If <code>that</code> CANNOT be replaced by <code>which</code> and the inner clause is complete (<em>The fact that he lied</em>) → <strong>Complement of NP</strong>. If <code>that</code> CAN be replaced by <code>which</code> (<em>The rumor that/which he spread</em>) → <strong>Post-modifier of NP (Adjectival)</strong>.\n        </div>\n        "
  },
  {
    "id": "s3",
    "topic": "syntax",
    "title": "Week 13: Types of Sentences (By Clauses & By Communicative Functions)",
    "html": "\n    <h4>1. Types of Sentences in Terms of Clauses (4 Types)</h4>\n    <table class=\"theory-table\">\n      <thead><tr><th>Sentence Type</th><th>Structure</th><th>Slide Example</th></tr></thead>\n      <tbody>\n        <tr><td><span class=\"kw\">Simple Sentence</span></td><td>1 independent clause (subject + verb, complete thought).</td><td><em>All these books are mine.</em></td></tr>\n        <tr><td><span class=\"kw\">Compound Sentence</span></td><td>At least <strong>2 independent clauses</strong> joined by a <span class=\"kw\">coordinator</span> (<em>for, and, nor, but, or, yet, so</em> — FANBOYS).</td><td><em>He was watching TV, and she was cooking.</em></td></tr>\n        <tr><td><span class=\"kw\">Complex Sentence</span></td><td>1 independent clause + <strong>one or more dependent clauses</strong>.</td><td><em>He didn't want to talk to whoever he met in the London workshop.</em></td></tr>\n        <tr><td><span class=\"kw\">Compound-Complex Sentence</span></td><td>At least <strong>2 independent clauses</strong> + <strong>one or more dependent clauses</strong>.</td><td><em>When I arrived home, my wife was still watching TV, but the children had gone to bed.</em></td></tr>\n      </tbody>\n    </table>\n    <h4>2. Types of Sentences in Terms of Communicative Functions (4 Types)</h4>\n    <ul>\n      <li><span class=\"kw\">Statements</span>: sentences in which the <span class=\"kw\">subject is always present</span> and generally precedes the verb.</li>\n      <li><span class=\"kw\">Questions</span> (3 subtypes): <span class=\"kw\">Yes–No Questions</span>, <span class=\"kw\">Wh-Questions</span>, and <span class=\"kw\">Alternative Questions</span>.</li>\n      <li><span class=\"kw\">Commands</span>: make use of the <span class=\"kw\">imperative mood</span> in the main, or sometimes questions with an <span class=\"kw\">initial modal</span> (especially for invitations or requests).</li>\n      <li><span class=\"kw\">Exclamations</span> (2 subtypes): <span class=\"kw\">Full exclamation</span> and <span class=\"kw\">Short exclamation</span>.</li>\n    </ul>\n    "
  }
];

const FILL_DATA = [
  {
    "topic": "phonetics",
    "subtopic": "Articulators",
    "template": "The ___ (also called the voice box or Adam's apple) is located between the pharynx and the trachea and contains the vocal cords.",
    "blanks": [
      [
        "larynx"
      ]
    ],
    "explanation": "The larynx houses the vocal cords between the pharynx and the trachea."
  },
  {
    "topic": "phonetics",
    "subtopic": "Articulators",
    "template": "The ___ is the most important speech organ because it has the greatest variety of movement, and it is divided into five parts: tip, blade, front, back, and ___.",
    "blanks": [
      [
        "tongue"
      ],
      [
        "root",
        "radix"
      ]
    ],
    "explanation": "The tongue is divided into 5 parts: tip, blade, front, back, and root."
  },
  {
    "topic": "phonetics",
    "subtopic": "Oral vs. Nasal",
    "template": "In the production of oral sounds, the soft palate (velum) is ___, blocking off the nasal cavity so air escapes only through the mouth.",
    "blanks": [
      [
        "raised",
        "lifted",
        "elevated"
      ]
    ],
    "explanation": "Raised soft palate = oral sounds; lowered soft palate = nasal sounds."
  },
  {
    "topic": "phonetics",
    "subtopic": "Oral vs. Nasal",
    "template": "In the production of nasal sounds, the soft palate is ___. There are only ___ nasal consonant phonemes in English (/m, n, ŋ/).",
    "blanks": [
      [
        "lowered",
        "dropped"
      ],
      [
        "three",
        "3"
      ]
    ],
    "explanation": "With a lowered velum and oral closure, air escapes through the nose. English has exactly 3 nasal consonants."
  },
  {
    "topic": "phonetics",
    "subtopic": "Voicing",
    "template": "When the vocal cords come together and the airstream makes them vibrate, we produce ___ sounds; when they are drawn apart (open), we produce ___ sounds.",
    "blanks": [
      [
        "voiced"
      ],
      [
        "voiceless",
        "unvoiced"
      ]
    ],
    "explanation": "Vocal cord vibration distinguishes voiced sounds from voiceless sounds."
  },
  {
    "topic": "phonetics",
    "subtopic": "Consonants vs. Vowels",
    "template": "Because initial /h/ ('hay') and /w/ ('way') do not obstruct airflow more than vowels do, sounds must also be classified by their ___ in the syllable.",
    "blanks": [
      [
        "distribution",
        "position"
      ]
    ],
    "explanation": "Phonological distribution in the syllable (edges vs. nucleus) resolves articulatory borderline cases."
  },
  {
    "topic": "phonetics",
    "subtopic": "Consonant Notation",
    "template": "The standard 3-part order for describing an English consonant is: ___ + Place of articulation + ___ of articulation.",
    "blanks": [
      [
        "voicing"
      ],
      [
        "manner"
      ]
    ],
    "explanation": "V-P-M: Voicing + Place of articulation + Manner of articulation (e.g., /s/ = voiceless alveolar fricative)."
  },
  {
    "topic": "phonetics",
    "subtopic": "Manner of Articulation",
    "template": "An ___ (such as /tʃ/ or /dʒ/) consists of a stop immediately followed by a ___ fricative (articulated at the same place).",
    "blanks": [
      [
        "affricate"
      ],
      [
        "homorganic"
      ]
    ],
    "explanation": "Affricates combine a stop + a homorganic (same-place) fricative."
  },
  {
    "topic": "phonetics",
    "subtopic": "Manner of Articulation",
    "template": "Fricatives are ___ consonants, which means you can continue making them as long as you have enough air in your lungs.",
    "blanks": [
      [
        "continuant",
        "continuants"
      ]
    ],
    "explanation": "Unlike stops, fricatives narrow rather than completely block the airstream, making them continuants."
  },
  {
    "topic": "phonetics",
    "subtopic": "Place of Articulation",
    "template": "Consonants produced by raising the back of the tongue against the soft palate (/k, g, ŋ/) are called ___ consonants.",
    "blanks": [
      [
        "velar"
      ]
    ],
    "explanation": "Velum = soft palate, so /k, g, ŋ/ are velar consonants."
  },
  {
    "topic": "phonetics",
    "subtopic": "Vowels",
    "template": "English long vowels differ from short vowels not only in ___ but also in ___, resulting from differences in tongue shapes and lip positions.",
    "blanks": [
      [
        "length",
        "duration"
      ],
      [
        "quality"
      ]
    ],
    "explanation": "Long and short vowels contrast in both length and vowel quality."
  },
  {
    "topic": "phonetics",
    "subtopic": "Diphthongs",
    "template": "The 8 RP diphthongs are classified into ___ diphthongs (ending in /ə/) and ___ diphthongs (ending in /ɪ/ or /ʊ/).",
    "blanks": [
      [
        "centring",
        "centering"
      ],
      [
        "closing"
      ]
    ],
    "explanation": "Centring: /ɪə, eə, ʊə/. Closing: /eɪ, aɪ, ɔɪ, əʊ, aʊ/."
  },
  {
    "topic": "phonetics",
    "subtopic": "Phonemes",
    "template": "A ___ is the smallest abstract segment of sound that can distinguish two words. In RP English, there are ___ phonemes in total.",
    "blanks": [
      [
        "phoneme"
      ],
      [
        "44",
        "forty-four",
        "forty four"
      ]
    ],
    "explanation": "RP has 44 phonemes: 24 consonants and 20 vowels."
  },
  {
    "topic": "phonetics",
    "subtopic": "Minimal Pairs",
    "template": "Two words with different meanings that differ by only one phoneme in the identical phonetic environment (e.g., pit/bit) are called a ___.",
    "blanks": [
      [
        "minimal pair",
        "minimal pairs"
      ]
    ],
    "explanation": "Minimal pairs are the primary test linguists use to identify phonemes."
  },
  {
    "topic": "phonetics",
    "subtopic": "Allophones",
    "template": "___ are concrete variants of a phoneme that occur in actual speech, conditioned by surrounding sounds or word position.",
    "blanks": [
      [
        "allophones",
        "allophone"
      ]
    ],
    "explanation": "E.g., /t/ has allophones [tʰ] (tea), [t°] (stay), and [t̪] (get there)."
  },
  {
    "topic": "phonetics",
    "subtopic": "Transcription",
    "template": "Phonetic (narrow) transcription uses square brackets [ ] and ___ (such as ʰ, ˜, ̪) to record precise phonetic details.",
    "blanks": [
      [
        "diacritics",
        "diacritic",
        "diacritic marks"
      ]
    ],
    "explanation": "Diacritics add fine phonetic detail like aspiration, nasalization, and dentalization."
  },
  {
    "topic": "phonetics",
    "subtopic": "Syllable Structure",
    "template": "In an English syllable, the obligatory vowel center is the ___, which combines with the optional coda to form the ___.",
    "blanks": [
      [
        "nucleus"
      ],
      [
        "rhyme",
        "rime"
      ]
    ],
    "explanation": "Syllable = Onset (optional) + Rhyme (Nucleus + Coda)."
  },
  {
    "topic": "phonetics",
    "subtopic": "Syllable Division",
    "template": "According to the Maximum Onset Principle, consonants are assigned to the ___ syllable as far as English phonotactics allow (e.g., extra → ek.strə).",
    "blanks": [
      [
        "right-hand",
        "right hand",
        "right",
        "following",
        "second"
      ]
    ],
    "explanation": "MOP maximizes the onset of the right-hand syllable within legal limits (max 3 onset C, max 4 coda C)."
  },
  {
    "topic": "phonetics",
    "subtopic": "Stress",
    "template": "From the perception point of view, a stressed syllable has ___ created by four factors: loudness, length, ___, and vowel quality.",
    "blanks": [
      [
        "prominence"
      ],
      [
        "pitch"
      ]
    ],
    "explanation": "Prominence = loudness + length + pitch + vowel quality."
  },
  {
    "topic": "phonetics",
    "subtopic": "Intonation",
    "template": "Within a tone group, the single standout syllable carrying the major pitch change (usually marking new information) is called the ___.",
    "blanks": [
      [
        "tonic syllable",
        "nucleus"
      ]
    ],
    "explanation": "The tonic syllable anchors the intonation contour of a tone group."
  },
  {
    "topic": "morphology",
    "subtopic": "Morphemes vs. Morphs",
    "template": "The classification of morphemes into Grammatical and Lexical is based primarily on ___, whereas the classification of morphs into Free and Bound is based primarily on ___.",
    "blanks": [
      [
        "meaning",
        "semantics"
      ],
      [
        "form"
      ]
    ],
    "explanation": "Morphemes = Meaning (Grammatical vs. Lexical). Morphs = Form (Free vs. Bound)."
  },
  {
    "topic": "morphology",
    "subtopic": "Morpheme Classes",
    "template": "Grammatical morphemes constitute ___ word classes (exhaustively listable), whereas lexical morphemes constitute ___ categories (new members can be added).",
    "blanks": [
      [
        "closed"
      ],
      [
        "open"
      ]
    ],
    "explanation": "Function words & inflections = closed class; content words (N, V, Adj, Adv) = open class."
  },
  {
    "topic": "morphology",
    "subtopic": "Morphs",
    "template": "A ___ is the concrete realization of a morpheme, while a morpheme is the smallest ___ unit in a language.",
    "blanks": [
      [
        "morph"
      ],
      [
        "meaningful"
      ]
    ],
    "explanation": "Morpheme = abstract smallest meaningful unit; Morph = its concrete physical realization."
  },
  {
    "topic": "morphology",
    "subtopic": "Bound Roots",
    "template": "Roots that cannot stand alone as single words (such as -vert in convert, -mit in transmit, and -ceive in receive) are called ___.",
    "blanks": [
      [
        "bound roots",
        "bound root",
        "bound morphs"
      ]
    ],
    "explanation": "Most English roots are free, but Latinate roots like -vert, -mit, -ceive are bound roots."
  },
  {
    "topic": "morphology",
    "subtopic": "Enclitics",
    "template": "An ___ is a kind of contraction derived from an independent word that attaches to the preceding word (e.g., He'll, won't).",
    "blanks": [
      [
        "enclitic"
      ]
    ],
    "explanation": "English has two types of enclitics: auxiliary contractions ('ll, 've, 'd, 'm, 're) and negative -n't."
  },
  {
    "topic": "morphology",
    "subtopic": "Derivational vs. Inflectional",
    "template": "In English, an inflectional affix is always a ___ and always occurs ___ (after any derivational affixes).",
    "blanks": [
      [
        "suffix"
      ],
      [
        "last",
        "finally",
        "at the end"
      ]
    ],
    "explanation": "Derivational affixes can be prefixes or suffixes and always precede inflectional suffixes."
  },
  {
    "topic": "morphology",
    "subtopic": "Root, Base, Stem",
    "template": "A ___ is a root plus associated derivational affixes to which derivational affixes are added; a ___ is a root plus derivational affixes to which inflectional affixes are added.",
    "blanks": [
      [
        "base"
      ],
      [
        "stem"
      ]
    ],
    "explanation": "In 'engagements': gage = root, engage = base (for -ment), engagement = stem (for -s)."
  },
  {
    "topic": "morphology",
    "subtopic": "Two Types of Analysis",
    "template": "___ analysis splits words into concrete morphs (formal divisions), whereas ___ analysis splits words into abstract units of meaning in { }.",
    "blanks": [
      [
        "morphological"
      ],
      [
        "morphemic"
      ]
    ],
    "explanation": "Morphological → morphs (men/'s); Morphemic → morphemes ({MAN}+{pl}+{poss})."
  },
  {
    "topic": "morphology",
    "subtopic": "Derivation (Prefixes)",
    "template": "Most English prefixes change only the meaning of the root. The only three class-changing prefixes are a-, ___, and ___.",
    "blanks": [
      [
        "be-",
        "be"
      ],
      [
        "en-",
        "en",
        "em-",
        "em"
      ]
    ],
    "explanation": "a- (asleep), be- (befriend), and en- (enlarge) are the only 3 class-changing prefixes."
  },
  {
    "topic": "morphology",
    "subtopic": "Circumfix",
    "template": "An affix attached simultaneously to both the beginning and the end of a root (as in en-light-en) is called a ___.",
    "blanks": [
      [
        "circumfix"
      ]
    ],
    "explanation": "Unlike prefixes (front) and suffixes (end), a circumfix wraps around both sides of a root."
  },
  {
    "topic": "morphology",
    "subtopic": "Reduplication",
    "template": "In ___ reduplication (flip-flop, zig-zag), the vowel alternates while the consonants stay identical; in ___ reduplication (roly-poly), the consonants change while the vowel stays the same.",
    "blanks": [
      [
        "ablaut"
      ],
      [
        "rhyme"
      ]
    ],
    "explanation": "The 3 types of reduplication are Exact (so-so), Ablaut (flip-flop), and Rhyme (roly-poly)."
  },
  {
    "topic": "morphology",
    "subtopic": "Conversion",
    "template": "___ (or function shift) converts one part of speech to another without adding an overt affix—in other words, a ___ derivational suffix is added.",
    "blanks": [
      [
        "conversion"
      ],
      [
        "zero",
        "0"
      ]
    ],
    "explanation": "Conversion is also known as zero derivation (e.g., bottle N → to bottle V)."
  },
  {
    "topic": "morphology",
    "subtopic": "Commonization",
    "template": "___ is a special kind of function shift in which a proper noun is converted into a common word (e.g., cashmere, china, pasteurize).",
    "blanks": [
      [
        "commonization",
        "commonisation"
      ]
    ],
    "explanation": "Proper nouns become common nouns, verbs, or adjectives via commonization."
  },
  {
    "topic": "morphology",
    "subtopic": "Compounding",
    "template": "In English compounds, the word class is determined by the ___ head, while primary stress is carried by the ___ element.",
    "blanks": [
      [
        "rightmost",
        "right",
        "right-hand"
      ],
      [
        "leftmost",
        "left",
        "first"
      ]
    ],
    "explanation": "Rightmost = syntactic head; Leftmost = primary stress (converted compounds are exceptions)."
  },
  {
    "topic": "morphology",
    "subtopic": "Compounds vs. Phrases",
    "template": "Compounds are modified ___ (manhole → manholes), whereas phrases are modified ___ (man-of-war → men-of-war).",
    "blanks": [
      [
        "externally"
      ],
      [
        "internally"
      ]
    ],
    "explanation": "External modification and single primary stress distinguish compounds from syntactic phrases."
  },
  {
    "topic": "morphology",
    "subtopic": "Blending",
    "template": "___ is accomplished by taking the beginning of one word and joining it to the end of another (e.g., smoke + fog → smog).",
    "blanks": [
      [
        "blending"
      ]
    ],
    "explanation": "Blending fuses parts of two words (e.g., motel, brunch, gasohol, docudrama)."
  },
  {
    "topic": "morphology",
    "subtopic": "Back Formation",
    "template": "___ is the opposite of derivation: a word of one class is reduced to form a word of another class (e.g., emotion → emote, peddler → peddle).",
    "blanks": [
      [
        "back formation",
        "back-formation",
        "backformation"
      ]
    ],
    "explanation": "Back formation strips a real or supposed affix and changes the word class."
  },
  {
    "topic": "morphology",
    "subtopic": "Clipping",
    "template": "___ deliberately drops part of a word while retaining the ___ meaning and the ___ word class (e.g., refrigerator → fridge).",
    "blanks": [
      [
        "clipping"
      ],
      [
        "same"
      ],
      [
        "same"
      ]
    ],
    "explanation": "Unlike back formation, clipping keeps the exact same meaning and part of speech."
  },
  {
    "topic": "morphology",
    "subtopic": "Acronyms vs. Initialisms",
    "template": "In ___, initial letters are pronounced as a single word (NATO, radar); in ___, initial letters are pronounced as individual letters (a.m., B.C., COD).",
    "blanks": [
      [
        "acronyms",
        "acronym"
      ],
      [
        "initialisms",
        "initialism"
      ]
    ],
    "explanation": "Acronyms = read as a word; Initialisms = spelled out letter by letter."
  },
  {
    "topic": "morphology",
    "subtopic": "Root Creation",
    "template": "Root creation invents an entirely new root morpheme, including brand names, literary coinages, and ___ words that imitate natural or animal sounds.",
    "blanks": [
      [
        "onomatopoeic",
        "onomatopoeia"
      ]
    ],
    "explanation": "Onomatopoeic words (meow, buzz, splash) imitate real-world sounds."
  },
  {
    "topic": "categories",
    "subtopic": "Means of Expression",
    "template": "Grammatical categories in English are expressed by three means: inflection ('The Queen's arrival'), ___ ('The arrival of the Queen'), and ___ ('The dog bit Bao').",
    "blanks": [
      [
        "periphrasis"
      ],
      [
        "word order"
      ]
    ],
    "explanation": "Inflection (affixation), periphrasis (function words/phrases), and word order are the 3 grammatical means."
  },
  {
    "topic": "categories",
    "subtopic": "Word Classes",
    "template": "Determiners include four subtypes: articles, ___, demonstratives (this/these), and possessives (my/his).",
    "blanks": [
      [
        "quantifiers",
        "quantifier"
      ]
    ],
    "explanation": "Quantifiers (some, all, every, both, each) are one of the 4 determiner subtypes."
  },
  {
    "topic": "categories",
    "subtopic": "Number",
    "template": "___ number incorporates both singular and plural when the speaker does not want to specify number.",
    "blanks": [
      [
        "generic"
      ]
    ],
    "explanation": "Generic number refers to a whole class without specifying singular vs. plural."
  },
  {
    "topic": "categories",
    "subtopic": "Gender",
    "template": "English has a ___ gender system (as opposed to grammatical gender), and gender is inflected only in the ___ person personal pronouns.",
    "blanks": [
      [
        "natural"
      ],
      [
        "3rd",
        "third"
      ]
    ],
    "explanation": "Only he/she/it inflect for natural gender; in nouns, gender is mostly covert."
  },
  {
    "topic": "categories",
    "subtopic": "Case",
    "template": "The three grammatical cases in English are ___ (I, who), ___ (my/mine, 's, of NP), and Objective (me, whom).",
    "blanks": [
      [
        "nominative",
        "subjective"
      ],
      [
        "genitive",
        "possessive"
      ]
    ],
    "explanation": "Nominative (subject), Genitive (possessive), and Objective (object)."
  },
  {
    "topic": "categories",
    "subtopic": "Double Genitive",
    "template": "In a double genitive ('a friend of Rosa's'), the noun with 'of' must be ___ and the noun with 's must be ___.",
    "blanks": [
      [
        "indefinite"
      ],
      [
        "human",
        "animate"
      ]
    ],
    "explanation": "Both rules are required (*the friend of Rosa's and *a leg of the table's are ungrammatical)."
  },
  {
    "topic": "categories",
    "subtopic": "Definiteness",
    "template": "The definite article 'the' denotes a referent that is known/identified (including ___ reference for something previously mentioned), whereas 'a/an' denotes a ___ referent.",
    "blanks": [
      [
        "anaphoric"
      ],
      [
        "novel",
        "new",
        "unfamiliar",
        "indefinite",
        "unknown"
      ]
    ],
    "explanation": "Anaphoric 'the' points back to a previously mentioned referent."
  },
  {
    "topic": "categories",
    "subtopic": "Degree",
    "template": "The three degrees of adjectives/adverbs are ___, comparative (one of two items), and ___ (one of three or more items).",
    "blanks": [
      [
        "positive"
      ],
      [
        "superlative"
      ]
    ],
    "explanation": "Positive (root), Comparative (-er/more), Superlative (-est/most)."
  },
  {
    "topic": "categories",
    "subtopic": "Tense",
    "template": "The only tense distinction expressed inflectionally in English is between ___ and ___; the future is expressed periphrastically.",
    "blanks": [
      [
        "present"
      ],
      [
        "past"
      ]
    ],
    "explanation": "English has two inflectional tenses (present & past) and expresses future periphrastically."
  },
  {
    "topic": "categories",
    "subtopic": "Past Tense Uses",
    "template": "Besides past events and past habits, the past tense is used non-temporally for ___ ('I wanted to ask...') and for ___ situations ('If I knew...').",
    "blanks": [
      [
        "politeness",
        "polite"
      ],
      [
        "hypothetical",
        "unreal"
      ]
    ],
    "explanation": "Past tense does not always mean past time—it also marks politeness and hypotheticality."
  },
  {
    "topic": "categories",
    "subtopic": "Progressive Aspect",
    "template": "The ___ aspect (be + present participle) presents an action as in progress, ongoing, and ___.",
    "blanks": [
      [
        "progressive",
        "continuous"
      ],
      [
        "incomplete",
        "unfinished"
      ]
    ],
    "explanation": "Progressive denotes a continuous activity, a repeated activity, or a process leading to an endpoint."
  },
  {
    "topic": "categories",
    "subtopic": "Perfect Aspect",
    "template": "The perfect aspect (have + past participle) presents the '___ relevance' of a past event.",
    "blanks": [
      [
        "current",
        "present"
      ]
    ],
    "explanation": "Current relevance is shown either by continuation to the present or by present results."
  },
  {
    "topic": "categories",
    "subtopic": "Perfect Subtypes",
    "template": "'I have lived here since childhood' is the ___ perfect, whereas 'She has recovered from the flu' is the ___ perfect.",
    "blanks": [
      [
        "continuative"
      ],
      [
        "resultative"
      ]
    ],
    "explanation": "Continuative continues into the present; Resultative highlights present results."
  },
  {
    "topic": "categories",
    "subtopic": "Mood",
    "template": "Mood indicates the speaker's attitude toward fact (___ mood) versus non-fact (___ and imperative moods).",
    "blanks": [
      [
        "indicative"
      ],
      [
        "subjunctive"
      ]
    ],
    "explanation": "Indicative = fact; Subjunctive & Imperative = non-fact."
  },
  {
    "topic": "categories",
    "subtopic": "Imperative Mood",
    "template": "The ___ mood is a subclass of the subjunctive that expresses direct commands using a ___ sentence and bare verb.",
    "blanks": [
      [
        "imperative"
      ],
      [
        "subjectless"
      ]
    ],
    "explanation": "Imperatives omit the subject ('Close the door!') and take the bare verb form."
  },
  {
    "topic": "categories",
    "subtopic": "Voice",
    "template": "In English, passive voice is expressed either by 'be + past participle' or by '___ + past participle', and the grammatical subject is ___ by the action.",
    "blanks": [
      [
        "get"
      ],
      [
        "affected",
        "acted upon"
      ]
    ],
    "explanation": "Both 'be + pp' and 'get + pp' form the passive voice."
  },
  {
    "topic": "syntax",
    "subtopic": "Noun Phrase",
    "template": "In a Noun Phrase (NP), apart from its ___, all other constituents (pre-modifiers and post-modifiers) are optional.",
    "blanks": [
      [
        "head",
        "head noun"
      ]
    ],
    "explanation": "Only the head noun or pronoun is obligatory in an NP."
  },
  {
    "topic": "syntax",
    "subtopic": "Verb Complementation",
    "template": "Intensive (linking) verbs take either a subject complement (pattern ___) or an obligatory adverbial (pattern ___).",
    "blanks": [
      [
        "svcs",
        "svc"
      ],
      [
        "sva"
      ]
    ],
    "explanation": "He is lovely (SVCs); He is out of the office (SVA)."
  },
  {
    "topic": "syntax",
    "subtopic": "Verb Complementation",
    "template": "A ___ verb takes two objects (SVOO: 'He sent me an e-mail'), whereas a ___ verb takes O + Co or O + obligatory A (SVOCo / SVOA).",
    "blanks": [
      [
        "di-transitive",
        "ditransitive"
      ],
      [
        "complex-transitive",
        "complex transitive"
      ]
    ],
    "explanation": "Extensive transitive verbs split into mono-transitive, di-transitive, and complex-transitive."
  },
  {
    "topic": "syntax",
    "subtopic": "Finite Clauses",
    "template": "A ___ clause contains a subject and a verb phrase having tense, person & number ___, and mood.",
    "blanks": [
      [
        "finite"
      ],
      [
        "concord",
        "agreement"
      ]
    ],
    "explanation": "Finite verb phrases show tense, subject-verb concord, and mood."
  },
  {
    "topic": "syntax",
    "subtopic": "Non-finite Clauses",
    "template": "The four subtypes of non-finite clauses are: to-infinitive, bare infinitive (without to), ___-participle, and ___-participle.",
    "blanks": [
      [
        "-ing",
        "ing"
      ],
      [
        "-ed",
        "ed"
      ]
    ],
    "explanation": "Non-finite clauses lack finite tense and subject-verb agreement."
  },
  {
    "topic": "syntax",
    "subtopic": "Verbless Clauses",
    "template": "Verbless clauses are formed either by the ___ of the verb 'be' ('Whether right or wrong...') or by the ___ of non-finite clauses ('Too nervous to reply...').",
    "blanks": [
      [
        "ellipsis",
        "omission"
      ],
      [
        "reduction"
      ]
    ],
    "explanation": "Both mechanisms leave a clause without an overt verb."
  },
  {
    "topic": "syntax",
    "subtopic": "Clause Function",
    "template": "In terms of clause function, dependent clauses are divided into three types: ___, adverbial, and ___ clauses.",
    "blanks": [
      [
        "nominal",
        "noun"
      ],
      [
        "adjectival",
        "relative"
      ]
    ],
    "explanation": "Nominal (NP-like), Adverbial (AdvP-like), and Adjectival/Relative (AdjP-like)."
  },
  {
    "topic": "syntax",
    "subtopic": "Complement of NP vs. Relative",
    "template": "In 'The fact that he lied shocked us', 'that he lied' is a ___ of NP because 'that' CANNOT be replaced by '___'.",
    "blanks": [
      [
        "complement",
        "appositive"
      ],
      [
        "which"
      ]
    ],
    "explanation": "If 'that' cannot be replaced by 'which' and the inner clause is complete, it is a Complement of NP (Appositive)."
  },
  {
    "topic": "syntax",
    "subtopic": "Types of Sentences (Clauses)",
    "template": "A ___ sentence contains at least two independent clauses joined by a coordinator (FANBOYS: for, and, nor, but, or, yet, so).",
    "blanks": [
      [
        "compound"
      ]
    ],
    "explanation": "Compound = 2+ independent clauses joined by a coordinating conjunction."
  },
  {
    "topic": "syntax",
    "subtopic": "Types of Sentences (Clauses)",
    "template": "A ___ sentence is made up of at least two independent clauses and one or more dependent clauses.",
    "blanks": [
      [
        "compound-complex",
        "compound complex"
      ]
    ],
    "explanation": "E.g., 'When I arrived home, my wife was still watching TV, but the children had gone to bed.'"
  },
  {
    "topic": "syntax",
    "subtopic": "Communicative Functions",
    "template": "In terms of communicative functions, questions are divided into three subtypes: Yes-No questions, Wh-questions, and ___ questions.",
    "blanks": [
      [
        "alternative"
      ]
    ],
    "explanation": "The 3 question subtypes in Week 13 are Yes-No, Wh-, and Alternative questions."
  },
  {
    "topic": "syntax",
    "subtopic": "Communicative Functions",
    "template": "Commands make use of the ___ mood in the main, or sometimes questions with an initial ___ (particularly for invitations or requests).",
    "blanks": [
      [
        "imperative"
      ],
      [
        "modal",
        "modal verb"
      ]
    ],
    "explanation": "Commands typically use the imperative mood or polite modal-initial questions."
  }
];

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
  },
  {
    "topic": "syntax",
    "statement": "A simple sentence is also called an independent clause; it contains a subject and a verb and expresses a complete thought.",
    "answer": true,
    "explanation": "True. E.g., 'All these books are mine.'"
  },
  {
    "topic": "syntax",
    "statement": "A compound sentence contains one independent clause and at least one dependent clause.",
    "answer": false,
    "explanation": "False. That is a COMPLEX sentence. A compound sentence contains at least TWO independent clauses joined by a coordinator (for, and, nor, but, or, yet, so)."
  },
  {
    "topic": "syntax",
    "statement": "In terms of communicative functions, sentences are classified into four types: Statements, Questions, Commands, and Exclamations.",
    "answer": true,
    "explanation": "True. Week 13 classifies sentences both by clauses (Simple, Compound, Complex, Compound-Complex) and by communicative functions (Statements, Questions, Commands, Exclamations)."
  },
  {
    "topic": "syntax",
    "statement": "In Statements, the subject is always present and generally precedes the verb.",
    "answer": true,
    "explanation": "True. Unlike commands (which are typically subjectless imperatives), statements always have an overt subject generally preceding the verb."
  },
  {
    "topic": "syntax",
    "statement": "Commands can only be expressed using the imperative mood and never by questions with an initial modal.",
    "answer": false,
    "explanation": "False. Commands use the imperative mood in the main, OR sometimes questions with an initial modal—particularly with invitations or requests."
  },
  {
    "topic": "syntax",
    "statement": "Exclamations are divided into two subtypes: Full exclamation and Short exclamation.",
    "answer": true,
    "explanation": "True. Week 13 divides Exclamations into Full exclamation and Short exclamation."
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
  },
  {
    "topic": "syntax",
    "term": "Simple Sentence",
    "def": "An independent clause containing a subject and a verb that expresses a complete thought."
  },
  {
    "topic": "syntax",
    "term": "Compound Sentence",
    "def": "At least two independent clauses joined by a coordinator (for, and, nor, but, or, yet, so)."
  },
  {
    "topic": "syntax",
    "term": "Complex Sentence",
    "def": "One independent clause combined with one or more dependent clauses."
  },
  {
    "topic": "syntax",
    "term": "Compound-Complex Sentence",
    "def": "At least two independent clauses combined with one or more dependent clauses."
  },
  {
    "topic": "syntax",
    "term": "Statement (Communicative)",
    "def": "A sentence in which the subject is always present and generally precedes the verb."
  },
  {
    "topic": "syntax",
    "term": "Command (Communicative)",
    "def": "A sentence using the imperative mood, or sometimes a question with an initial modal for requests."
  }
];
