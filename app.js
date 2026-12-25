// =========================================
// Linguistics 1 Theory Review — App Logic (v2)
// =========================================

const state = {
  mode: 'tf',          // 'tf' | 'match' | 'mcq'
  topic: 'all',        // 'all' | 'phonetics' | 'morphology' | 'categories' | 'syntax'
  batchSize: 20,
  sessionCorrect: 0,
  sessionTotal: 0,

  // True/False state
  tfQueue: [],
  tfIndex: 0,
  tfScore: 0,
  tfWrongItems: [],
  tfAnswered: false,

  // Matching state
  matchPool: [],
  matchRound: 1,
  matchCurrentPairs: [],
  selectedTermIdx: null,
  selectedDefIdx: null,
  matchedIds: new Set(),
  matchMistakes: 0,

  // MCQ state
  mcqQueue: [],
  mcqIndex: 0,
  mcqScore: 0,
  mcqWrongItems: [],
  mcqAnswered: false
};

// DOM Elements
const els = {
  sessionScore: document.getElementById('session-score'),
  modeBtns: document.querySelectorAll('.mode-btn'),
  topicPills: document.querySelectorAll('.pill'),
  batchSelect: document.getElementById('batch-select'),
  restartBtn: document.getElementById('restart-btn'),

  // TF
  tfSection: document.getElementById('tf-section'),
  tfProgressText: document.getElementById('tf-progress-text'),
  tfTopicBadge: document.getElementById('tf-topic-badge'),
  tfProgressFill: document.getElementById('tf-progress-fill'),
  tfCard: document.getElementById('tf-card'),
  tfStatement: document.getElementById('tf-statement'),
  btnTrue: document.getElementById('btn-true'),
  btnFalse: document.getElementById('btn-false'),
  tfFeedback: document.getElementById('tf-feedback'),
  tfFeedbackTitle: document.getElementById('tf-feedback-title'),
  tfExplanation: document.getElementById('tf-explanation'),
  tfNextBtn: document.getElementById('tf-next-btn'),
  tfSummary: document.getElementById('tf-summary'),
  tfFinalScore: document.getElementById('tf-final-score'),
  tfSummaryMsg: document.getElementById('tf-summary-msg'),
  tfRetryWrongBtn: document.getElementById('tf-retry-wrong-btn'),
  tfNewRoundBtn: document.getElementById('tf-new-round-btn'),

  // Match
  matchSection: document.getElementById('match-section'),
  matchRoundText: document.getElementById('match-round-text'),
  matchStatusText: document.getElementById('match-status-text'),
  matchProgressFill: document.getElementById('match-progress-fill'),
  termsList: document.getElementById('terms-list'),
  defsList: document.getElementById('defs-list'),
  matchRoundComplete: document.getElementById('match-round-complete'),
  matchDoneMsg: document.getElementById('match-done-msg'),
  matchNextRoundBtn: document.getElementById('match-next-round-btn'),

  // MCQ
  mcqSection: document.getElementById('mcq-section'),
  mcqProgressText: document.getElementById('mcq-progress-text'),
  mcqTopicBadge: document.getElementById('mcq-topic-badge'),
  mcqProgressFill: document.getElementById('mcq-progress-fill'),
  mcqCard: document.getElementById('mcq-card'),
  mcqCategoryLabel: document.getElementById('mcq-category-label'),
  mcqQuestion: document.getElementById('mcq-question'),
  mcqOptions: document.getElementById('mcq-options'),
  mcqFeedback: document.getElementById('mcq-feedback'),
  mcqFeedbackTitle: document.getElementById('mcq-feedback-title'),
  mcqExplanation: document.getElementById('mcq-explanation'),
  mcqNextBtn: document.getElementById('mcq-next-btn'),
  mcqSummary: document.getElementById('mcq-summary'),
  mcqFinalScore: document.getElementById('mcq-final-score'),
  mcqSummaryMsg: document.getElementById('mcq-summary-msg'),
  mcqRetryWrongBtn: document.getElementById('mcq-retry-wrong-btn'),
  mcqNewRoundBtn: document.getElementById('mcq-new-round-btn')
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateGlobalScore() {
  els.sessionScore.textContent = `${state.sessionCorrect} / ${state.sessionTotal}`;
}

function getSummaryMessage(pct) {
  if (pct >= 90) return 'Exam-ready mastery! Your theory foundation is rock solid.';
  if (pct >= 70) return 'Solid progress! Review the few missed items to lock in 100%.';
  return 'Good warm-up! Hit "Review Mistakes Only" to drill the tricky ones.';
}

// ---------- TRUE / FALSE ENGINE ----------
function startTFRound(customItems = null) {
  let pool = customItems
    ? [...customItems]
    : TF_DATA.filter(q => state.topic === 'all' || q.topic === state.topic);

  pool = shuffle(pool);
  if (!customItems && state.batchSize !== 'all') {
    pool = pool.slice(0, Number(state.batchSize));
  }

  state.tfQueue = pool;
  state.tfIndex = 0;
  state.tfScore = 0;
  state.tfWrongItems = [];
  state.tfAnswered = false;

  els.tfSummary.classList.add('hidden');
  els.tfCard.classList.remove('hidden');
  renderTFQuestion();
}

function renderTFQuestion() {
  if (state.tfIndex >= state.tfQueue.length) {
    showTFSummary();
    return;
  }

  const item = state.tfQueue[state.tfIndex];
  state.tfAnswered = false;

  const total = state.tfQueue.length;
  els.tfProgressText.textContent = `Question ${state.tfIndex + 1} of ${total}`;
  els.tfTopicBadge.textContent = TOPIC_LABELS[item.topic];
  els.tfProgressFill.style.width = `${(state.tfIndex / total) * 100}%`;
  els.tfStatement.textContent = item.statement;

  [els.btnTrue, els.btnFalse].forEach(btn => {
    btn.disabled = false;
    btn.classList.remove('correct', 'wrong');
  });

  els.tfFeedback.classList.add('hidden');
  els.tfFeedback.classList.remove('is-correct', 'is-wrong');
}

function handleTFAnswer(userChoice) {
  if (state.tfAnswered) return;
  state.tfAnswered = true;

  const item = state.tfQueue[state.tfIndex];
  const isCorrect = userChoice === item.answer;

  state.sessionTotal++;
  if (isCorrect) {
    state.tfScore++;
    state.sessionCorrect++;
  } else {
    state.tfWrongItems.push(item);
  }
  updateGlobalScore();

  els.btnTrue.disabled = true;
  els.btnFalse.disabled = true;

  const chosenBtn = userChoice ? els.btnTrue : els.btnFalse;
  const correctBtn = item.answer ? els.btnTrue : els.btnFalse;

  if (isCorrect) {
    chosenBtn.classList.add('correct');
    els.tfFeedback.classList.add('is-correct');
    els.tfFeedbackTitle.textContent = '✓ Correct!';
  } else {
    chosenBtn.classList.add('wrong');
    correctBtn.classList.add('correct');
    els.tfFeedback.classList.add('is-wrong');
    els.tfFeedbackTitle.textContent = `✗ Incorrect — The statement is ${item.answer ? 'TRUE' : 'FALSE'}`;
  }

  els.tfExplanation.textContent = item.explanation;
  els.tfNextBtn.textContent =
    state.tfIndex === state.tfQueue.length - 1 ? 'View Results →' : 'Next Statement →';
  els.tfFeedback.classList.remove('hidden');
}

function showTFSummary() {
  els.tfCard.classList.add('hidden');
  els.tfSummary.classList.remove('hidden');
  els.tfProgressFill.style.width = '100%';

  const total = state.tfQueue.length;
  const pct = total ? Math.round((state.tfScore / total) * 100) : 0;
  els.tfFinalScore.textContent = `${state.tfScore} / ${total} (${pct}%)`;
  els.tfSummaryMsg.textContent = getSummaryMessage(pct);
  els.tfRetryWrongBtn.classList.toggle('hidden', state.tfWrongItems.length === 0);
}

// ---------- MATCHING ENGINE ----------
function initMatching() {
  const filtered = MATCH_DATA.filter(p => state.topic === 'all' || p.topic === state.topic);
  state.matchPool = shuffle(filtered);
  state.matchRound = 1;
  loadMatchRound();
}

function loadMatchRound() {
  const PAIR_COUNT = 6;
  if (state.matchPool.length === 0) {
    const filtered = MATCH_DATA.filter(p => state.topic === 'all' || p.topic === state.topic);
    state.matchPool = shuffle(filtered);
  }

  const batch = state.matchPool.splice(0, Math.min(PAIR_COUNT, state.matchPool.length));
  state.matchCurrentPairs = batch.map((p, idx) => ({ ...p, id: idx }));
  state.selectedTermIdx = null;
  state.selectedDefIdx = null;
  state.matchedIds = new Set();
  state.matchMistakes = 0;

  els.matchRoundComplete.classList.add('hidden');
  renderMatchBoard();
}

function renderMatchBoard() {
  const pairs = state.matchCurrentPairs;
  const shuffledTerms = shuffle(pairs);
  const shuffledDefs = shuffle(pairs);

  els.termsList.innerHTML = '';
  els.defsList.innerHTML = '';

  shuffledTerms.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'match-item term-item';
    btn.textContent = item.term;
    btn.dataset.id = item.id;
    btn.addEventListener('click', () => onSelectTerm(btn, item.id));
    els.termsList.appendChild(btn);
  });

  shuffledDefs.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'match-item def-item';
    btn.textContent = item.def;
    btn.dataset.id = item.id;
    btn.addEventListener('click', () => onSelectDef(btn, item.id));
    els.defsList.appendChild(btn);
  });

  updateMatchProgress();
}

function onSelectTerm(btn, id) {
  if (state.matchedIds.has(id)) return;
  document.querySelectorAll('.term-item.selected').forEach(el => el.classList.remove('selected'));
  btn.classList.add('selected');
  state.selectedTermIdx = { btn, id };
  checkMatchAttempt();
}

function onSelectDef(btn, id) {
  if (state.matchedIds.has(id)) return;
  document.querySelectorAll('.def-item.selected').forEach(el => el.classList.remove('selected'));
  btn.classList.add('selected');
  state.selectedDefIdx = { btn, id };
  checkMatchAttempt();
}

function checkMatchAttempt() {
  if (!state.selectedTermIdx || !state.selectedDefIdx) return;

  const term = state.selectedTermIdx;
  const def = state.selectedDefIdx;
  state.selectedTermIdx = null;
  state.selectedDefIdx = null;

  state.sessionTotal++;
  if (term.id === def.id) {
    state.sessionCorrect++;
    state.matchedIds.add(term.id);
    term.btn.classList.remove('selected');
    def.btn.classList.remove('selected');
    term.btn.classList.add('matched');
    def.btn.classList.add('matched');
  } else {
    state.matchMistakes++;
    term.btn.classList.remove('selected');
    def.btn.classList.remove('selected');
    term.btn.classList.add('wrong-flash');
    def.btn.classList.add('wrong-flash');
    setTimeout(() => {
      term.btn.classList.remove('wrong-flash');
      def.btn.classList.remove('wrong-flash');
    }, 400);
  }

  updateGlobalScore();
  updateMatchProgress();

  if (state.matchedIds.size === state.matchCurrentPairs.length) {
    els.matchDoneMsg.textContent =
      state.matchMistakes === 0
        ? 'Perfect round! Zero mistakes.'
        : `Round complete with ${state.matchMistakes} mistake(s).`;
    els.matchRoundComplete.classList.remove('hidden');
  }
}

function updateMatchProgress() {
  const total = state.matchCurrentPairs.length;
  const matched = state.matchedIds.size;
  els.matchRoundText.textContent = `Round ${state.matchRound} • ${TOPIC_LABELS[state.topic]}`;
  els.matchStatusText.textContent = `Matched: ${matched} / ${total} • Mistakes: ${state.matchMistakes}`;
  els.matchProgressFill.style.width = `${total ? (matched / total) * 100 : 0}%`;
}

// ---------- MULTIPLE CHOICE ENGINE ----------
function startMCQRound(customItems = null) {
  let pool = customItems
    ? [...customItems]
    : MCQ_DATA.filter(q => state.topic === 'all' || q.topic === state.topic);

  pool = shuffle(pool);
  if (!customItems && state.batchSize !== 'all') {
    pool = pool.slice(0, Number(state.batchSize));
  }

  state.mcqQueue = pool;
  state.mcqIndex = 0;
  state.mcqScore = 0;
  state.mcqWrongItems = [];
  state.mcqAnswered = false;

  els.mcqSummary.classList.add('hidden');
  els.mcqCard.classList.remove('hidden');
  renderMCQQuestion();
}

function renderMCQQuestion() {
  if (state.mcqIndex >= state.mcqQueue.length) {
    showMCQSummary();
    return;
  }

  const item = state.mcqQueue[state.mcqIndex];
  state.mcqAnswered = false;

  const total = state.mcqQueue.length;
  els.mcqProgressText.textContent = `Question ${state.mcqIndex + 1} of ${total}`;
  els.mcqTopicBadge.textContent = TOPIC_LABELS[item.topic];
  els.mcqProgressFill.style.width = `${(state.mcqIndex / total) * 100}%`;
  els.mcqCategoryLabel.textContent = `${item.category} — Choose the best answer:`;
  els.mcqQuestion.textContent = item.question;

  const indexedOptions = item.options.map((text, idx) => ({
    text,
    isCorrect: idx === item.answer
  }));
  const shuffledOpts = shuffle(indexedOptions);
  const letters = ['A', 'B', 'C', 'D'];

  els.mcqOptions.innerHTML = '';
  shuffledOpts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'mcq-option';
    btn.dataset.correct = opt.isCorrect ? 'true' : 'false';
    btn.innerHTML = `<span class="mcq-key">${letters[i]}.</span><span>${opt.text}</span>`;
    btn.addEventListener('click', () => handleMCQAnswer(btn, opt.isCorrect, item));
    els.mcqOptions.appendChild(btn);
  });

  els.mcqFeedback.classList.add('hidden');
  els.mcqFeedback.classList.remove('is-correct', 'is-wrong');
}

function handleMCQAnswer(clickedBtn, isCorrect, item) {
  if (state.mcqAnswered) return;
  state.mcqAnswered = true;

  state.sessionTotal++;
  if (isCorrect) {
    state.mcqScore++;
    state.sessionCorrect++;
  } else {
    state.mcqWrongItems.push(item);
  }
  updateGlobalScore();

  const allBtns = els.mcqOptions.querySelectorAll('.mcq-option');
  allBtns.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === 'true') {
      btn.classList.add('correct');
    }
  });

  if (isCorrect) {
    els.mcqFeedback.classList.add('is-correct');
    els.mcqFeedbackTitle.textContent = '✓ Correct!';
  } else {
    clickedBtn.classList.add('wrong');
    els.mcqFeedback.classList.add('is-wrong');
    els.mcqFeedbackTitle.textContent = '✗ Incorrect';
  }

  els.mcqExplanation.textContent = item.explanation;
  els.mcqNextBtn.textContent =
    state.mcqIndex === state.mcqQueue.length - 1 ? 'View Results →' : 'Next Question →';
  els.mcqFeedback.classList.remove('hidden');
}

function showMCQSummary() {
  els.mcqCard.classList.add('hidden');
  els.mcqSummary.classList.remove('hidden');
  els.mcqProgressFill.style.width = '100%';

  const total = state.mcqQueue.length;
  const pct = total ? Math.round((state.mcqScore / total) * 100) : 0;
  els.mcqFinalScore.textContent = `${state.mcqScore} / ${total} (${pct}%)`;
  els.mcqSummaryMsg.textContent = getSummaryMessage(pct);
  els.mcqRetryWrongBtn.classList.toggle('hidden', state.mcqWrongItems.length === 0);
}

// ---------- MODE SWITCHING & EVENTS ----------
function launchCurrentMode() {
  if (state.mode === 'tf') startTFRound();
  else if (state.mode === 'match') initMatching();
  else startMCQRound();
}

els.modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    els.modeBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    state.mode = btn.dataset.mode;

    els.tfSection.classList.toggle('hidden', state.mode !== 'tf');
    els.matchSection.classList.toggle('hidden', state.mode !== 'match');
    els.mcqSection.classList.toggle('hidden', state.mode !== 'mcq');
    els.batchSelect.classList.toggle('hidden', state.mode === 'match');

    launchCurrentMode();
  });
});

els.topicPills.forEach(pill => {
  pill.addEventListener('click', () => {
    els.topicPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    state.topic = pill.dataset.topic;
    launchCurrentMode();
  });
});

els.batchSelect.addEventListener('change', e => {
  state.batchSize = e.target.value;
  if (state.mode !== 'match') launchCurrentMode();
});

els.restartBtn.addEventListener('click', launchCurrentMode);

// TF buttons
els.btnTrue.addEventListener('click', () => handleTFAnswer(true));
els.btnFalse.addEventListener('click', () => handleTFAnswer(false));
els.tfNextBtn.addEventListener('click', () => {
  state.tfIndex++;
  renderTFQuestion();
});
els.tfRetryWrongBtn.addEventListener('click', () => startTFRound(state.tfWrongItems));
els.tfNewRoundBtn.addEventListener('click', () => startTFRound());

// Match buttons
els.matchNextRoundBtn.addEventListener('click', () => {
  state.matchRound++;
  loadMatchRound();
});

// MCQ buttons
els.mcqNextBtn.addEventListener('click', () => {
  state.mcqIndex++;
  renderMCQQuestion();
});
els.mcqRetryWrongBtn.addEventListener('click', () => startMCQRound(state.mcqWrongItems));
els.mcqNewRoundBtn.addEventListener('click', () => startMCQRound());

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (state.mode === 'tf' && els.tfSummary.classList.contains('hidden')) {
    if (!state.tfAnswered) {
      if (e.key.toLowerCase() === 't') handleTFAnswer(true);
      if (e.key.toLowerCase() === 'f') handleTFAnswer(false);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      state.tfIndex++;
      renderTFQuestion();
    }
  } else if (state.mode === 'mcq' && els.mcqSummary.classList.contains('hidden')) {
    if (state.mcqAnswered && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      state.mcqIndex++;
      renderMCQQuestion();
    }
  }
});

// Init
startTFRound();
