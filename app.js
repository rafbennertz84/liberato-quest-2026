(() => {
  "use strict";

  const STORAGE_KEY = "liberato_quest_state_v1";
  const THEME_KEY = "liberato_color_scheme";
  const LETTERS = ["A", "B", "C", "D", "E"];
  const MODULES = [
    "Português A",
    "Português B",
    "Português C1",
    "Português C2",
    "Legislação",
    "Didática",
    "Sociologia"
  ];

  const ALL_QUESTIONS = Array.isArray(window.LIBERATO_QUESTIONS)
    ? window.LIBERATO_QUESTIONS
    : [];

  function defaultState() {
    const moduleSkill = {};
    for (const m of MODULES) moduleSkill[m] = 1.4;
    return {
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      totalAnswered: 0,
      totalCorrect: 0,
      moduleSkill,
      qStats: {} // id -> { seen, correct, wrong, needsReview, streak }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        moduleSkill: { ...base.moduleSkill, ...(parsed.moduleSkill || {}) },
        qStats: parsed.qStats || {}
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function updateStreakOnActivity() {
    const today = todayStr();
    if (state.lastStudyDate === today) return;
    if (state.lastStudyDate) {
      const prev = new Date(state.lastStudyDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastStudyDate = today;
  }

  // DOM refs
  const views = {
    home: document.getElementById("view-home"),
    lesson: document.getElementById("view-lesson"),
    summary: document.getElementById("view-summary")
  };

  const hudStreak = document.getElementById("hud-streak");
  const hudXp = document.getElementById("hud-xp");
  const hudLevel = document.getElementById("hud-level");
  const hudAccuracy = document.getElementById("hud-accuracy");
  const reviewCountBadge = document.getElementById("review-count-badge");
  const btnStartReview = document.getElementById("btn-start-review");
  const masteryList = document.getElementById("mastery-list");
  const masteryOverallText = document.getElementById("mastery-overall-text");

  const lessonProgressBar = document.getElementById("lesson-progress-bar");
  const lessonHearts = document.getElementById("lesson-hearts");
  const lessonTimer = document.getElementById("lesson-timer");
  const qModuleBadge = document.getElementById("q-module-badge");
  const qDiffBadge = document.getElementById("q-diff-badge");
  const qComboBadge = document.getElementById("q-combo-badge");
  const qTopic = document.getElementById("q-topic");
  const qPassage = document.getElementById("q-passage");
  const qPrompt = document.getElementById("q-prompt");
  const qOptions = document.getElementById("q-options");
  const feedbackBanner = document.getElementById("feedback-banner");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const btnNextQuestion = document.getElementById("btn-next-question");

  const summaryEmoji = document.getElementById("summary-emoji");
  const summaryHeading = document.getElementById("summary-heading");
  const summarySubtitle = document.getElementById("summary-subtitle");
  const sumXp = document.getElementById("sum-xp");
  const sumAcc = document.getElementById("sum-acc");
  const sumTime = document.getElementById("sum-time");
  const summaryMistakesWrap = document.getElementById("summary-mistakes-wrap");
  const summaryMistakesList = document.getElementById("summary-mistakes-list");

  const settingsDialog = document.getElementById("settings-dialog");
  const selectTheme = document.getElementById("select-theme");

  // Active session
  let session = null;
  let timerInterval = null;

  function showView(name) {
    for (const [k, el] of Object.entries(views)) {
      el.hidden = k !== name;
    }
  }

  function renderHudAndHome() {
    const level = Math.floor(state.xp / 150) + 1;
    const acc = state.totalAnswered
      ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
      : 0;

    hudStreak.textContent = state.streak;
    hudXp.textContent = state.xp;
    hudLevel.textContent = level;
    hudAccuracy.textContent = `${acc}%`;

    const reviewPending = ALL_QUESTIONS.filter(
      (q) => state.qStats[q.id]?.needsReview
    ).length;
    reviewCountBadge.textContent = `${reviewPending} pendente${reviewPending === 1 ? "" : "s"}`;
    btnStartReview.disabled = reviewPending === 0;

    // Mastery by module
    let totalMastered = 0;
    masteryList.innerHTML = "";
    for (const mod of MODULES) {
      const modQs = ALL_QUESTIONS.filter((q) => q.module === mod);
      const mastered = modQs.filter(
        (q) => (state.qStats[q.id]?.correct || 0) >= 1 && !state.qStats[q.id]?.needsReview
      ).length;
      totalMastered += mastered;
      const pct = modQs.length ? Math.round((mastered / modQs.length) * 100) : 0;
      const skill = (state.moduleSkill[mod] || 1.4).toFixed(1);

      const item = document.createElement("div");
      item.className = "mastery-item";
      item.innerHTML = `
        <div class="mastery-top">
          <span>${mod} <small class="muted">(Nv. ${skill})</small></span>
          <span>${mastered}/${modQs.length} (${pct}%)</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
      `;
      masteryList.appendChild(item);
    }
    masteryOverallText.textContent = `${totalMastered} de ${ALL_QUESTIONS.length} dominadas`;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function remapJustification(text, oldToNew) {
    return text.replace(
      /(?<![A-Za-zÀ-ÿ0-9_])([A-E])(?=(?:\s*[,;:\.)]|\s+(?:é|são|está|estão|seria|faria|indica|traz|apresenta|usa|tem|e|ou)\b))/g,
      (m, letter) => oldToNew[letter] || letter
    );
  }

  function pickAdaptiveQuestion(pool, usedIds) {
    const available = pool.filter((q) => !usedIds.has(q.id));
    if (!available.length) return null;

    // Score each candidate based on:
    // 1) match with current moduleSkill
    // 2) needsReview priority
    // 3) unseen priority
    const scored = available.map((q) => {
      const st = state.qStats[q.id];
      const skill = state.moduleSkill[q.module] || 1.4;
      const diffGap = Math.abs(q.difficulty - Math.round(skill));
      let score = 10 - diffGap * 3;
      if (!st || st.seen === 0) score += 4;
      if (st?.needsReview) score += 5;
      score += Math.random() * 2;
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored[0].q;
  }

  function buildSessionQueue(mode) {
    if (mode === "review") {
      const pending = ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview);
      return shuffleArray(pending).slice(0, 15);
    }
    if (mode === "simulado") {
      const pt = shuffleArray(ALL_QUESTIONS.filter((q) => q.subject === "portugues")).slice(0, 5);
      const leg = shuffleArray(ALL_QUESTIONS.filter((q) => q.subject === "legislacao")).slice(0, 5);
      const esp = shuffleArray(ALL_QUESTIONS.filter((q) => q.subject === "especificas")).slice(0, 20);
      return [...pt, ...leg, ...esp];
    }
    return []; // adaptive modes pick dynamically
  }

  function startLesson(mode) {
    let pool = ALL_QUESTIONS;
    if (mode === "portugues") pool = ALL_QUESTIONS.filter((q) => q.subject === "portugues");
    if (mode === "legislacao") pool = ALL_QUESTIONS.filter((q) => q.subject === "legislacao");
    if (mode === "especificas") pool = ALL_QUESTIONS.filter((q) => q.subject === "especificas");

    const targetCount = mode === "simulado" ? 30 : mode === "review" ? Math.min(15, ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview).length) : 10;
    if (targetCount === 0) return;

    session = {
      mode,
      pool,
      queue: buildSessionQueue(mode),
      usedIds: new Set(),
      totalTarget: targetCount,
      answeredCount: 0,
      correctCount: 0,
      combo: 0,
      xpEarned: 0,
      hearts: mode === "simulado" ? Infinity : 5,
      mistakes: [],
      startedAt: Date.now(),
      currentRendered: null,
      awaitingNext: false
    };

    if (timerInterval) clearInterval(timerInterval);
    if (mode === "simulado") {
      lessonTimer.hidden = false;
      lessonHearts.hidden = true;
      timerInterval = setInterval(updateTimerDisplay, 1000);
      updateTimerDisplay();
    } else {
      lessonTimer.hidden = true;
      lessonHearts.hidden = false;
    }

    showView("lesson");
    nextQuestion();
  }

  function updateTimerDisplay() {
    if (!session) return;
    const sec = Math.floor((Date.now() - session.startedAt) / 1000);
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    lessonTimer.textContent = `${m}:${s}`;
  }

  function renderHearts() {
    if (session.hearts === Infinity) return;
    const full = "❤️".repeat(Math.max(0, session.hearts));
    const empty = "🤍".repeat(Math.max(0, 5 - session.hearts));
    lessonHearts.textContent = full + empty;
  }

  function nextQuestion() {
    if (!session) return;

    if (session.hearts <= 0 || session.answeredCount >= session.totalTarget) {
      finishLesson();
      return;
    }

    let q = null;
    if (session.queue.length > 0) {
      q = session.queue.shift();
    } else {
      q = pickAdaptiveQuestion(session.pool, session.usedIds);
      if (!q) {
        session.usedIds.clear();
        q = pickAdaptiveQuestion(session.pool, session.usedIds);
      }
    }

    if (!q) {
      finishLesson();
      return;
    }

    session.usedIds.add(q.id);
    session.awaitingNext = false;

    // Dynamic option shuffling to prevent letter memorization
    const indices = shuffleArray([0, 1, 2, 3, 4]);
    const oldToNew = {};
    indices.forEach((oldIdx, newIdx) => {
      oldToNew[LETTERS[oldIdx]] = LETTERS[newIdx];
    });

    const shuffledOptions = indices.map((i) => q.options[i]);
    const newAnswer = indices.indexOf(q.answer);
    const mappedExplanation = remapJustification(q.explanation, oldToNew);

    session.currentRendered = {
      raw: q,
      options: shuffledOptions,
      answer: newAnswer,
      explanation: mappedExplanation
    };

    // Update UI
    const pct = Math.round((session.answeredCount / session.totalTarget) * 100);
    lessonProgressBar.style.width = `${pct}%`;
    renderHearts();

    qModuleBadge.textContent = q.module;
    const diffLabels = { 1: "Nível 1 • Base", 2: "Nível 2 • Médio", 3: "Nível 3 • Difícil" };
    qDiffBadge.textContent = diffLabels[q.difficulty] || "Nível 1 • Base";
    qDiffBadge.className = `diff-pill diff-${q.difficulty}`;

    if (session.combo >= 2) {
      qComboBadge.hidden = false;
      qComboBadge.textContent = `🔥 Combo x${session.combo}`;
    } else {
      qComboBadge.hidden = true;
    }

    qTopic.textContent = q.topic;
    if (q.passage) {
      qPassage.hidden = false;
      qPassage.textContent = q.passage;
    } else {
      qPassage.hidden = true;
      qPassage.textContent = "";
    }

    qPrompt.textContent = q.prompt;
    qOptions.innerHTML = "";
    shuffledOptions.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = idx;
      btn.innerHTML = `<span class="option-key">${LETTERS[idx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => handleAnswer(idx));
      qOptions.appendChild(btn);
    });

    feedbackBanner.hidden = true;
    feedbackBanner.className = "feedback-banner";
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function handleAnswer(chosenIdx) {
    if (!session || session.awaitingNext || !session.currentRendered) return;
    session.awaitingNext = true;

    const { raw, answer, explanation } = session.currentRendered;
    const isCorrect = chosenIdx === answer;

    const buttons = qOptions.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === answer) btn.classList.add("is-correct");
      else if (idx === chosenIdx && !isCorrect) btn.classList.add("is-wrong");
    });

    // Update stats & adaptive skill
    if (!state.qStats[raw.id]) {
      state.qStats[raw.id] = { seen: 0, correct: 0, wrong: 0, needsReview: false, streak: 0 };
    }
    const qst = state.qStats[raw.id];
    qst.seen += 1;
    state.totalAnswered += 1;
    session.answeredCount += 1;

    const mod = raw.module;
    let skill = state.moduleSkill[mod] || 1.4;

    if (isCorrect) {
      qst.correct += 1;
      qst.streak = (qst.streak || 0) + 1;
      if (qst.streak >= 2) qst.needsReview = false;

      state.totalCorrect += 1;
      session.correctCount += 1;
      session.combo += 1;

      const gained = 10 + Math.min(10, session.combo * 2);
      session.xpEarned += gained;
      state.xp += gained;

      if (session.combo >= 2) {
        skill = Math.min(3.0, skill + 0.35);
      } else {
        skill = Math.min(3.0, skill + 0.15);
      }

      feedbackBanner.className = "feedback-banner ok";
      feedbackTitle.textContent = `Correto! +${gained} XP`;
    } else {
      qst.wrong += 1;
      qst.streak = 0;
      qst.needsReview = true;

      session.combo = 0;
      if (session.hearts !== Infinity) session.hearts -= 1;

      skill = Math.max(1.0, skill - 0.45);
      session.mistakes.push({
        module: raw.module,
        prompt: raw.prompt,
        correctText: session.currentRendered.options[answer],
        explanation
      });

      // Requeue at the end if still has hearts and not simulado
      if (session.mode !== "simulado" && session.hearts > 0 && session.answeredCount < session.totalTarget) {
        session.queue.push(raw);
      }

      feedbackBanner.className = "feedback-banner err";
      feedbackTitle.textContent = `Ops! A resposta certa é ${LETTERS[answer]}`;
    }

    state.moduleSkill[mod] = Number(skill.toFixed(2));
    updateStreakOnActivity();
    saveState();

    renderHearts();
    feedbackExplanation.textContent = explanation;
    feedbackBanner.hidden = false;
    btnNextQuestion.focus();
  }

  function finishLesson() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    const elapsedSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const acc = session.answeredCount
      ? Math.round((session.correctCount / session.answeredCount) * 100)
      : 0;

    if (session.hearts <= 0) {
      summaryEmoji.textContent = "💪";
      summaryHeading.textContent = "Sem vidas restantes!";
      summarySubtitle.textContent = "Cada erro foi salvo na Revisão de Erros para você dominar o conteúdo.";
    } else {
      summaryEmoji.textContent = acc >= 80 ? "🏆" : "🎉";
      summaryHeading.textContent = acc >= 80 ? "Excelente desempenho!" : "Lição concluída!";
      summarySubtitle.textContent = `Você concluiu ${session.answeredCount} questões no modo ${session.mode}.`;
    }

    sumXp.textContent = `+${session.xpEarned}`;
    sumAcc.textContent = `${acc}%`;
    sumTime.textContent = `${elapsedSec}s`;

    if (session.mistakes.length > 0) {
      summaryMistakesWrap.hidden = false;
      summaryMistakesList.innerHTML = "";
      session.mistakes.forEach((m) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>[${escapeHtml(m.module)}]</strong> ${escapeHtml(m.prompt)}<br><em>Resposta:</em> ${escapeHtml(m.correctText)}`;
        summaryMistakesList.appendChild(li);
      });
    } else {
      summaryMistakesWrap.hidden = true;
    }

    renderHudAndHome();
    showView("summary");
  }

  // Event listeners
  document.getElementById("btn-start-adaptive").addEventListener("click", () => startLesson("adaptive"));
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => startLesson(btn.dataset.mode));
  });

  document.getElementById("btn-quit-lesson").addEventListener("click", () => {
    if (timerInterval) clearInterval(timerInterval);
    session = null;
    renderHudAndHome();
    showView("home");
  });

  btnNextQuestion.addEventListener("click", nextQuestion);

  document.getElementById("btn-summary-home").addEventListener("click", () => {
    renderHudAndHome();
    showView("home");
  });

  document.getElementById("btn-summary-retry").addEventListener("click", () => {
    const mode = session?.mode || "adaptive";
    startLesson(mode);
  });

  // Keyboard shortcuts during lesson
  document.addEventListener("keydown", (e) => {
    if (views.lesson.hidden || !session) return;
    if (settingsDialog.open) return;

    if (session.awaitingNext) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nextQuestion();
      }
      return;
    }

    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
    const idx = keyMap[e.key.toLowerCase()];
    if (idx !== undefined) {
      e.preventDefault();
      handleAnswer(idx);
    }
  });

  // Settings dialog
  document.getElementById("btn-open-settings").addEventListener("click", () => {
    try {
      selectTheme.value = localStorage.getItem(THEME_KEY) || "light dark";
    } catch {
      selectTheme.value = "light dark";
    }
    settingsDialog.showModal();
  });

  document.getElementById("btn-close-settings").addEventListener("click", () => {
    settingsDialog.close();
  });

  selectTheme.addEventListener("change", () => {
    const val = selectTheme.value;
    document.querySelector('meta[name="color-scheme"]').content = val;
    try {
      if (val === "light dark") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, val);
    } catch (_) {}
  });

  document.getElementById("btn-export-progress").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `liberato_quest_progresso_${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("input-import-progress").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (typeof imported.xp === "number" && imported.qStats) {
          state = { ...defaultState(), ...imported };
          saveState();
          renderHudAndHome();
          settingsDialog.close();
        }
      } catch (_) {}
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    state = defaultState();
    saveState();
    renderHudAndHome();
    settingsDialog.close();
  });

  // Init
  renderHudAndHome();

  // Register Service Worker when served over HTTPS or localhost (offline PWA)
  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1")
  ) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
