// =========================================
// Linguistics 1 Study Hub — App Logic (v4)
// Left Sidebar Accordion Navigation
// =========================================

const STORAGE_KEY = 'ling1_reviewed_modules_v3';

const MODE_LABELS = {
  theory: '1. Read Theory',
  fill: '2. Fill in the Blanks',
  tf: '3. True / False',
  match: '4. Match'
};

function loadReviewedSet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveReviewedSet(set) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {}
}

const state = {
  mode: 'theory',      // 'theory' | 'fill' | 'tf' | 'match'
  topic: 'all',        // 'all' | 'phonetics' | 'morphology' | 'categories' | 'syntax'
  batchSize: 20,
  sessionCorrect: 0,
  sessionTotal: 0,

  // Theory state
  reviewedIds: loadReviewedSet(),
  allCollapsed: false,

  // Fill in the Blanks state
  fillQueue: [],
  fillIndex: 0,
  fillScore: 0,
  fillWrongItems: [],
  fillAnswered: false,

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
  matchMistakes: 0
};

// DOM Elements
const els = {
  sessionScore: document.getElementById('session-score'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  navGroups: document.querySelectorAll('.nav-group'),
  navGroupBtns: document.querySelectorAll('.nav-group-btn'),
  navSubitems: document.querySelectorAll('.nav-subitem'),

  crumbMode: document.getElementById('crumb-mode'),
  crumbTopic: document.getElementById('crumb-topic'),
  practiceControls: document.getElementById('practice-controls'),
  theoryControls: document.getElementById('theory-controls'),
  batchSelect: document.getElementById('batch-select'),
  restartBtn: document.getElementById('restart-btn'),
  toggleAllTheoryBtn: document.getElementById('toggle-all-theory-btn'),
  goToFillBtn: document.getElementById('go-to-fill-btn'),

  // 1. Theory
  theorySection: document.getElementById('theory-section'),
  theoryProgressText: document.getElementById('theory-progress-text'),
  theoryProgressFill: document.getElementById('theory-progress-fill'),
  theoryList: document.getElementById('theory-list'),

  // 2. Fill
  fillSection: document.getElementById('fill-section'),
  fillProgressText: document.getElementById('fill-progress-text'),
  fillTopicBadge: document.getElementById('fill-topic-badge'),
  fillProgressFill: document.getElementById('fill-progress-fill'),
  fillCard: document.getElementById('fill-card'),
  fillSubtopicLabel: document.getElementById('fill-subtopic-label'),
  fillSentence: document.getElementById('fill-sentence'),
  fillHintBox: document.getElementById('fill-hint-box'),
  fillActions: document.getElementById('fill-actions'),
  fillCheckBtn: document.getElementById('fill-check-btn'),
  fillHintBtn: document.getElementById('fill-hint-btn'),
  fillRevealBtn: document.getElementById('fill-reveal-btn'),
  fillFeedback: document.getElementById('fill-feedback'),
  fillFeedbackTitle: document.getElementById('fill-feedback-title'),
  fillExplanation: document.getElementById('fill-explanation'),
  fillNextBtn: document.getElementById('fill-next-btn'),
  fillSummary: document.getElementById('fill-summary'),
  fillFinalScore: document.getElementById('fill-final-score'),
  fillSummaryMsg: document.getElementById('fill-summary-msg'),
  fillRetryWrongBtn: document.getElementById('fill-retry-wrong-btn'),
  fillNewRoundBtn: document.getElementById('fill-new-round-btn'),

  // 3. TF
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

  // 4. Match
  matchSection: document.getElementById('match-section'),
  matchRoundText: document.getElementById('match-round-text'),
  matchStatusText: document.getElementById('match-status-text'),
  matchProgressFill: document.getElementById('match-progress-fill'),
  termsList: document.getElementById('terms-list'),
  defsList: document.getElementById('defs-list'),
  matchRoundComplete: document.getElementById('match-round-complete'),
  matchDoneMsg: document.getElementById('match-done-msg'),
  matchNextRoundBtn: document.getElementById('match-next-round-btn')
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeAnswer(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, '')
    .replace(/\s+/g, ' ');
}

function updateGlobalScore() {
  els.sessionScore.textContent = `${state.sessionCorrect} / ${state.sessionTotal}`;
}

function getSummaryMessage(pct) {
  if (pct >= 90) return 'Exam-ready mastery! Your theory foundation is rock solid.';
  if (pct >= 70) return 'Solid progress! Review the few missed items to lock in 100%.';
  return 'Good warm-up! Hit "Review Mistakes Only" to drill the tricky ones.';
}

function populateSidebarCounts() {
  const datasets = {
    theory: THEORY_DATA,
    fill: FILL_DATA,
    tf: TF_DATA,
    match: MATCH_DATA
  };
  const topics = ['all', 'phonetics', 'morphology', 'categories', 'syntax'];
  Object.entries(datasets).forEach(([mode, arr]) => {
    topics.forEach(topic => {
      const el = document.querySelector(`[data-count="${mode}-${topic}"]`);
      if (!el) return;
      const count = topic === 'all' ? arr.length : arr.filter(x => x.topic === topic).length;
      el.textContent = count;
    });
  });
}

function closeMobileSidebar() {
  els.sidebar.classList.remove('mobile-open');
  els.sidebarBackdrop.classList.add('hidden');
}

// ---------- NAVIGATION STATE ----------
function selectRoute(mode, topic) {
  state.mode = mode;
  state.topic = topic;

  // Update sidebar group states
  els.navGroups.forEach(group => {
    const isTarget = group.dataset.mode === mode;
    group.classList.toggle('active-group', isTarget);
    if (isTarget) {
      group.classList.add('open');
      group.querySelector('.nav-group-btn').setAttribute('aria-expanded', 'true');
    }
  });

  // Update active subitem
  els.navSubitems.forEach(item => {
    const active = item.dataset.mode === mode && item.dataset.topic === topic;
    item.classList.toggle('active', active);
  });

  // Update breadcrumb
  els.crumbMode.textContent = MODE_LABELS[mode];
  if (topic === 'all') {
    els.crumbTopic.textContent = mode === 'theory' ? 'All Modules' : 'Practice All (Mixed)';
  } else {
    els.crumbTopic.textContent = TOPIC_LABELS[topic];
  }

  // Show/hide sections & toolbars
  els.theorySection.classList.toggle('hidden', mode !== 'theory');
  els.fillSection.classList.toggle('hidden', mode !== 'fill');
  els.tfSection.classList.toggle('hidden', mode !== 'tf');
  els.matchSection.classList.toggle('hidden', mode !== 'match');

  els.theoryControls.classList.toggle('hidden', mode !== 'theory');
  els.practiceControls.classList.toggle('hidden', mode === 'theory');
  els.batchSelect.classList.toggle('hidden', mode === 'match');

  closeMobileSidebar();
  launchCurrentMode();
}

function launchCurrentMode() {
  if (state.mode === 'theory') renderTheory();
  else if (state.mode === 'fill') startFillRound();
  else if (state.mode === 'tf') startTFRound();
  else initMatching();
}

// ---------- 1. READ THEORY ENGINE ----------
function renderTheory() {
  const modules = THEORY_DATA.filter(m => state.topic === 'all' || m.topic === state.topic);
  els.theoryList.innerHTML = '';

  let reviewedCount = 0;
  modules.forEach(mod => {
    const isReviewed = state.reviewedIds.has(mod.id);
    if (isReviewed) reviewedCount++;

    const card = document.createElement('article');
    card.className = `theory-card${isReviewed ? ' reviewed' : ''}${state.allCollapsed ? ' collapsed' : ''}`;

    const header = document.createElement('div');
    header.className = 'theory-header';

    const left = document.createElement('div');
    left.className = 'theory-header-left';
    left.innerHTML = `
      <span class="topic-tag">${TOPIC_LABELS[mod.topic]}</span>
      <span class="theory-title">${mod.title}</span>
    `;

    const right = document.createElement('div');
    right.className = 'theory-header-right';

    const reviewBtn = document.createElement('button');
    reviewBtn.className = `review-toggle${isReviewed ? ' done' : ''}`;
    reviewBtn.textContent = isReviewed ? '✓ Reviewed' : 'Mark Reviewed';
    reviewBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (state.reviewedIds.has(mod.id)) {
        state.reviewedIds.delete(mod.id);
      } else {
        state.reviewedIds.add(mod.id);
      }
      saveReviewedSet(state.reviewedIds);
      renderTheory();
    });

    const chevron = document.createElement('span');
    chevron.className = 'chevron-icon';
    chevron.textContent = '▾';

    right.appendChild(reviewBtn);
    right.appendChild(chevron);
    header.appendChild(left);
    header.appendChild(right);

    header.addEventListener('click', () => {
      card.classList.toggle('collapsed');
    });

    const body = document.createElement('div');
    body.className = 'theory-body';
    body.innerHTML = mod.html;

    card.appendChild(header);
    card.appendChild(body);
    els.theoryList.appendChild(card);
  });

  const total = modules.length;
  els.theoryProgressText.textContent = `Reviewed: ${reviewedCount} / ${total} modules`;
  els.theoryProgressFill.style.width = `${total ? (reviewedCount / total) * 100 : 0}%`;
  els.toggleAllTheoryBtn.textContent = state.allCollapsed ? 'Expand All' : 'Collapse All';
}

// ---------- 2. FILL IN THE BLANKS ENGINE ----------
function startFillRound(customItems = null) {
  let pool = customItems
    ? [...customItems]
    : FILL_DATA.filter(q => state.topic === 'all' || q.topic === state.topic);

  pool = shuffle(pool);
  if (!customItems && state.batchSize !== 'all') {
    pool = pool.slice(0, Number(state.batchSize));
  }

  state.fillQueue = pool;
  state.fillIndex = 0;
  state.fillScore = 0;
  state.fillWrongItems = [];
  state.fillAnswered = false;

  els.fillSummary.classList.add('hidden');
  els.fillCard.classList.remove('hidden');
  renderFillQuestion();
}

function renderFillQuestion() {
  if (state.fillIndex >= state.fillQueue.length) {
    showFillSummary();
    return;
  }

  const item = state.fillQueue[state.fillIndex];
  state.fillAnswered = false;

  const total = state.fillQueue.length;
  els.fillProgressText.textContent = `Question ${state.fillIndex + 1} of ${total}`;
  els.fillTopicBadge.textContent = TOPIC_LABELS[item.topic];
  els.fillProgressFill.style.width = `${(state.fillIndex / total) * 100}%`;
  els.fillSubtopicLabel.textContent = `${item.subtopic} — Type the missing key term(s) and press Enter:`;

  const parts = item.template.split('___');
  els.fillSentence.innerHTML = '';
  parts.forEach((part, idx) => {
    els.fillSentence.appendChild(document.createTextNode(part));
    if (idx < parts.length - 1) {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'blank-input';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.placeholder = `blank ${idx + 1}`;
      input.dataset.blankIdx = idx;
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!state.fillAnswered) checkFillAnswer(false);
        }
      });
      els.fillSentence.appendChild(input);
    }
  });

  els.fillHintBox.classList.add('hidden');
  els.fillHintBox.textContent = '';
  els.fillActions.classList.remove('hidden');
  els.fillFeedback.classList.add('hidden');
  els.fillFeedback.classList.remove('is-correct', 'is-wrong');

  const firstInput = els.fillSentence.querySelector('.blank-input');
  if (firstInput) firstInput.focus();
}

function makeHintMask(word) {
  return word
    .split(' ')
    .map(part => {
      if (part.length <= 2) return part[0] + '_'.repeat(Math.max(0, part.length - 1));
      return part.slice(0, 2) + '_'.repeat(part.length - 2);
    })
    .join(' ');
}

function showFillHint() {
  if (state.fillAnswered) return;
  const item = state.fillQueue[state.fillIndex];
  const hints = item.blanks.map((accepted, i) => `Blank ${i + 1}: "${makeHintMask(accepted[0])}"`);
  els.fillHintBox.textContent = `Hint — ${hints.join('  •  ')}`;
  els.fillHintBox.classList.remove('hidden');
}

function checkFillAnswer(revealed = false) {
  if (state.fillAnswered) return;
  const item = state.fillQueue[state.fillIndex];
  const inputs = [...els.fillSentence.querySelectorAll('.blank-input')];

  if (!revealed && inputs.some(inp => inp.value.trim() === '')) {
    inputs.find(inp => inp.value.trim() === '').focus();
    return;
  }

  state.fillAnswered = true;
  let allCorrect = !revealed;

  inputs.forEach((inp, idx) => {
    const userVal = normalizeAnswer(inp.value);
    const accepted = item.blanks[idx].map(normalizeAnswer);
    const ok = !revealed && accepted.includes(userVal);

    inp.disabled = true;
    if (ok) {
      inp.classList.add('correct');
    } else {
      allCorrect = false;
      inp.classList.add('wrong');
      if (revealed) inp.value = item.blanks[idx][0];
    }
  });

  state.sessionTotal++;
  if (allCorrect) {
    state.fillScore++;
    state.sessionCorrect++;
    els.fillFeedback.classList.add('is-correct');
    els.fillFeedbackTitle.textContent = '✓ Spot on!';
  } else {
    state.fillWrongItems.push(item);
    els.fillFeedback.classList.add('is-wrong');
    const correctDisplay = item.blanks.map(b => `"${b[0]}"`).join(' / ');
    els.fillFeedbackTitle.textContent = revealed
      ? `Answer: ${correctDisplay}`
      : `✗ Not quite — Expected: ${correctDisplay}`;
  }

  updateGlobalScore();
  els.fillActions.classList.add('hidden');
  els.fillExplanation.textContent = item.explanation;
  els.fillNextBtn.textContent =
    state.fillIndex === state.fillQueue.length - 1 ? 'View Results →' : 'Next Question →';
  els.fillFeedback.classList.remove('hidden');
}

function showFillSummary() {
  els.fillCard.classList.add('hidden');
  els.fillSummary.classList.remove('hidden');
  els.fillProgressFill.style.width = '100%';

  const total = state.fillQueue.length;
  const pct = total ? Math.round((state.fillScore / total) * 100) : 0;
  els.fillFinalScore.textContent = `${state.fillScore} / ${total} (${pct}%)`;
  els.fillSummaryMsg.textContent = getSummaryMessage(pct);
  els.fillRetryWrongBtn.classList.toggle('hidden', state.fillWrongItems.length === 0);
}

// ---------- 3. TRUE / FALSE ENGINE ----------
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

// ---------- 4. MATCHING ENGINE ----------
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
  const topicLabel = state.topic === 'all' ? 'Practice All (Mixed)' : TOPIC_LABELS[state.topic];
  els.matchRoundText.textContent = `Round ${state.matchRound} • ${topicLabel}`;
  els.matchStatusText.textContent = `Matched: ${matched} / ${total} • Mistakes: ${state.matchMistakes}`;
  els.matchProgressFill.style.width = `${total ? (matched / total) * 100 : 0}%`;
}

// ---------- SIDEBAR & TOOLBAR EVENTS ----------
els.navGroupBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('.nav-group');
    const isOpen = group.classList.contains('open');
    group.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

els.navSubitems.forEach(item => {
  item.addEventListener('click', () => {
    selectRoute(item.dataset.mode, item.dataset.topic);
  });
});

els.mobileMenuBtn.addEventListener('click', () => {
  els.sidebar.classList.toggle('mobile-open');
  els.sidebarBackdrop.classList.toggle('hidden');
});

els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

els.batchSelect.addEventListener('change', e => {
  state.batchSize = e.target.value;
  if (state.mode === 'fill' || state.mode === 'tf') launchCurrentMode();
});

els.restartBtn.addEventListener('click', launchCurrentMode);

els.toggleAllTheoryBtn.addEventListener('click', () => {
  state.allCollapsed = !state.allCollapsed;
  renderTheory();
});

els.goToFillBtn.addEventListener('click', () => selectRoute('fill', state.topic));

// Fill buttons
els.fillCheckBtn.addEventListener('click', () => checkFillAnswer(false));
els.fillHintBtn.addEventListener('click', showFillHint);
els.fillRevealBtn.addEventListener('click', () => checkFillAnswer(true));
els.fillNextBtn.addEventListener('click', () => {
  state.fillIndex++;
  renderFillQuestion();
});
els.fillRetryWrongBtn.addEventListener('click', () => startFillRound(state.fillWrongItems));
els.fillNewRoundBtn.addEventListener('click', () => startFillRound());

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
  } else if (state.mode === 'fill' && els.fillSummary.classList.contains('hidden')) {
    if (state.fillAnswered && e.key === 'Enter') {
      e.preventDefault();
      state.fillIndex++;
      renderFillQuestion();
    }
  }
});

// Init
populateSidebarCounts();
selectRoute('theory', 'all');
