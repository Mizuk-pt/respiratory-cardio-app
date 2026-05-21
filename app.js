// =====================
// State
// =====================
const STORAGE_KEY = 'rc_kokushi_v1';

function loadState() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

const state = {
  results:    loadState().results    || {},
  streak:     loadState().streak     || 0,
  lastDate:   loadState().lastDate   || '',
  currentCat: 'all',
  filters: {
    rounds: [],  // 空=全て, それ以外は回数の配列 (e.g. [47, 53])
    tags:   [],  // 空=全て, それ以外はタグ文字列の配列
  },
  quiz: {
    questions: [],
    idx: 0,
    selected: new Set(),
    answered: false,
    sessionResults: [],
  },
  fc: {
    category: 'all',
    idx: 0,
    flipped: false,
    list: [],
  },
  modalCallback: null,
};

// =====================
// Helpers
// =====================
// フィルターを適用した問題リストを返す
function getQuestions(cat = 'all', subcat = null, applyFilters = false) {
  let qs = QUESTION_BANK.filter(q =>
    (cat === 'all' || q.category === cat) &&
    (subcat == null || q.subcategory === subcat)
  );
  if (applyFilters) {
    if (state.filters.rounds.length > 0) {
      qs = qs.filter(q => state.filters.rounds.includes(q.round));
    }
    if (state.filters.tags.length > 0) {
      qs = qs.filter(q => state.filters.tags.some(t => (q.tags || []).includes(t)));
    }
  }
  return qs;
}

// 全タグの一覧（出現回数順）
function getAllTags() {
  const map = {};
  QUESTION_BANK.forEach(q => (q.tags || []).forEach(t => { map[t] = (map[t] || 0) + 1; }));
  return Object.entries(map).sort((a, b) => b[1] - a[1]).map(([t]) => t);
}

// 全回の一覧（昇順）
function getAllRounds() {
  const s = new Set(QUESTION_BANK.map(q => q.round).filter(r => r > 0));
  return [...s].sort((a, b) => a - b);
}

// アクティブなフィルター数
function activeFilterCount() {
  return state.filters.rounds.length + state.filters.tags.length;
}

function getResult(id) { return state.results[id] || null; }

function accuracy(id) {
  const r = getResult(id);
  return r ? (r.correct ? 100 : 0) : null;
}

function subcatAccuracy(cat, subcat) {
  const qs = getQuestions(cat, subcat).filter(q => getResult(q.id));
  if (!qs.length) return null;
  return Math.round(qs.filter(q => getResult(q.id).correct).length / qs.length * 100);
}

function categoryProgress(cat) {
  const all = getQuestions(cat);
  const done = all.filter(q => getResult(q.id));
  return { total: all.length, done: done.length };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function diffLabel(n) {
  if (n === 1) return '★☆☆';
  if (n === 2) return '★★☆';
  return '★★★';
}

function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  state.streak = state.lastDate === yesterday ? state.streak + 1 : 1;
  state.lastDate = today;
  saveState();
}

// =====================
// View Router
// =====================
function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'view-home') renderHome();
  if (id === 'view-stats') renderStats();
  if (id === 'view-flashcard') initFlashcard();
}

// =====================
// Home
// =====================
function renderHome() {
  updateStreak();
  document.getElementById('streak-count').textContent = state.streak;
  renderFilterBadge();

  const all = QUESTION_BANK;
  const done = all.filter(q => getResult(q.id));
  const correct = done.filter(q => getResult(q.id).correct);
  document.getElementById('total-answered').textContent = done.length;
  document.getElementById('total-correct').textContent = correct.length;
  document.getElementById('total-accuracy').textContent =
    done.length ? Math.round(correct.length / done.length * 100) + '%' : '—';

  ['respiratory', 'cardiovascular'].forEach(cat => {
    const { total, done: d } = categoryProgress(cat);
    const pct = total ? Math.round(d / total * 100) : 0;
    const prefix = cat === 'respiratory' ? 'resp' : 'circ';
    document.getElementById(`${prefix}-progress-fill`).style.width = pct + '%';
    document.getElementById(`${prefix}-progress-text`).textContent = `${d} / ${total}問完了`;
  });
}

// =====================
// Category View
// =====================
function selectCategory(cat) {
  state.currentCat = cat;
  const def = CATEGORIES[cat];
  document.getElementById('cat-header-title').textContent = def.label;

  const { total, done } = categoryProgress(cat);
  const correct = getQuestions(cat).filter(q => getResult(q.id)?.correct).length;
  document.getElementById('cat-summary').innerHTML = `
    <div style="font-size:2.5rem;">${def.icon}</div>
    <div style="flex:1;">
      <div style="font-weight:800;font-size:1.05rem;margin-bottom:4px;">${def.label}</div>
      <div style="font-size:0.78rem;color:var(--gray-400);">${done}/${total}問完了 ／ 正解 ${correct}問</div>
    </div>
  `;

  const list = document.getElementById('subcategory-list');
  list.innerHTML = def.subcategories.map(sub => {
    const qs = getQuestions(cat, sub);
    if (!qs.length) return '';
    const acc = subcatAccuracy(cat, sub);
    const accClass = acc == null ? '' : acc >= 80 ? 'good' : acc >= 50 ? 'ok' : 'bad';
    const accText = acc == null ? '未挑戦' : acc + '%';
    return `<button class="subcat-item" onclick="app.startQuiz('subcat','${sub}')">
      <span class="subcat-name">${sub}</span>
      <span class="subcat-count">${qs.length}問</span>
      <span class="subcat-accuracy ${accClass}">${accText}</span>
    </button>`;
  }).join('');

  document.getElementById('start-cat-btn').textContent = `${def.label} 全${total}問を練習`;
  showView('view-category');
}

function startCategoryQuiz() {
  startQuiz('category', state.currentCat);
}

// =====================
// Quiz
// =====================
function startQuiz(mode, param = null) {
  let qs = [];
  const useFilters = activeFilterCount() > 0;

  if (mode === 'all') {
    qs = shuffle(useFilters ? getQuestions('all', null, true) : QUESTION_BANK);
  } else if (mode === 'category') {
    qs = shuffle(getQuestions(param, null, useFilters));
  } else if (mode === 'subcat') {
    qs = shuffle(getQuestions(state.currentCat, param, useFilters));
  } else if (mode === 'weak') {
    const pool = useFilters ? getQuestions('all', null, true) : QUESTION_BANK;
    const weak = pool.filter(q => {
      const r = getResult(q.id);
      return !r || !r.correct || r.confidence === 'unknown' || r.confidence === 'unsure';
    });
    qs = shuffle(weak.length ? weak : pool);
  } else if (mode === 'filtered') {
    qs = shuffle(getQuestions('all', null, true));
  }

  if (!qs.length) { alert('条件に合う問題がありません。フィルターを確認してください。'); return; }

  state.quiz = { questions: qs, idx: 0, selected: new Set(), answered: false, sessionResults: [] };
  showView('view-quiz');
  renderQuestion();
}

function renderQuestion() {
  const { questions, idx } = state.quiz;
  const q = questions[idx];

  const total = questions.length;
  const pct = (idx / total) * 100;
  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-progress-label').textContent = `${idx + 1} / ${total}`;

  const isCat = q.category === 'respiratory';
  document.getElementById('q-category-badge').textContent = CATEGORIES[q.category].label;
  document.getElementById('q-category-badge').className = 'cat-badge ' + (isCat ? 'resp' : 'circ');
  document.getElementById('q-subcategory-badge').textContent = q.subcategory;
  document.getElementById('q-difficulty-badge').textContent = diffLabel(q.difficulty);

  document.getElementById('question-text').textContent = q.question;
  document.getElementById('question-source').textContent =
    q.round ? `第${q.round}回 ${q.session} ${q.number}問` : '独自問題';

  const list = document.getElementById('choices-list');
  list.innerHTML = q.choices.map((c, i) => `
    <button class="choice-btn" data-idx="${i}" onclick="app.selectChoice(${i})">
      <span class="choice-num">${i + 1}</span>
      <span class="choice-text">${c}</span>
    </button>
  `).join('');

  state.quiz.selected = new Set();
  state.quiz.answered = false;
  document.getElementById('answer-panel').classList.add('hidden');
}

function selectChoice(idx) {
  if (state.quiz.answered) return;
  const q = state.quiz.questions[state.quiz.idx];
  const isMulti = q.answers.length > 1;

  if (isMulti) {
    if (state.quiz.selected.has(idx)) {
      state.quiz.selected.delete(idx);
    } else {
      state.quiz.selected.add(idx);
    }
    document.querySelectorAll('.choice-btn').forEach((btn, i) => {
      btn.classList.toggle('selected', state.quiz.selected.has(i));
    });
    // 選択数が答えの数と一致したら自動判定
    if (state.quiz.selected.size === q.answers.length) {
      setTimeout(() => revealAnswer(), 300);
    }
  } else {
    state.quiz.selected = new Set([idx]);
    document.querySelectorAll('.choice-btn').forEach((btn, i) => {
      btn.className = 'choice-btn' + (i === idx ? ' selected' : '');
    });
    setTimeout(() => revealAnswer(), 300);
  }
}

function revealAnswer() {
  if (state.quiz.answered) return;
  state.quiz.answered = true;

  const q = state.quiz.questions[state.quiz.idx];
  const correctSet = new Set(q.answers.map(a => a - 1)); // 0-indexed
  const selectedSet = state.quiz.selected;

  // 正解判定（完全一致）
  const isCorrect = correctSet.size === selectedSet.size &&
    [...correctSet].every(c => selectedSet.has(c));

  // 選択肢の色付け
  document.querySelectorAll('.choice-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (correctSet.has(i) && selectedSet.has(i)) btn.className = 'choice-btn correct';
    else if (selectedSet.has(i) && !correctSet.has(i)) btn.className = 'choice-btn wrong';
    else if (correctSet.has(i) && !selectedSet.has(i)) btn.className = 'choice-btn missed';
    else btn.className = 'choice-btn';
  });

  // 結果パネル
  const panel = document.getElementById('answer-panel');
  const result = document.getElementById('answer-result');
  result.textContent = isCorrect ? '✓ 正解！' : '✗ 不正解';
  result.className = 'answer-result ' + (isCorrect ? 'correct' : 'wrong');
  document.getElementById('explanation-text').textContent = q.explanation;
  panel.classList.remove('hidden');

  // 最終問題なら「次へ」ボタンを「結果を見る」に変更
  const isLast = state.quiz.idx >= state.quiz.questions.length - 1;
  const nextBtn = document.getElementById('next-btn');
  nextBtn.textContent = isLast ? '結果を見る' : '次の問題 →';

  // セッション結果記録
  state.quiz.sessionResults.push({ id: q.id, correct: isCorrect, subcategory: q.subcategory, category: q.category, question: q.question });

  // ストレージに保存
  state.results[q.id] = { correct: isCorrect, confidence: state.results[q.id]?.confidence || null };
  saveState();
}

function recordConfidence(level) {
  const q = state.quiz.questions[state.quiz.idx];
  if (state.results[q.id]) {
    state.results[q.id].confidence = level;
    saveState();
  }
  document.querySelectorAll('.conf-btn').forEach(b => b.style.opacity = '0.5');
  event.currentTarget.style.opacity = '1';
}

function nextQuestion() {
  const { questions, idx } = state.quiz;
  if (idx >= questions.length - 1) {
    showResult();
  } else {
    state.quiz.idx++;
    renderQuestion();
    window.scrollTo(0, 0);
  }
}

// =====================
// Result
// =====================
function showResult() {
  const results = state.quiz.sessionResults;
  const total = results.length;
  const correct = results.filter(r => r.correct).length;
  const pct = Math.round(correct / total * 100);

  document.getElementById('result-emoji').textContent = pct >= 80 ? '🎉' : pct >= 60 ? '💪' : '📚';
  document.getElementById('result-score').textContent = `${correct} / ${total}`;
  document.getElementById('result-accuracy').textContent = `正答率 ${pct}%`;

  // 分野別
  const subcats = {};
  results.forEach(r => {
    if (!subcats[r.subcategory]) subcats[r.subcategory] = { total: 0, correct: 0 };
    subcats[r.subcategory].total++;
    if (r.correct) subcats[r.subcategory].correct++;
  });
  document.getElementById('result-breakdown-list').innerHTML =
    Object.entries(subcats).map(([sub, d]) => {
      const p = Math.round(d.correct / d.total * 100);
      return `<div class="breakdown-item">
        <span class="breakdown-name">${sub}</span>
        <span class="breakdown-score" style="color:${p>=80?'#22C55E':p>=50?'#F59E0B':'#EF4444'}">${d.correct}/${d.total} (${p}%)</span>
      </div>`;
    }).join('');

  // 苦手問題
  const wrong = results.filter(r => !r.correct);
  const weakSection = document.getElementById('result-weak-section');
  if (wrong.length) {
    document.getElementById('result-weak-list').innerHTML = wrong.slice(0, 5).map(r =>
      `<div class="weak-item">
        <div class="weak-cat">${r.subcategory}</div>
        <p>${r.question.slice(0, 60)}…</p>
      </div>`
    ).join('');
    weakSection.style.display = '';
  } else {
    weakSection.style.display = 'none';
  }

  showView('view-result');
}

function retryWeak() {
  const wrong = state.quiz.sessionResults.filter(r => !r.correct).map(r => r.id);
  if (!wrong.length) { showView('view-home'); return; }
  const qs = shuffle(QUESTION_BANK.filter(q => wrong.includes(q.id)));
  state.quiz = { questions: qs, idx: 0, selected: new Set(), answered: false, sessionResults: [] };
  showView('view-quiz');
  renderQuestion();
}

function confirmQuit() {
  openModal('演習を終了しますか？\n進捗は保存されます。', () => showView('view-home'));
}

// =====================
// Stats
// =====================
function renderStats() {
  const all = QUESTION_BANK;
  const done = all.filter(q => getResult(q.id));
  const correct = done.filter(q => getResult(q.id).correct);

  document.getElementById('stats-summary').innerHTML = `
    <div class="stat-item"><div class="num">${QUESTION_BANK.length}</div><div class="lbl">総問題数</div></div>
    <div class="stat-item"><div class="num">${done.length}</div><div class="lbl">解答済み</div></div>
    <div class="stat-item"><div class="num">${done.length ? Math.round(correct.length/done.length*100)+'%' : '—'}</div><div class="lbl">正答率</div></div>
    <div class="stat-item"><div class="num">${state.streak}日</div><div class="lbl">連続学習</div></div>
  `;

  ['respiratory', 'cardiovascular'].forEach(cat => {
    const prefix = cat === 'respiratory' ? 'resp' : 'circ';
    const def = CATEGORIES[cat];
    const html = def.subcategories.map(sub => {
      const qs = getQuestions(cat, sub);
      if (!qs.length) return '';
      const acc = subcatAccuracy(cat, sub);
      const pct = acc ?? 0;
      const label = acc == null ? '未挑戦' : acc + '%';
      return `<div class="stat-bar-row">
        <div class="stat-bar-label">
          <span class="stat-bar-name">${sub}</span>
          <span class="stat-bar-val">${label} (${qs.length}問)</span>
        </div>
        <div class="stat-bar-bg">
          <div class="stat-bar-fill ${prefix}" style="width:${pct}%"></div>
        </div>
      </div>`;
    }).join('');
    document.getElementById(`stats-${prefix}`).innerHTML = html;
  });

  // 苦手問題
  const weak = QUESTION_BANK.filter(q => {
    const r = getResult(q.id);
    return r && (!r.correct || r.confidence === 'unknown');
  }).slice(0, 8);
  document.getElementById('stats-weak').innerHTML = weak.length
    ? weak.map(q => `<div class="weak-q-item">
        <div class="wq-label">${CATEGORIES[q.category].label} › ${q.subcategory}</div>
        <div class="wq-text">${q.question.slice(0, 60)}…</div>
      </div>`).join('')
    : '<p style="color:var(--gray-400);font-size:0.85rem;text-align:center;padding:20px;">苦手問題はまだありません</p>';
}

function confirmReset() {
  openModal('すべての学習データをリセットしますか？\nこの操作は取り消せません。', () => {
    state.results = {};
    state.streak = 0;
    state.lastDate = '';
    saveState();
    renderStats();
    renderHome();
  });
}

// =====================
// Flashcard
// =====================
function buildFcList(cat) {
  const qs = cat === 'all' ? QUESTION_BANK : getQuestions(cat);
  return shuffle(qs);
}

function initFlashcard() {
  if (!state.fc.list.length || state.fc.category === 'all') {
    state.fc.list = buildFcList(state.fc.category);
    state.fc.idx = 0;
  }
  renderFc();
}

function setFcCategory(cat) {
  state.fc.category = cat;
  state.fc.list = buildFcList(cat);
  state.fc.idx = 0;
  state.fc.flipped = false;
  document.querySelectorAll('.fc-filter-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.cat === cat)
  );
  renderFc();
}

function renderFc() {
  const { list, idx } = state.fc;
  if (!list.length) return;
  const q = list[idx];

  document.getElementById('fc-counter').textContent = `${idx + 1} / ${list.length}`;

  // 問題面: 問題文
  document.getElementById('fc-question').textContent = q.question;

  // 答え面: 正解選択肢 + 解説の要点
  const answerText = q.answers.map(a => `${a}. ${q.choices[a-1]}`).join('、');
  document.getElementById('fc-answer').textContent = answerText;
  document.getElementById('fc-explanation-short').textContent = q.explanation.slice(0, 120) + '…';

  // カードをフロントに戻す
  state.fc.flipped = false;
  document.getElementById('fc-card').classList.remove('flipped');
}

function flipCard() {
  state.fc.flipped = !state.fc.flipped;
  document.getElementById('fc-card').classList.toggle('flipped', state.fc.flipped);
}

function fcNext() {
  const { list } = state.fc;
  state.fc.idx = (state.fc.idx + 1) % list.length;
  renderFc();
}

function fcPrev() {
  const { list } = state.fc;
  state.fc.idx = (state.fc.idx - 1 + list.length) % list.length;
  renderFc();
}

function fcConfidence(level) {
  const q = state.fc.list[state.fc.idx];
  if (!state.results[q.id]) state.results[q.id] = { correct: null, confidence: level };
  else state.results[q.id].confidence = level;
  saveState();
  fcNext();
}

// =====================
// Filter
// =====================
function openFilter() {
  buildFilterSheet();
  document.getElementById('filter-overlay').classList.remove('hidden');
}

function closeFilter() {
  document.getElementById('filter-overlay').classList.add('hidden');
}

function buildFilterSheet() {
  // 回チップ
  const rounds = getAllRounds();
  document.getElementById('round-chips').innerHTML = rounds.map(r =>
    `<button class="chip round-chip ${state.filters.rounds.includes(r) ? 'selected' : ''}"
       onclick="app.toggleRound(${r})">第${r}回</button>`
  ).join('');

  // タグチップ（出現回数上位30まで表示）
  const tags = getAllTags().slice(0, 40);
  document.getElementById('tag-chips').innerHTML = tags.map(t =>
    `<button class="chip ${state.filters.tags.includes(t) ? 'selected' : ''}"
       onclick="app.toggleTag('${t.replace(/'/g, "\\'")}')">${t}</button>`
  ).join('');

  updateFilterCount();
}

function toggleRound(r) {
  const idx = state.filters.rounds.indexOf(r);
  if (idx >= 0) state.filters.rounds.splice(idx, 1);
  else state.filters.rounds.push(r);
  // チップ再描画（シートは開いたまま）
  document.querySelectorAll('.round-chip').forEach(btn => {
    const rv = parseInt(btn.textContent.replace('第', '').replace('回', ''));
    btn.classList.toggle('selected', state.filters.rounds.includes(rv));
  });
  updateFilterCount();
}

function toggleTag(t) {
  const idx = state.filters.tags.indexOf(t);
  if (idx >= 0) state.filters.tags.splice(idx, 1);
  else state.filters.tags.push(t);
  // チップ再描画
  document.querySelectorAll('#tag-chips .chip').forEach(btn => {
    btn.classList.toggle('selected', state.filters.tags.includes(btn.textContent));
  });
  updateFilterCount();
}

function updateFilterCount() {
  const count = getQuestions('all', null, true).length;
  document.getElementById('filter-count-label').textContent = `${count}問が対象`;
}

function resetFilters() {
  state.filters.rounds = [];
  state.filters.tags = [];
  buildFilterSheet();
  renderFilterBadge();
}

function applyFilter() {
  closeFilter();
  renderFilterBadge();
  if (activeFilterCount() > 0) {
    startQuiz('filtered');
  } else {
    startQuiz('all');
  }
}

function renderFilterBadge() {
  const cnt = activeFilterCount();
  const badge = document.getElementById('filter-badge');
  const row = document.getElementById('active-filters-row');
  if (!badge || !row) return;

  if (cnt > 0) {
    badge.textContent = cnt;
    badge.classList.remove('hidden');

    // アクティブフィルターのチップ表示
    const chips = [
      ...state.filters.rounds.map(r =>
        `<span class="active-filter-chip">第${r}回 <button onclick="app.toggleRound(${r});app.renderFilterBadge()">✕</button></span>`),
      ...state.filters.tags.map(t =>
        `<span class="active-filter-chip">${t} <button onclick="app.toggleTag('${t.replace(/'/g, "\\'")}');app.renderFilterBadge()">✕</button></span>`),
    ];
    row.innerHTML = chips.join('');
    row.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
    row.classList.add('hidden');
  }
}

// =====================
// Modal
// =====================
function openModal(msg, callback) {
  document.getElementById('modal-message').textContent = msg;
  state.modalCallback = callback;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
  state.modalCallback = null;
}

function modalConfirm() {
  if (state.modalCallback) state.modalCallback();
  closeModal();
}

// =====================
// Public API
// =====================
window.app = {
  showView,
  selectCategory,
  startCategoryQuiz,
  startQuiz,
  selectChoice,
  recordConfidence: (l) => { recordConfidence(l); },
  nextQuestion,
  retryWeak,
  confirmQuit,
  confirmReset,
  setFcCategory,
  flipCard,
  fcNext,
  fcPrev,
  fcConfidence,
  closeModal,
  modalConfirm,
  // フィルター
  openFilter,
  closeFilter,
  toggleRound,
  toggleTag,
  resetFilters,
  applyFilter,
  renderFilterBadge,
};

// =====================
// Boot
// =====================
renderHome();
