(function () {
  "use strict";

  var DURATION_MS = 2 * 60 * 60 * 1000;
  var STORAGE_KEY = "vitree_mgt_attempt_v1";
  var LETTERS = ["A", "B", "C", "D"];

  var MGT_UNITS = [
    "economics",
    "obhr",
    "it",
    "finance",
    "operations",
    "research",
    "marketing",
    "strategy",
    "international",
    "entrepreneurship",
  ];

  var UNIT_LABELS = {
    economics: "Management · Economics",
    obhr: "Management · OB & HR",
    it: "Management · Information Systems",
    finance: "Management · Accounting & Finance",
    operations: "Management · Operations",
    research: "Management · Research Methods",
    marketing: "Management · Marketing",
    strategy: "Management · Strategy & Governance",
    international: "Management · International Business",
    entrepreneurship: "Management · Entrepreneurship",
    english: "English Communication",
    statistics: "Statistics & Probability",
  };

  var state = null;
  var timerId = null;
  var showMistakesOnly = false;

  var els = {
    welcome: document.getElementById("screen-welcome"),
    start: document.getElementById("screen-start"),
    exam: document.getElementById("screen-exam"),
    result: document.getElementById("screen-result"),
    btnWelcome: document.getElementById("btn-welcome"),
    btnStart: document.getElementById("btn-start"),
    paperCode: document.getElementById("paper-code"),
    qProgress: document.getElementById("q-progress"),
    timer: document.getElementById("timer"),
    sectionLabel: document.getElementById("section-label"),
    questionText: document.getElementById("question-text"),
    options: document.getElementById("options"),
    palette: document.getElementById("palette"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnReview: document.getElementById("btn-review"),
    btnSubmit: document.getElementById("btn-submit"),
    modal: document.getElementById("modal"),
    modalCancel: document.getElementById("modal-cancel"),
    modalConfirm: document.getElementById("modal-confirm"),
    scoreTotal: document.getElementById("score-total"),
    scoreMgt: document.getElementById("score-mgt"),
    scoreEng: document.getElementById("score-eng"),
    scoreStat: document.getElementById("score-stat"),
    resultPaper: document.getElementById("result-paper-code"),
    answerKey: document.getElementById("answer-key"),
    btnMistakes: document.getElementById("btn-mistakes"),
    btnAllKey: document.getElementById("btn-all-key"),
    btnRestart: document.getElementById("btn-restart"),
  };

  function mulberry32(a) {
    return function () {
      var t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRng(seed) {
    var rand = mulberry32(seed >>> 0);
    return {
      next: rand,
      int: function (min, max) {
        return min + Math.floor(rand() * (max - min + 1));
      },
      pick: function (arr) {
        return arr[Math.floor(rand() * arr.length)];
      },
      shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
          var j = Math.floor(rand() * (i + 1));
          var tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;
        }
        return a;
      },
    };
  }

  function cloneQuestion(q) {
    return {
      id: q.id,
      section: q.section,
      unit: q.unit,
      stem: q.stem,
      options: q.options.slice(),
      correct: q.correct,
      reason: q.reason,
    };
  }

  function shuffleOptions(q, rng) {
    var order = rng.shuffle([0, 1, 2, 3]);
    var newOpts = order.map(function (i) {
      return q.options[i];
    });
    var newCorrect = order.indexOf(q.correct);
    q.options = newOpts;
    q.correct = newCorrect;
    return q;
  }

  function bankByUnit(unit) {
    return (window.VITREE_BANK || []).filter(function (q) {
      return q.unit === unit;
    });
  }

  function templatesForUnit(unit, section) {
    return (window.VITREE_TEMPLATES || []).filter(function (t) {
      return t.unit === unit && t.section === section;
    });
  }

  function drawFromPool(pool, count, rng, usedIds) {
    var available = pool.filter(function (q) {
      return usedIds.indexOf(q.id) === -1;
    });
    var picked = rng.shuffle(available).slice(0, count);
    picked.forEach(function (q) {
      usedIds.push(q.id);
    });
    return picked.map(cloneQuestion);
  }

  function drawUnitQuestions(unit, section, need, rng, usedIds) {
    var staticPool = bankByUnit(unit);
    var tpls = templatesForUnit(unit, section);
    var out = [];

    // Prefer a few template items when available (max 2 per unit draw)
    var tplSlots = Math.min(2, tpls.length, need);
    var tplChosen = rng.shuffle(tpls).slice(0, tplSlots);
    tplChosen.forEach(function (tpl) {
      var generated = tpl.generate(rng);
      if (generated && generated.options && generated.options.length === 4 && generated.correct >= 0) {
        out.push(generated);
        usedIds.push(generated.id);
      }
    });

    var remaining = need - out.length;
    out = out.concat(drawFromPool(staticPool, remaining, rng, usedIds));

    // If still short (shouldn't happen), top up from static again ignoring used
    while (out.length < need && staticPool.length) {
      out.push(cloneQuestion(rng.pick(staticPool)));
    }

    return out.slice(0, need).map(function (q) {
      return shuffleOptions(q, rng);
    });
  }

  function buildPaper(seed) {
    var rng = makeRng(seed);
    var usedIds = [];
    var questions = [];

    MGT_UNITS.forEach(function (unit) {
      questions = questions.concat(drawUnitQuestions(unit, "management", 7, rng, usedIds));
    });

    questions = questions.concat(drawUnitQuestions("english", "english", 15, rng, usedIds));
    questions = questions.concat(drawUnitQuestions("statistics", "statistics", 15, rng, usedIds));

    questions = rng.shuffle(questions);

    return {
      seed: seed,
      paperCode: "MGT-" + String(seed % 100000).padStart(5, "0"),
      questions: questions,
      answers: questions.map(function () {
        return null;
      }),
      review: questions.map(function () {
        return false;
      }),
      index: 0,
      startedAt: Date.now(),
      endsAt: Date.now() + DURATION_MS,
      status: "in_progress",
      scores: null,
    };
  }

  function saveState() {
    if (!state) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota */
    }
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* ignore */
    }
  }

  function showScreen(name) {
    var map = {
      welcome: els.welcome,
      start: els.start,
      exam: els.exam,
      result: els.result,
    };
    Object.keys(map).forEach(function (key) {
      if (!map[key]) return;
      map[key].classList.toggle("hidden", key !== name);
    });
  }

  function formatTime(ms) {
    if (ms < 0) ms = 0;
    var total = Math.floor(ms / 1000);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    return (
      String(h).padStart(2, "0") +
      ":" +
      String(m).padStart(2, "0") +
      ":" +
      String(s).padStart(2, "0")
    );
  }

  function updateTimer() {
    if (!state || state.status !== "in_progress") return;
    var left = state.endsAt - Date.now();
    els.timer.textContent = formatTime(left);
    els.timer.classList.remove("warn", "danger");
    if (left <= 5 * 60 * 1000) els.timer.classList.add("danger");
    else if (left <= 15 * 60 * 1000) els.timer.classList.add("warn");
    if (left <= 0) {
      finishTest(true);
    }
  }

  function startTimer() {
    stopTimer();
    updateTimer();
    timerId = setInterval(updateTimer, 1000);
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function renderPalette() {
    els.palette.innerHTML = "";
    state.questions.forEach(function (_, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-btn";
      btn.textContent = String(i + 1);
      if (state.answers[i] !== null) btn.classList.add("answered");
      if (state.review[i]) btn.classList.add("review");
      if (i === state.index) btn.classList.add("current");
      btn.addEventListener("click", function () {
        state.index = i;
        saveState();
        renderQuestion();
      });
      els.palette.appendChild(btn);
    });
  }

  function renderQuestion() {
    var q = state.questions[state.index];
    els.paperCode.textContent = "Paper " + state.paperCode;
    els.qProgress.textContent =
      "Question " + (state.index + 1) + " of " + state.questions.length;
    els.sectionLabel.textContent = UNIT_LABELS[q.unit] || q.section;
    els.questionText.textContent = q.stem;

    els.options.innerHTML = "";
    q.options.forEach(function (text, oi) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      if (state.answers[state.index] === oi) btn.classList.add("selected");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", state.answers[state.index] === oi ? "true" : "false");
      btn.innerHTML =
        '<span class="option-letter">' +
        LETTERS[oi] +
        '</span><span class="option-text"></span>';
      btn.querySelector(".option-text").textContent = text;
      btn.addEventListener("click", function () {
        state.answers[state.index] = oi;
        saveState();
        renderQuestion();
      });
      els.options.appendChild(btn);
    });

    els.btnPrev.disabled = state.index === 0;
    els.btnNext.disabled = state.index === state.questions.length - 1;
    els.btnReview.classList.toggle("active", !!state.review[state.index]);
    els.btnReview.textContent = state.review[state.index]
      ? "Unmark review"
      : "Mark for review";

    renderPalette();
  }

  function scoreAttempt() {
    var mgt = 0;
    var eng = 0;
    var stat = 0;
    state.questions.forEach(function (q, i) {
      var ok = state.answers[i] === q.correct;
      if (!ok) return;
      if (q.section === "management") mgt += 1;
      else if (q.section === "english") eng += 1;
      else if (q.section === "statistics") stat += 1;
    });
    return {
      management: mgt,
      english: eng,
      statistics: stat,
      total: mgt + eng + stat,
    };
  }

  function finishTest(auto) {
    if (!state || state.status !== "in_progress") return;
    stopTimer();
    state.status = "completed";
    state.completedAt = Date.now();
    state.autoSubmitted = !!auto;
    state.scores = scoreAttempt();
    saveState();
    showResults();
  }

  function showResults() {
    showScreen("result");
    var s = state.scores;
    els.resultPaper.textContent =
      "Paper " +
      state.paperCode +
      (state.autoSubmitted ? " · Auto-submitted when time ended" : "");
    els.scoreTotal.textContent = s.total + " / 100";
    els.scoreMgt.textContent = s.management + " / 70";
    els.scoreEng.textContent = s.english + " / 15";
    els.scoreStat.textContent = s.statistics + " / 15";
    showMistakesOnly = false;
    renderAnswerKey();
  }

  function renderAnswerKey() {
    els.answerKey.innerHTML = "";
    state.questions.forEach(function (q, i) {
      var chosen = state.answers[i];
      var correct = chosen === q.correct;
      var skipped = chosen === null;
      if (showMistakesOnly && correct) return;

      var item = document.createElement("article");
      item.className = "key-item " + (skipped ? "skipped" : correct ? "correct" : "wrong");

      var statusText = skipped ? "Not answered" : correct ? "Correct" : "Incorrect";
      var statusClass = skipped ? "skip" : correct ? "ok" : "bad";

      var head = document.createElement("div");
      head.className = "key-head";
      head.innerHTML =
        '<span class="key-num">Q' +
        (i + 1) +
        '</span><span class="key-section"></span><span class="key-status ' +
        statusClass +
        '">' +
        statusText +
        "</span>";
      head.querySelector(".key-section").textContent = UNIT_LABELS[q.unit] || q.section;

      var stem = document.createElement("p");
      stem.className = "key-stem";
      stem.textContent = q.stem;

      var meta = document.createElement("p");
      meta.className = "key-meta";
      var yourAns =
        chosen === null
          ? "—"
          : LETTERS[chosen] + ". " + q.options[chosen];
      meta.innerHTML =
        "Your answer: <strong></strong> · Correct: <strong></strong>";
      var strongs = meta.querySelectorAll("strong");
      strongs[0].textContent = yourAns;
      strongs[1].textContent = LETTERS[q.correct] + ". " + q.options[q.correct];

      var reason = document.createElement("p");
      reason.className = "key-reason";
      reason.textContent = q.reason;

      item.appendChild(head);
      item.appendChild(stem);
      item.appendChild(meta);
      item.appendChild(reason);
      els.answerKey.appendChild(item);
    });
  }

  function startNewTest() {
    var seed = (Date.now() ^ (Math.floor(Math.random() * 1e9) << 0)) >>> 0;
    if (!seed) seed = 1;
    state = buildPaper(seed);
    saveState();
    showScreen("exam");
    startTimer();
    renderQuestion();
  }

  function resumeOrStart() {
    var saved = loadState();
    if (saved && saved.status === "in_progress" && saved.endsAt > Date.now()) {
      state = saved;
      showScreen("exam");
      startTimer();
      renderQuestion();
      return;
    }
    if (saved && saved.status === "in_progress" && saved.endsAt <= Date.now()) {
      state = saved;
      finishTest(true);
      return;
    }
    // Fresh visit or old completed attempt: always open on welcome only
    if (saved && saved.status === "completed") {
      clearState();
    }
    state = null;
    showScreen("welcome");
  }

  // Events
  els.btnWelcome.addEventListener("click", function () {
    showScreen("start");
  });

  els.btnStart.addEventListener("click", function () {
    clearState();
    startNewTest();
  });

  els.btnPrev.addEventListener("click", function () {
    if (state.index > 0) {
      state.index -= 1;
      saveState();
      renderQuestion();
    }
  });

  els.btnNext.addEventListener("click", function () {
    if (state.index < state.questions.length - 1) {
      state.index += 1;
      saveState();
      renderQuestion();
    }
  });

  els.btnReview.addEventListener("click", function () {
    state.review[state.index] = !state.review[state.index];
    saveState();
    renderQuestion();
  });

  els.btnSubmit.addEventListener("click", function () {
    var unanswered = state.answers.filter(function (a) {
      return a === null;
    }).length;
    document.getElementById("modal-body").textContent =
      unanswered === 0
        ? "You have answered all 100 questions. Submit now? You cannot change answers after submit."
        : unanswered +
          " question(s) unanswered will score 0. Submit now? You cannot change answers after submit.";
    els.modal.classList.remove("hidden");
  });

  els.modalCancel.addEventListener("click", function () {
    els.modal.classList.add("hidden");
  });

  els.modalConfirm.addEventListener("click", function () {
    els.modal.classList.add("hidden");
    finishTest(false);
  });

  els.btnMistakes.addEventListener("click", function () {
    showMistakesOnly = true;
    renderAnswerKey();
  });

  els.btnAllKey.addEventListener("click", function () {
    showMistakesOnly = false;
    renderAnswerKey();
  });

  els.btnRestart.addEventListener("click", function () {
    if (
      confirm(
        "Start a new paper? This clears the current result and draws a different set of questions."
      )
    ) {
      clearState();
      startNewTest();
    }
  });

  // Boot
  if (!window.VITREE_BANK || !window.VITREE_BANK.length) {
    document.body.innerHTML =
      "<p style='padding:2rem;font-family:sans-serif'>Question bank failed to load. Open index.html after generating questions.js.</p>";
    return;
  }

  resumeOrStart();
})();
