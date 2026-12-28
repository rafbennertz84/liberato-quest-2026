(() => {
  "use strict";

  const APP_VERSION = "v26";
  const RECENT_HISTORY_LIMIT = 200;
  const LAST_SEEN_VERSION_KEY = "liberato_last_seen_version";
  const APP_CHANGELOG = [
    "Progressão didática e glossário clicável em TODAS as áreas (122 micro-aulas e 2.320 questões): todas as aulas de Legislação, Didática e Sociologia agora começam com '0. Aquecimento — Na Prática (Sem Jargão)' e contam com +55 novos termos clicáveis de Sociologia, Didática e Legislação.",
    "Memória total de progresso e repetição ZERO das últimas 200 questões: histórico recente ampliado de 80 para 200 questões + salvamento automático do bloco exato em leitura de cada micro-aula.",
    "Desafios rápidos de 5 questões: novo botão '⚡ Desafio Rápido (5q)' na tela inicial e ao final de cada micro-aula (além da bateria de 10 questões).",
    "Pacotes planejados por tempo de estudo (10, 15, 20, 30, 45 e 60 minutos): sessões cronometradas que combinam micro-aulas e baterias adaptativas conforme o tempo disponível.",
    "Sequência recomendada personalizada: plano dinâmico de 3 passos na tela inicial gerado automaticamente a partir do seu Elo, taxa de erro e progresso nas Fases 1–3."
  ];
  const STORAGE_KEY = "liberato_quest_state_v1";
  const SESSION_KEY = "liberato_active_session_v1";
  const THEME_KEY = "liberato_color_scheme";
  const LETTERS = ["A", "B", "C", "D", "E"];
  const MODULES = [
    "Base de Gramática",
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
      title: "Crase: o truque de trocar por palavra masculina",
      rule: "Você NÃO precisa decorar nomes difíceis. Troque a palavra feminina por uma palavra masculina parecida (por exemplo, troque 'escola' por 'colégio', ou 'aula' por 'curso'). Se na troca aparecer 'AO', então tem crase ('à'). Se aparecer só 'A' ou 'O', não tem crase.",
      example: "1) 'Vou à escola' → 'Vou AO colégio' (apareceu AO = TEM crase!). 2) 'Entreguei a carta a ela' → 'Entreguei a carta A ele' (não apareceu AO = SEM crase).",
      trap: "Nunca existe crase antes de: verbo ('a partir, a fazer'), palavra masculina ('a prazo, a lápis') ou 'a' no singular antes de palavra no plural ('alusão a obras')."
    },
    virgula_pontuacao: {
      title: "Vírgula: quem faz a ação nunca se separa da ação",
      rule: "Imagine uma frase simples: 'Os alunos estudaram muito'. Quem fez a ação? 'Os alunos'. Qual foi a ação? 'estudaram'. Regra número 1: NUNCA coloque uma vírgula sozinha separando quem faz a ação da ação ('Os alunos, estudaram' = ERRADO).",
      example: "Use vírgula para: 1) listas ('comprei pão, leite e café'); 2) explicações no meio da frase ('A escola, que fica no centro, abriu'); 3) quando o tempo ou lugar vem no começo ('Em 2027, farei a prova').",
      trap: "A banca coloca frases compridas e enfia uma vírgula bem antes do verbo para tentar enganar você."
    },
    concordancia: {
      title: "Concordância: fazer o verbo combinar com o dono da ação",
      rule: "Se quem faz a ação está no plural, o verbo vai para o plural. Se está no singular, o verbo fica no singular. Se houver uma explicação entre vírgulas no meio, pule essa parte e leia direto: 'Os candidatos [pule o meio] entregaram a prova'.",
      example: "Atenção a 2 verbos especiais que NUNCA vão para o plural: 1) 'HAVER' quando significa existir ('Há muitas vagas', nunca 'Hão'); 2) 'FAZER' contando tempo ('Faz dois anos', nunca 'Fazem'). Já 'EXISTIR' vai para o plural normal ('Existem muitas vagas').",
      trap: "Trocar 'Faz dois anos' por 'Fazem dois anos' ou 'Há vagas' por 'Hão vagas'."
    },
    regencia: {
      title: "Regência: qual palavrinha (a, de, em) o verbo pede",
      rule: "Alguns verbos pedem uma palavrinha de ligação específica. Você aprende os 4 campeões de prova: 1) Assistir (no sentido de VER) pede 'a' ('assisti AO filme'); 2) Obedecer pede 'a' ('obedeça ÀS regras'); 3) Preferir pede 'a' (nunca 'do que': 'prefiro café A chá'); 4) Chegar pede 'a' ('cheguei À escola', e não 'na escola').",
      example: "Com 'esquecer' e 'lembrar': se NÃO tiver 'me/se/nos', NÃO use 'de' ('Esqueci o livro'). Se TIVER 'me/se/nos', USE 'de' ('Esqueci-me DO livro').",
      trap: "Na fala do dia a dia dizemos 'esqueci do livro' e 'prefiro isso do que aquilo', mas na prova isso é considerado erro."
    },
    vozes_verbais: {
      title: "Vozes Verbais: quem faz vs. quem recebe a ação",
      rule: "Voz ativa é quando o sujeito FAZ a ação ('O professor aplicou a prova'). Voz passiva é quando a coisa RECEBE a ação ('A prova foi aplicada pelo professor'). Regra de ouro: o tempo (passado, presente, futuro) NUNCA muda na troca!",
      example: "Passado: 'aplicou' → 'foi aplicada'. Futuro: 'aplicará' → 'será aplicada'. Na forma curta com 'se' ('Vendem-se casas'), pergunte: 'Casas são vendidas' (plural → Vendem-se!). Se tiver 'DE' ('Precisa-se de professores'), fica sempre no singular.",
      trap: "Mudar o tempo do verbo na resposta (ex.: trocar 'aplicou' por 'era aplicada' ou 'será aplicada')."
    },
    conjuncoes: {
      title: "Conjunções: as placas de trânsito da frase",
      rule: "Conjunções são palavras que ligam duas ideias e mostram o sentido entre elas. Não precisa decorar nomes difíceis — traduza pela palavra mais simples que você já conhece:",
      example: "• Oposição (ideia contrária): mas, porém, contudo, todavia, entretanto, embora (= mesmo que).\n• Conclusão (resultado): portanto, logo, assim (= então/por isso).\n• Causa (motivo): porque, visto que, já que.\n• Condição: se, caso.",
      trap: "Confundir 'portanto' (conclusão = então) com 'contudo' (oposição = mas)."
    },
    pronomes_relativos: {
      title: "Que, Onde e Cujo: sem mistério",
      rule: "1) 'ONDE' só pode ser usado para LUGAR FÍSICO ('A escola onde estudo'). Nunca use 'onde' para tempo ('a época onde...') ou situação ('a lei onde...').\n2) 'CUJO / CUJA' mostra que algo pertence a alguém e NUNCA aceita 'o' ou 'a' depois dele.",
      example: "Certo: 'O autor cuja obra li' (sem 'a' depois de cuja). Errado: 'O autor cuja a obra li'.",
      trap: "Usar 'onde' para falar de um livro, uma reunião ou um ano, ou colocar 'cujo o / cuja a'."
    },
    pronomes_classes: {
      title: "Eu vs. Mim e palavras que nunca vão para o plural",
      rule: "1) Antes de um verbo ('___ ler', '___ fazer'), use sempre EU ('para eu ler'). 'Mim' não faz ação! Só use MIM quando não tiver verbo depois ('entre mim e você').\n2) Palavras como 'muito, pouco, meio' quando acompanham um verbo ou qualidade NÃO vão para o plural.",
      example: "Certo: 'A porta ficou meio aberta' (meio = um pouco; nunca 'meia aberta'). 'Eles falaram muito' (nunca 'muitos').",
      trap: "Começar frase com 'Me', 'Te' ou 'Se' ('Me dê o livro'). Na escrita formal da prova, comece com o verbo: 'Dê-me o livro'."
    },
    ortografia_acentuacao: {
      title: "Acentuação, Hífen e Contagem de Sons",
      rule: "1) Acento: se a sílaba mais forte for a antepenúltima (pás-sa-ro, mé-di-co, so-ci-ó-lo-go), SEMPRE tem acento. Palavras como 'ideia, assembleia, voo, leem' perderam o acento.\n2) Hífen: letras iguais separam (micro-ondas); diferentes juntam (autoescola); vogal + R/S dobra a letra (antirracista).",
      example: "Letras vs. Sons (fonemas): a letra 'H' no começo não tem som ('hoje' = 4 letras, 3 sons). O 'X' em 'táxi' tem som de 'ks' (4 letras, 5 sons).",
      trap: "Contar o H inicial como som ou esquecer que RR, SS, CH, LH, NH fazem 1 som só."
    },
    lexico_paronimos: {
      title: "Palavras parecidas que mudam o sentido",
      rule: "Não tente adivinhar a palavra sozinha: leia a frase inteira colocando a palavra da alternativa no lugar e veja se faz sentido. Decore os 4 pares campeões:",
      example: "• rAtificar = confirmar / rEtificar = corrigir.\n• Iminente = vai acontecer já / Eminente = pessoa importante.\n• Censo = pesquisa do IBGE / Senso = juízo.\n• Discriminar = excluir / Descriminar = inocentar.",
      trap: "Trocar 'ratificar' (confirmar) por 'retificar' (corrigir) em frases sobre editais e leis."
    },
    interpretacao_coesao: {
      title: "Leitura e Entrelinhas sem cair em pegadinha",
      rule: "1) Leia a pergunta ANTES do texto para saber o que procurar.\n2) Sempre que aparecer 'ele', 'isso' ou '-la', volte uma frase antes e descubra a quem se refere.\n3) Responda APENAS com o que o texto diz, sem inventar coisas de fora.",
      example: "Pressuposto é uma pista escondida numa palavra: 'João parou de fumar' → a palavra 'parou' entrega que antes ele fumava.",
      trap: "Alternativas que trazem uma verdade geral (que você concorda na vida real), mas que NÃO foi dita pelo autor do texto."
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
      arenaRecords: {
        bestFlowScore: 0,
        bestFlowSec: 0,
        bestSuddenDeath: 0,
        bestSprintAcc: 0,
        bestOfficialScore: 0
      },
      medals: [],
      dailyChallenges: {
        date: null,
        completedIds: [],
        answeredToday: 0,
        reviewClearedToday: 0,
        bestComboToday: 0,
        lessonsDoneToday: 0
      },
      recentHistory: [],
      readerBookmarks: {},
      recentAreaResults: { portugues: [], legislacao: [], especificas: [] },
      qStats: {} // id -> { seen, correct, wrong, needsReview, streak, qRating, calibrated, lastSeenAt }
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
        arenaRecords: { ...base.arenaRecords, ...(parsed.arenaRecords || {}) },
        medals: Array.isArray(parsed.medals) ? parsed.medals : [],
        dailyChallenges: { ...base.dailyChallenges, ...(parsed.dailyChallenges || {}) },
        recentHistory: Array.isArray(parsed.recentHistory) ? parsed.recentHistory.slice(-RECENT_HISTORY_LIMIT) : [],
        readerBookmarks: parsed.readerBookmarks && typeof parsed.readerBookmarks === "object" ? parsed.readerBookmarks : {},
        recentAreaResults: {
          portugues: Array.isArray(parsed.recentAreaResults?.portugues) ? parsed.recentAreaResults.portugues.slice(-40) : [],
          legislacao: Array.isArray(parsed.recentAreaResults?.legislacao) ? parsed.recentAreaResults.legislacao.slice(-40) : [],
          especificas: Array.isArray(parsed.recentAreaResults?.especificas) ? parsed.recentAreaResults.especificas.slice(-40) : []
        },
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
    arena: document.getElementById("view-arena"),
    academy: document.getElementById("view-academy"),
    reader: document.getElementById("view-reader"),
    lesson: document.getElementById("view-lesson"),
    summary: document.getElementById("view-summary")
  };

  const medalsList = document.getElementById("medals-list");
  const medalsCount = document.getElementById("medals-count");
  const lessonFlowHud = document.getElementById("lesson-flow-hud");
  const qLawFootnote = document.getElementById("q-law-footnote");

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
  const btnReaderStartQuiz5 = document.getElementById("btn-reader-start-quiz5");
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
  const btnOpenRelatedLesson = document.getElementById("btn-open-related-lesson");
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

  const resumeBanner = document.getElementById("resume-banner");
  const resumeBannerText = document.getElementById("resume-banner-text");
  const btnResumeSession = document.getElementById("btn-resume-session");
  const btnDiscardSession = document.getElementById("btn-discard-session");

  function saveActiveSession() {
    if (!session) return;
    try {
      const payload = {
        mode: session.mode,
        sourceLessonId: session.sourceLesson?.id || null,
        queueIds: session.queue.map((q) => q.id),
        usedIds: Array.from(session.usedIds),
        recentIds: session.recentIds,
        followUpTarget: session.followUpTarget,
        totalTarget: session.totalTarget,
        answeredCount: session.answeredCount,
        correctCount: session.correctCount,
        subjectCorrect: session.subjectCorrect,
      subjectServed: session.subjectServed,
      reviewOriginMap: session.reviewOriginMap,
        combo: session.combo,
        xpEarned: session.xpEarned,
        hearts: session.hearts === Infinity ? null : session.hearts,
        timeLeftSec: session.timeLeftSec,
        flowStreakSec: session.flowStreakSec,
        maxFlowStreakSec: session.maxFlowStreakSec,
        flowPoints: session.flowPoints,
        mistakes: session.mistakes,
        elapsedBeforePauseSec: Math.floor((Date.now() - session.startedAt) / 1000) + (session.elapsedBeforePauseSec || 0),
        currentQuestionId: session.currentRendered?.raw?.id || null,
        awaitingNext: Boolean(session.awaitingNext)
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function clearActiveSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function renderResumeBanner() {
    const saved = loadActiveSession();
    if (
      !saved ||
      !resumeBanner ||
      (saved.answeredCount || 0) >= (saved.totalTarget || 10) ||
      (saved.hearts !== null && saved.hearts <= 0)
    ) {
      if (saved) clearActiveSession();
      if (resumeBanner) resumeBanner.hidden = true;
      return;
    }
    resumeBannerText.textContent = `Modo: ${saved.mode} • ${saved.answeredCount} de ${saved.totalTarget} questões respondidas.`;
    resumeBanner.hidden = false;
  }

  function resumeSavedSession() {
    const saved = loadActiveSession();
    if (
      !saved ||
      (saved.answeredCount || 0) >= (saved.totalTarget || 10) ||
      (saved.hearts !== null && saved.hearts <= 0)
    ) {
      clearActiveSession();
      renderResumeBanner();
      return;
    }
    const byId = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    const sourceLesson = saved.sourceLessonId
      ? ALL_LESSONS.find((l) => l.id === saved.sourceLessonId) || null
      : null;

    let pool = ALL_QUESTIONS;
    if (sourceLesson) pool = getLessonQuestions(sourceLesson);
    else if (saved.mode === "gramatica_base") pool = ALL_QUESTIONS.filter((q) => q.isFormativeBase);
    else if (saved.mode === "portugues") pool = ALL_QUESTIONS.filter((q) => q.subject === "portugues" && !q.isFormativeBase);
    else if (saved.mode === "pt_integrado") pool = ALL_QUESTIONS.filter((q) => q.module === "Português Integrado");
    else if (saved.mode === "legislacao") pool = ALL_QUESTIONS.filter((q) => q.subject === "legislacao");
    else if (saved.mode === "especificas") pool = ALL_QUESTIONS.filter((q) => q.subject === "especificas");
    else pool = ALL_QUESTIONS.filter((q) => !q.isFormativeBase);

    const queue = (saved.queueIds || []).map((id) => byId.get(id)).filter(Boolean);
    const currentQ = saved.currentQuestionId ? byId.get(saved.currentQuestionId) : null;
    if (currentQ && !saved.awaitingNext && !queue.some((q) => q.id === currentQ.id)) {
      queue.unshift(currentQ);
    }

    session = {
      mode: saved.mode,
      sourceLesson,
      pool,
      queue,
      usedIds: new Set(saved.usedIds || []),
      recentIds: saved.recentIds || [],
      followUpTarget: saved.followUpTarget || null,
      totalTarget: saved.totalTarget || 10,
      answeredCount: saved.answeredCount || 0,
      correctCount: saved.correctCount || 0,
      subjectCorrect: saved.subjectCorrect || { portugues: 0, legislacao: 0, especificas: 0 },
      subjectServed: saved.subjectServed || { portugues: 0, legislacao: 0, especificas: 0 },
      reviewOriginMap: saved.reviewOriginMap || {},
      combo: saved.combo || 0,
      xpEarned: saved.xpEarned || 0,
      hearts: saved.hearts === null ? Infinity : saved.hearts,
      timeLeftSec: saved.timeLeftSec || 0,
      flowStreakSec: saved.flowStreakSec || 0,
      maxFlowStreakSec: saved.maxFlowStreakSec || 0,
      flowPoints: saved.flowPoints || 0,
      mistakes: saved.mistakes || [],
      startedAt: Date.now(),
      elapsedBeforePauseSec: saved.elapsedBeforePauseSec || 0,
      currentRendered: null,
      awaitingNext: false,
      lastWasWrong: false
    };

    const isTimedCountdown = session.mode === "flow_rush" || session.mode === "sprint_15";
    if (timerInterval) clearInterval(timerInterval);
    lessonFlowHud.hidden = session.mode !== "flow_rush";
    if (session.mode === "simulado" || session.mode === "simulado_oficial" || isTimedCountdown) {
      lessonTimer.hidden = false;
      lessonHearts.hidden = session.hearts === Infinity;
      timerInterval = setInterval(() => {
        if (!session) return;
        if (isTimedCountdown) {
          session.timeLeftSec = Math.max(0, session.timeLeftSec - 1);
          if (session.mode === "flow_rush" && !session.awaitingNext) {
            session.flowStreakSec += 1;
            if (session.flowStreakSec > session.maxFlowStreakSec) {
              session.maxFlowStreakSec = session.flowStreakSec;
            }
          }
          updateTimerDisplay();
          if (session.timeLeftSec <= 0) finishLesson();
        } else {
          updateTimerDisplay();
        }
      }, 1000);
      updateTimerDisplay();
    } else {
      lessonTimer.hidden = true;
      lessonHearts.hidden = session.hearts === Infinity;
    }

    showView("lesson");
    nextQuestion();
  }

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

  function pickRecommendedLesson() {
    const scored = ALL_LESSONS.map((l) => ({
      lesson: l,
      ...computeLessonPriority(l),
      done: Boolean(state.completedLessons[l.id])
    }));
    // Prefer high-error priority lesson first; otherwise first incomplete lesson in Phase 1 -> 2 -> 3
    const prios = scored.filter((x) => x.isPriority).sort((a, b) => b.priorityScore - a.priorityScore);
    if (prios.length) return prios[0];
    const pending = scored.filter((x) => !x.done).sort((a, b) => (a.lesson.studyPhase || 2) - (b.lesson.studyPhase || 2) || a.lesson.id.localeCompare(b.lesson.id));
    return pending[0] || scored[0];
  }

  function renderStudySequenceRecommendations() {
    const container = document.getElementById("study-sequence-list");
    if (!container) return;

    // Compute per-module accuracy & lowest Elo
    const modStats = MODULES.map((mod) => {
      const qs = ALL_QUESTIONS.filter((q) => q.module === mod);
      let seen = 0, correct = 0, review = 0;
      qs.forEach((q) => {
        const s = state.qStats[q.id];
        if (s?.seen) { seen += s.seen; correct += (s.correct || 0); }
        if (s?.needsReview) review++;
      });
      const acc = seen > 0 ? Math.round((correct / seen) * 100) : null;
      const elo = Math.round(state.moduleRating[mod] || 1150);
      return { mod, seen, correct, acc, review, elo };
    });

    const weakestMod = [...modStats].sort((a, b) => a.elo - b.elo || (a.acc ?? 50) - (b.acc ?? 50))[0];
    const socStat = modStats.find((m) => m.mod === "Sociologia");
    const recLessonObj = pickRecommendedLesson();
    const recLesson = recLessonObj.lesson;
    const pendingReviewCount = ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview).length;

    const steps = [];
    // Step 1: Micro-aula prioritária ou próximo passo da Fase 1->3
    steps.push({
      badge: recLessonObj.isPriority ? "Passo 1 • Corrigir Lacuna" : `Passo 1 • Fase ${recLesson.studyPhase || 1}`,
      title: recLesson.title,
      desc: recLessonObj.isPriority
        ? `Você acumulou ${recLessonObj.reviewCount} erro(s) neste tema. Releia o aquecimento e os blocos antes de praticar.`
        : `Próxima aula da sua trilha progressiva (${recLesson.area}). Comece pelo aquecimento sem jargão.`,
      btnText: "📖 Abrir Micro-aula",
      action: () => openReader(recLesson, recLessonObj.isPriority, "home")
    });

    // Step 2: Desafio Rápido 5q no módulo de menor Elo (ou revisão de erros)
    if (pendingReviewCount >= 5) {
      steps.push({
        badge: "Passo 2 • Revisão Cirúrgica",
        title: `Desafio 5q sobre seus erros (${pendingReviewCount} pendentes)`,
        desc: "Treine 5 questões similares inéditas dos temas que você errou recentemente, sem repetir as últimas 200.",
        btnText: "⚡ Fazer Desafio 5q",
        action: () => startLesson("caca_erros", null, null, 5)
      });
    } else {
      steps.push({
        badge: `Passo 2 • Elo ${weakestMod.elo}`,
        title: `Desafio 5q — ${weakestMod.mod}`,
        desc: weakestMod.acc !== null
          ? `Seu acerto atual em ${weakestMod.mod} é ${weakestMod.acc}%. Uma bateria curta de 5 questões eleva seu piso rápido.`
          : `Módulo prioritário para calibrar seu Elo inicial em ${weakestMod.mod} com 5 questões rápidas.`,
        btnText: "⚡ Fazer Desafio 5q",
        action: () => {
          const pool = ALL_QUESTIONS.filter((q) => q.module === weakestMod.mod);
          startLesson("quick_5", pool, null, 5);
        }
      });
    }

    // Step 3: Desafio de alta exigência (Sociologia Nível 3 se domínio alto, ou Treino Tático 10q)
    if (socStat && socStat.seen >= 10 && socStat.acc >= 80) {
      steps.push({
        badge: "Passo 3 • Nível 3 Ativo",
        title: "Sociologia Alta Exigência (5q Nível 3)",
        desc: `Seu acerto em Sociologia está em ${socStat.acc}%. Avance direto para assertivas I–IV, comparações e estudos de caso.`,
        btnText: "🔥 Desafiar Nível 3",
        action: () => {
          const pool = ALL_QUESTIONS.filter((q) => q.module === "Sociologia" && q.difficulty === 3);
          startLesson("quick_5", pool, null, 5);
        }
      });
    } else {
      steps.push({
        badge: "Passo 3 • Peso do Edital",
        title: "Bloco Tático (10q • 20 min)",
        desc: "Consolide o ritmo real da Legalle (77,8% Específicas, 11,1% Português e 11,1% Legislação) com cronômetro.",
        btnText: "⏱️ Iniciar 20 min",
        action: () => launchTimePackage(20)
      });
    }

    container.innerHTML = "";
    steps.forEach((st) => {
      const card = document.createElement("article");
      card.className = "seq-step-card";
      card.innerHTML = `
        <span class="seq-step-badge">${escapeHtml(st.badge)}</span>
        <h3>${escapeHtml(st.title)}</h3>
        <p>${escapeHtml(st.desc)}</p>
        <button class="btn-secondary btn-sm" type="button">${escapeHtml(st.btnText)}</button>
      `;
      card.querySelector("button").addEventListener("click", st.action);
      container.appendChild(card);
    });
  }

  function launchTimePackage(minutes) {
    const sec = minutes * 60;
    if (minutes === 10) {
      // 10 min: Desafio 5q adaptativo cronometrado
      startLesson("study_pkg", null, null, 5, sec);
    } else if (minutes === 15) {
      // 15 min: 1 micro-aula prioritária + 5q cronometradas
      const rec = pickRecommendedLesson();
      openReader(rec.lesson, rec.isPriority, "home", { count: 5, minutes: 10, sec: 600 });
    } else if (minutes === 20) {
      // 20 min: 10q no peso do edital
      startLesson("study_pkg", null, null, 10, sec);
    } else if (minutes === 30) {
      // 30 min: 1 micro-aula recomendada + 12q cronometradas
      const rec = pickRecommendedLesson();
      openReader(rec.lesson, rec.isPriority, "home", { count: 12, minutes: 22, sec: 1320 });
    } else if (minutes === 45) {
      // 45 min: 20q com foco em Sociologia Nível 3 + pontos fracos
      const hardPool = ALL_QUESTIONS.filter((q) => (q.module === "Sociologia" && (q.difficulty || 2) >= 2) || state.qStats[q.id]?.needsReview);
      startLesson("study_pkg", hardPool.length >= 20 ? hardPool : null, null, 20, sec);
    } else {
      // 60 min: 30q Simulado Estratégico cronometrado
      startLesson("study_pkg", null, null, 30, sec);
    }
  }

  let currentAcademySort = "progressive";

  const STUDY_PHASES = [
    {
      phase: 1,
      title: "Fase 1 — Base e Intuição",
      sub: "Fundamentos essenciais, leitura clara sem jargão e conceitos-chave do edital."
    },
    {
      phase: 2,
      title: "Fase 2 — Consolidação e Casos de Prova",
      sub: "Regras intermediárias, aplicação prática e eixos de maior peso na Legalle."
    },
    {
      phase: 3,
      title: "Fase 3 — Alta Exigência Legalle",
      sub: "Tópicos avançados, pegadinhas recorrentes e comparações cruzadas entre autores."
    }
  ];

  function buildLessonCardElement(item, stepLabel = null) {
    const { lesson, isPriority, reviewCount, done } = item;
    const card = document.createElement("article");
    card.className = `lesson-card${isPriority ? " is-priority" : ""}`;
    const stepBadge = stepLabel
      ? `<span class="tag-pill">${escapeHtml(stepLabel)}</span>`
      : `<span class="tag-pill">${escapeHtml(lesson.area)}</span>`;
    const themeChip = lesson.themeGroup
      ? `<span class="theme-chip">${escapeHtml(lesson.themeGroup)}</span>`
      : "";
    card.innerHTML = `
      <div class="lesson-card-meta">
        ${stepBadge}
        ${themeChip}
        ${isPriority ? `<span class="priority-pill">🔥 Prioridade (${reviewCount} erro${reviewCount === 1 ? "" : "s"})</span>` : ""}
        ${done ? `<span class="done-pill">✅ Concluída</span>` : ""}
      </div>
      <h3 style="margin:0;font-size:1.05rem;">${escapeHtml(lesson.title)}</h3>
      <p class="muted" style="margin:0;font-size:0.88rem;flex:1;">${escapeHtml(lesson.subtitle)}</p>
      <button class="btn-secondary" type="button">Estudar Aula (${lesson.cards.length} blocos + 10q)</button>
    `;
    card.querySelector("button").addEventListener("click", () => openReader(lesson, isPriority));
    return card;
  }

  function renderAcademy(filterArea = currentAcademyFilter) {
    currentAcademyFilter = filterArea;
    const enriched = ALL_LESSONS.map((lesson) => ({
      lesson,
      ...computeLessonPriority(lesson),
      done: Boolean(state.completedLessons[lesson.id])
    }));

    const filtered = enriched.filter((item) => {
      if (filterArea === "all") return true;
      if (filterArea === "priority") return item.isPriority;
      return item.lesson.area === filterArea;
    });

    academyList.innerHTML = "";
    if (!filtered.length) {
      academyList.className = "lesson-card-grid";
      academyList.innerHTML = `<p class="muted">Nenhuma aula marcada como prioritária ainda — continue treinando que o sistema identifica seus pontos fracos automaticamente!</p>`;
      return;
    }

    const usePriorityFlat = filterArea === "priority" || currentAcademySort === "priority";
    if (usePriorityFlat) {
      academyList.className = "lesson-card-grid";
      filtered.sort((a, b) => b.priorityScore - a.priorityScore || a.lesson.id.localeCompare(b.lesson.id));
      filtered.forEach((item) => {
        academyList.appendChild(buildLessonCardElement(item));
      });
      return;
    }

    academyList.className = "study-plan-wrap";
    const areaOrder = { "Português": 1, "Legislação": 2, "Específicas": 3 };
    let stepCounter = 0;

    STUDY_PHASES.forEach(({ phase, title, sub }) => {
      const phaseItems = filtered
        .filter((item) => (item.lesson.studyPhase || 2) === phase)
        .sort((a, b) => {
          const aa = areaOrder[a.lesson.area] || 9;
          const ab = areaOrder[b.lesson.area] || 9;
          if (aa !== ab) return aa - ab;
          return a.lesson.id.localeCompare(b.lesson.id);
        });
      if (!phaseItems.length) return;

      const doneCount = phaseItems.filter((x) => x.done).length;
      const pct = Math.round((doneCount / phaseItems.length) * 100);

      const section = document.createElement("section");
      section.className = "study-phase-section";
      section.innerHTML = `
        <div class="study-phase-head">
          <div>
            <h3 class="study-phase-title">${escapeHtml(title)}</h3>
            <p class="study-phase-sub">${escapeHtml(sub)}</p>
          </div>
          <span class="study-phase-count">${doneCount}/${phaseItems.length} concluídas (${pct}%)</span>
        </div>
        <div class="study-phase-bar" aria-hidden="true">
          <div class="study-phase-fill" style="width:${pct}%"></div>
        </div>
        <div class="lesson-card-grid"></div>
      `;
      const grid = section.querySelector(".lesson-card-grid");
      phaseItems.forEach((item) => {
        stepCounter += 1;
        const stepLabel = filterArea === "all"
          ? `${item.lesson.area}`
          : `Passo ${stepCounter}/${filtered.length}`;
        grid.appendChild(buildLessonCardElement(item, stepLabel));
      });
      academyList.appendChild(section);
    });
  }

  function openReader(lesson, isPriority = false, returnView = "academy", pendingPkg = null) {
    const savedIdx = state.readerBookmarks?.[lesson.id] || 0;
    const startIdx = (pendingPkg || savedIdx >= lesson.cards.length) ? 0 : savedIdx;
    readerState = { lesson, cardIdx: startIdx, isPriority, returnView, pendingPkg };
    const backBtn = document.getElementById("btn-reader-back");
    if (backBtn) {
      backBtn.textContent = returnView === "lesson" ? "← Voltar à questão" : returnView === "home" ? "← Voltar ao Início" : "← Voltar às Aulas";
    }
    readerAreaBadge.textContent = lesson.themeGroup ? `${lesson.area} • ${lesson.themeGroup}` : lesson.area;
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

    const stagePill = document.getElementById("reader-stage-pill");
    if (stagePill) {
      const h = (card.heading || "").toLowerCase();
      let label = "";
      let cls = "";
      if (h.startsWith("0.") || h.includes("aquecimento")) {
        label = "🌱 Degrau 1: Intuição (Sem Jargão)";
        cls = "stage-intuition";
      } else if (cardIdx === total - 1) {
        label = "🎯 Degrau 4: Síntese e Aplicação";
        cls = "stage-synth";
      } else if (h.includes("pegadinha") || h.includes("armadilha") || h.includes("erro") || h.includes("cuidado") || cardIdx >= total - 2) {
        label = "⚠️ Degrau 3: Armadilhas de Prova";
        cls = "stage-trap";
      } else {
        label = "📘 Degrau 2: Regra Técnica";
        cls = "stage-tech";
      }
      stagePill.textContent = label;
      stagePill.className = `reader-stage-pill ${cls}`;
      stagePill.hidden = false;
    }

    if (!state.readerBookmarks) state.readerBookmarks = {};
    state.readerBookmarks[lesson.id] = cardIdx;
    saveState();

    const formattedBody = formatInlineMarkdown(card.body);
    readerCardBody.innerHTML = highlightGlossaryTerms(formattedBody);

    const readerPop = document.getElementById("reader-glossary-popover");
    if (readerPop) {
      readerPop.hidden = true;
      readerPop.dataset.activeTerm = "";
    }

    btnReaderPrev.disabled = cardIdx === 0;
    const isLast = cardIdx === total - 1;
    btnReaderNext.hidden = isLast;
    if (btnReaderStartQuiz5) {
      btnReaderStartQuiz5.hidden = !isLast || Boolean(readerState.pendingPkg);
    }
    btnReaderStartQuiz.hidden = !isLast;
    if (isLast && readerState.pendingPkg) {
      btnReaderStartQuiz.textContent = `⏱️ Iniciar Bateria do Pacote (${readerState.pendingPkg.count}q • ${readerState.pendingPkg.minutes} min)`;
    } else {
      btnReaderStartQuiz.textContent = "🚀 Bateria Completa (10q)";
    }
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
    const extraHtml = highlightGlossaryTerms(formatInlineMarkdown(text));
    readerExtraPanel.innerHTML = `<strong>${escapeHtml(label)}</strong><p style="margin:0.35rem 0 0;">${extraHtml}</p>`;
    readerExtraPanel.hidden = false;
  }

  function resolveLessonForQuestion(q) {
    if (!q) return null;
    if (q.lessonId) {
      const exact = ALL_LESSONS.find((l) => l.id === q.lessonId);
      if (exact) return exact;
    }
    const bySkill = ALL_LESSONS.find((l) => l.filter?.skillTags?.includes(q.skillTag));
    if (bySkill) return bySkill;
    const byMod = ALL_LESSONS.find((l) => l.filter?.modules?.includes(q.module));
    if (byMod) return byMod;
    const areaMap = { portugues: "Português", legislacao: "Legislação", especificas: "Específicas" };
    return ALL_LESSONS.find((l) => l.area === areaMap[q.subject]) || ALL_LESSONS[0] || null;
  }

  function startLessonQuiz(lesson, count = 10) {
    const pool = getLessonQuestions(lesson);
    startLesson("academy_quiz", pool, lesson, count);
  }

  function showView(name) {
    for (const [k, el] of Object.entries(views)) {
      el.hidden = k !== name;
    }
    const navHome = document.getElementById("nav-home");
    const navAcademy = document.getElementById("nav-academy");
    const navArena = document.getElementById("nav-arena");
    if (navHome) navHome.classList.toggle("active", name === "home");
    if (navAcademy) navAcademy.classList.toggle("active", name === "academy" || name === "reader");
    if (navArena) navArena.classList.toggle("active", name === "arena");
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

    const SKILL_LABELS = {
      gramatica_base: "Português • 🧱 Base de Gramática (Nível 0)",
      interpretacao_coesao: "Português • Interpretação e Coesão",
      conjuncoes: "Português • Conjunções",
      pronomes_relativos: "Português • Que, Onde e Cujo",
      pronomes_classes: "Português • Pronomes e Classes",
      lexico_paronimos: "Português • Léxico e Parônimos",
      concordancia: "Português • Concordância",
      ortografia_acentuacao: "Português • Ortografia e Acentuação",
      regencia: "Português • Regência",
      crase: "Português • Crase",
      vozes_verbais: "Português • Vozes Verbais",
      virgula_pontuacao: "Português • Vírgula e Pontuação",
      leg_liberato: "Legislação • Fundação Liberato",
      leg_clt: "Legislação • CLT e Reforma",
      leg_educacao: "Legislação • LDB, PNEPT, BNCC e ECA",
      leg_direitos_cf: "Legislação • CF/88, Igualdade, Maria da Penha, LBI e LGPD",
      didatica_pedagogia: "Específicas • Didática e Pedagogia",
      sociologia_eixos: "Específicas • Sociologia"
    };

    // Mastery by skill/content
    let totalMastered = 0;
    masteryList.innerHTML = "";
    for (const [skillKey, skillLabel] of Object.entries(SKILL_LABELS)) {
      const skillQs = ALL_QUESTIONS.filter((q) => q.skillTag === skillKey);
      const mastered = skillQs.filter(
        (q) => (state.qStats[q.id]?.correct || 0) >= 1 && !state.qStats[q.id]?.needsReview
      ).length;
      totalMastered += mastered;
      const pct = skillQs.length ? Math.round((mastered / skillQs.length) * 100) : 0;

      const item = document.createElement("div");
      item.className = "mastery-item";
      item.innerHTML = `
        <div class="mastery-top">
          <span>${escapeHtml(skillLabel)}</span>
          <span>${mastered}/${skillQs.length} (${pct}%)</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>
      `;
      masteryList.appendChild(item);
    }
    renderChallenges();
    renderStudySequenceRecommendations();
    renderExamStatus();
    renderResumeBanner();
    masteryOverallText.textContent = `${totalMastered} de ${ALL_QUESTIONS.length} dominadas`;
  }

  function renderExamStatus() {
    const examDate = new Date("2027-03-07T09:00:00-03:00");
    const now = new Date();
    const diffDays = Math.max(0, Math.ceil((examDate - now) / 86400000));
    const daysEl = document.getElementById("exam-days-left");
    if (daysEl) daysEl.textContent = diffDays;

    // Contagem real por area a partir de qStats + janela recente (sem piso artificial de 42,9%)
    const areaObs = {
      portugues: { seen: 0, correct: 0, pendingErr: 0 },
      legislacao: { seen: 0, correct: 0, pendingErr: 0 },
      especificas: { seen: 0, correct: 0, pendingErr: 0 }
    };
    let uniqueSeen = 0;
    for (const q of ALL_QUESTIONS) {
      const st = state.qStats[q.id];
      if (!st || !st.seen) continue;
      uniqueSeen += 1;
      const bucket = areaObs[q.subject];
      if (!bucket) continue;
      bucket.seen += st.seen;
      bucket.correct += st.correct || 0;
      if (st.needsReview) bucket.pendingErr += 1;
    }

    // Estimativa Bayesiana conservadora (prior = 20% = chute em 5 alternativas, peso 15 questoes)
    // Combinada com a janela movel recente (peso 55% quando ha historico recente) e penalidade por erros pendentes
    const PRIOR_P = 0.20;
    const PRIOR_N = 15;
    function estimateAreaProb(subj) {
      const obs = areaObs[subj];
      const histP = (obs.correct + PRIOR_P * PRIOR_N) / (obs.seen + PRIOR_N);
      const rec = state.recentAreaResults?.[subj] || [];
      let blended = histP;
      if (rec.length >= 5) {
        const recP = rec.reduce((a, b) => a + (b ? 1 : 0), 0) / rec.length;
        const wRec = Math.min(0.55, rec.length / 40);
        blended = (1 - wRec) * histP + wRec * recP;
      }
      // Penalidade proporcional a erros pendentes nao sanados na area (ate -12 pp)
      const errPenalty = Math.min(0.12, obs.pendingErr * 0.008);
      return Math.max(0.05, Math.min(0.995, blended - errPenalty));
    }

    const ptP = estimateAreaProb("portugues");
    const legP = estimateAreaProb("legislacao");
    const espP = estimateAreaProb("especificas");

    // Pesos oficiais da prova: 10 PT (1 pt cada) + 10 LEG (1 pt cada) + 40 ESP (1,75 pt cada = 70 pts) = 90 pts
    const projPts = state.totalAnswered === 0
      ? 0
      : Number((ptP * 10 + legP * 10 + espP * 70).toFixed(1));

    // Probabilidade binomial real de gabaritar 60/60 (10 PT + 10 LEG + 40 ESP), exigindo amostra minima
    const minSampleMet =
      areaObs.portugues.seen >= 10 &&
      areaObs.legislacao.seen >= 10 &&
      areaObs.especificas.seen >= 20;
    const exactGabaritoProb = Math.pow(ptP, 10) * Math.pow(legP, 10) * Math.pow(espP, 40);
    const gabaritoPctRaw = exactGabaritoProb * 100;
    let gabaritoLabel = "0% chance de gabaritar";
    if (state.totalAnswered > 0) {
      if (!minSampleMet) {
        gabaritoLabel = "< 1% gabarito (amostra inicial)";
      } else if (gabaritoPctRaw < 0.5) {
        gabaritoLabel = "< 1% chance de gabaritar";
      } else {
        gabaritoLabel = `${Math.min(99, Math.round(gabaritoPctRaw))}% chance de gabaritar`;
      }
    }

    // Prontidao Competitiva: probabilidade aproximada de atingir >= 75/90 pts e >= 50% por area
    function normalCdf(z) {
      const t = 1 / (1 + 0.2316419 * Math.abs(z));
      const d = 0.3989423 * Math.exp((-z * z) / 2);
      const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
      return z > 0 ? 1 - p : p;
    }
    const meanPts = ptP * 10 + legP * 10 + espP * 70;
    const varPts =
      10 * ptP * (1 - ptP) * 1 +
      10 * legP * (1 - legP) * 1 +
      40 * espP * (1 - espP) * (1.75 * 1.75);
    const sdPts = Math.max(1.5, Math.sqrt(varPts));
    const p75 = 1 - normalCdf((75 - meanPts) / sdPts);
    const coverageFactor = Math.min(
      1,
      (Math.min(1, areaObs.portugues.seen / 20) +
        Math.min(1, areaObs.legislacao.seen / 20) +
        Math.min(1, areaObs.especificas.seen / 40)) / 3
    );
    const readinessPct = state.totalAnswered === 0
      ? 0
      : Math.min(99, Math.max(0, Math.round(p75 * coverageFactor * 100)));

    const projScoreEl = document.getElementById("proj-score");
    const projBadgeEl = document.getElementById("proj-chance-badge");
    const projBarEl = document.getElementById("proj-progress-bar");
    const readinessEl = document.getElementById("proj-readiness");
    const unseenEl = document.getElementById("unseen-progress");

    if (projScoreEl) projScoreEl.textContent = `${projPts.toFixed(1).replace(".", ",")} / 90 pts`;
    if (projBadgeEl) projBadgeEl.textContent = gabaritoLabel;
    if (projBarEl) projBarEl.style.width = `${Math.round((projPts / 90) * 100)}%`;
    if (readinessEl) readinessEl.textContent = `${readinessPct}%`;
    if (unseenEl) unseenEl.textContent = `${uniqueSeen.toLocaleString("pt-BR")} / ${ALL_QUESTIONS.length.toLocaleString("pt-BR")}`;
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
    if (!text || !oldToNew) return text || "";
    const SENT = { A: "\uE000", B: "\uE001", C: "\uE002", D: "\uE003", E: "\uE004" };
    const REV = { "\uE000": "A", "\uE001": "B", "\uE002": "C", "\uE003": "D", "\uE004": "E" };
    const tag = (L) => SENT[L] || L;

    const tagOutsideParens = (chunk) => {
      let depth = 0;
      let out = "";
      for (let i = 0; i < chunk.length; i++) {
        const ch = chunk[i];
        if (ch === "(") { depth++; out += ch; continue; }
        if (ch === ")") { depth = Math.max(0, depth - 1); out += ch; continue; }
        if (depth === 0 && ch >= "A" && ch <= "E") {
          const prev = i > 0 ? chunk[i - 1] : " ";
          const next = i + 1 < chunk.length ? chunk[i + 1] : " ";
          const prevOk = !/[A-Za-zÀ-ÿ0-9_]/.test(prev);
          const nextOk = !/[A-Za-zÀ-ÿ0-9_]/.test(next);
          if (prevOk && nextOk) {
            out += tag(ch);
            continue;
          }
        }
        out += ch;
      }
      return out;
    };

    let res = String(text);

    // 1) Letra isolada entre parênteses: (A), (B)...
    res = res.replace(/\(([A-E])\)/g, (_, L) => `(${tag(L)})`);

    // 2) Sequências introduzidas por palavra-chave (em, na, nas, alternativa(s), opção/opções, letra(s), item/itens)
    //    suportando listas (A, B e C) e notas entre parênteses: Em B (*houve*), C (*Faz*) e E (*pode haver*)
    const kwListRe = /(\b(?:[Aa]lternativas?|[Oo]p[cç][aã]o|[Oo]p[cç][oõ]es|[Ll]etras?|[Ii]tens?|[Ii]tem|[Ee]m|[Nn]a|[Nn]as|[Dd]a|[Dd]as|[Pp]ela|[Pp]elas)\s+)([A-E](?:\s*\([^)]{1,70}\))?(?:\s*(?:,|\/|\be\b|\bou\b)\s*[A-E](?:\s*\([^)]{1,70}\))?)*)(?=(?:\s*[,;:.!?)—–-]|\s+(?:é|são|está|estão|seria|seriam|faria|indica|indicam|traz|trazem|apresenta|apresentam|usa|usam|tem|têm|há|houve|ocorre|ocorrem|mantém|respeita|segue|peca|pecam|falta|faltam|pede|pedem|exige|exigem|omite|omitem|comete|cometem|mistura|troca|confunde|inverte|constitui|refere|retoma|contém|possui|mostra|emprega|expressa|revela|explica|admite|aceita|rejeita|estabelece|configura|caracteriza|descreve|corresponde|combina|concorda|equivale|altera|viola|contraria|distorce|inicia|termina|separa|isola|devem?|precisa|não|também|só|apenas|o|a|os|as|um|uma|há|pois|mas|porém|enquanto|já|quando|como|com|sem|para|por|de|do|da)\b|$))/g;
    res = res.replace(kwListRe, (_, prefix, body) => prefix + tagOutsideParens(body));

    // 3) Letra maiúscula imediatamente seguida de parêntese explicativo: "E (*revir*, não ...), B (*vierem*...)"
    const parenNoteRe = /(^|[\s,;:])([A-E])(?=\s*\([^)]{2,70}\))/g;
    res = res.replace(parenNoteRe, (_, pre, L) => pre + tag(L));

    // 4) Lista de letras iniciando oração: "A e C são adjetivas restritivas; D e E pecam..."
    const clauseListRe = /(^|[.;:]\s+)([A-E](?:\s*(?:,|\/|\be\b|\bou\b)\s*[A-E])+)(?=\s+(?:são|estão|têm|pecam|apresentam|trazem|indicam|cometem|usam|mantêm|seguem|mostram|exigem|pedem|constituem|configuram|expressam|revelam|contêm|possuem|ocorrem|faltam|omitem|violam|invertem|trocam|confundem|não)\b)/g;
    res = res.replace(clauseListRe, (_, pre, body) => pre + tagOutsideParens(body));

    // 5) Resolver sentinelas em passagem única (sem risco de dupla substituição)
    return res.replace(/[\uE000-\uE004]/g, (s) => oldToNew[REV[s]] || REV[s]);
  }

  function pickAdaptiveQuestion(pool, usedIds, recentIds, followUpTarget, sessionRef) {
    const globalRecent = new Set([...(state.recentHistory || []), ...(recentIds || [])]);
    const isUnseen = (q) => !(state.qStats[q.id]?.seen > 0);

    // 1) Follow-up tematico apos erro: nunca deterministico em candidates[0], prioriza ineditas da mesma aula/skill
    if (followUpTarget) {
      const baseFilter = (q) =>
        q.id !== followUpTarget.excludeId &&
        !usedIds.has(q.id) &&
        !globalRecent.has(q.id);

      let candidates = pool.filter(
        (q) => baseFilter(q) && followUpTarget.lessonId && q.lessonId === followUpTarget.lessonId && isUnseen(q)
      );
      if (!candidates.length) {
        candidates = pool.filter((q) => baseFilter(q) && q.skillTag === followUpTarget.skillTag && isUnseen(q));
      }
      if (!candidates.length) {
        candidates = pool.filter((q) => baseFilter(q) && q.module === followUpTarget.module && isUnseen(q));
      }
      if (!candidates.length) {
        candidates = pool.filter(
          (q) => q.id !== followUpTarget.excludeId && !usedIds.has(q.id) && (q.skillTag === followUpTarget.skillTag || q.module === followUpTarget.module)
        );
      }
      if (candidates.length) {
        candidates.sort((a, b) => {
          const sa = state.qStats[a.id]?.seen || 0;
          const sb = state.qStats[b.id]?.seen || 0;
          if (sa !== sb) return sa - sb;
          const la = state.qStats[a.id]?.lastSeenAt || 0;
          const lb = state.qStats[b.id]?.lastSeenAt || 0;
          if (la !== lb) return la - lb;
          const ra = state.qStats[a.id]?.qRating ?? a.baseRating ?? 1200;
          const rb = state.qStats[b.id]?.qRating ?? b.baseRating ?? 1200;
          return ra - rb;
        });
        // Sorteio entre as 5 melhores candidatas para eliminar repeticao deterministica
        const topSlice = candidates.slice(0, Math.min(5, candidates.length));
        const chosen = topSlice[Math.floor(Math.random() * topSlice.length)];
        return { q: chosen, isFollowUp: true };
      }
    }

    // 2) Filtragem anti-repeticao em camadas:
    //    Camada A: ineditas (seen === 0) nao usadas na sessao nem no historico recente
    //    Camada B: nao usadas na sessao e fora do historico recente (ultimas 80)
    //    Camada C: nao usadas na sessao
    //    Camada D: fallback do pool inteiro
    let available = pool.filter((q) => !usedIds.has(q.id) && !globalRecent.has(q.id) && isUnseen(q));
    if (!available.length) {
      available = pool.filter((q) => !usedIds.has(q.id) && isUnseen(q));
    }
    if (!available.length) {
      available = pool.filter((q) => !usedIds.has(q.id) && !globalRecent.has(q.id));
    }
    if (!available.length) {
      available = pool.filter((q) => !usedIds.has(q.id));
    }
    if (!available.length) {
      available = pool;
    }

    // Distribuicao proporcional ao edital (11,1% PT, 11,1% LEG, 77,8% ESP) para modos gerais
    const weightedModes = ["adaptive", "quick_5", "study_pkg", "flow_rush", "sudden_death", "sprint_15"];
    if (sessionRef && weightedModes.includes(sessionRef.mode)) {
      const weights = { portugues: 10 / 90, legislacao: 10 / 90, especificas: 70 / 90 };
      const served = sessionRef.subjectServed || { portugues: 0, legislacao: 0, especificas: 0 };
      const totalServed = Math.max(1, served.portugues + served.legislacao + served.especificas + 1);
      const sortedSubjs = Object.keys(weights).sort((a, b) => {
        const defA = weights[a] - (served[a] || 0) / totalServed;
        const defB = weights[b] - (served[b] || 0) / totalServed;
        return defB - defA;
      });
      for (const sKey of sortedSubjs) {
        const subAvail = available.filter((q) => q.subject === sKey);
        if (subAvail.length) {
          available = subAvail;
          break;
        }
      }
    }

    const reviewSkills = new Set(
      ALL_QUESTIONS.filter((x) => state.qStats[x.id]?.needsReview).map((x) => x.skillTag)
    );

    const pos = sessionRef ? sessionRef.answeredCount : 0;
    const partialAcc = sessionRef && sessionRef.answeredCount > 0
      ? sessionRef.correctCount / sessionRef.answeredCount
      : 1;
    const nowTs = Date.now();

    // v23: Estatística de acerto por módulo para salto automático de dificuldade (≥ 10 resp. e ≥ 80% acerto)
    const modPerf = {};
    ALL_QUESTIONS.forEach((item) => {
      const s = state.qStats[item.id];
      if (!s || !s.seen) return;
      if (!modPerf[item.module]) modPerf[item.module] = { seen: 0, correct: 0 };
      modPerf[item.module].seen += s.seen;
      modPerf[item.module].correct += (s.correct || 0);
    });

    const scored = available.map((q) => {
      const st = state.qStats[q.id];
      const playerRating = state.moduleRating[q.module] || 1150;
      const qRating = st?.qRating ?? q.baseRating ?? 1200;
      const mp = modPerf[q.module];
      const highMastery = Boolean(mp && mp.seen >= 10 && (mp.correct / mp.seen) >= 0.80);

      let targetRating = highMastery ? Math.max(playerRating + 110, 1340) : playerRating + 10;
      if (pos < 2 && !highMastery) {
        targetRating = playerRating - 120;
      } else if (pos >= 7 && partialAcc >= 0.65) {
        targetRating = Math.max(targetRating, playerRating + 150);
      }

      const ratingGap = Math.abs(qRating - targetRating);
      let score = 12 - ratingGap / 85;
      if (highMastery) {
        const diff = q.difficulty || (qRating >= 1300 ? 3 : qRating >= 1180 ? 2 : 1);
        if (diff >= 3) score += 7.5;
        else if (diff === 2) score += 2.5;
        else score -= 5.5;
      }
      // Forte prioridade a ineditas + penalidade progressiva por repeticao e recencia
      if (!st || st.seen === 0) {
        score += 10.0;
      } else {
        score -= Math.min(12, st.seen * 3.0);
        const hoursAgo = st.lastSeenAt ? (nowTs - st.lastSeenAt) / 3600000 : 999;
        if (hoursAgo < 24) score -= 5.0;
        else if (hoursAgo < 72) score -= 2.5;
      }
      if (!st?.needsReview && reviewSkills.has(q.skillTag)) score += 2.5;
      score += Math.random() * 2.4;
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    // Sorteio leve entre as 3 melhores pontuadas para maior variedade natural
    const topK = scored.slice(0, Math.min(3, scored.length));
    const picked = topK[Math.floor(Math.random() * topK.length)];
    return { q: picked.q, isFollowUp: false };
  }

  const MEDAL_DEFS = [
    { id: "m_first", title: "Primeira Vitória", desc: "Conclua 1 lição ou desafio" },
    { id: "m_flow_500", title: "Em Estado de Flow", desc: "Faça 500+ pts na Corrida em Flow" },
    { id: "m_sudden_10", title: "Mão Firme", desc: "10+ acertos na Morte Súbita" },
    { id: "m_official_pass", title: "Aprovado no Simulado", desc: "Atingir mínimos e ≥45/90 no Simulado 60q" },
    { id: "m_lessons_10", title: "Maratonista de Aulas", desc: "Concluir 10 micro-aulas" },
    { id: "m_xp_1000", title: "Rumo ao Gabarito", desc: "Acumular 1.000+ XP" }
  ];

  function unlockMedal(id) {
    if (!state.medals.includes(id)) state.medals.push(id);
  }

  function renderArena() {
    const ar = state.arenaRecords;
    document.getElementById("rec-flow").textContent = `Recorde: ${ar.bestFlowScore} pts (${ar.bestFlowSec}s)`;
    document.getElementById("rec-sudden").textContent = `Recorde: ${ar.bestSuddenDeath} acertos`;
    document.getElementById("rec-sprint").textContent = `Melhor: ${ar.bestSprintAcc}%`;
    document.getElementById("rec-official").textContent = `Melhor: ${ar.bestOfficialScore}/90`;

    const pendingRev = ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview).length;
    const btnCaca = document.getElementById("btn-caca-erros");
    if (btnCaca) btnCaca.disabled = pendingRev === 0;

    medalsList.innerHTML = "";
    let unlockedCount = 0;
    for (const m of MEDAL_DEFS) {
      const ok = state.medals.includes(m.id);
      if (ok) unlockedCount += 1;
      const div = document.createElement("div");
      div.className = `medal-badge${ok ? " unlocked" : ""}`;
      div.innerHTML = `<strong>${ok ? "🏅" : "🔒"} ${m.title}</strong><br><span class="muted">${m.desc}</span>`;
      medalsList.appendChild(div);
    }
    medalsCount.textContent = `${unlockedCount} de ${MEDAL_DEFS.length} desbloqueadas`;
  }

  function pickUnseenFirstSample(list, count) {
    const recentSet = new Set(state.recentHistory || []);
    const unseen = shuffleArray(list.filter((q) => !(state.qStats[q.id]?.seen > 0) && !recentSet.has(q.id)));
    if (unseen.length >= count) return unseen.slice(0, count);
    const chosen = [...unseen];
    const chosenIds = new Set(chosen.map((q) => q.id));
    const remaining = list
      .filter((q) => !chosenIds.has(q.id))
      .sort((a, b) => {
        const ra = recentSet.has(a.id) ? 1 : 0;
        const rb = recentSet.has(b.id) ? 1 : 0;
        if (ra !== rb) return ra - rb;
        const sa = state.qStats[a.id]?.seen || 0;
        const sb = state.qStats[b.id]?.seen || 0;
        if (sa !== sb) return sa - sb;
        return (state.qStats[a.id]?.lastSeenAt || 0) - (state.qStats[b.id]?.lastSeenAt || 0);
      });
    return chosen.concat(remaining.slice(0, Math.max(0, count - chosen.length)));
  }

  function buildReviewSubstitutionQueue(limit) {
    const recentSet = new Set(state.recentHistory || []);
    const pendingAll = shuffleArray(ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview));
    // Evita empilhar varias pendencias da mesma micro-aula na mesma rodada
    const pending = [];
    const seenPendingLessons = new Set();
    for (const pq of pendingAll) {
      if (pending.length >= limit) break;
      if (!seenPendingLessons.has(pq.lessonId) || pendingAll.length <= limit) {
        pending.push(pq);
        seenPendingLessons.add(pq.lessonId);
      }
    }
    if (pending.length < limit) {
      const pickedIds = new Set(pending.map((q) => q.id));
      for (const pq of pendingAll) {
        if (pending.length >= limit) break;
        if (!pickedIds.has(pq.id)) pending.push(pq);
      }
    }

    const used = new Set(pending.map((q) => q.id));
    const queue = [];
    const originMap = {};

    const rankAndPick = (cands) => {
      if (!cands.length) return null;
      const unseenFresh = shuffleArray(cands.filter((c) => !(state.qStats[c.id]?.seen > 0) && !recentSet.has(c.id)));
      if (unseenFresh.length) return unseenFresh[0];
      const unseenAny = shuffleArray(cands.filter((c) => !(state.qStats[c.id]?.seen > 0)));
      if (unseenAny.length) return unseenAny[0];
      const sorted = cands.slice().sort((a, b) => {
        const ra = recentSet.has(a.id) ? 1 : 0;
        const rb = recentSet.has(b.id) ? 1 : 0;
        if (ra !== rb) return ra - rb;
        const sa = state.qStats[a.id]?.seen || 0;
        const sb = state.qStats[b.id]?.seen || 0;
        if (sa !== sb) return sa - sb;
        return (state.qStats[a.id]?.lastSeenAt || 0) - (state.qStats[b.id]?.lastSeenAt || 0);
      });
      const top = sorted.slice(0, Math.min(4, sorted.length));
      return top[Math.floor(Math.random() * top.length)];
    };

    for (const wrongQ of pending) {
      const baseOk = (c) => c.id !== wrongQ.id && !used.has(c.id) && !c.isFormativeBase && !state.qStats[c.id]?.needsReview;
      // Cascata em 3 niveis: (1) mesma aula + mesma skill -> (2) mesma aula -> (3) mesmo modulo
      let pick =
        rankAndPick(ALL_QUESTIONS.filter((c) => baseOk(c) && c.lessonId === wrongQ.lessonId && c.skillTag === wrongQ.skillTag)) ||
        rankAndPick(ALL_QUESTIONS.filter((c) => baseOk(c) && c.lessonId === wrongQ.lessonId)) ||
        rankAndPick(ALL_QUESTIONS.filter((c) => baseOk(c) && c.module === wrongQ.module)) ||
        rankAndPick(ALL_QUESTIONS.filter((c) => c.id !== wrongQ.id && !used.has(c.id) && c.subject === wrongQ.subject)) ||
        wrongQ;

      used.add(pick.id);
      originMap[pick.id] = wrongQ.id;
      queue.push(pick);
    }
    return { queue, originMap };
  }

  function buildSessionQueue(mode) {
    if (mode === "review" || mode === "caca_erros") {
      return buildReviewSubstitutionQueue(mode === "caca_erros" ? 10 : 15).queue;
    }
    if (mode === "simulado") {
      const pt = pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "portugues" && !q.isFormativeBase), 3);
      const leg = pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "legislacao"), 3);
      const esp = pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "especificas"), 24);
      return [...pt, ...leg, ...esp];
    }
    if (mode === "simulado_oficial") {
      const pt = pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "portugues" && !q.isFormativeBase), 10);
      const leg = pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "legislacao"), 10);
      const esp = pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "especificas"), 40);
      return [...pt, ...leg, ...esp];
    }
    if (mode === "maratona_leis") {
      return pickUnseenFirstSample(ALL_QUESTIONS.filter((q) => q.subject === "legislacao"), 26);
    }
    return []; // adaptive modes pick dynamically
  }

  function startLesson(mode, customPool = null, sourceLesson = null, customCount = null, customTimeSec = 0) {
    let pool = customPool || ALL_QUESTIONS.filter((q) => !q.isFormativeBase);
    if (!customPool) {
      if (mode === "gramatica_base") pool = ALL_QUESTIONS.filter((q) => q.isFormativeBase);
      if (mode === "portugues") pool = ALL_QUESTIONS.filter((q) => q.subject === "portugues" && !q.isFormativeBase);
      if (mode === "pt_integrado") pool = ALL_QUESTIONS.filter((q) => q.module === "Português Integrado");
      if (mode === "legislacao") pool = ALL_QUESTIONS.filter((q) => q.subject === "legislacao");
      if (mode === "especificas") pool = ALL_QUESTIONS.filter((q) => q.subject === "especificas");
    }

    const isTimedCountdown = mode === "flow_rush" || mode === "sprint_15" || customTimeSec > 0;
    const isUnlimited = mode === "flow_rush" || mode === "sudden_death";
    const targetCount = customCount || (
      mode === "quick_5" ? 5 :
      mode === "simulado_oficial" ? 60 :
      mode === "simulado" ? 30 :
      mode === "maratona_leis" ? 26 :
      mode === "sprint_15" ? 15 :
      mode === "caca_erros" ? Math.min(10, ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview).length) :
      mode === "review" ? Math.min(15, ALL_QUESTIONS.filter((q) => state.qStats[q.id]?.needsReview).length) :
      isUnlimited ? 999 : 10
    );
    if (targetCount === 0) return;

    const reviewData = (mode === "review" || mode === "caca_erros")
      ? buildReviewSubstitutionQueue(mode === "caca_erros" ? 10 : 15)
      : null;

    session = {
      mode,
      sourceLesson,
      pool,
      queue: reviewData ? reviewData.queue : buildSessionQueue(mode),
      reviewOriginMap: reviewData ? reviewData.originMap : {},
      usedIds: new Set(),
      recentIds: [],
      followUpTarget: null,
      totalTarget: targetCount,
      answeredCount: 0,
      correctCount: 0,
      subjectCorrect: { portugues: 0, legislacao: 0, especificas: 0 },
      subjectServed: { portugues: 0, legislacao: 0, especificas: 0 },
      combo: 0,
      xpEarned: 0,
      hearts: mode === "sudden_death" ? 1 : (mode === "simulado" || mode === "simulado_oficial" || mode === "flow_rush" || mode === "sprint_15" || mode === "maratona_leis") ? Infinity : 5,
      timeLeftSec: customTimeSec > 0 ? customTimeSec : (mode === "flow_rush" ? 45 : mode === "sprint_15" ? 180 : 0),
      isCountdownPkg: customTimeSec > 0,
      flowStreakSec: 0,
      maxFlowStreakSec: 0,
      flowPoints: 0,
      mistakes: [],
      startedAt: Date.now(),
      currentRendered: null,
      awaitingNext: false,
      lastWasWrong: false
    };

    if (timerInterval) clearInterval(timerInterval);
    lessonFlowHud.hidden = mode !== "flow_rush";
    if (mode === "simulado" || mode === "simulado_oficial" || isTimedCountdown) {
      lessonTimer.hidden = false;
      lessonHearts.hidden = session.hearts === Infinity;
      timerInterval = setInterval(() => {
        if (!session) return;
        if (isTimedCountdown) {
          session.timeLeftSec = Math.max(0, session.timeLeftSec - 1);
          if (session.mode === "flow_rush" && !session.awaitingNext) {
            session.flowStreakSec += 1;
            if (session.flowStreakSec > session.maxFlowStreakSec) {
              session.maxFlowStreakSec = session.flowStreakSec;
            }
          }
          updateTimerDisplay();
          if (session.timeLeftSec <= 0) {
            finishLesson();
          }
        } else {
          updateTimerDisplay();
        }
      }, 1000);
      updateTimerDisplay();
    } else {
      lessonTimer.hidden = true;
      lessonHearts.hidden = session.hearts === Infinity;
    }

    showView("lesson");
    nextQuestion();
  }

  function updateTimerDisplay() {
    if (!session) return;
    const isCountdown = session.mode === "flow_rush" || session.mode === "sprint_15" || Boolean(session.isCountdownPkg);
    const sec = isCountdown
      ? Math.max(0, session.timeLeftSec)
      : Math.floor((Date.now() - session.startedAt) / 1000);
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    lessonTimer.textContent = `${m}:${s}`;
    if (session.mode === "flow_rush") {
      lessonFlowHud.textContent = `🌊 Flow: ${session.flowStreakSec}s • ⭐ ${session.flowPoints} pts`;
    }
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
    const shuffledWrongReasons = Array.isArray(q.wrongReasons)
      ? indices.map((i) => remapJustification(q.wrongReasons[i] || "", oldToNew))
      : null;
    const newAnswer = indices.indexOf(q.answer);
    const mappedExplanation = remapJustification(q.explanation, oldToNew);

    session.currentRendered = {
      raw: q,
      options: shuffledOptions,
      wrongReasons: shuffledWrongReasons,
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
      qPassage.innerHTML = formatQuestionMarkdown(q.passage);
    } else {
      qPassage.hidden = true;
      qPassage.textContent = "";
    }

    qPrompt.innerHTML = formatQuestionMarkdown(q.prompt);
    if (q.lawFootnote && !q.footnoteSpoilerGuard) {
      qLawFootnote.innerHTML = `📌 <strong>Referência Legal:</strong> ${escapeHtml(q.lawFootnote)}`;
      qLawFootnote.hidden = false;
    } else {
      qLawFootnote.hidden = true;
      qLawFootnote.innerHTML = "";
    }
    qOptions.innerHTML = "";
    shuffledOptions.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = idx;
      btn.innerHTML = `<span class="option-key">${LETTERS[idx]}</span><span>${formatQuestionMarkdown(optText)}</span>`;
      btn.addEventListener("click", () => handleAnswer(idx));
      qOptions.appendChild(btn);
    });

    feedbackBanner.hidden = true;
    feedbackBanner.className = "feedback-banner";
    deepExplanationBox.hidden = true;
    deepExplanationBox.innerHTML = "";
    btnDeepExplain.hidden = true;
    if (btnOpenRelatedLesson) btnOpenRelatedLesson.hidden = true;
    btnNextQuestion.textContent = "Continuar (Enter)";
    saveActiveSession();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatInlineMarkdown(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+?)\*/g, "<em>$1</em>");
  }

  function formatQuestionMarkdown(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, '<mark class="term-highlight">$1</mark>')
      .replace(/\*([^*]+?)\*/g, "<em>$1</em>");
  }

  const GRAMMAR_PLAIN_GLOSSARY = [
    ["futuro do pretérito do indicativo", "verbo do 'ia' (hipótese ou condição)", "Eu faria, eu estudaria"],
    ["futuro do pretérito", "verbo do 'ia' (hipótese ou condição)", "Eu diria, seria bom"],
    ["futuro do presente", "algo que vai acontecer com certeza depois", "Eu farei, nós iremos"],
    ["pretérito mais-que-perfeito", "passado de outro passado (o que aconteceu antes)", "Ele já tinha saído / saíra"],
    ["pretérito imperfeito", "passado contínuo ou hábito antigo", "Eu estudava todo dia"],
    ["pretérito perfeito", "ação que já começou e terminou no passado", "Eu fiz, ontem choveu"],
    ["pronome oblíquo átono", "palavrinha curta grudada no verbo sem preposição", "me, te, se, o, a, lhe, nos"],
    ["pronome oblíquo tônico", "pronome usado depois de preposição", "para mim, com você, de ti"],
    ["pronome relativo", "palavra que retoma o que já foi dito antes", "que, onde, cujo, o qual"],
    ["locução conjuntiva", "expressão de 2+ palavras que liga duas ideias", "à medida que, mesmo que"],
    ["oração subordinada", "frase que depende de outra para fazer sentido completo", "Espero [que você passe]"],
    ["oração coordenada", "frase independente ligada por conectivo ou vírgula", "Estudei muito, mas descansei"],
    ["transitivo direto", "verbo que pede complemento sem preposição", "ler o livro, fazer a prova"],
    ["transitivo indireto", "verbo que pede complemento com preposição", "gostar de música, obedecer às leis"],
    ["verbo de ligação", "verbo que liga o sujeito a uma característica", "ser, estar, parecer, ficar"],
    ["adjunto adverbial", "parte da frase que indica tempo, lugar ou modo", "Ontem, na escola, com calma"],
    ["adjunto adnominal", "palavra que acompanha e especifica um nome", "o livro antigo, meu caderno"],
    ["complemento nominal", "termo com preposição que completa um nome/adjetivo", "medo de altura, útil ao aluno"],
    ["agente da passiva", "quem pratica a ação na voz passiva (com 'por')", "A prova foi feita pelo professor"],
    ["partícula apassivadora", "o 'se' que transforma a frase em voz passiva", "Vendem-se casas (= casas são vendidas)"],
    ["objeto direto", "complemento do verbo sem preposição", "Comprei [um livro]"],
    ["objeto indireto", "complemento do verbo com preposição", "Preciso [de ajuda]"],
    ["acento grave", "sinal da crase (`) apontado para a esquerda", "Vou à escola"],
    ["modo indicativo", "modo verbal da certeza / fato real", "Eu estudo, ele passou"],
    ["modo subjuntivo", "modo verbal da dúvida, desejo ou condição", "Se eu estudasse, talvez passe"],
    ["modo imperativo", "modo verbal de pedido, conselho ou ordem", "Estude! Faça a prova!"],
    ["voz passiva", "quando o sujeito recebe a ação", "A lei foi aprovada"],
    ["voz ativa", "quando o sujeito pratica a ação", "O professor aplicou a prova"],
    ["proporcional", "duas coisas acontecendo na mesma medida", "quanto mais estudo, mais aprendo"],
    ["concessiva", "ideia contrária que não impede a outra", "embora, mesmo que"],
    ["adversativa", "oposição direta entre duas ideias", "mas, porém, contudo"],
    ["consecutiva", "consequência ou resultado de algo", "tão alto que assustou"],
    ["condicional", "indica condição para algo acontecer", "se, caso, desde que"],
    ["causal", "indica o motivo ou a razão", "porque, já que, visto que"],
    ["próclise", "pronome colocado antes do verbo", "não me diga"],
    ["ênclise", "pronome colocado depois do verbo", "diga-me"],
    ["mesóclise", "pronome colocado no meio do verbo no futuro", "dir-te-ei"],
    ["substantivo", "palavra que dá nome a pessoas, coisas ou ideias", "escola, livro, justiça"],
    ["adjetivo", "palavra que dá característica ao substantivo", "prova difícil, aluno dedicado"],
    ["advérbio", "palavra que modifica verbo, adjetivo ou frase", "ontem, muito, não, aqui"],
    ["preposição", "palavra-cola que liga termos", "a, de, em, para, com, por"],
    ["conjunção", "placa de trânsito que liga duas ideias", "e, mas, porque, embora"],
    ["artigo", "palavra que vem antes do nome definindo-o", "o, a, os, as, um, uma"],
    ["sujeito", "quem pratica ou sofre a ação da frase", "Os alunos estudaram"],
    ["predicativo", "qualidade ou estado ligado ao sujeito", "A aula está ótima"],
    ["aposto", "explicação extra sobre um termo, entre vírgulas", "Freire, educador brasileiro, escreveu..."],
    ["vocativo", "chamamento direto na frase", "Colegas, atenção!"],
    ["infinitivo", "forma básica do verbo terminada em -r", "amar, fazer, partir"],
    ["gerúndio", "forma do verbo terminada em -ndo (ação em curso)", "estudando, fazendo"],
    ["particípio", "forma do verbo terminada em -ado/-ido", "feito, aprovado, lido"],
    ["indicativo", "modo verbal da certeza / fato real", "Eu estudo, ele passou"],
    ["subjuntivo", "modo verbal da dúvida ou hipótese", "Se ele fizer, caso venha"],
    ["proparoxítona", "antepenúltima sílaba mais forte (sempre acentuada)", "médico, lâmpada"],
    ["paroxítona", "penúltima sílaba mais forte", "mesa, fácil, caráter"],
    ["oxítona", "última sílaba mais forte", "café, você, parabéns"],
    ["regência", "qual preposição o verbo ou nome exige", "assistir ao filme, obedecer à lei"],
    ["índice de indeterminação", "o 'se' com verbo que pede preposição — o verbo fica preso no singular", "Precisa-se de técnicos, Trata-se de leis"],
    ["adjetiva explicativa", "oração com 'que' entre vírgulas que faz um comentário geral", "Karl Marx, que estudou o capital, escreveu..."],
    ["adjetiva restritiva", "oração com 'que' sem vírgulas que recorta só uma parte do grupo", "Os alunos que estudaram passaram"],
    ["anafórico", "palavra que olha para trás e retoma o que já foi dito", "essa ideia, o qual, ele"],
    ["catafórico", "palavra que aponta para a frente anunciando o que vai ser dito", "isto: a aprovação"],
    ["impessoal", "verbo sem sujeito (ninguém pratica a ação) — fica sempre no singular", "Há vagas, Faz dois anos"],
    ["topônimo", "nome próprio de cidade, estado ou país", "Brasília, Porto Alegre, Bahia"],
    ["parônimo", "palavras parecidas na escrita/som, mas com sentidos diferentes", "infringir ≠ infligir, descrição ≠ discrição"],
    ["homônimo", "palavras com som igual (ou escrita igual) e sentidos diferentes", "cessão / sessão / seção, acento / assento"],
    ["hiato", "duas vogais vizinhas que se separam em sílabas diferentes", "sa-ú-de, pa-ís"],
    ["ditongo", "duas vogais (ou vogal + semivogal) juntas na mesma sílaba", "di-rei-to, his-tó-ria"],
    ["tritongo", "três sons vocálicos juntos na mesma sílaba", "i-guais, Pa-ra-guai"],
    ["elipse", "palavra omitida na frase, mas fácil de subentender pelo contexto", "Na sala, [havia] apenas dois alunos"],
    ["pressuposto", "ideia já garantida pelas próprias palavras usadas na frase", "'Deixou de fumar' pressupõe que fumava"],
    ["subentendido", "insinuação que depende do contexto e não está dita diretamente", "'Está frio aqui' (= feche a janela)"],
    ["conclusiva", "conjunção que fecha o raciocínio apresentando o resultado", "portanto, logo, assim, pois (após verbo)"],
    ["concordância", "fazer verbo/adjetivo combinar em singular/plural", "Os alunos estudam"],
    ["anafórico", "aponta para algo já dito antes no texto", "João saiu; ele voltou"],
    ["catafórico", "anuncia algo que ainda vai ser dito", "Digo isto: estude!"],
    ["metonímia", "trocar o nome pela marca ou autor pela obra", "ler Machado de Assis"],
    ["zeugma", "pular palavra já dita para não repetir", "Eu gosto de café; ela, de chá"],
    ["hiato", "duas vogais juntas em sílabas separadas", "sa-ú-de, pa-ís"],
    ["ditongo", "duas vogais juntas na mesma sílaba", "pai, caixa"],
    ["dígrafo", "duas letras com um único som", "ch, lh, nh, rr, ss"],
    // Sociologia
    ["fato social", "maneira de agir, pensar ou sentir externa ao indivíduo que exerce coerção coletiva (Durkheim)", "idioma, leis, casamento, moeda"],
    ["anomia", "enfraquecimento ou ausência de normas sociais reguladoras em momentos de crise (Durkheim)", "aumento de desregulação moral em crises econômicas"],
    ["solidariedade mecânica", "coesão baseada na semelhança e na consciência coletiva forte em sociedades tradicionais (Durkheim)", "comunidades rurais com baixa divisão do trabalho"],
    ["solidariedade orgânica", "coesão baseada na interdependência funcional gerada pela divisão do trabalho (Durkheim)", "grandes cidades com profissões especializadas"],
    ["ação social", "conduta humana dotada de sentido subjetivo orientado para outros indivíduos (Weber)", "votar, negociar ou seguir um costume pensando no outro"],
    ["tipo ideal", "construção conceitual analítica que acentua traços essenciais de um fenômeno para comparação (Weber)", "modelo teórico de burocracia ou capitalismo"],
    ["dominação racional-legal", "autoridade legitimada por leis impessoais, normas escritas e competência técnica (Weber)", "Estado moderno e concurso público"],
    ["mais-valia", "valor excedente produzido pelo trabalhador e apropriado pelo capitalista além do salário pago (Marx)", "horas extras de valor não remuneradas ao operário"],
    ["alienação", "estranhamento do trabalhador em relação ao produto, ao processo e ao sentido do próprio trabalho (Marx)", "operário que repete um gesto sem controlar o resultado"],
    ["materialismo histórico", "método que explica a história a partir das condições materiais e das relações de produção (Marx)", "analisar leis e ideias a partir da estrutura econômica"],
    ["fetichismo da mercadoria", "ocultamento das relações sociais de trabalho sob a aparência de relação entre coisas (Marx)", "ver um celular só pelo preço, ignorando quem o produziu"],
    ["habitus", "sistema de disposições duráveis internalizadas pelo indivíduo segundo sua posição social (Bourdieu)", "gostos, postura e linguagem herdados da classe social"],
    ["capital cultural", "conjunto de saberes, diplomas, hábitos linguísticos e bens culturais valorizados pela escola (Bourdieu)", "domínio da norma culta e repertório de leitura familiar"],
    ["violência simbólica", "imposição sutil de valores da classe dominante aceitos como naturais pelos dominados (Bourdieu)", "tratar o fracasso escolar desigual como 'falta de mérito'"],
    ["indústria cultural", "produção padronizada de bens culturais como mercadoria para consumo massivo e conformismo (Adorno/Horkheimer)", "entretenimento em série que reduz o senso crítico"],
    ["ação comunicativa", "interação orientada ao entendimento racional mútuo sem coerção na esfera pública (Habermas)", "debate democrático baseado em argumentos validáveis"],
    ["hegemonia", "direção moral, intelectual e cultural que obtém consenso sem depender só da força (Gramsci)", "ideias dominantes difundidas por mídia e escolas como senso comum"],
    ["biopolítica", "gestão estatal sobre a vida das populações — natalidade, saúde, longevidade e controle corporal (Foucault)", "políticas demográficas e controle sanitário estatístico"],
    ["panóptico", "dispositivo arquitetônico e simbólico de vigilância constante que induz autodisciplina (Foucault)", "câmeras ou métricas digitais que fazem o sujeito se autovigiar"],
    ["modernidade líquida", "condição contemporânea marcada por vínculos frágeis, instabilidade e fluidez constante (Bauman)", "empregos temporários e relações descartáveis"],
    ["sociedade de risco", "fase da modernidade em que perigos globais (climáticos, tecnológicos) são produzidos pela própria indústria (Ulrich Beck)", "crise climática e riscos nucleares sem fronteiras"],
    ["psicopolítica", "forma neoliberal de poder que atua sobre a psique, convertendo o sujeito em autoexplorador (Byung-Chul Han)", "trabalhador exausto que se cobra produtividade 24h por dia"],
    ["etnocentrismo", "julgar outras culturas usando a própria cultura como régua superior", "chamar costumes indígenas de 'atrasados'"],
    ["relativismo cultural", "compreender práticas e valores de cada cultura a partir de sua própria lógica interna", "analisar rituais de um povo sem hierarquizá-los"],
    ["homem cordial", "traço histórico brasileiro de confundir esfera pública e privada pela pessoalidade e afeto (Sérgio Buarque)", "usar amizades pessoais para obter favores no Estado"],
    ["racismo estrutural", "racismo enraizado nas instituições econômicas, políticas e jurídicas, além de atos individuais (Silvio Almeida)", "desigualdade histórica de renda e acesso por cor/raça"],
    ["amefricanidade", "categoria político-cultural que valoriza a experiência negra e indígena nas Américas (Lélia Gonzalez)", "reconhecer a matriz africana na língua e cultura brasileira"],
    ["epistemicídio", "apagamento ou desqualificação sistemática dos saberes de povos negros e indígenas (Sueli Carneiro)", "currículo escolar que só cita pensadores europeus"],
    ["uberização", "gestão do trabalho por plataformas e algoritmos, sem vínculo formal e transferindo riscos ao trabalhador", "entregadores avaliados por aplicativo sem direitos da CLT"],
    ["toyotismo", "modelo produtivo flexível, enxuto (just-in-time) e multifuncional, substituindo a rigidez fordista", "produção sob demanda com equipes polivalentes"],
    ["fordismo", "produção em massa com linha de montagem rígida, tarefas repetitivas e consumo padronizado", "fábrica de automóveis com esteira fixa"],
    ["taylorismo", "organização científica do trabalho que separa planejamento (gerência) de execução (operário)", "cronometragem rígida de cada movimento na fábrica"],
    ["desnaturalização", "princípio do ensino de Sociologia de mostrar que fenômenos sociais são históricos, não 'naturais'", "questionar a ideia de que a pobreza sempre existirá"],
    ["estranhamento", "olhar crítico que transforma o cotidiano familiar em objeto de investigação científica", "analisar a fila do ônibus ou o vestibular como fenômeno social"],
    ["interseccionalidade", "cruzamento de marcadores como raça, gênero e classe na produção de desigualdades específicas", "condições distintas enfrentadas por mulheres negras trabalhadoras"],
    // Didática
    ["educação bancária", "modelo tradicional em que o professor 'deposita' conteúdos prontos no aluno passivo (Paulo Freire)", "aula apenas de cópia e memorização sem diálogo"],
    ["pedagogia histórico-crítica", "concepção que articula socialização do saber sistematizado à transformação social (Saviani)", "ensino que parte da prática social e retorna a ela transformado"],
    ["zona de desenvolvimento proximal", "distância entre o que o aluno faz sozinho e o que consegue fazer com mediação (Vygotsky)", "resolver um problema difícil com ajuda do professor ou colega"],
    ["avaliação formativa", "avaliação contínua durante o processo para ajustar o ensino e apoiar a aprendizagem", "devolutivas intermediárias antes da prova final"],
    ["currículo oculto", "valores, normas e hierarquias transmitidos implicitamente na rotina escolar fora do plano oficial", "expectativas diferentes de comportamento para meninos e meninas"],
    ["interdisciplinaridade", "integração articulada entre disciplinas distintas para compreender um problema complexo", "Sociologia e Biologia analisando juntas a crise climática"],
    ["politecnia", "formação integral que une ciência, cultura e trabalho, superando o treino meramente mecânico", "Ensino Médio Integrado na Fundação Liberato"],
    ["omnilateral", "desenvolvimento pleno de todas as dimensões humanas (intelectual, técnica, ética e estética)", "educação que forma cidadão crítico e profissional completo"],
    // Legislação
    ["desenho universal", "concepção de produtos, ambientes e serviços utilizáveis por todas as pessoas sem adaptação especial (LBI)", "rampa integrada à entrada principal de uma escola"],
    ["tecnologia assistiva", "recursos, equipamentos e metodologias que ampliam autonomia de pessoas com deficiência (LBI)", "leitor de tela, linha braille, software de legenda"],
    ["dado pessoal sensível", "dado sobre origem racial, saúde, convicção religiosa, política, biometria ou vida sexual (LGPD)", "laudo médico de estudante armazenado pela escola"],
    ["encarregado", "pessoa indicada pelo controlador para atuar como canal entre titular, instituição e ANPD (LGPD)", "responsável (DPO) por responder pedidos de exclusão de dados"],
    ["gestão democrática", "princípio constitucional e da LDB de participação da comunidade escolar nas decisões da escola", "Conselho Escolar com docentes, estudantes e famílias"],
    ["ensino médio integrado", "articulação da formação geral do Ensino Médio com a habilitação técnica em matrícula única", "cursos técnicos integrados da Fundação Liberato"],
    ["medida protetiva", "ordem judicial urgente para afastar agressor e resguardar a mulher em risco (Lei Maria da Penha)", "proibição de aproximação concedida em até 48 horas"],
    ["conselho tutelar", "órgão permanente e autônomo encarregado de zelar pelo cumprimento dos direitos da criança e adolescente (ECA)", "colegiado acionado pela escola em caso de maus-tratos"],
    ["teletrabalho", "prestação de serviços fora das dependências do empregador com uso de tecnologias (CLT Art. 75-B)", "trabalho remoto previsto em contrato individual"],
    ["impessoalidade", "princípio do Art. 37 da CF/88 que proíbe favoritismo ou promoção pessoal na administração pública", "ingresso por concurso público sem indicação política"],
    ["probidade", "dever de honestidade, integridade e respeito ao patrimônio público no exercício da função", "uso transparente e correto de recursos da fundação"],
    ["fatos sociais", "maneiras de agir, pensar e sentir externas ao indivíduo que exercem coerção coletiva (Durkheim)", "idioma, leis, costumes e sistema monetário"],
    ["medidas protetivas", "ordens judiciais urgentes para afastar o agressor e proteger a mulher em situação de risco (Lei Maria da Penha)", "proibição de aproximação ou contato em até 48 horas"],
    ["dados pessoais sensíveis", "informações sobre raça, saúde, religião, opinião política, biometria ou vida sexual com proteção reforçada (LGPD)", "laudo de saúde ou autodeclaração racial do estudante"],
    ["acessibilidade", "condição de alcance e utilização com segurança e autonomia de espaços, materiais e sistemas por todos (LBI)", "rampas, piso tátil, provas ampliadas e legendas"],
    ["proteção integral", "doutrina do ECA que reconhece crianças e adolescentes como sujeitos de direitos com prioridade absoluta", "dever conjunto de família, sociedade e Estado"],
    ["igualdade racial", "conjunto de políticas públicas para eliminar discriminação étnico-racial e promover equidade de oportunidades", "cotas, SINAPIR e ensino de história afro-brasileira"],
    ["violência doméstica", "qualquer ação ou omissão baseada no gênero que cause morte, lesão ou sofrimento físico, sexual, psicológico, patrimonial ou moral", "agressão ou ameaça no âmbito familiar ou afetivo"],
    ["controlador", "pessoa natural ou jurídica responsável pelas decisões sobre o tratamento de dados pessoais (LGPD)", "a instituição de ensino que coleta matrículas"],
    ["itinerários formativos", "conjuntos de unidades curriculares que aprofundam áreas do conhecimento ou formação técnica no Ensino Médio", "itinerário de Formação Técnica e Profissional"],
    ["legalidade", "princípio do Art. 37 da CF/88 segundo o qual o agente público só pode fazer o que a lei autoriza", "exigir edital e previsão legal para nomeação"],
    ["publicidade", "dever de transparência oficial dos atos administrativos, salvo hipóteses legais de sigilo", "publicação de editais e contratos no Diário Oficial"],
    ["eficiência", "princípio constitucional que exige qualidade, presteza e bom uso dos recursos públicos", "gestão escolar focada em aprendizagem e transparência"],
    ["aviso prévio", "comunicação antecipada obrigatória antes da rescisão do contrato de trabalho sem justa causa (CLT)", "prazo mínimo de 30 dias acrescido de 3 dias por ano"],
    ["férias", "período anual de descanso remunerado após 12 meses de trabalho, fracionável em até 3 períodos (CLT)", "um período mínimo de 14 dias e os demais de ao menos 5 dias"],
    ["conselho técnico deliberativo", "órgão colegiado superior de deliberação da Fundação Liberato (Estatuto)", "colegiado que aprova o regimento e normas internas"],
    ["sinapir", "Sistema Nacional de Promoção da Igualdade Racial criado pela Lei nº 12.288/2010", "articulação entre União, Estados e Municípios"],
    ["sinaept", "Sistema Nacional de Educação Profissional e Tecnológica instituído pelo Decreto nº 12.603/2025", "rede articulada de governança e avaliação da EPT"],
    ["dualidade estrutural", "separação histórica no Brasil entre escola acadêmica para a elite e treino manual para trabalhadores", "superada pela proposta do Ensino Médio Integrado"]
  ];

  const GLOSSARY_MAP = new Map(GRAMMAR_PLAIN_GLOSSARY.map(([t, p, ex]) => [t.toLowerCase(), { term: t, plain: p, example: ex }]));

  function highlightGlossaryTerms(htmlStr) {
    const termsEscaped = GRAMMAR_PLAIN_GLOSSARY.map(([t]) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const re = new RegExp(`(?<![A-Za-zÀ-ÿ0-9_])(${termsEscaped.join("|")})(?![A-Za-zÀ-ÿ0-9_])`, "gi");
    return htmlStr.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
      if (tag) return tag;
      return text.replace(re, (match) => {
        const key = match.toLowerCase();
        return `<button type="button" class="glossary-term" data-term="${escapeHtml(key)}">${match}</button>`;
      });
    });
  }

  const PLAIN_RULE_DETECTORS = [
    {
      test: (t) => /vírgula antes de .*\be\b|conjunção aditiva .*\be\b.*sujeitos diferentes|sujeitos diferentes.*\be\b/i.test(t),
      tip: "Antes do 'e', normalmente não vai vírgula quando quem faz as duas ações é a mesma pessoa ('Maria estudou e passou'). Mas quando muda o sujeito na segunda parte ('O Estado cria a lei, e a escola aplica'), a vírgula antes do 'e' é recomendada para evitar confusão."
    },
    {
      test: (t) => /\bhaver\b.*(?:impessoal|existir)|\bfazer\b.*tempo decorrido|deve haver|pode haver|houveram|fazem.*anos/i.test(t),
      tip: "Quando 'haver' significa 'existir' (ou 'fazer' marca tempo passado), ele não tem sujeito e fica travado no singular — e puxa o verbo auxiliar junto ('Deve haver', 'Faz dez anos'). Já 'existir' é normal e vai ao plural ('Existem barreiras')."
    },
    {
      test: (t) => /partícula apassivadora|índice de indeterminação|vendem-se|precisa-se|trata-se|alugam-se/i.test(t),
      tip: "Com o 'se', faça o teste rápido: se a frase puder virar 'é/são feito(s)' ('Vendem-se casas' = casas são vendidas), o verbo vai ao plural. Se houver preposição logo depois ('Precisa-se de técnicos', 'Trata-se de leis'), o verbo fica preso no singular."
    },
    {
      test: (t) => /\banexo\b|em anexo|\bmeio\b.*(?:advérbio|invariável|cansad|preocupad|encostad)|\bbastante\b|\bquite\b|\bincluso\b|\bhaja vista\b|é proibid|é necessári|é bom|\bmenos\b|\balerta\b|\btal qual\b|mais .* possíve/i.test(t),
      tip: "Palavras-camaleão na concordância: 'meio' (= um pouco) e 'bastante' (= muito) antes de adjetivo não mudam ('meio cansada', 'bastante integradas'). Já 'anexo', 'incluso' e 'quite' combinam com o substantivo ('cópias anexas', 'estão quites'); 'em anexo' e 'menos' nunca mudam."
    },
    {
      test: (t) => /verbo\s+(?:\*|")?ser(?:\*|")?.*predicativo|hoje é dia|são horas/i.test(t),
      tip: "Com o verbo 'ser' entre um sujeito-coisa no singular e um complemento no plural ('O problema são os custos'), o verbo normalmente acompanha o plural. Em datas, a palavra 'dia' puxa o singular ('Hoje é dia 15'); sem 'dia', vai ao plural ('Hoje são 15')."
    },
    {
      test: (t) => /expressões? partitivas?|a maioria d|grande parte d|porcentagem|percentual|mais de um|um e outro|nem um nem outro/i.test(t),
      tip: "Com 'a maioria dos alunos' ou 'grande parte das escolas', o verbo aceita singular (combinando com 'maioria') ou plural (combinando com 'alunos'). Com 'mais de um', fica no singular — salvo quando há ação mútua ('Mais de um aluno se abraçaram')."
    },
    {
      test: (t) => /sujeito composto.*posposto|adjetivo.*posposto|sujeito composto/i.test(t),
      tip: "Quando há dois núcleos no sujeito (ou um adjetivo depois de dois substantivos), a concordância pode ir para o plural geral ou, quando vem depois/posposto, combinar apenas com o termo mais próximo."
    },
    {
      test: (t) => /\bcujo\b|\bcuja\b|\bcujos\b|\bcujas\b/i.test(t),
      tip: "'Cujo/cuja' indica posse e combina com a palavra que vem DEPOIS dele ('cujos princípios'). Regra de ouro: NUNCA coloque 'o/a/os/as' depois de 'cujo' (errado: 'cuja a obra'), e se o verbo da frase pedir preposição, ela vai ANTES ('a cujas conclusões aderiu')."
    },
    {
      test: (t) => /\bonde\b|\baonde\b/i.test(t) && /lugar físico|espaço físico|estático|movimento|em que|no qual/i.test(t),
      tip: "'Onde' só vale para lugar físico real (um prédio, cidade, laboratório). Para época, lei, reunião ou situação, troque por 'em que' ou 'no qual'. Use 'aonde' apenas com verbos de movimento que pedem 'a' (ir, chegar, dirigir-se)."
    },
    {
      test: (t) => /à qual|às quais|ao qual|crase antes de .*qual|àquele|àquela|àquilo/i.test(t),
      tip: "Para saber se 'a qual' ou 'aquele(a)' leva crase, olhe o verbo ou nome que manda neles: se pede a preposição 'a' ('obedecer a', 'submeter-se a', 'referir-se a'), há crase ('à qual', 'àquele'). Se for sujeito ou objeto direto ('analisar', 'consultar'), não há crase."
    },
    {
      test: (t) => /crase.*(?:proibid|vedad|não ocorre|antes de verbo|palavra masculina|plural|pronome)|\bperante\b.*crase|entre .* e/i.test(t),
      tip: "Crase proibida na hora: nunca use acento grave antes de verbo ('a partir'), palavra masculina ('a prazo'), palavra no plural depois de 'a' no singular ('a pessoas'), após preposições ('perante as', 'contra as') ou entre palavras repetidas ('face a face')."
    },
    {
      test: (t) => /crase.*facultativ|possessivo feminino|nome próprio feminino|até a|até à/i.test(t),
      tip: "A crase é opcional (facultativa) em apenas 3 casos clássicos: antes de nome próprio feminino ('a/à Maria'), antes de possessivo feminino no singular ('a/à minha escola') e depois da preposição 'até' ('até a/à porta')."
    },
    {
      test: (t) => /topônimo|volto de|volta de|brasília|curitiba|porto alegre|casa.*determinante|terra.*chão firme|horas exatas|à distância/i.test(t),
      tip: "Cidades: faça o teste 'vou a, volto da = crase há; vou a, volto de = crase pra quê?' ('volto de Brasília' → sem crase). Já 'casa' (próprio lar) e 'terra' (chão firme) só levam crase quando vêm especificadas ('à casa dos pais')."
    },
    {
      test: (t) => /crase|acento grave/i.test(t),
      tip: "Truque prático da crase: troque a palavra feminina por uma masculina parecida ('escola' → 'colégio'). Se aparecer 'AO' ('vou ao colégio'), tem crase ('vou à escola'). Se ficar só 'A' ou 'O', não tem crase."
    },
    {
      test: (t) => /próclise|ênclise|mesóclise|fator de atração|pronome.*átono|inicia.*período com pronome|particípio.*ênclise/i.test(t),
      tip: "Onde colocar 'se/me/lhe': 1) Nunca comece frase com pronome átono ('Trata-se', não 'Se trata'); 2) Palavras negativas ('não', 'nunca', 'ninguém'), 'que' e conjunções ('embora', 'quando') puxam o pronome para ANTES do verbo; 3) Nunca grude pronome no particípio ('tinha comprometido-se' é erro)."
    },
    {
      test: (t) => /separando.*sujeito.*verbo|separa.*sujeito|entre o sujeito|entre o verbo.*objeto|verbo.*complemento/i.test(t),
      tip: "Regra nº 1 da vírgula: NUNCA separe quem faz a ação (sujeito) do verbo, nem o verbo do seu complemento direto — mesmo que o sujeito seja bem comprido."
    },
    {
      test: (t) => /adjetiva explicativa|adjetiva restritiva|restritiva.*explicativa/i.test(t),
      tip: "Oração com 'que': SEM vírgulas, ela restringe só uma parte do grupo ('Os alunos que estudaram passaram'). COM vírgulas, ela comenta sobre o todo ou sobre alguém único ('Karl Marx, que investigou..., analisou...'). Nunca coloque só uma das duas vírgulas."
    },
    {
      test: (t) => /adjunto adverbial.*deslocado|adjuntos? adverbiais? longos?|intercalado/i.test(t),
      tip: "Quando um bloco longo de tempo, lugar ou modo sai do fim da frase e vai para o início (ou entra no meio), ele precisa ficar separado por vírgula — e se estiver no meio, exige vírgula abrindo e vírgula fechando."
    },
    {
      test: (t) => /\bpois\b.*(?:conclusiv|pospost|antepost|explicativ)/i.test(t),
      tip: "'Pois' muda de sentido pela posição: ANTES do verbo, explica o motivo (= porque). DEPOIS do verbo e entre vírgulas ('cumpre ao Estado, pois, agir'), conclui a ideia (= portanto)."
    },
    {
      test: (t) => /\bconquanto\b|\bmalgrado\b|\bposto que\b|\bembora\b|concessiv/i.test(t),
      tip: "Palavras como 'embora', 'conquanto', 'malgrado' e 'posto que' significam 'mesmo que' (concessão): reconhecem um obstáculo que não impede o fato principal e sempre pedem o verbo no subjuntivo ('embora avance')."
    },
    {
      test: (t) => /\bporquanto\b|\bvisto que\b|\bjá que\b|na medida em que|causal|causa/i.test(t) && /conjunç|locuç|relação/i.test(t),
      tip: "'Porquanto', 'visto que', 'já que' e 'na medida em que' introduzem a CAUSA (motivo). Cuidado com a pegadinha clássica: 'na medida em que' = causa; 'à medida que' = proporção."
    },
    {
      test: (t) => /à medida que|quanto mais.*tanto mais|proporç|proporcional/i.test(t),
      tip: "'À medida que' (com crase) e 'quanto mais... tanto mais...' indicam PROPORÇÃO — duas coisas crescendo ou diminuindo juntas no mesmo ritmo."
    },
    {
      test: (t) => /a fim de que|para que|de modo que.*subjuntivo|finalidade|consecutiv/i.test(t),
      tip: "'A fim de que' e 'para que' indicam FINALIDADE (objetivo). Já 'de modo/forma/maneira que' indica FINALIDADE com subjuntivo ('para que realizem') e CONSEQUÊNCIA com indicativo ('por isso realizaram')."
    },
    {
      test: (t) => /adversativ|\bcontudo\b|\bentretanto\b|\btodavia\b|\bporém\b|conclusiv|\blogo\b|\bportanto\b/i.test(t) && /conjunç|oração|relação|substitu/i.test(t),
      tip: "Não confunda os dois times: 'mas, porém, contudo, todavia, entretanto' viram a direção da frase (OPOSIÇÃO); 'portanto, logo, assim, por conseguinte' fecham o raciocínio (CONCLUSÃO)."
    },
    {
      test: (t) => /lembrar-se|esquecer-se|assistir|visar|aspirar|obedecer|preferir|recorrer|aderir|implicar|regência/i.test(t),
      tip: "Regência é saber qual preposição o verbo ou nome exige: 'assistir' (ver), 'obedecer', 'aspirar' (almejar), 'recorrer' e 'aderir' pedem 'a'. Em 'lembrar/esquecer', se tiver 'se/me' usa 'de' ('lembrou-se de'); sem 'se/me', vai direto ('lembrou a obra')."
    },
    {
      test: (t) => /voz passiva|voz ativa|voz reflexiva|recíproca|transposição|agente da passiva/i.test(t),
      tip: "Na troca entre voz ativa e passiva, o tempo do verbo NUNCA muda (passado continua passado: 'aplicou' → 'foi aplicada'). Se a ação for mútua ('cumprimentaram-se' = um ao outro), é voz reflexiva recíproca."
    },
    {
      test: (t) => /futuro do subjuntivo|\bintervier\b|\bvir\b.*ver|\bpuser\b|\bmantiver\b|\bpropuser\b|\brevir\b|correlação verbal/i.test(t),
      tip: "No futuro do subjuntivo ('quando/se...'), os verbos derivados seguem o verbo-mãe: de 'ver' vem 'vir' ('se você vir'); de 'vir' vem 'vier' ('quando intervier'); de 'pôr' vem 'puser' ('quando propuser'); de 'ter' vem 'tiver' ('se mantiver')."
    },
    {
      test: (t) => /porquê|por que|por quê|porque/i.test(t) && /substantivo|motivo|pergunta|explicaç/i.test(t),
      tip: "Resumo rápido dos 4 porquês: 'porque' (junto, sem acento) = resposta/explicação; 'por que' (separado) = pergunta ou 'pelo qual'; 'por quê' (com acento) = fim de frase; 'o porquê' (junto com acento) = substantivo ('o motivo')."
    },
    {
      test: (t) => /parônim|homônim|cessão|sessão|seção|censo|senso|acento|assento|tráfico|tráfego|despercebido|desapercebido|infringir|infligir|acerca de|a fim de|afins/i.test(t),
      tip: "Palavras parecidas com sentidos bem diferentes: 'cessão' (ceder) ≠ 'sessão' (reunião); 'censo' (pesquisa) ≠ 'senso' (juízo); 'tráfico' (ilícito) ≠ 'tráfego' (trânsito); 'infringir' (quebrar regra) ≠ 'infligir' (aplicar pena); 'despercebido' (não notado) ≠ 'desapercebido' (desprevenido)."
    },
    {
      test: (t) => /regra do hiato|proparoxíton|paroxíton|oxíton|acento diferencial|acentuad/i.test(t),
      tip: "Acentuação sem decorar tudo: 1) Toda proparoxítona leva acento ('público'); 2) No hiato, 'i' e 'u' tônicos sozinhos (ou com 's') levam acento ('saúde', 'país'), exceto antes de 'nh' ('rainha'); 3) Paroxítonas em ditongo levam acento ('história', 'município')."
    },
    {
      test: (t) => /hífen|novo acordo|vogais iguais|consoante diferente|eletromecânica|auto-organização/i.test(t),
      tip: "Regra prática do hífen: os iguais se separam ('auto-organização', 'anti-inflamatório') e os diferentes se juntam ('eletromecânica', 'infraestrutura'). Se a segunda palavra começa com 'r' ou 's' após vogal, dobra a letra ('antirracismo')."
    },
    {
      test: (t) => /aglutinação|justaposição|parassintétic|prefixal|sufixal|formação de palavras|derivação/i.test(t),
      tip: "Na composição, 'justaposição' junta peças sem perder letras ('bem-estar'); 'aglutinação' funde e altera som/letras ('plano + alto = planalto'). Na derivação 'parassintética', prefixo e sufixo entram juntos — se tirar um deles, a palavra não existe."
    },
    {
      test: (t) => /ditongo|tritongo|hiato|encontros? vocálicos?/i.test(t),
      tip: "Encontros de vogais na separação de sílabas: ficam juntas na mesma sílaba = ditongo (2 sons: 'di-rei-to') ou tritongo (3 sons: 'i-guais'); separam-se em sílabas diferentes = hiato ('sa-ú-de')."
    },
    {
      test: (t) => /pressuposto|subentendido|infer[êe]ncia|paradoxo|ironia|metáfora|antítese|eufemismo/i.test(t),
      tip: "Pressuposto é uma informação que já está embutida na frase pela própria palavra usada (dizer 'ultrapassar a transmissão vertical' pressupõe que ela ainda existe). Subentendido é uma insinuação que depende do contexto."
    },
    {
      test: (t) => /anáfora|catáfora|anafóric|catafóric|retoma|elipse|\bisto\b.*\bisso\b/i.test(t),
      tip: "Referência no texto: 'esse/essa/isso' olha para TRÁS (retoma o que já foi dito — anáfora); 'este/esta/isto' aponta para a FRENTE (anuncia o que ainda vai ser dito — catáfora)."
    },
    {
      test: (t) => /travessões|travessão|intercala[çc][ãa]o|enumeração exemplificativa/i.test(t),
      tip: "Travessões duplos funcionam como um par de parênteses elegantes: isolam uma explicação ou lista de exemplos no meio da frase sem quebrar a ligação entre o começo e o fim do período."
    },
    {
      test: (t) => /coloquialidade|gerundismo|norma-padrão formal|para mim .*verbo|para eu/i.test(t),
      tip: "Na norma-padrão de prova, evite marcas da fala informal ('a gente', 'baita', 'onde que'), gerundismo ('vai estar fazendo') e 'para mim' antes de verbo no infinitivo — quem faz a ação do verbo é 'eu' ('para eu analisar')."
    }
  ];

  const LESSON_PLAIN_GUIDES = {
    pt_01_interpretacao: "Foque no que o texto realmente defende como ideia central — descarte alternativas que exageram ('sempre', 'nunca') ou inventam dados fora do texto.",
    pt_02_coesao_implicitos: "Observe como uma frase se conecta à anterior por conectivos e pronomes: eles mostram se o autor está somando, opondo, explicando ou concluindo.",
    pt_03_lexico: "Atenção ao sentido exato da palavra no contexto da frase: palavras parecidas na escrita podem ter significados opostos ou usos bem específicos.",
    pt_04_ortografia: "Verifique a sílaba tônica (oxítona, paroxítona, proparoxítona), a regra do hiato e se o hífen segue a lógica de letras iguais (separa) vs. diferentes (junta).",
    pt_05_classes_pronomes: "Olhe o papel que a palavra cumpre na frase: se acompanha verbo/adjetivo é advérbio (invariável); se acompanha substantivo é adjetivo/pronome (varia).",
    pt_06_vozes: "Na passagem da voz ativa para a passiva, o objeto vira sujeito e o tempo verbal continua exatamente o mesmo.",
    pt_07_concordancia: "Identifique quem realmente manda no verbo (ou no adjetivo), pulando explicações intercaladas — e lembre que 'haver' (= existir) e 'fazer' (tempo) ficam no singular.",
    pt_08_regencia_crase: "Regência é a preposição exigida pelo verbo/nome; crase acontece quando essa preposição 'a' encontra o artigo feminino 'a(s)' (teste trocando por masculino → 'ao').",
    pt_09_pontuacao: "A vírgula organiza pausas lógicas (listas, explicações no meio, tempo/lugar no início), mas nunca separa sujeito de verbo nem verbo de complemento.",
    pt_10_conjuncoes_relativos: "Traduza a conjunção para uma palavra simples do dia a dia ('embora' = mesmo que; 'portanto' = então; 'porquanto' = porque) para enxergar a relação lógica.",
    pt_11_interpretacao_p2: "Diferencie o que o texto afirma diretamente do que se pode inferir com segurança — fuja de extrapolações e reduções indevidas.",
    pt_12_coesao_p2: "Conectivos no início do período ('Sob essa perspectiva', 'Diante desse cenário', 'De modo convergente') amarram o parágrafo ao argumento imediatamente anterior.",
    pt_13_lexico_p2: "Em textos jurídicos e sociais, cheque parônimos/homônimos e a precisão do vocábulo conforme o sentido exigido pela frase.",
    pt_14_ortografia_p2: "No Novo Acordo Ortográfico, confira acentuação pela posição da tônica/hiato e a regra do hífen (vogais iguais separam; diferentes juntam).",
    pt_15_pronomes_p2: "Analise a função sintática do pronome na frase (quem pratica a ação, quem recebe ou a que termo anterior ele se refere).",
    pt_16_vozes_p2: "Em períodos longos, isole primeiro o verbo principal e seu sujeito real antes de classificar a voz verbal ou fazer a transposição.",
    pt_17_concordancia_p2: "Cheque se o caso segue a regra geral (sujeito-verbo) ou uma exceção de prova (verbo impessoal, partícula 'se', expressão partitiva ou concordância nominal especial).",
    pt_18_crase_p2: "Verifique primeiro se o termo regente exige a preposição 'a' e depois se o termo seguinte aceita artigo feminino — sem esses dois juntos, não existe crase.",
    pt_19_pontuacao_p2: "Observe se a pontuação isola termos deslocados/intercalados corretamente sem quebrar a ordem direta entre sujeito, verbo e complemento.",
    pt_20_conjuncoes_p2: "Compare o sentido lógico da conjunção (causa, concessão, oposição, finalidade, consequência ou conclusão) e o modo verbal que ela exige (indicativo vs. subjuntivo).",
    pt_21_verbos_modos: "Observe o modo verbal (certeza = indicativo; hipótese/condição = subjuntivo) e a conjugação dos irregulares derivados de ver, vir, pôr e ter.",
    pt_22_concordancia_verbal_geral: "Encontre o núcleo do sujeito (pulando explicações entre vírgulas) e confira se há sujeito composto, coletivo ou expressão partitiva.",
    pt_23_concordancia_impessoais_se: "Verbos impessoais ('haver' = existir, 'fazer' = tempo) ficam no singular e travam o auxiliar; com 'se', veja se dá para passar para a passiva ('são feitos' → plural).",
    pt_24_concordancia_nominal: "Verifique se a palavra está atuando como adjetivo (varia com o substantivo: 'anexas', 'quites') ou como advérbio (invariável: 'meio cansada', 'bastante integradas').",
    pt_25_regencia_verbal: "Confira a preposição exata pedida pelo verbo ou nome — especialmente quando ela precisa migrar para antes de um pronome relativo ('a que', 'de que', 'com que').",
    pt_26_crase_obrigatoria_proibida: "Teste trocando por palavra masculina ('ao' = crase) e elimine logo os casos proibidos (antes de verbo, masculino, plural com 'a' singular ou após preposição).",
    pt_27_crase_especiais: "Nos casos especiais, lembre os atalhos: cidades ('volto da' = crase), 'casa/terra' (só com determinante), horas exatas (com crase) e paralelismo ('de... a...' sem artigo).",
    pt_28_coesao_referencial: "Cheque exatamente qual palavra ou frase anterior o pronome retoma (anáfora) ou anuncia (catáfora) — 'o que' costuma retomar a oração inteira anterior.",
    pt_29_pronomes_relativos: "Verifique três coisas: 'onde' só para lugar físico; 'cujo' nunca aceita artigo depois; e toda preposição pedida pelo verbo deve ir antes do relativo.",
    pt_30_pontuacao_virgula_sintaxe: "Vírgula obrigatória em aposto, vocativo e adjunto adverbial longo deslocado; vírgula proibida entre sujeito e verbo ou entre verbo e objeto.",
    pt_31_pontuacao_oracoes: "Diferencie orações adjetivas restritivas (sem vírgula) de explicativas (com duas vírgulas) e verifique o ponto e vírgula ou vírgula antes de conjunções.",
    pt_32_implicitos_figuras: "Pressuposto vem garantido pelas próprias palavras da frase; subentendido é sugerido pelo contexto; figuras de linguagem jogam com contraste, ironia ou sentido figurado.",
    pt_33_particula_se_vozes: "Teste a troca pela passiva analítica ('é/são feito'): se fizer sentido, o 'se' é apassivador; se houver preposição ou verbo intransitivo, é índice de indeterminação.",
    pt_34_colocacao_pronominal: "Palavras negativas, advérbios, relativos e conjunções subordinativas atraem o pronome para antes do verbo (próclise); nunca inicie frase com pronome átono."
  };

  function getPlainRuleForQuestion(raw, explanation) {
    if (!raw) return "";
    const combined = `${raw.prompt || ""} ${explanation || ""}`;
    for (const detector of PLAIN_RULE_DETECTORS) {
      if (detector.test(combined)) return detector.tip;
    }
    return LESSON_PLAIN_GUIDES[raw.lessonId] || SKILL_DEEP_GUIDES[raw.skillTag]?.rule || "";
  }

  function buildPlainPortugueseBox(raw, explanation) {
    if (!raw || raw.subject !== "portugues") return "";
    const plainRule = getPlainRuleForQuestion(raw, explanation);
    if (!plainRule) return "";
    return `
      <div class="plain-tip-box">
        <strong>💬 Em português simples (sem jargão):</strong>
        <p style="margin:0.35rem 0 0;">${escapeHtml(plainRule)}</p>
      </div>
    `;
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
    qst.lastSeenAt = Date.now();
    if (!Array.isArray(state.recentHistory)) state.recentHistory = [];
    state.recentHistory = state.recentHistory.filter((id) => id !== raw.id);
    state.recentHistory.push(raw.id);
    if (state.recentHistory.length > RECENT_HISTORY_LIMIT) state.recentHistory.shift();
    if (!state.recentAreaResults) state.recentAreaResults = { portugues: [], legislacao: [], especificas: [] };
    if (Array.isArray(state.recentAreaResults[raw.subject])) {
      state.recentAreaResults[raw.subject].push(isCorrect ? 1 : 0);
      if (state.recentAreaResults[raw.subject].length > 40) state.recentAreaResults[raw.subject].shift();
    }
    state.totalAnswered += 1;
    session.answeredCount += 1;
    if (session.subjectServed && session.subjectServed[raw.subject] !== undefined) {
      session.subjectServed[raw.subject] += 1;
    }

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
      const origWrongId = session.reviewOriginMap?.[raw.id];
      if (origWrongId && state.qStats[origWrongId]?.needsReview) {
        state.qStats[origWrongId].needsReview = false;
        state.dailyChallenges.reviewClearedToday += 1;
      }

      state.totalCorrect += 1;
      session.correctCount += 1;
      if (session.subjectCorrect[raw.subject] !== undefined) {
        session.subjectCorrect[raw.subject] += 1;
      }
      session.combo += 1;
      if (session.combo > state.dailyChallenges.bestComboToday) {
        state.dailyChallenges.bestComboToday = session.combo;
      }

      if (session.mode === "flow_rush") {
        const bonusSec = session.combo >= 3 ? 10 : 8;
        session.timeLeftSec += bonusSec;
        const mult = Math.min(4, 1 + Math.floor(session.combo / 3));
        const pts = Math.round((25 + session.flowStreakSec * 1.5) * mult);
        session.flowPoints += pts;
        updateTimerDisplay();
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
      btnDeepExplain.hidden = false;
      btnDeepExplain.textContent = "🔍 Aprofundar explicação";
      btnNextQuestion.textContent = "Continuar (Enter)";
    } else {
      qst.wrong += 1;
      qst.streak = 0;
      // Em modos de revisao, evita empilhar nova pendencia se a questao original do mesmo tema ja esta pendente
      const origReviewId = session.reviewOriginMap?.[raw.id];
      if (!(origReviewId && state.qStats[origReviewId]?.needsReview)) {
        qst.needsReview = true;
      }

      session.combo = 0;
      session.lastWasWrong = true;
      if (session.hearts !== Infinity) session.hearts -= 1;

      if (session.mode === "flow_rush") {
        session.timeLeftSec = Math.max(0, session.timeLeftSec - 7);
        session.flowStreakSec = 0;
        updateTimerDisplay();
      }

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
        lessonId: raw.lessonId || null,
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
    if (raw.lawFootnote && qLawFootnote.hidden) {
      qLawFootnote.innerHTML = `📌 <strong>Referência Legal:</strong> ${escapeHtml(raw.lawFootnote)}`;
      qLawFootnote.hidden = false;
    }
    evaluateChallenges();
    updateStreakOnActivity();
    saveState();
    saveActiveSession();

    renderHearts();
    const chosenWrongReason = !isCorrect ? (session.currentRendered.wrongReasons?.[chosenIdx] || "") : "";
    const wrongReasonHtml = chosenWrongReason
      ? `<div class="wrong-reason-box"><strong>❌ Por que a alternativa ${LETTERS[chosenIdx]} está incorreta:</strong><p style="margin:0.35rem 0 0;">${highlightGlossaryTerms(formatInlineMarkdown(chosenWrongReason))}</p></div>`
      : "";
    const techHtml = highlightGlossaryTerms(formatInlineMarkdown(explanation));
    const hasGlossaryBtn = techHtml.includes('class="glossary-term"') || wrongReasonHtml.includes('class="glossary-term"');
    const hintHtml = hasGlossaryBtn ? `<span class="glossary-hint">💡 Toque em qualquer termo sublinhado para ver o significado na hora.</span>` : "";
    if (raw.subject === "portugues") {
      const plainHtml = buildPlainPortugueseBox(raw, explanation);
      feedbackExplanation.innerHTML = `${wrongReasonHtml}${plainHtml}<div class="tech-exp-wrap">${techHtml}${hintHtml}</div><div id="glossary-popover" class="glossary-popover" hidden></div>`;
    } else {
      feedbackExplanation.innerHTML = `${wrongReasonHtml}<div class="tech-exp-wrap">${techHtml}${hintHtml}</div><div id="glossary-popover" class="glossary-popover" hidden></div>`;
    }
    if (btnOpenRelatedLesson) {
      const relatedLesson = resolveLessonForQuestion(raw);
      btnOpenRelatedLesson.hidden = !relatedLesson;
      btnOpenRelatedLesson.onclick = () => {
        if (relatedLesson) openReader(relatedLesson, false, "lesson");
      };
    }
    feedbackBanner.hidden = false;
    btnNextQuestion.focus();
  }

  function finishLesson() {
    clearActiveSession();
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }

    const elapsedSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const acc = session.answeredCount
      ? Math.round((session.correctCount / session.answeredCount) * 100)
      : 0;

    if (session.mode === "flow_rush") {
      summaryEmoji.textContent = "🌊";
      summaryHeading.textContent = `Corrida em Flow: ${session.flowPoints} pts!`;
      summarySubtitle.textContent = `Você acertou ${session.correctCount} questões e manteve ${session.maxFlowStreakSec}s seguidos em Flow.`;
      if (session.flowPoints > state.arenaRecords.bestFlowScore) state.arenaRecords.bestFlowScore = session.flowPoints;
      if (session.maxFlowStreakSec > state.arenaRecords.bestFlowSec) state.arenaRecords.bestFlowSec = session.maxFlowStreakSec;
      if (session.flowPoints >= 500) unlockMedal("m_flow_500");
    } else if (session.mode === "sudden_death") {
      summaryEmoji.textContent = "💀";
      summaryHeading.textContent = `Morte Súbita: ${session.correctCount} acertos!`;
      summarySubtitle.textContent = "Sequência encerrada no primeiro erro.";
      if (session.correctCount > state.arenaRecords.bestSuddenDeath) state.arenaRecords.bestSuddenDeath = session.correctCount;
      if (session.correctCount >= 10) unlockMedal("m_sudden_10");
    } else if (session.mode === "sprint_15") {
      summaryEmoji.textContent = "⚡";
      summaryHeading.textContent = "Sprint Concluído!";
      summarySubtitle.textContent = `${session.correctCount} de ${session.answeredCount} acertos (${acc}%).`;
      if (acc > state.arenaRecords.bestSprintAcc) state.arenaRecords.bestSprintAcc = acc;
    } else if (session.mode === "simulado_oficial") {
      const sc = session.subjectCorrect;
      const pts = Number((sc.portugues * 1 + sc.legislacao * 1 + sc.especificas * 1.75).toFixed(2));
      const passed = sc.portugues >= 5 && sc.legislacao >= 5 && sc.especificas >= 20 && pts >= 45;
      summaryEmoji.textContent = passed ? "🏆" : "📋";
      summaryHeading.textContent = passed ? `Aprovado no Simulado: ${pts}/90 pts!` : `Simulado 60q: ${pts}/90 pts`;
      summarySubtitle.textContent = `PT: ${sc.portugues}/10 (mín 5) • LEG: ${sc.legislacao}/10 (mín 5) • ESP: ${sc.especificas}/40 (mín 20)`;
      if (pts > state.arenaRecords.bestOfficialScore) state.arenaRecords.bestOfficialScore = pts;
      if (passed) unlockMedal("m_official_pass");
    } else if (session.mode === "caca_erros" && acc >= 80 && session.answeredCount > 0) {
      state.xp += 150;
      session.xpEarned += 150;
      summaryEmoji.textContent = "🎯";
      summaryHeading.textContent = "Caça-Erros Concluído! +150 XP Bônus";
      summarySubtitle.textContent = `Precisão de ${acc}% na revisão de erros.`;
    } else if (session.hearts <= 0) {
      summaryEmoji.textContent = "💪";
      summaryHeading.textContent = "Sem vidas restantes!";
      summarySubtitle.textContent = "Cada erro foi salvo na Revisão de Erros para você dominar o conteúdo.";
    } else {
      summaryEmoji.textContent = acc >= 80 ? "🏆" : "🎉";
      summaryHeading.textContent = acc >= 80 ? "Excelente desempenho!" : "Lição concluída!";
      summarySubtitle.textContent = `Você concluiu ${session.answeredCount} questões no modo ${session.mode}.`;
    }

    unlockMedal("m_first");
    if (Object.keys(state.completedLessons).length >= 10) unlockMedal("m_lessons_10");
    if (state.xp >= 1000) unlockMedal("m_xp_1000");
    saveState();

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
  document.getElementById("btn-open-arena").addEventListener("click", () => {
    renderArena();
    showView("arena");
  });
  document.getElementById("btn-arena-back").addEventListener("click", () => {
    renderHudAndHome();
    showView("home");
  });
  document.querySelectorAll("[data-challenge]").forEach((btn) => {
    btn.addEventListener("click", () => startLesson(btn.dataset.challenge));
  });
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
  const navHome = document.getElementById("nav-home");
  const navAcademy = document.getElementById("nav-academy");
  const navArena = document.getElementById("nav-arena");
  if (navHome) navHome.addEventListener("click", () => { renderHudAndHome(); showView("home"); });
  if (navAcademy) navAcademy.addEventListener("click", () => { renderAcademy(currentAcademyFilter); showView("academy"); });
  if (navArena) navArena.addEventListener("click", () => { renderArena(); showView("arena"); });

  document.getElementById("btn-reader-back").addEventListener("click", () => {
    if (readerState.returnView === "lesson" && session) {
      showView("lesson");
    } else {
      renderAcademy(currentAcademyFilter);
      showView("academy");
    }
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
    if (!readerState.lesson) return;
    state.completedLessons[readerState.lesson.id] = true;
    if (state.readerBookmarks) state.readerBookmarks[readerState.lesson.id] = 0;
    saveState();
    if (readerState.pendingPkg) {
      const pkg = readerState.pendingPkg;
      const pool = getLessonQuestions(readerState.lesson);
      startLesson("study_pkg", pool.length >= pkg.count ? pool : null, readerState.lesson, pkg.count, pkg.sec);
    } else {
      startLessonQuiz(readerState.lesson, 10);
    }
  });

  if (btnReaderStartQuiz5) {
    btnReaderStartQuiz5.addEventListener("click", () => {
      if (!readerState.lesson) return;
      state.completedLessons[readerState.lesson.id] = true;
      if (state.readerBookmarks) state.readerBookmarks[readerState.lesson.id] = 0;
      saveState();
      startLessonQuiz(readerState.lesson, 5);
    });
  }

  const btnStartQuick5 = document.getElementById("btn-start-quick5");
  if (btnStartQuick5) {
    btnStartQuick5.addEventListener("click", () => startLesson("quick_5", null, null, 5));
  }

  document.querySelectorAll("[data-pkg-min]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mins = Number(btn.dataset.pkgMin) || 15;
      launchTimePackage(mins);
    });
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
    clearActiveSession();
    if (timerInterval) clearInterval(timerInterval);
    session = null;
    renderHudAndHome();
    showView("home");
  });

  if (btnResumeSession) btnResumeSession.addEventListener("click", resumeSavedSession);
  if (btnDiscardSession) {
    btnDiscardSession.addEventListener("click", () => {
      clearActiveSession();
      renderResumeBanner();
    });
  }
  window.addEventListener("pagehide", saveActiveSession);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveActiveSession();
  });

  btnDeepExplain.addEventListener("click", () => {
    if (!session?.currentRendered) return;
    const raw = session.currentRendered.raw;
    const mappedExp = session.currentRendered.explanation || raw.explanation || "";
    const linkedLesson = resolveLessonForQuestion(raw);
    const extras = linkedLesson ? LESSON_EXTRAS[linkedLesson.id] : null;
    const skillGuide = SKILL_DEEP_GUIDES[raw.skillTag] || null;
    const isPt = raw.subject === "portugues";

    if (deepExplanationBox.hidden) {
      const parts = [];
      const plainRule = isPt ? getPlainRuleForQuestion(raw, mappedExp) : "";

      if (isPt) {
        if (extras?.altStrategy) {
          parts.push(`<p><strong>🔄 Explicando de outro jeito:</strong> ${highlightGlossaryTerms(formatInlineMarkdown(extras.altStrategy))}</p>`);
        } else if (skillGuide?.example) {
          parts.push(`<p><strong>✅ Exemplo prático diferente:</strong> ${escapeHtml(skillGuide.example)}</p>`);
        }
        if (extras?.analogies) {
          parts.push(`<p><strong>💡 Analogia e exemplo do dia a dia:</strong> ${highlightGlossaryTerms(formatInlineMarkdown(extras.analogies))}</p>`);
        }
        if (skillGuide?.trap) {
          parts.push(`<p><strong>⚠️ Pegadinha clássica da banca:</strong> ${escapeHtml(skillGuide.trap)}</p>`);
        }
      }

      if (linkedLesson) {
        const DEEP_STOP = new Set(["para","como","pela","pelo","sobre","entre","mais","menos","pode","seja","sido","esse","essa","este","esta","isso","isto","qual","quais","seus","suas","tambem","ainda","apenas","forma","modo","assim","porque","quando","onde","tudo","todos","todas","outro","outra","muito","sempre","nunca","segundo","conforme","acerca","quanto","correta","incorreta","alternativa","assinale","afirmativa","enunciado","questao","texto","acima","abaixo","indique","marque","correto","incorreto","aponta","afirma","define","analise","respeito","relacao"]);
        const qTokens = new Set(
          `${raw.prompt} ${mappedExp}`
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9\s]/g, " ")
            .split(/\s+/)
            .filter((w) => w.length >= 4 && !DEEP_STOP.has(w))
        );
        const cards = linkedLesson.cards || [];
        let firstCard = cards[0];
        let bestHits = -1;
        for (const c of cards) {
          const cText = `${c.heading} ${c.body}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          let hits = 0;
          for (const w of qTokens) if (cText.includes(w)) hits++;
          if (hits > bestHits) { bestHits = hits; firstCard = c; }
        }
        parts.push(`<p><strong>📖 ${escapeHtml(linkedLesson.title)}</strong></p>`);
        if (firstCard) {
          const bodyHtml = highlightGlossaryTerms(formatInlineMarkdown(firstCard.body));
          parts.push(`<p><strong>${escapeHtml(firstCard.heading)}:</strong> ${bodyHtml}</p>`);
        }
        if (!isPt && extras?.analogies) {
          parts.push(`<p><strong>💡 Analogia / Exemplo:</strong> ${formatInlineMarkdown(extras.analogies)}</p>`);
        }
        if (!isPt && extras?.more) {
          parts.push(`<p><strong>🔎 Saiba mais:</strong> ${formatInlineMarkdown(extras.more)}</p>`);
        }
        if (raw.lawFootnote) {
          parts.push(`<p><strong>📌 Base legal:</strong> ${escapeHtml(raw.lawFootnote)}</p>`);
        }
        if (isPt) {
          parts.push(`<p class="muted" style="font-size:0.83rem;margin-top:0.4rem;">💡 Dica: toque em qualquer termo gramatical sublinhado acima para ver a tradução simples.</p>`);
        }
      } else if (!parts.length) {
        const guide = skillGuide || {
          title: `Aprofundamento — ${raw.module}`,
          rule: "Releia o enunciado identificando a palavra-chave central e compare com a alternativa correta.",
          example: mappedExp,
          trap: "A banca Legalle costuma inverter termos ou trocar exceções."
        };
        parts.push(`<p><strong>📘 ${escapeHtml(guide.title)}</strong></p>`);
        parts.push(`<p><strong>Regra prática:</strong> ${escapeHtml(guide.rule)}</p>`);
        parts.push(`<p><strong>Exemplo:</strong> ${escapeHtml(guide.example)}</p>`);
        parts.push(`<p><strong>Pegadinha da banca:</strong> ${escapeHtml(guide.trap)}</p>`);
      }

      deepExplanationBox.innerHTML = parts.join("");
      deepExplanationBox.hidden = false;
      btnDeepExplain.textContent = "🔼 Ocultar aprofundamento";
    } else {
      deepExplanationBox.hidden = true;
      btnDeepExplain.textContent = "🔍 Aprofundar explicação";
    }
  });

  deepExplanationBox.addEventListener("click", (e) => {
    const btn = e.target.closest(".glossary-term");
    if (!btn) return;
    const pop = document.getElementById("glossary-popover");
    if (!pop) return;
    const key = btn.dataset.term;
    const entry = GLOSSARY_MAP.get(key);
    if (!entry) return;
    const wasSame = !pop.hidden && pop.dataset.activeTerm === key;
    if (wasSame) {
      pop.hidden = true;
      pop.dataset.activeTerm = "";
      return;
    }
    pop.dataset.activeTerm = key;
    pop.innerHTML = `<strong>📖 ${escapeHtml(entry.term)}</strong><p style="margin:0.25rem 0 0;">${escapeHtml(entry.plain)}</p><p class="muted" style="margin:0.2rem 0 0;font-size:0.85rem;">Exemplo: <em>${escapeHtml(entry.example)}</em></p>`;
    pop.hidden = false;
  });

  document.querySelectorAll("[data-academy-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentAcademySort = btn.dataset.academySort || "progressive";
      document.querySelectorAll("[data-academy-sort]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderAcademy(currentAcademyFilter);
    });
  });

  readerExtraPanel.addEventListener("click", (e) => {
    const btn = e.target.closest(".glossary-term");
    if (!btn) return;
    const pop = document.getElementById("reader-glossary-popover");
    if (!pop) return;
    const key = btn.dataset.term;
    const entry = GLOSSARY_MAP.get(key);
    if (!entry) return;
    const wasSame = !pop.hidden && pop.dataset.activeTerm === key;
    if (wasSame) { pop.hidden = true; pop.dataset.activeTerm = ""; return; }
    pop.dataset.activeTerm = key;
    pop.innerHTML = `<strong>📖 ${escapeHtml(entry.term)}:</strong> ${escapeHtml(entry.plain)}<br><em>Exemplo: ${escapeHtml(entry.example)}</em>`;
    pop.hidden = false;
  });

  readerCardBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".glossary-term");
    if (!btn) return;
    const pop = document.getElementById("reader-glossary-popover");
    if (!pop) return;
    const key = btn.dataset.term;
    const entry = GLOSSARY_MAP.get(key);
    if (!entry) return;
    const wasSame = !pop.hidden && pop.dataset.activeTerm === key;
    readerCardBody.querySelectorAll(".glossary-term.active").forEach((b) => b.classList.remove("active"));
    if (wasSame) {
      pop.hidden = true;
      pop.dataset.activeTerm = "";
      return;
    }
    btn.classList.add("active");
    pop.dataset.activeTerm = key;
    pop.innerHTML = `<strong>📖 ${escapeHtml(entry.term)}:</strong> ${escapeHtml(entry.plain)}<br><em>Exemplo: ${escapeHtml(entry.example)}</em>`;
    pop.hidden = false;
  });

  feedbackExplanation.addEventListener("click", (e) => {
    const btn = e.target.closest(".glossary-term");
    if (!btn) return;
    const pop = document.getElementById("glossary-popover");
    if (!pop) return;
    const key = btn.dataset.term;
    const entry = GLOSSARY_MAP.get(key);
    if (!entry) return;
    const wasSame = !pop.hidden && pop.dataset.activeTerm === key;
    feedbackExplanation.querySelectorAll(".glossary-term.active").forEach((b) => b.classList.remove("active"));
    if (wasSame) {
      pop.hidden = true;
      pop.dataset.activeTerm = "";
      return;
    }
    btn.classList.add("active");
    pop.dataset.activeTerm = key;
    pop.innerHTML = `<strong>📖 ${escapeHtml(entry.term)}:</strong> ${escapeHtml(entry.plain)}<br><em>Exemplo: ${escapeHtml(entry.example)}</em>`;
    pop.hidden = false;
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
    if (val === "dark" || val === "light") {
      document.documentElement.dataset.theme = val;
    } else {
      delete document.documentElement.dataset.theme;
    }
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

  // Aviso automatico de atualizacao ao abrir o aplicativo ("O que ha de novo")
  function maybeShowChangelogOnLaunch() {
    const dialog = document.getElementById("changelog-dialog");
    const listEl = document.getElementById("changelog-items");
    const badgeEl = document.getElementById("changelog-version-badge");
    if (!dialog || !listEl) return;

    let lastSeen = null;
    try {
      lastSeen = localStorage.getItem(LAST_SEEN_VERSION_KEY);
    } catch (_) {}

    if (lastSeen === APP_VERSION) return;

    if (badgeEl) badgeEl.textContent = APP_VERSION;
    listEl.innerHTML = APP_CHANGELOG.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    const markSeenAndClose = () => {
      try {
        localStorage.setItem(LAST_SEEN_VERSION_KEY, APP_VERSION);
      } catch (_) {}
      if (dialog.open) dialog.close();
    };

    document.getElementById("btn-close-changelog")?.addEventListener("click", markSeenAndClose, { once: true });
    document.getElementById("btn-close-changelog-x")?.addEventListener("click", markSeenAndClose, { once: true });
    dialog.addEventListener("cancel", markSeenAndClose, { once: true });

    try {
      dialog.showModal();
    } catch (_) {
      dialog.setAttribute("open", "");
    }
  }

  // Init
  renderHudAndHome();
  maybeShowChangelogOnLaunch();

  // Register Service Worker com protecao contra reload subito durante sessoes ativas
  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1")
  ) {
    let waitingWorker = null;
    let userRequestedReload = false;
    const swBar = document.getElementById("sw-update-bar");
    const btnApplySw = document.getElementById("btn-apply-sw-update");
    const btnDismissSw = document.getElementById("btn-dismiss-sw-update");

    const showUpdatePrompt = (worker) => {
      waitingWorker = worker;
      if (swBar) swBar.hidden = false;
    };

    btnApplySw?.addEventListener("click", () => {
      userRequestedReload = true;
      if (swBar) swBar.hidden = true;
      if (waitingWorker) {
        waitingWorker.postMessage({ type: "SKIP_WAITING" });
      } else {
        window.location.reload();
      }
    });

    btnDismissSw?.addEventListener("click", () => {
      if (swBar) swBar.hidden = true;
    });

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      const lessonView = document.getElementById("view-lesson");
      const inActiveLesson = lessonView && !lessonView.hidden;
      if (userRequestedReload || !inActiveLesson) {
        window.location.reload();
      } else if (swBar) {
        swBar.hidden = false;
      }
    });

    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        if (reg.waiting) {
          showUpdatePrompt(reg.waiting);
        }
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              showUpdatePrompt(nw);
            }
          });
        });
        if (typeof reg.update === "function") reg.update().catch(() => {});
      })
      .catch(() => {});
  }
})();
