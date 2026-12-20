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
    "Português Integrado",
    "Legislação",
    "Didática",
    "Sociologia"
  ];

  const SKILL_DEEP_GUIDES = {
    crase: {
      title: "Regra prática da Crase (sem decorar listas)",
      rule: "Troque a palavra feminina por uma masculina equivalente. Se aparecer 'ao', tem crase ('à'). Se aparecer só 'a' ou 'o', não tem.",
      example: "Dedica-se à formação técnica → Dedica-se ao ensino técnico (tem crase!).",
      trap: "Nunca use crase antes de verbo (a partir, a fazer), palavra masculina (a prazo), pronome (a ela) ou 'a' no singular antes de plural (a obras)."
    },
    virgula_pontuacao: {
      title: "Regra de ouro da Vírgula",
      rule: "NUNCA separe o sujeito do verbo com uma única vírgula. Use vírgula para listas, explicações intercaladas, termos deslocados para o início e antes de 'mas/porém/pois'.",
      example: "Em 2027, farei a prova (tempo deslocado = vírgula). Os alunos, portanto, estudaram (conjunção no meio = entre vírgulas).",
      trap: "A Legalle adora colocar uma vírgula logo depois do sujeito longo para confundir."
    },
    concordancia: {
      title: "Concordância Verbal e Nominal",
      rule: "Ache o sujeito real (pergunte 'quem?' antes do verbo) e ignore o que está entre vírgulas. Lembre-se: 'haver' (existir) e 'fazer' (tempo) ficam sempre no singular.",
      example: "Há muitas vagas (singular). Existem muitas vagas (plural). Faz dois anos (singular).",
      trap: "Trocar 'Há' por 'Hão' ou 'Faz' por 'Fazem' é a pegadinha clássica."
    },
    regencia: {
      title: "Regência Verbal e Nominal",
      rule: "Verifique qual preposição o verbo pede: assistir (ver) pede 'a'; obedecer pede 'a'; preferir pede 'a' (nunca 'do que'); esquecer-se pede 'de'.",
      example: "Assisti ao documentário. Prefiro estudar por questões a ler resumos soltos.",
      trap: "Cuidado com 'esqueci do livro' (errado na norma culta): sem pronome, é 'esqueci o livro'; com pronome, 'esqueci-me do livro'."
    },
    vozes_verbais: {
      title: "Vozes Verbais (Ativa ↔ Passiva)",
      rule: "Na conversão, o tempo do verbo NUNCA muda. Na passiva sintética (verbo + se), o verbo concorda com o sujeito que recebe a ação.",
      example: "Aprovou a lei (passado) → A lei foi aprovada (passado). Analisam-se os fatos sociais (plural).",
      trap: "Se houver preposição depois do 'se' (Trata-se de...), o verbo fica sempre no singular."
    },
    conjuncoes: {
      title: "Valor das Conjunções (Conectivos)",
      rule: "Não decore nomes difíceis; foque no sentido: oposição (mas, porém, contudo, embora), conclusão (portanto, logo), causa (porque, visto que), proporção (à medida que).",
      example: "Embora fosse difícil (obstáculo), conseguiu (concessão). Estudou muito, portanto passou (conclusão).",
      trap: "Confundir 'portanto' (conclusão) com 'contudo' (oposição)."
    },
    pronomes_relativos: {
      title: "Pronomes Relativos (Que, Onde, Cujo)",
      rule: "'Onde' só serve para lugar físico. 'Cujo/cuja' indica posse e NUNCA leva artigo (o, a) depois dele.",
      example: "A escola onde estudo (lugar). O autor cuja obra li (sem 'a' depois de cuja).",
      trap: "Usar 'onde' para tempo/situação ('época onde...') ou escrever 'cujo o livro'."
    },
    pronomes_classes: {
      title: "Pronomes e Classes Gramaticais",
      rule: "Antes de verbo no infinitivo, use 'eu' (para eu ler), nunca 'mim'. Advérbios (muito, pouco, meio, bastante modificando verbo/adjetivo) não vão para o plural.",
      example: "O texto ficou para eu resumir. A proposta ficou meio confusa (nunca 'meia').",
      trap: "Colocar pronome oblíquo no início da frase ('Me entregue...') — na norma culta é proibido."
    },
    ortografia_acentuacao: {
      title: "Ortografia, Acentuação e Fonemas",
      rule: "Toda proparoxítona tem acento (sociólogo, público). Ditongos abertos em paroxítonas (ideia, assembleia) e 'voo/leem' perderam o acento. Hífen: letras iguais separam (micro-ondas), diferentes juntam (infraestrutura), vogal+R/S dobra (antirracista).",
      example: "Homem: 5 letras e 3 fonemas (H não tem som; EM é dígrafo nasal).",
      trap: "Esquecer que H inicial não conta como fonema e X em 'táxi' vale por 2 sons (ks)."
    },
    lexico_paronimos: {
      title: "Léxico, Parônimos e Homônimos",
      rule: "Teste a palavra dentro da frase. Ratificar = confirmar; Retificar = corrigir. Iminente = imediato; Eminente = ilustre. Censo = pesquisa; Senso = juízo.",
      example: "A banca retificou (corrigiu) o gabarito e ratificou (confirmou) a data da prova.",
      trap: "Trocar 'discriminar' (tratar com preconceito) por 'descriminar' (inocentar de crime)."
    },
    interpretacao_coesao: {
      title: "Interpretação, Coesão e Implícitos",
      rule: "Sempre que um pronome ('ele, isso') ou conectivo aparecer, volte uma frase antes e pergunte: 'Isso retoma ou liga o quê?'. Pressuposto está marcado por uma palavra (ex.: 'parou' = fazia antes).",
      example: "Superar a histórica dualidade pressupõe que ela existiu antes.",
      trap: "Marcar alternativa que extrapola o texto ou inverte causa e consequência."
    },
    leg_liberato: {
      title: "Legislação da Fundação Liberato",
      rule: "Lei RS 14.498/2014: regime CLT, promoções em novembro (30%: 15% antiguidade + 15% merecimento, interstício 730 dias), capacitação Analista (10% Esp., 17% Mest., 27% Dout.). Estatuto (Dec. 52.101/2014): Diretor Executivo 3 anos (1 recondução), CTD perde mandato com 3 faltas injustificadas.",
      example: "Professor = Analista Educacional (Padrão IV), jornada padrão 40h.",
      trap: "A Legalle costuma trocar prazos (730 dias vs 365) ou percentuais de capacitação."
    },
    leg_clt: {
      title: "CLT + Reforma Trabalhista (Lei 13.467/2017)",
      rule: "Jornada 8h/44h; interjornada 11h; intrajornada (>6h: 1h–2h); férias 30 dias (até 5 faltas), fracionamento em até 3 períodos (1 ≥ 14 dias, demais ≥ 5 dias), proibido iniciar 2 dias antes de feriado/DSR.",
      example: "Banco de horas individual = até 6 meses; coletivo = até 1 ano.",
      trap: "Inverter os mínimos do fracionamento de férias (14 e 5 dias)."
    },
    leg_educacao: {
      title: "LDB, PNEPT (Dec. 12.603/2025), BNCC e ECA",
      rule: "LDB: 800h e 200 dias letivos; frequência mínima 75%; EJA (15 fund. / 18 médio). Dec. 12.603/2025 cria PNEPT e SINAEPT. ECA: criança até 12 incompletos, adolescente 12–18; trabalho proibido <16 (salvo aprendiz ≥14).",
      example: "Art. 56 do ECA: comunicar ao Conselho Tutelar maus-tratos, faltas reiteradas/evasão e repetência elevada.",
      trap: "Confundir idade do ECA (12 incompletos) ou duração do PNE (decenal = 10 anos)."
    },
    leg_direitos_cf: {
      title: "CF/88, Igualdade Racial, Maria da Penha, LBI e LGPD",
      rule: "CF/88: LIMPE, concurso 2 anos (+2), União ≥18% / Estados-Municípios ≥25%. Maria da Penha: 5 violências (física, psicológica, sexual, patrimonial, moral), proibido cesta básica. LBI: avaliação biopsicossocial, vedada taxa extra. LGPD: dados sensíveis (raça, saúde, opinião).",
      example: "Lei RS 13.694/2011: autodeclaração, capoeira nas escolas, Hip-Hop, quesito raça nos registros.",
      trap: "Dizer que Maria da Penha exige coabitação (falso: independe de coabitação)."
    },
    didatica_pedagogia: {
      title: "Didática, Currículo e Teorias da Aprendizagem",
      rule: "Avaliação: diagnóstica (início), formativa/mediadora (durante), somativa (final). Vygotsky: ZDP e linguagem. Piaget: assimilação, acomodação, operatório formal. Freire: educação problematizadora vs bancária.",
      example: "Currículo integrado articula formação geral e técnica tendo o trabalho como princípio educativo.",
      trap: "Confundir multidisciplinaridade (sem diálogo) com interdisciplinaridade (troca mútua)."
    },
    sociologia_eixos: {
      title: "Sociologia Clássica, Contemporânea e Brasil",
      rule: "Durkheim: fato social (coercitivo, exterior, geral) e anomia. Weber: ação social com sentido e dominação legítima. Marx: luta de classes e mais-valia. Bourdieu: capital cultural e habitus. Trabalho: Taylorismo (tempos), Fordismo (esteira), Toyotismo (just in time).",
      example: "OCEM de Sociologia: estranhamento e desnaturalização.",
      trap: "Confundir 'homem cordial' (Sérgio Buarque: afeto/patrimonialismo) com 'pacifismo'."
    }
  };

  const ALL_QUESTIONS = Array.isArray(window.LIBERATO_QUESTIONS)
    ? window.LIBERATO_QUESTIONS
    : [];

  const ALL_LESSONS = Array.isArray(window.LIBERATO_LESSONS)
    ? window.LIBERATO_LESSONS
    : [];

  const LESSON_EXTRAS = window.LIBERATO_LESSON_EXTRAS || {};

  function defaultState() {
    const moduleSkill = {};
    const moduleRating = {};
    for (const m of MODULES) {
      moduleSkill[m] = 1.4;
      moduleRating[m] = 1150;
    }
    return {
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      totalAnswered: 0,
      totalCorrect: 0,
      moduleSkill,
      moduleRating,
      completedLessons: {},
      dailyChallenges: {
        date: null,
        completedIds: [],
        answeredToday: 0,
        reviewClearedToday: 0,
        bestComboToday: 0,
        lessonsDoneToday: 0
      },
      qStats: {} // id -> { seen, correct, wrong, needsReview, streak, qRating, calibrated }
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
        moduleRating: { ...base.moduleRating, ...(parsed.moduleRating || {}) },
        completedLessons: parsed.completedLessons || {},
        dailyChallenges: { ...base.dailyChallenges, ...(parsed.dailyChallenges || {}) },
        qStats: parsed.qStats || {}
      };
    } catch {
      return defaultState();
    }
  }

  function ratingToLevel(rating) {
    if (rating < 1110) return 1;
    if (rating <= 1310) return 2;
    return 3;
  }

  function ratingTierLabel(rating) {
    if (rating < 1110) return "Base";
    if (rating <= 1310) return "Padrão Prova";
    return "Nível Gabarito";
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
    academy: document.getElementById("view-academy"),
    reader: document.getElementById("view-reader"),
    lesson: document.getElementById("view-lesson"),
    summary: document.getElementById("view-summary")
  };

  const academyList = document.getElementById("academy-list");
  const challengesList = document.getElementById("challenges-list");
  const challengesProgressText = document.getElementById("challenges-progress-text");

  const readerProgressBar = document.getElementById("reader-progress-bar");
  const readerStepLabel = document.getElementById("reader-step-label");
  const readerAreaBadge = document.getElementById("reader-area-badge");
  const readerPriorityBadge = document.getElementById("reader-priority-badge");
  const readerLessonTitle = document.getElementById("reader-lesson-title");
  const readerLessonSubtitle = document.getElementById("reader-lesson-subtitle");
  const readerCardHeading = document.getElementById("reader-card-heading");
  const readerCardBody = document.getElementById("reader-card-body");
  const btnReaderPrev = document.getElementById("btn-reader-prev");
  const btnReaderNext = document.getElementById("btn-reader-next");
  const btnReaderStartQuiz = document.getElementById("btn-reader-start-quiz");
  const btnToolMore = document.getElementById("btn-tool-more");
  const btnToolAlt = document.getElementById("btn-tool-alt");
  const btnToolAnalogy = document.getElementById("btn-tool-analogy");
  const btnToolFix3 = document.getElementById("btn-tool-fix3");
  const readerExtraPanel = document.getElementById("reader-extra-panel");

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
  const qFollowupBadge = document.getElementById("q-followup-badge");
  const qComboBadge = document.getElementById("q-combo-badge");
  const qTopic = document.getElementById("q-topic");
  const qPassage = document.getElementById("q-passage");
  const qPrompt = document.getElementById("q-prompt");
  const qOptions = document.getElementById("q-options");
  const feedbackBanner = document.getElementById("feedback-banner");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const deepExplanationBox = document.getElementById("deep-explanation-box");
  const btnDeepExplain = document.getElementById("btn-deep-explain");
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
  let currentAcademyFilter = "all";
  let readerState = { lesson: null, cardIdx: 0 };

  function ensureTodayChallenges() {
    const today = todayStr();
    if (state.dailyChallenges.date !== today) {
      state.dailyChallenges = {
        date: today,
        completedIds: [],
        answeredToday: 0,
        reviewClearedToday: 0,
        bestComboToday: 0,
        lessonsDoneToday: 0
      };
      saveState();
    }
  }

  function getDailyChallengesDef() {
    const dc = state.dailyChallenges;
    return [
      { id: "c_ans_15", title: "Aquecimento Diário", desc: "Responder 15 questões hoje", cur: dc.answeredToday, goal: 15, xp: 40 },
      { id: "c_combo_4", title: "Embalado (Flow)", desc: "Fazer Combo x4 seguido", cur: dc.bestComboToday, goal: 4, xp: 50 },
      { id: "c_lesson_1", title: "Estudo Guiado", desc: "Concluir 1 micro-aula + bateria", cur: dc.lessonsDoneToday, goal: 1, xp: 60 },
      { id: "c_rev_2", title: "Zerando Erros", desc: "Superar 2 questões erradas", cur: dc.reviewClearedToday, goal: 2, xp: 50 }
    ];
  }

  function evaluateChallenges() {
    ensureTodayChallenges();
    const defs = getDailyChallengesDef();
    for (const ch of defs) {
      if (ch.cur >= ch.goal && !state.dailyChallenges.completedIds.includes(ch.id)) {
        state.dailyChallenges.completedIds.push(ch.id);
        state.xp += ch.xp;
      }
    }
  }

  function renderChallenges() {
    ensureTodayChallenges();
    const defs = getDailyChallengesDef();
    challengesList.innerHTML = "";
    let doneCount = 0;
    for (const ch of defs) {
      const isDone = state.dailyChallenges.completedIds.includes(ch.id) || ch.cur >= ch.goal;
      if (isDone) doneCount += 1;
      const pct = Math.min(100, Math.round((ch.cur / ch.goal) * 100));
      const div = document.createElement("div");
      div.className = `challenge-item${isDone ? " done" : ""}`;
      div.innerHTML = `
        <div class="challenge-top">
          <span>${isDone ? "✅" : "🎯"} ${ch.title}</span>
          <span>+${ch.xp} XP</span>
        </div>
        <div class="muted" style="font-size:0.82rem;margin-bottom:0.35rem;">${ch.desc} (${Math.min(ch.cur, ch.goal)}/${ch.goal})</div>
        <div class="progress-wrap" style="height:8px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      `;
      challengesList.appendChild(div);
    }
    challengesProgressText.textContent = `${doneCount} de ${defs.length} concluídos`;
  }

  function getLessonQuestions(lesson) {
    const f = lesson.filter || {};
    let pool = ALL_QUESTIONS.filter((q) => {
      if (f.skillTags && !f.skillTags.includes(q.skillTag)) return false;
      if (f.modules && !f.modules.includes(q.module)) return false;
      if (f.topicKeywords && !f.topicKeywords.some((kw) => q.topic.includes(kw))) return false;
      if (f.promptKeywords) {
        const txt = `${q.topic} ${q.prompt} ${q.explanation}`.toLowerCase();
        if (!f.promptKeywords.some((kw) => txt.includes(kw))) return false;
      }
      return true;
    });
    if (pool.length < 10 && f.fallbackModule) {
      const extra = ALL_QUESTIONS.filter((q) => q.module === f.fallbackModule && !pool.some((p) => p.id === q.id));
      pool = [...pool, ...extra];
    }
    return pool;
  }

  function computeLessonPriority(lesson) {
    const pool = getLessonQuestions(lesson);
    let wrongCount = 0;
    let seenCount = 0;
    let reviewCount = 0;
    let ratingSum = 0;
    for (const q of pool) {
      const st = state.qStats[q.id];
      const r = st?.qRating ?? q.baseRating ?? 1200;
      ratingSum += r;
      if (st) {
        seenCount += st.seen || 0;
        wrongCount += st.wrong || 0;
        if (st.needsReview) reviewCount += 1;
      }
    }
    const avgRating = pool.length ? ratingSum / pool.length : 1200;
    const errorRate = seenCount > 0 ? wrongCount / seenCount : 0;
    const priorityScore = reviewCount * 20 + errorRate * 100 + (avgRating - 1150) / 10;
    const isPriority = reviewCount > 0 || errorRate >= 0.35;
    return { priorityScore, isPriority, reviewCount, errorRate };
  }

  function renderAcademy(filterArea = currentAcademyFilter) {
    currentAcademyFilter = filterArea;
    const enriched = ALL_LESSONS.map((lesson) => ({
      lesson,
      ...computeLessonPriority(lesson),
      done: Boolean(state.completedLessons[lesson.id])
    }));

    // Prioritize high-error/needsReview themes at the top!
    enriched.sort((a, b) => b.priorityScore - a.priorityScore);

    const filtered = enriched.filter((item) => {
      if (filterArea === "all") return true;
      if (filterArea === "priority") return item.isPriority;
      return item.lesson.area === filterArea;
    });

    academyList.innerHTML = "";
    if (!filtered.length) {
      academyList.innerHTML = `<p class="muted">Nenhuma aula marcada como prioritária ainda — continue treinando que o sistema identifica seus pontos fracos automaticamente!</p>`;
      return;
    }

    for (const item of filtered) {
      const { lesson, isPriority, reviewCount, done } = item;
      const card = document.createElement("article");
      card.className = `lesson-card${isPriority ? " is-priority" : ""}`;
      card.innerHTML = `
        <div class="lesson-card-meta">
          <span class="tag-pill">${escapeHtml(lesson.area)}</span>
          ${isPriority ? `<span class="priority-pill">🔥 Prioridade (${reviewCount} erro${reviewCount === 1 ? "" : "s"})</span>` : ""}
          ${done ? `<span class="done-pill">✅ Concluída</span>` : ""}
        </div>
        <h3 style="margin:0;font-size:1.05rem;">${escapeHtml(lesson.title)}</h3>
        <p class="muted" style="margin:0;font-size:0.88rem;flex:1;">${escapeHtml(lesson.subtitle)}</p>
        <button class="btn-secondary" type="button">Estudar Aula (${lesson.cards.length} blocos + 10q)</button>
      `;
      card.querySelector("button").addEventListener("click", () => openReader(lesson, isPriority));
      academyList.appendChild(card);
    }
  }

  function openReader(lesson, isPriority = false) {
    readerState = { lesson, cardIdx: 0, isPriority };
    readerAreaBadge.textContent = lesson.area;
    readerPriorityBadge.hidden = !isPriority;
    readerLessonTitle.textContent = lesson.title;
    readerLessonSubtitle.textContent = lesson.subtitle;
    renderReaderCard();
    showView("reader");
  }

  function renderReaderCard() {
    const { lesson, cardIdx } = readerState;
    const total = lesson.cards.length;
    const card = lesson.cards[cardIdx];
    const pct = Math.round(((cardIdx + 1) / total) * 100);
    readerProgressBar.style.width = `${pct}%`;
    readerStepLabel.textContent = `Bloco ${cardIdx + 1} de ${total}`;
    readerCardHeading.textContent = card.heading;
    readerCardBody.textContent = card.body;

    btnReaderPrev.disabled = cardIdx === 0;
    const isLast = cardIdx === total - 1;
    btnReaderNext.hidden = isLast;
    btnReaderStartQuiz.hidden = !isLast;
    clearReaderExtra();
  }

  function clearReaderExtra() {
    readerExtraPanel.hidden = true;
    readerExtraPanel.innerHTML = "";
    [btnToolMore, btnToolAlt, btnToolAnalogy].forEach((b) => b.classList.remove("active"));
  }

  function toggleReaderExtra(kind, btnEl, label) {
    if (!readerState.lesson) return;
    const wasActive = btnEl.classList.contains("active");
    clearReaderExtra();
    if (wasActive) return;

    const extras = LESSON_EXTRAS[readerState.lesson.id] || {};
    const text = extras[kind] || "Conteúdo complementar disponível na bateria de questões desta aula.";
    btnEl.classList.add("active");
    readerExtraPanel.innerHTML = `<strong>${escapeHtml(label)}</strong><p style="margin:0.35rem 0 0;">${escapeHtml(text)}</p>`;
    readerExtraPanel.hidden = false;
  }

  function startLessonQuiz(lesson, count = 10) {
    const pool = getLessonQuestions(lesson);
    startLesson("academy_quiz", pool, lesson, count);
  }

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
      const mRating = Math.round(state.moduleRating[mod] || 1150);
      const tier = ratingTierLabel(mRating);

      const item = document.createElement("div");
      item.className = "mastery-item";
      item.innerHTML = `
        <div class="mastery-top">
          <span>${mod} <small class="muted">(Elo ${mRating} • ${tier})</small></span>
          <span>${mastered}/${modQs.length} (${pct}%)</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
      `;
      masteryList.appendChild(item);
    }
    renderChallenges();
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

  function pickAdaptiveQuestion(pool, usedIds, recentIds, followUpTarget, sessionRef) {
    // 1) If there is a thematic follow-up after a mistake, pick a DIFFERENT question with same skillTag (or same module)
    if (followUpTarget) {
      let candidates = pool.filter(
        (q) =>
          q.id !== followUpTarget.excludeId &&
          !recentIds.includes(q.id) &&
          q.skillTag === followUpTarget.skillTag
      );
      if (!candidates.length) {
        candidates = pool.filter(
          (q) =>
            q.id !== followUpTarget.excludeId &&
            !recentIds.includes(q.id) &&
            q.module === followUpTarget.module
        );
      }
      if (candidates.length) {
        candidates.sort((a, b) => {
          const ra = state.qStats[a.id]?.qRating ?? a.baseRating ?? 1200;
          const rb = state.qStats[b.id]?.qRating ?? b.baseRating ?? 1200;
          return ra - rb;
        });
        return { q: candidates[0], isFollowUp: true };
      }
    }

    let available = pool.filter((q) => !usedIds.has(q.id) && !recentIds.includes(q.id));
    if (!available.length) {
      available = pool.filter((q) => !recentIds.includes(q.id));
    }
    if (!available.length) {
      available = pool;
    }

    // Flow Curve by lesson position (Q1-Q2: warm-up/flow; Q3-Q7: exam standard; Q8-Q10: challenge)
    const pos = sessionRef ? sessionRef.answeredCount : 0;
    const partialAcc = sessionRef && sessionRef.answeredCount > 0
      ? sessionRef.correctCount / sessionRef.answeredCount
      : 1;

    const scored = available.map((q) => {
      const st = state.qStats[q.id];
      const playerRating = state.moduleRating[q.module] || 1150;
      const qRating = st?.qRating ?? q.baseRating ?? 1200;

      let targetRating = playerRating + 10;
      if (pos < 2) {
        targetRating = playerRating - 120;
      } else if (pos >= 7 && partialAcc >= 0.65) {
        targetRating = playerRating + 150;
      }

      const ratingGap = Math.abs(qRating - targetRating);
      let score = 12 - ratingGap / 85;
      if (!st || st.seen === 0) score += 3.5;
      if (st?.needsReview) score += 4.5;
      score += Math.random() * 1.8;
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return { q: scored[0].q, isFollowUp: false };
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

  function startLesson(mode, customPool = null, sourceLesson = null, customCount = null) {
    let pool = customPool || ALL_QUESTIONS;
    if (!customPool) {
      if (mode === "portugues") pool = ALL_QUESTIONS.filter((q) => q.subject === "portugues");
      if (mode === "pt_integrado") pool = ALL_QUESTIONS.filter((q) => q.module === "Português Integrado");
      if (mode === "legislacao") pool = ALL_QUESTIONS.filter((q) => q.subject === "legislacao");
      if (mode === "especificas") pool = ALL_QUESTIONS.filter((q) => q.subject === "especificas");
    }

    const targetCount = customCount || (mode === "simulado" ? 30 : mode === "review" ? Math.min(15, ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview).length) : 10);
    if (targetCount === 0) return;

    session = {
      mode,
      sourceLesson,
      pool,
      queue: buildSessionQueue(mode),
      usedIds: new Set(),
      recentIds: [],
      followUpTarget: null,
      totalTarget: targetCount,
      answeredCount: 0,
      correctCount: 0,
      combo: 0,
      xpEarned: 0,
      hearts: mode === "simulado" ? Infinity : 5,
      mistakes: [],
      startedAt: Date.now(),
      currentRendered: null,
      awaitingNext: false,
      lastWasWrong: false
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
    let isFollowUp = false;
    if (session.queue.length > 0 && !session.followUpTarget) {
      q = session.queue.shift();
    } else {
      const picked = pickAdaptiveQuestion(
        session.pool,
        session.usedIds,
        session.recentIds,
        session.followUpTarget,
        session
      );
      q = picked?.q || null;
      isFollowUp = Boolean(picked?.isFollowUp);
      session.followUpTarget = null;
    }

    if (!q) {
      finishLesson();
      return;
    }

    session.usedIds.add(q.id);
    session.recentIds.push(q.id);
    if (session.recentIds.length > 5) session.recentIds.shift();
    session.awaitingNext = false;
    session.lastWasWrong = false;
    session.questionShownAt = Date.now();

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
    const qStat = state.qStats[q.id];
    const currentQRating = qStat?.qRating ?? q.baseRating ?? 1200;
    const dynLevel = ratingToLevel(currentQRating);
    const diffLabels = { 1: "Nível 1 • Base", 2: "Nível 2 • Padrão Prova", 3: "Nível 3 • Difícil" };
    const recalTag = qStat?.calibrated ? " • Recalibrada" : "";
    qDiffBadge.textContent = (diffLabels[dynLevel] || "Nível 2 • Padrão Prova") + recalTag;
    qDiffBadge.className = `diff-pill diff-${dynLevel}`;

    if (session.combo >= 2) {
      qComboBadge.hidden = false;
      qComboBadge.textContent = `🔥 Combo x${session.combo}`;
    } else {
      qComboBadge.hidden = true;
    }
    qFollowupBadge.hidden = !isFollowUp;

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
    deepExplanationBox.hidden = true;
    deepExplanationBox.innerHTML = "";
    btnDeepExplain.hidden = true;
    btnNextQuestion.textContent = "Continuar (Enter)";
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

    // Update stats & Elo/IRT continuous calibration
    if (!state.qStats[raw.id]) {
      state.qStats[raw.id] = {
        seen: 0,
        correct: 0,
        wrong: 0,
        needsReview: false,
        streak: 0,
        qRating: raw.baseRating || 1200,
        calibrated: false
      };
    }
    const qst = state.qStats[raw.id];
    if (typeof qst.qRating !== "number") qst.qRating = raw.baseRating || 1200;
    qst.seen += 1;
    state.totalAnswered += 1;
    session.answeredCount += 1;

    const mod = raw.module;
    let skill = state.moduleSkill[mod] || 1.4;
    let playerRating = state.moduleRating[mod] || 1150;
    const qRating = qst.qRating;
    const expected = 1 / (1 + Math.pow(10, (qRating - playerRating) / 400));
    const responseSec = Math.max(1, (Date.now() - (session.questionShownAt || Date.now())) / 1000);

    ensureTodayChallenges();
    state.dailyChallenges.answeredToday += 1;

    if (isCorrect) {
      const wasReview = Boolean(qst.needsReview);
      qst.correct += 1;
      qst.streak = (qst.streak || 0) + 1;
      if (qst.streak >= 2) {
        qst.needsReview = false;
        if (wasReview) state.dailyChallenges.reviewClearedToday += 1;
      }

      state.totalCorrect += 1;
      session.correctCount += 1;
      session.combo += 1;
      if (session.combo > state.dailyChallenges.bestComboToday) {
        state.dailyChallenges.bestComboToday = session.combo;
      }

      const gained = 10 + Math.min(10, session.combo * 2);
      session.xpEarned += gained;
      state.xp += gained;

      const speedBonus = responseSec <= 12 ? 1.15 : responseSec >= 35 ? 0.85 : 1.0;
      playerRating = Math.min(1650, Math.round(playerRating + 32 * (1 - expected) * speedBonus));
      qst.qRating = Math.max(900, Math.round(qRating - 28 * (1 - expected)));
      qst.calibrated = true;

      if (session.combo >= 2) {
        skill = Math.min(3.0, skill + 0.35);
      } else {
        skill = Math.min(3.0, skill + 0.15);
      }

      feedbackBanner.className = "feedback-banner ok";
      feedbackTitle.textContent = `Correto! +${gained} XP`;
      btnDeepExplain.hidden = true;
      btnNextQuestion.textContent = "Continuar (Enter)";
    } else {
      qst.wrong += 1;
      qst.streak = 0;
      qst.needsReview = true;

      session.combo = 0;
      session.lastWasWrong = true;
      if (session.hearts !== Infinity) session.hearts -= 1;

      playerRating = Math.max(900, Math.round(playerRating - 36 * expected));
      qst.qRating = Math.min(1650, Math.round(qRating + 45 * expected + 15));
      qst.calibrated = true;

      skill = Math.max(1.0, skill - 0.45);
      session.mistakes.push({
        module: raw.module,
        prompt: raw.prompt,
        correctText: session.currentRendered.options[answer],
        explanation
      });

      // Schedule thematic follow-up with ANOTHER question of the same skillTag (never repeat same question immediately)
      session.followUpTarget = {
        module: raw.module,
        skillTag: raw.skillTag || raw.module,
        excludeId: raw.id
      };

      feedbackBanner.className = "feedback-banner err";
      feedbackTitle.textContent = `Ops! A resposta certa é ${LETTERS[answer]}`;
      btnDeepExplain.hidden = false;
      btnDeepExplain.textContent = "🔍 Aprofundar explicação";
      btnNextQuestion.textContent = "Seguir para próxima questão (mesmo tema) →";
    }

    state.moduleRating[mod] = playerRating;
    state.moduleSkill[mod] = Number(skill.toFixed(2));
    evaluateChallenges();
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

    if (session.sourceLesson && session.answeredCount >= session.totalTarget) {
      state.completedLessons[session.sourceLesson.id] = true;
      ensureTodayChallenges();
      state.dailyChallenges.lessonsDoneToday += 1;
      evaluateChallenges();
      saveState();
    }

    renderHudAndHome();
    showView("summary");
  }

  // Event listeners
  document.getElementById("btn-open-academy").addEventListener("click", () => {
    renderAcademy(currentAcademyFilter);
    showView("academy");
  });
  document.getElementById("btn-academy-back").addEventListener("click", () => {
    renderHudAndHome();
    showView("home");
  });
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderAcademy(chip.dataset.area);
    });
  });
  document.getElementById("btn-reader-back").addEventListener("click", () => {
    renderAcademy(currentAcademyFilter);
    showView("academy");
  });
  btnReaderPrev.addEventListener("click", () => {
    if (readerState.cardIdx > 0) {
      readerState.cardIdx -= 1;
      renderReaderCard();
    }
  });
  btnReaderNext.addEventListener("click", () => {
    if (readerState.lesson && readerState.cardIdx < readerState.lesson.cards.length - 1) {
      readerState.cardIdx += 1;
      renderReaderCard();
    }
  });
  btnReaderStartQuiz.addEventListener("click", () => {
    if (readerState.lesson) startLessonQuiz(readerState.lesson, 10);
  });
  btnToolMore.addEventListener("click", () => toggleReaderExtra("more", btnToolMore, "🔎 Saiba mais"));
  btnToolAlt.addEventListener("click", () => toggleReaderExtra("altStrategy", btnToolAlt, "🔄 Outra estratégia"));
  btnToolAnalogy.addEventListener("click", () => toggleReaderExtra("analogies", btnToolAnalogy, "💡 Exemplos e analogias"));
  btnToolFix3.addEventListener("click", () => {
    if (readerState.lesson) startLessonQuiz(readerState.lesson, 3);
  });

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

  btnDeepExplain.addEventListener("click", () => {
    if (!session?.currentRendered) return;
    const raw = session.currentRendered.raw;
    const guide = SKILL_DEEP_GUIDES[raw.skillTag] || {
      title: `Aprofundamento — ${raw.module}`,
      rule: "Releia o enunciado identificando a palavra-chave central e compare com a alternativa correta.",
      example: session.currentRendered.explanation,
      trap: "A banca Legalle costuma inverter termos ou trocar exceções."
    };

    if (deepExplanationBox.hidden) {
      deepExplanationBox.innerHTML = `
        <p><strong>📘 ${escapeHtml(guide.title)}</strong></p>
        <p><strong>Regra prática:</strong> ${escapeHtml(guide.rule)}</p>
        <p><strong>Exemplo:</strong> ${escapeHtml(guide.example)}</p>
        <p><strong>Pegadinha da banca:</strong> ${escapeHtml(guide.trap)}</p>
      `;
      deepExplanationBox.hidden = false;
      btnDeepExplain.textContent = "🔼 Ocultar aprofundamento";
    } else {
      deepExplanationBox.hidden = true;
      btnDeepExplain.textContent = "🔍 Aprofundar explicação";
    }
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
      if (!session.lastWasWrong && (e.key === "Enter" || e.key === " ")) {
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
