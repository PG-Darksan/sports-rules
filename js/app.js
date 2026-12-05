/* ==========================================================================
   スポルル — Sports Rule Playground Main Controller
   ========================================================================== */
(function (global) {
  "use strict";

  const SR = global.SportRules || {};
  const SPORTS = SR.SPORTS || [];
  const SCENARIOS = SR.SCENARIOS || [];
  const QUIZZES = SR.QUIZZES || [];

  const PROGRESS_KEY = "sporuru.progress.v1";

  const RANKS = [
    { name: "見習い審判", minXp: 0 },
    { name: "公認C級審判", minXp: 120 },
    { name: "公認B級審判", minXp: 300 },
    { name: "公認A級審判", minXp: 550 },
    { name: "国際主審", minXp: 900 },
    { name: "レジェンド主審", minXp: 1400 }
  ];

  const DIFF_LABELS = {
    beginner: "初級",
    intermediate: "中級",
    advanced: "上級"
  };

  /* --------------------------------------------------------------------------
     State & Persistence
     -------------------------------------------------------------------------- */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) throw new Error("empty");
      const parsed = JSON.parse(raw);
      return {
        xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
        solvedScenarios: Array.isArray(parsed.solvedScenarios) ? parsed.solvedScenarios : [],
        solvedQuizzes: Array.isArray(parsed.solvedQuizzes) ? parsed.solvedQuizzes : [],
        bestTimeAttack: Number.isFinite(parsed.bestTimeAttack) ? parsed.bestTimeAttack : 0
      };
    } catch (_) {
      return {
        xp: 0,
        solvedScenarios: [],
        solvedQuizzes: [],
        bestTimeAttack: 0
      };
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  const appState = {
    activeView: "explore",
    exploreCategory: "all",
    selectedSportId: null,
    activeHotspotId: null,

    // Referee Judge Game
    refFilterSport: "all",
    refDeck: [],
    refIndex: 0,
    refScore: 0,
    refCorrect: 0,
    refStreak: 0,
    refAnswered: false,
    refSelectedIdx: null,
    refFinished: false,

    // Quiz Game
    quizSport: "all",
    quizDiff: "all",
    quizMode: "practice", // practice | timeattack
    quizDeck: [],
    quizIndex: 0,
    quizScore: 0,
    quizCorrect: 0,
    quizStreak: 0,
    quizAnswered: false,
    quizSelectedIdx: null,
    quizFinished: false,
    quizTimeLeft: 60,
    quizTimerId: null,

    // Lab
    activeLab: "soccer"
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function byId(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getSport(id) {
    return SPORTS.find(function (s) { return s.id === id; }) || SPORTS[0];
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = byId("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2400);
  }

  function getSportMastery(sportId) {
    const qs = QUIZZES.filter(function (q) { return q.sportId === sportId; });
    const scs = SCENARIOS.filter(function (s) { return s.sportId === sportId; });
    const total = qs.length + scs.length;
    const solvedQ = qs.filter(function (q) { return progress.solvedQuizzes.indexOf(q.id) !== -1; }).length;
    const solvedS = scs.filter(function (s) { return progress.solvedScenarios.indexOf(s.id) !== -1; }).length;
    return { solved: solvedQ + solvedS, total: total };
  }

  function awardXp(amount, reasonText) {
    const prevRank = getCurrentRank(progress.xp).name;
    progress.xp += amount;
    saveProgress();
    renderHeroScoreboard();
    const nextRank = getCurrentRank(progress.xp).name;
    if (nextRank !== prevRank) {
      if (SR.sound) SR.sound.playFanfare();
      showToast("🎖️ ランクアップ！「" + nextRank + "」に昇格しました！");
    } else if (reasonText) {
      showToast(reasonText + " (+" + amount + " XP)");
    }
  }

  function getCurrentRank(xp) {
    let current = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    return { name: current.name, next: next, pct: pct };
  }

  /* --------------------------------------------------------------------------
     Hero Stadium Scoreboard
     -------------------------------------------------------------------------- */
  function renderHeroScoreboard() {
    const rankInfo = getCurrentRank(progress.xp);
    const rankNameEl = byId("hero-rank-name");
    const rankXpEl = byId("hero-rank-xp");
    const rankBarEl = byId("hero-rank-bar");
    const solvedEl = byId("hero-solved-count");
    const masteredEl = byId("hero-mastered-count");

    if (rankNameEl) rankNameEl.textContent = rankInfo.name;
    if (rankXpEl) rankXpEl.textContent = progress.xp.toLocaleString("ja-JP") + " XP";
    if (rankBarEl) rankBarEl.style.width = rankInfo.pct + "%";

    const totalSolved = progress.solvedScenarios.length + progress.solvedQuizzes.length;
    if (solvedEl) solvedEl.textContent = String(totalSolved);

    let masteredSports = 0;
    SPORTS.forEach(function (s) {
      const m = getSportMastery(s.id);
      if (m.total > 0 && m.solved >= Math.ceil(m.total * 0.6)) masteredSports += 1;
    });
    if (masteredEl) masteredEl.textContent = masteredSports + " / " + SPORTS.length;
  }

  /* --------------------------------------------------------------------------
     View Switching
     -------------------------------------------------------------------------- */
  function switchView(viewName, scrollToArena) {
    if (appState.activeView === "quiz" && viewName !== "quiz") {
      stopQuizTimer();
    }
    appState.activeView = viewName;

    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      const isSelected = tab.getAttribute("data-view") === viewName;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
    });

    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.hidden = panel.id !== "view-" + viewName;
    });

    if (viewName === "explore") {
      renderExplore();
    } else if (viewName === "referee") {
      if (appState.refDeck.length === 0) startRefereeRound(appState.refFilterSport);
      else renderReferee();
    } else if (viewName === "quiz") {
      if (appState.quizDeck.length === 0) startQuizRound();
      else renderQuiz();
    } else if (viewName === "lab") {
      renderLab();
    }

    if (scrollToArena) {
      const main = byId("main-content");
      if (main) main.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ==========================================================================
     VIEW 1: 競技図鑑 & インタラクティブ・コート
     ========================================================================== */
  function renderExplore() {
    const gridWrap = byId("sports-grid-container");
    const detailWrap = byId("sport-detail-container");
    if (!gridWrap || !detailWrap) return;

    if (appState.selectedSportId) {
      gridWrap.hidden = true;
      detailWrap.hidden = false;
      renderSportDetail(getSport(appState.selectedSportId));
      return;
    }

    gridWrap.hidden = false;
    detailWrap.hidden = true;

    const filtered = SPORTS.filter(function (s) {
      return appState.exploreCategory === "all" || s.category === appState.exploreCategory;
    });

    const grid = byId("sports-grid");
    grid.innerHTML = filtered
      .map(function (s) {
        const mastery = getSportMastery(s.id);
        return (
          '<button type="button" class="sport-card" data-sport-id="' + s.id + '">' +
            '<div class="sport-card-top">' +
              '<span class="sport-icon-wrap" aria-hidden="true">' + s.emoji + '</span>' +
              '<span class="sport-meta-tag">' + escapeHtml(s.categoryLabel) + '</span>' +
            '</div>' +
            '<h3 class="sport-card-title">' + escapeHtml(s.name) + '</h3>' +
            '<p class="sport-card-en">' + escapeHtml(s.en) + '</p>' +
            '<p class="sport-card-summary">' + escapeHtml(s.summary) + '</p>' +
            '<div class="sport-card-foot">' +
              '<span class="sport-mastery-pill">習熟 ' + mastery.solved + ' / ' + mastery.total + '</span>' +
              '<span class="sport-card-cta">図解コートを見る →</span>' +
            '</div>' +
          '</button>'
        );
      })
      .join("");

    grid.querySelectorAll(".sport-card").forEach(function (card) {
      card.addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        const sid = card.getAttribute("data-sport-id");
        const sport = getSport(sid);
        appState.selectedSportId = sid;
        appState.activeHotspotId = sport.hotspots[0] ? sport.hotspots[0].id : null;
        renderExplore();
        byId("main-content").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderSportDetail(sport) {
    const detailWrap = byId("sport-detail-container");
    const activeHs =
      sport.hotspots.find(function (h) { return h.id === appState.activeHotspotId; }) ||
      sport.hotspots[0];

    const hsIndex = sport.hotspots.indexOf(activeHs);

    detailWrap.innerHTML =
      '<div class="sport-detail-view">' +
        '<div class="detail-topbar">' +
          '<div class="detail-title-group">' +
            '<span class="detail-emoji" aria-hidden="true">' + sport.emoji + '</span>' +
            '<div>' +
              '<h2 class="detail-title">' + escapeHtml(sport.name) + '</h2>' +
              '<p class="detail-subtitle">' + escapeHtml(sport.en) + ' · ' + escapeHtml(sport.categoryLabel) + '</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="detail-back-btn">← 12競技一覧へ戻る</button>' +
        '</div>' +

        '<div class="detail-quick-facts">' +
          '<div class="fact-pill"><span>人数</span>' + escapeHtml(sport.players) + '</div>' +
          '<div class="fact-pill"><span>時間 / 試合形式</span>' + escapeHtml(sport.duration) + '</div>' +
          '<div class="fact-pill"><span>勝利条件</span>' + escapeHtml(sport.winCondition) + '</div>' +
        '</div>' +

        '<div class="court-interactive-grid">' +
          '<div class="court-canvas-wrap">' +
            '<div class="court-caption">' +
              '<span>インタラクティブ・コート図解</span>' +
              '<span>番号ピンをタップしてルールを確認</span>' +
            '</div>' +
            '<div class="court-svg-box" id="detail-court-svg">' +
              SR.svg.renderSportCourt(sport, activeHs.id) +
            '</div>' +
          '</div>' +
          '<div class="hotspot-info-panel">' +
            '<div>' +
              '<span class="hotspot-badge">POINT ' + (hsIndex + 1) + ' / ' + sport.hotspots.length + '</span>' +
              '<h3 class="hotspot-name">' + escapeHtml(activeHs.label) + '</h3>' +
              '<p class="hotspot-desc">' + escapeHtml(activeHs.desc) + '</p>' +
            '</div>' +
            '<div class="hotspot-selector-list">' +
              sport.hotspots
                .map(function (h, i) {
                  const activeCls = h.id === activeHs.id ? " is-active" : "";
                  return '<button type="button" class="hotspot-btn' + activeCls + '" data-hs-pick="' + h.id + '">' + (i + 1) + '. ' + escapeHtml(h.label) + '</button>';
                })
                .join("") +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="rules-two-col">' +
          '<div class="rule-block">' +
            '<h3>📌 これだけ押さえる3大ルール</h3>' +
            '<ul class="rule-list">' +
              sport.topRules
                .map(function (r) {
                  return '<li><strong>' + escapeHtml(r.title) + '：</strong>' + escapeHtml(r.body) + '</li>';
                })
                .join("") +
            '</ul>' +
          '</div>' +
          '<div class="rule-block">' +
            '<h3>🏆 得点＆よくある反則</h3>' +
            '<ul class="rule-list">' +
              sport.scoring
                .map(function (sc) {
                  return '<li><strong>' + escapeHtml(sc.name) + '（' + escapeHtml(sc.pts) + '）：</strong>' + escapeHtml(sc.desc) + '</li>';
                })
                .join("") +
              sport.fouls
                .map(function (f) {
                  return '<li><strong>[反則] ' + escapeHtml(f.name) + '：</strong>' + escapeHtml(f.desc) + '</li>';
                })
                .join("") +
            '</ul>' +
          '</div>' +
        '</div>' +

        '<div class="trivia-callout">' +
          '<strong>💡 観戦が楽しくなる豆知識</strong>' + escapeHtml(sport.trivia) +
        '</div>' +

        '<div class="detail-footer-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm" id="detail-back-btn-2">← 他の競技を見る</button>' +
          '<div style="display:flex; flex-wrap:wrap; gap:10px;">' +
            '<button type="button" class="btn btn-coral" id="detail-launch-ref">📯 この競技で審判チャレンジ</button>' +
            '<button type="button" class="btn btn-primary" id="detail-launch-quiz">📝 この競技の5問クイズに挑戦</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    function selectHotspot(hsId) {
      if (SR.sound) SR.sound.playClick();
      appState.activeHotspotId = hsId;
      renderSportDetail(sport);
    }

    detailWrap.querySelectorAll("[data-hotspot-id]").forEach(function (el) {
      el.addEventListener("click", function () {
        selectHotspot(el.getAttribute("data-hotspot-id"));
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectHotspot(el.getAttribute("data-hotspot-id"));
        }
      });
    });

    detailWrap.querySelectorAll("[data-hs-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectHotspot(btn.getAttribute("data-hs-pick"));
      });
    });

    function goBack() {
      if (SR.sound) SR.sound.playClick();
      appState.selectedSportId = null;
      renderExplore();
    }
    byId("detail-back-btn").addEventListener("click", goBack);
    byId("detail-back-btn-2").addEventListener("click", goBack);

    byId("detail-launch-ref").addEventListener("click", function () {
      const hasSportScenario = SCENARIOS.some(function (sc) { return sc.sportId === sport.id; });
      appState.refFilterSport = hasSportScenario ? sport.id : "all";
      startRefereeRound(appState.refFilterSport);
      switchView("referee", true);
    });

    byId("detail-launch-quiz").addEventListener("click", function () {
      appState.quizSport = sport.id;
      appState.quizDiff = "all";
      appState.quizMode = "practice";
      syncQuizSelects();
      startQuizRound();
      switchView("quiz", true);
    });
  }

  /* ==========================================================================
     VIEW 2: 審判ジャッジ・シミュレーション (Referee Judge Game)
     ========================================================================== */
  function startRefereeRound(sportFilter) {
    appState.refFilterSport = sportFilter || "all";
    const pool =
      appState.refFilterSport === "all"
        ? shuffle(SCENARIOS).slice(0, 10)
        : SCENARIOS.filter(function (s) { return s.sportId === appState.refFilterSport; });

    appState.refDeck = pool.length > 0 ? pool : shuffle(SCENARIOS).slice(0, 10);
    appState.refIndex = 0;
    appState.refScore = 0;
    appState.refCorrect = 0;
    appState.refStreak = 0;
    appState.refAnswered = false;
    appState.refSelectedIdx = null;
    appState.refFinished = false;
    renderReferee();
  }

  function renderReferee() {
    const shell = byId("referee-stage");
    if (!shell) return;

    const filterSel = byId("referee-sport-select");
    if (filterSel && filterSel.value !== appState.refFilterSport) {
      filterSel.value = appState.refFilterSport;
    }

    if (appState.refFinished) {
      const total = appState.refDeck.length;
      const pct = Math.round((appState.refCorrect / total) * 100);
      const trophy = pct === 100 ? "🏆" : pct >= 70 ? "🎖️" : "📯";
      const comment =
        pct === 100
          ? "パーフェクト判定！国際大会の主審レベルです！"
          : pct >= 70
            ? "素晴らしい判定力！試合の流れをしっかり見切れています。"
            : "ナイスチャレンジ！VAR解説をヒントにもう1ラウンド挑戦してみよう。";

      shell.innerHTML =
        '<div class="result-summary">' +
          '<div class="result-trophy">' + trophy + '</div>' +
          '<h3 style="margin:0 0 6px; font-size:1.35rem; font-weight:900;">審判ジャッジ結果発表</h3>' +
          '<div class="result-score-big">' + appState.refCorrect + ' / ' + total + ' 問正解</div>' +
          '<p class="result-sub">スコア ' + appState.refScore.toLocaleString("ja-JP") + ' pt（正答率 ' + pct + '%）<br>' + comment + '</p>' +
          '<div class="result-actions">' +
            '<button type="button" class="btn btn-coral" id="ref-replay-btn">もう1ラウンド挑戦する</button>' +
            '<button type="button" class="btn btn-secondary" id="ref-all-mix-btn">全競技ミックス10問へ</button>' +
            '<button type="button" class="btn btn-ghost" id="ref-go-lab-btn">実験ラボで確かめる →</button>' +
          '</div>' +
        '</div>';

      byId("ref-replay-btn").addEventListener("click", function () {
        if (SR.sound) SR.sound.playWhistle();
        startRefereeRound(appState.refFilterSport);
      });
      byId("ref-all-mix-btn").addEventListener("click", function () {
        if (SR.sound) SR.sound.playWhistle();
        startRefereeRound("all");
      });
      byId("ref-go-lab-btn").addEventListener("click", function () {
        switchView("lab", true);
      });
      return;
    }

    const sc = appState.refDeck[appState.refIndex];
    const sport = getSport(sc.sportId);

    const choicesHtml = sc.choices
      .map(function (choiceText, idx) {
        let cls = "ref-choice-btn";
        if (appState.refAnswered) {
          if (idx === sc.correctIndex) cls += " is-correct";
          else if (idx === appState.refSelectedIdx) cls += " is-wrong";
        }
        return (
          '<button type="button" class="' + cls + '" data-ref-choice="' + idx + '"' +
            (appState.refAnswered ? " disabled" : "") + '>' +
            '<span class="ref-choice-key">' + (idx + 1) + '</span>' +
            '<span>' + escapeHtml(choiceText) + '</span>' +
          '</button>'
        );
      })
      .join("");

    let feedbackHtml = "";
    if (appState.refAnswered) {
      const isRight = appState.refSelectedIdx === sc.correctIndex;
      feedbackHtml =
        '<div class="feedback-card ' + (isRight ? "is-correct" : "is-wrong") + '">' +
          '<div class="feedback-head">' +
            '<span class="feedback-verdict">' + (isRight ? "📯 ナイスジャッジ！正解！" : "⚠️ 判定ミス… 正解を確認しよう") + '</span>' +
            '<span style="font-family:var(--font-mono); font-size:0.8rem; font-weight:700;">' + (isRight ? "+20 XP" : "+5 XP") + '</span>' +
          '</div>' +
          '<p class="feedback-text">' + escapeHtml(sc.explanation) + '</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="ref-next-btn">' +
            (appState.refIndex + 1 < appState.refDeck.length ? "次のシチュエーションへ →" : "結果を見る 🏆") +
          '</button>' +
        '</div>';
    }

    shell.innerHTML =
      '<div class="game-hud">' +
        '<div class="hud-metrics">' +
          '<div class="hud-item"><span class="hud-label">ROUND</span><span class="hud-value">' + (appState.refIndex + 1) + ' / ' + appState.refDeck.length + '</span></div>' +
          '<div class="hud-item"><span class="hud-label">SCORE</span><span class="hud-value">' + appState.refScore + '</span></div>' +
          '<div class="hud-item"><span class="hud-label">COMBO</span><span class="hud-value hud-streak">' + appState.refStreak + ' 連続</span></div>' +
        '</div>' +
        '<span style="font-size:0.78rem; color:var(--scoreboard-muted); font-weight:700;">キー 1〜3 で即ジャッジ可能</span>' +
      '</div>' +
      '<div class="referee-stage-grid">' +
        '<div class="scenario-visual-card">' +
          '<div class="scenario-visual-bar">' +
            '<span class="scenario-sport-tag">' + sport.emoji + ' ' + escapeHtml(sport.name) + '</span>' +
            '<span class="pr-tag">' + (appState.refAnswered ? "VAR 検証ライン表示中" : "主審視点カメラ") + '</span>' +
          '</div>' +
          '<div class="scenario-svg-frame">' +
            SR.svg.renderRefereeScene(sc, appState.refAnswered) +
          '</div>' +
        '</div>' +
        '<div class="scenario-question-col">' +
          '<div class="scenario-situation-box">' +
            '<span class="scenario-label">MAKE THE CALL</span>' +
            '<h3 class="scenario-title">' + escapeHtml(sc.title) + '</h3>' +
            '<p class="scenario-desc">' + escapeHtml(sc.situation) + '</p>' +
          '</div>' +
          '<div class="referee-choices">' + choicesHtml + '</div>' +
          feedbackHtml +
        '</div>' +
      '</div>';

    shell.querySelectorAll("[data-ref-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        submitRefereeAnswer(parseInt(btn.getAttribute("data-ref-choice"), 10));
      });
    });

    const nextBtn = byId("ref-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", advanceReferee);
    }
  }

  function submitRefereeAnswer(choiceIdx) {
    if (appState.refAnswered || appState.refFinished) return;
    const sc = appState.refDeck[appState.refIndex];
    appState.refAnswered = true;
    appState.refSelectedIdx = choiceIdx;

    if (choiceIdx === sc.correctIndex) {
      appState.refCorrect += 1;
      appState.refStreak += 1;
      appState.refScore += 100 + (appState.refStreak - 1) * 25;
      if (progress.solvedScenarios.indexOf(sc.id) === -1) {
        progress.solvedScenarios.push(sc.id);
      }
      if (SR.sound) SR.sound.playWhistle();
      awardXp(20);
    } else {
      appState.refStreak = 0;
      if (SR.sound) SR.sound.playWrong();
      awardXp(5);
    }
    renderReferee();
  }

  function advanceReferee() {
    if (!appState.refAnswered) return;
    if (appState.refIndex + 1 >= appState.refDeck.length) {
      appState.refFinished = true;
      if (SR.sound) SR.sound.playFanfare();
    } else {
      appState.refIndex += 1;
      appState.refAnswered = false;
      appState.refSelectedIdx = null;
      if (SR.sound) SR.sound.playClick();
    }
    renderReferee();
  }

  /* ==========================================================================
     VIEW 3: 4択ルールクイズ & 60秒タイムアタック
     ========================================================================== */
  function stopQuizTimer() {
    if (appState.quizTimerId) {
      clearInterval(appState.quizTimerId);
      appState.quizTimerId = null;
    }
  }

  function syncQuizSelects() {
    const spSel = byId("quiz-sport-select");
    const dfSel = byId("quiz-diff-select");
    if (spSel) spSel.value = appState.quizSport;
    if (dfSel) dfSel.value = appState.quizDiff;
    document.querySelectorAll("[data-quiz-mode]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-quiz-mode") === appState.quizMode ? "true" : "false");
    });
  }

  function startQuizRound() {
    stopQuizTimer();
    const filtered = QUIZZES.filter(function (q) {
      const okSport = appState.quizSport === "all" || q.sportId === appState.quizSport;
      const okDiff = appState.quizDiff === "all" || q.difficulty === appState.quizDiff;
      return okSport && okDiff;
    });

    const pool = filtered.length > 0 ? shuffle(filtered) : shuffle(QUIZZES);
    appState.quizDeck = appState.quizMode === "timeattack" ? pool : pool.slice(0, Math.min(10, pool.length));
    appState.quizIndex = 0;
    appState.quizScore = 0;
    appState.quizCorrect = 0;
    appState.quizStreak = 0;
    appState.quizAnswered = false;
    appState.quizSelectedIdx = null;
    appState.quizFinished = false;
    appState.quizTimeLeft = 60;

    if (appState.quizMode === "timeattack") {
      appState.quizTimerId = setInterval(function () {
        appState.quizTimeLeft -= 1;
        updateTimeAttackBar();
        if (appState.quizTimeLeft <= 0) {
          stopQuizTimer();
          appState.quizFinished = true;
          if (appState.quizScore > progress.bestTimeAttack) {
            progress.bestTimeAttack = appState.quizScore;
            saveProgress();
          }
          if (SR.sound) SR.sound.playWhistle();
          renderQuiz();
        }
      }, 1000);
    }

    renderQuiz();
  }

  function updateTimeAttackBar() {
    const valEl = byId("quiz-timer-val");
    const fillEl = byId("quiz-timer-fill");
    if (valEl) valEl.textContent = appState.quizTimeLeft + "s";
    if (fillEl) {
      const pct = Math.max(0, Math.round((appState.quizTimeLeft / 60) * 100));
      fillEl.style.width = pct + "%";
      fillEl.classList.toggle("is-urgent", appState.quizTimeLeft <= 12);
    }
  }

  function renderQuiz() {
    const card = byId("quiz-arena-card");
    if (!card) return;

    if (appState.quizFinished) {
      const answeredCount = appState.quizMode === "timeattack" ? appState.quizIndex : appState.quizDeck.length;
      const bestLine =
        appState.quizMode === "timeattack"
          ? "<br>60秒タイムアタック自己ベスト：<strong>" + progress.bestTimeAttack.toLocaleString("ja-JP") + " pt</strong>"
          : "";

      card.innerHTML =
        '<div class="result-summary">' +
          '<div class="result-trophy">🏅</div>' +
          '<h3 style="margin:0 0 6px; font-size:1.35rem; font-weight:900;">' +
            (appState.quizMode === "timeattack" ? "60秒タイムアタック終了！" : "ルールクイズ結果発表") +
          '</h3>' +
          '<div class="result-score-big">' + appState.quizScore.toLocaleString("ja-JP") + ' pt</div>' +
          '<p class="result-sub">' + appState.quizCorrect + ' 問正解（挑戦 ' + Math.max(answeredCount, appState.quizCorrect) + ' 問）' + bestLine + '</p>' +
          '<div class="result-actions">' +
            '<button type="button" class="btn btn-primary" id="quiz-retry-btn">もう1回挑戦する</button>' +
            '<button type="button" class="btn btn-coral" id="quiz-go-ref-btn">審判ジャッジに挑戦 📯</button>' +
          '</div>' +
        '</div>';

      byId("quiz-retry-btn").addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        startQuizRound();
      });
      byId("quiz-go-ref-btn").addEventListener("click", function () {
        switchView("referee", true);
      });
      return;
    }

    const q = appState.quizDeck[appState.quizIndex];
    const sport = getSport(q.sportId);

    const optionsHtml = q.options
      .map(function (opt, idx) {
        let cls = "ref-choice-btn";
        if (appState.quizAnswered) {
          if (idx === q.answer) cls += " is-correct";
          else if (idx === appState.quizSelectedIdx) cls += " is-wrong";
        }
        const keys = ["A", "B", "C", "D"];
        return (
          '<button type="button" class="' + cls + '" data-quiz-opt="' + idx + '"' +
            (appState.quizAnswered ? " disabled" : "") + '>' +
            '<span class="ref-choice-key">' + keys[idx] + '</span>' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      })
      .join("");

    let feedbackHtml = "";
    if (appState.quizAnswered) {
      const isRight = appState.quizSelectedIdx === q.answer;
      feedbackHtml =
        '<div class="feedback-card ' + (isRight ? "is-correct" : "is-wrong") + '">' +
          '<div class="feedback-head">' +
            '<span class="feedback-verdict">' + (isRight ? "✅ 正解！" : "❌ 惜しい！") + '</span>' +
            '<span style="font-family:var(--font-mono); font-size:0.8rem; font-weight:700;">' + (isRight ? "+15 XP" : "+3 XP") + '</span>' +
          '</div>' +
          '<p class="feedback-text">' + escapeHtml(q.explanation) + '</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">次の問題へ →</button>' +
        '</div>';
    }

    const timerHtml =
      appState.quizMode === "timeattack"
        ? '<div class="timer-bar-track"><div class="timer-bar-fill' +
            (appState.quizTimeLeft <= 12 ? " is-urgent" : "") +
            '" id="quiz-timer-fill" style="width:' + Math.round((appState.quizTimeLeft / 60) * 100) + '%"></div></div>'
        : "";

    card.innerHTML =
      '<div class="game-hud">' +
        '<div class="hud-metrics">' +
          '<div class="hud-item"><span class="hud-label">Q</span><span class="hud-value">' +
            (appState.quizMode === "timeattack" ? String(appState.quizIndex + 1) : (appState.quizIndex + 1) + " / " + appState.quizDeck.length) +
          '</span></div>' +
          '<div class="hud-item"><span class="hud-label">SCORE</span><span class="hud-value">' + appState.quizScore + '</span></div>' +
          '<div class="hud-item"><span class="hud-label">COMBO</span><span class="hud-value hud-streak">' + appState.quizStreak + '</span></div>' +
          (appState.quizMode === "timeattack"
            ? '<div class="hud-item"><span class="hud-label">TIME</span><span class="hud-value" id="quiz-timer-val">' + appState.quizTimeLeft + 's</span></div>'
            : "") +
        '</div>' +
      '</div>' +
      timerHtml +
      '<div class="quiz-meta-row">' +
        '<span class="scenario-sport-tag">' + sport.emoji + ' ' + escapeHtml(sport.name) + '</span>' +
        '<span class="diff-badge ' + q.difficulty + '">' + (DIFF_LABELS[q.difficulty] || "標準") + '</span>' +
      '</div>' +
      '<h3 class="quiz-question-text">' + escapeHtml(q.question) + '</h3>' +
      '<div class="quiz-options-grid">' + optionsHtml + '</div>' +
      feedbackHtml;

    card.querySelectorAll("[data-quiz-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        submitQuizAnswer(parseInt(btn.getAttribute("data-quiz-opt"), 10));
      });
    });

    const nextBtn = byId("quiz-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", advanceQuiz);
    }
  }

  function submitQuizAnswer(optIdx) {
    if (appState.quizAnswered || appState.quizFinished) return;
    const q = appState.quizDeck[appState.quizIndex];
    appState.quizAnswered = true;
    appState.quizSelectedIdx = optIdx;

    if (optIdx === q.answer) {
      appState.quizCorrect += 1;
      appState.quizStreak += 1;
      const diffBonus = q.difficulty === "advanced" ? 50 : q.difficulty === "intermediate" ? 25 : 0;
      appState.quizScore += 100 + diffBonus + (appState.quizStreak - 1) * 20;
      if (progress.solvedQuizzes.indexOf(q.id) === -1) {
        progress.solvedQuizzes.push(q.id);
      }
      if (SR.sound) SR.sound.playCorrect();
      awardXp(15);
    } else {
      appState.quizStreak = 0;
      if (SR.sound) SR.sound.playWrong();
      awardXp(3);
    }

    // In Time Attack mode, auto-advance smoothly after a brief readable pause
    renderQuiz();
    if (appState.quizMode === "timeattack") {
      setTimeout(function () {
        if (!appState.quizFinished && appState.quizAnswered && appState.quizMode === "timeattack") {
          advanceQuiz();
        }
      }, 950);
    }
  }

  function advanceQuiz() {
    if (appState.quizFinished) return;
    if (appState.quizIndex + 1 >= appState.quizDeck.length) {
      if (appState.quizMode === "timeattack" && appState.quizTimeLeft > 0) {
        // Loop shuffled deck until 60s ends
        appState.quizDeck = appState.quizDeck.concat(shuffle(QUIZZES));
        appState.quizIndex += 1;
        appState.quizAnswered = false;
        appState.quizSelectedIdx = null;
      } else {
        stopQuizTimer();
        appState.quizFinished = true;
        if (SR.sound) SR.sound.playFanfare();
      }
    } else {
      appState.quizIndex += 1;
      appState.quizAnswered = false;
      appState.quizSelectedIdx = null;
    }
    renderQuiz();
  }

  /* ==========================================================================
     VIEW 4: インタラクティブ実験ラボ
     ========================================================================== */
  function renderLab() {
    const stage = byId("lab-stage-body");
    if (!stage) return;

    document.querySelectorAll(".lab-tab-btn").forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.getAttribute("data-lab") === appState.activeLab ? "true" : "false");
    });

    if (appState.activeLab === "soccer") {
      SR.labs.mountSoccerOffsideLab(stage);
    } else if (appState.activeLab === "curling") {
      SR.labs.mountCurlingLab(stage);
    } else if (appState.activeLab === "tennis") {
      SR.labs.mountTennisLab(stage);
    } else if (appState.activeLab === "baseball") {
      SR.labs.mountBaseballLab(stage);
    }
  }

  /* ==========================================================================
     Bootstrap & Event Bindings
     ========================================================================== */
  function populateSelects() {
    const refSel = byId("referee-sport-select");
    const quizSel = byId("quiz-sport-select");

    SPORTS.forEach(function (s) {
      if (refSel) {
        const hasSc = SCENARIOS.some(function (sc) { return sc.sportId === s.id; });
        if (hasSc) {
          const opt = document.createElement("option");
          opt.value = s.id;
          opt.textContent = s.emoji + " " + s.name;
          refSel.appendChild(opt);
        }
      }
      if (quizSel) {
        const opt2 = document.createElement("option");
        opt2.value = s.id;
        opt2.textContent = s.emoji + " " + s.name;
        quizSel.appendChild(opt2);
      }
    });
  }

  function initSoundToggle() {
    const btn = byId("sound-toggle-btn");
    if (!btn || !SR.sound) return;

    function sync() {
      const on = SR.sound.isEnabled();
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "🔊 効果音 ON" : "🔇 効果音 OFF";
    }
    sync();

    btn.addEventListener("click", function () {
      SR.sound.setEnabled(!SR.sound.isEnabled());
      sync();
    });
  }

  function init() {
    populateSelects();
    initSoundToggle();
    renderHeroScoreboard();

    // Primary navigation tabs
    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        const view = tab.getAttribute("data-view");
        if (view === "explore") appState.selectedSportId = null;
        switchView(view, false);
      });
    });

    // Hero CTA buttons
    const heroPlayRef = byId("hero-start-referee");
    if (heroPlayRef) {
      heroPlayRef.addEventListener("click", function () {
        if (SR.sound) SR.sound.playWhistle();
        startRefereeRound("all");
        switchView("referee", true);
      });
    }

    const heroPlayLab = byId("hero-start-lab");
    if (heroPlayLab) {
      heroPlayLab.addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        switchView("lab", true);
      });
    }

    // Explore category filter chips
    document.querySelectorAll("[data-explore-cat]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        appState.exploreCategory = chip.getAttribute("data-explore-cat");
        appState.selectedSportId = null;
        document.querySelectorAll("[data-explore-cat]").forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        renderExplore();
      });
    });

    // Referee filter & restart
    const refSel = byId("referee-sport-select");
    if (refSel) {
      refSel.addEventListener("change", function () {
        if (SR.sound) SR.sound.playClick();
        startRefereeRound(refSel.value);
      });
    }
    const refRestartBtn = byId("referee-restart-btn");
    if (refRestartBtn) {
      refRestartBtn.addEventListener("click", function () {
        if (SR.sound) SR.sound.playWhistle();
        startRefereeRound(appState.refFilterSport);
      });
    }

    // Quiz filters & mode buttons
    const quizSportSel = byId("quiz-sport-select");
    if (quizSportSel) {
      quizSportSel.addEventListener("change", function () {
        appState.quizSport = quizSportSel.value;
        startQuizRound();
      });
    }
    const quizDiffSel = byId("quiz-diff-select");
    if (quizDiffSel) {
      quizDiffSel.addEventListener("change", function () {
        appState.quizDiff = quizDiffSel.value;
        startQuizRound();
      });
    }
    document.querySelectorAll("[data-quiz-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        appState.quizMode = btn.getAttribute("data-quiz-mode");
        syncQuizSelects();
        startQuizRound();
      });
    });

    // Lab switcher tabs
    document.querySelectorAll(".lab-tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (SR.sound) SR.sound.playClick();
        appState.activeLab = btn.getAttribute("data-lab");
        renderLab();
      });
    });

    // Keyboard shortcuts for Referee & Quiz
    document.addEventListener("keydown", function (e) {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) {
        return;
      }
      if (appState.activeView === "referee" && !appState.refFinished) {
        if (!appState.refAnswered && (e.key === "1" || e.key === "2" || e.key === "3")) {
          submitRefereeAnswer(parseInt(e.key, 10) - 1);
        } else if (appState.refAnswered && e.key === "Enter") {
          advanceReferee();
        }
      } else if (appState.activeView === "quiz" && !appState.quizFinished && appState.quizMode === "practice") {
        if (appState.quizAnswered && e.key === "Enter") {
          advanceQuiz();
        }
      }
    });

    // Initial render
    renderExplore();

    // Launch live global visitor counter
    if (typeof SR.initVisitorCounter === "function") {
      SR.initVisitorCounter();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
