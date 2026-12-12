/* English Flow — Cours d'anglais progressif illustré par des extraits de films/séries */
(() => {
  const STORAGE_KEY = "englishFlow.v2";

  const $app = document.getElementById("app");
  const $toast = document.getElementById("toast");
  const $modal = document.getElementById("universeModal");
  const $modalGrid = document.getElementById("modalUniverseGrid");

  const getModules = () => (window.COURSE && Array.isArray(window.COURSE.modules) ? window.COURSE.modules : []);
  const getUniverses = () => (Array.isArray(window.UNIVERSES) ? window.UNIVERSES : []);

  // ---------- État persisté (zéro écran de connexion) ----------
  const defaultState = () => ({
    universeId: (getUniverses()[0] && getUniverses()[0].id) || "pirates",
    progress: {}, // { [moduleId]: { clip: bool, cards: bool, expr: bool, practice: bool, bestScore: number } }
    lastModuleId: null,
    muted: false,
  });

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return Object.assign(defaultState(), raw || {});
    } catch (e) {
      return defaultState();
    }
  }

  const state = loadState();
  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  };

  // ---------- Helpers ----------
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/[.,!?;:"]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function getUniverse(id = state.universeId) {
    const list = getUniverses();
    return list.find((u) => u.id === id) || list[0];
  }

  function getModule(id) {
    return getModules().find((m) => m.id === id);
  }

  function modProg(moduleId) {
    if (!state.progress[moduleId]) {
      state.progress[moduleId] = { clip: false, cards: false, expr: false, practice: false, bestScore: 0 };
    }
    return state.progress[moduleId];
  }

  function moduleCompletion(moduleId) {
    const p = state.progress[moduleId];
    if (!p) return 0;
    let done = 0;
    if (p.clip) done++;
    if (p.cards) done++;
    if (p.expr) done++;
    if (p.practice) done++;
    return Math.round((done / 4) * 100);
  }

  function isModuleDone(moduleId) {
    const p = state.progress[moduleId];
    return !!(p && p.practice);
  }

  function globalStats() {
    const mods = getModules();
    if (!mods.length) return { pct: 0, doneCount: 0, total: 0, nextModule: null };
    let sum = 0;
    let doneCount = 0;
    let nextModule = null;
    for (const m of mods) {
      const c = moduleCompletion(m.id);
      sum += c;
      if (isModuleDone(m.id)) {
        doneCount++;
      } else if (!nextModule) {
        nextModule = m;
      }
    }
    return {
      pct: Math.round(sum / mods.length),
      doneCount,
      total: mods.length,
      nextModule: nextModule || mods[mods.length - 1],
    };
  }

  function highlightText(sentence, words) {
    const safe = esc(sentence);
    const list = (Array.isArray(words) ? words : [words]).filter(Boolean);
    if (!list.length) return safe;
    // Trier du plus long au plus court pour préserver les expressions multi-mots
    const sorted = [...new Set(list)].sort((a, b) => b.length - a.length);
    const pattern = sorted.map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    const re = new RegExp(`(?<![A-Za-z])(${pattern})(?![A-Za-z])`, "gi");
    return safe.replace(re, '<mark class="hl">$1</mark>');
  }

  let toastTimer = null;
  function toast(msg) {
    if (!$toast) return;
    $toast.textContent = msg;
    $toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $toast.classList.add("hidden"), 2600);
  }

  // ---------- Audio (Web Audio SFX + Synthèse vocale anglaise) ----------
  let audioCtx = null;
  function sfx(type) {
    if (state.muted) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const playTone = (freq, start, dur, wave = "sine", gainVal = 0.08) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };

      if (type === "ok") {
        playTone(523.25, now, 0.14, "triangle", 0.09);
        playTone(659.25, now + 0.09, 0.2, "triangle", 0.09);
      } else if (type === "bad") {
        playTone(240, now, 0.16, "sawtooth", 0.05);
        playTone(195, now + 0.1, 0.18, "sawtooth", 0.045);
      } else if (type === "step") {
        playTone(440, now, 0.1, "sine", 0.06);
        playTone(587.33, now + 0.07, 0.15, "sine", 0.06);
      } else if (type === "win") {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, now + i * 0.09, 0.28, "triangle", 0.09));
      }
    } catch (e) {}
  }

  let cachedVoice = null;
  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => /en[-_](GB|US)/i.test(v.lang) && /Samantha|Daniel|Google|Natural|Aria|Guy/i.test(v.name)) ||
      voices.find((v) => /^en[-_]/i.test(v.lang)) ||
      null
    );
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoice = pickEnglishVoice();
    };
  }

  function speak(text, rate = 0.98) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      toast("La lecture audio n'est pas disponible sur ce navigateur.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate;
      if (!cachedVoice) cachedVoice = pickEnglishVoice();
      if (cachedVoice) u.voice = cachedVoice;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function launchConfetti() {
    const layer = document.getElementById("confettiLayer");
    if (!layer) return;
    const u = getUniverse();
    const colors = [u ? u.accent : "#6366f1", u ? u.accent2 : "#22d3ee", "#22c55e", "#fbbf24", "#f472b6", "#ffffff"];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = Math.random() * 0.35 + "s";
      piece.style.animationDuration = 1.6 + Math.random() * 1.1 + "s";
      piece.style.setProperty("--drift", (Math.random() - 0.5) * 180 + "px");
      piece.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 3000);
    }
  }

  // ---------- Thème d'univers & Topbar ----------
  function applyUniverseTheme() {
    const u = getUniverse();
    if (!u) return;
    const root = document.documentElement;
    root.style.setProperty("--accent", u.accent || "#6366f1");
    root.style.setProperty("--accent2", u.accent2 || "#22d3ee");
    if (u.backdropStyle) {
      root.style.setProperty("--universe-bg", u.backdropStyle);
    }
    const img = document.getElementById("topUniversePoster");
    const nameEl = document.getElementById("topUniverseName");
    if (img) {
      img.src = u.poster || "";
      img.alt = u.name || "";
    }
    if (nameEl) {
      nameEl.textContent = `${u.emoji || "🎬"} ${u.shortName || u.name}`;
    }
  }

  function updateTopbar() {
    applyUniverseTheme();
    const stats = globalStats();
    const bar = document.getElementById("topProgressBar");
    const txt = document.getElementById("topProgressText");
    if (bar) bar.style.width = stats.pct + "%";
    if (txt) txt.textContent = `${stats.doneCount}/${stats.total} · ${stats.pct}%`;

    const muteBtn = document.getElementById("muteBtn");
    if (muteBtn) muteBtn.textContent = state.muted ? "🔇" : "🔊";

    const navCourse = document.getElementById("navCourse");
    if (navCourse) {
      navCourse.classList.toggle("active", !location.hash || location.hash === "#/");
    }
  }

  function setUniverse(id, silent = false) {
    const found = getUniverse(id);
    if (!found) return;
    state.universeId = found.id;
    saveState();
    applyUniverseTheme();
    if (!silent) {
      sfx("step");
      toast(`${found.emoji} Univers changé : ${found.name}`);
    }
    closeUniverseModal();
    render();
  }

  // ---------- Modal de sélection d'univers ----------
  function openUniverseModal() {
    if (!$modal || !$modalGrid) return;
    const current = getUniverse();
    $modalGrid.innerHTML = getUniverses()
      .map(
        (u) => `
      <button type="button" class="universe-tile ${current && current.id === u.id ? "selected" : ""}" data-pick-universe="${esc(u.id)}" style="--u-accent:${esc(u.accent)}">
        <img src="${esc(u.poster)}" alt="${esc(u.name)}" loading="lazy" />
        <div class="universe-tile-overlay">
          <span class="universe-tile-emoji">${esc(u.emoji)}</span>
          <strong>${esc(u.name)}</strong>
          <small>${esc(u.tagline)}</small>
        </div>
      </button>
    `
      )
      .join("");
    $modal.classList.remove("hidden");
  }

  function closeUniverseModal() {
    if ($modal) $modal.classList.add("hidden");
  }

  // ---------- VUE 1 : Accueil / Parcours progressif ----------
  function renderHome() {
    const mods = getModules();
    const universes = getUniverses();
    const u = getUniverse();
    const stats = globalStats();
    const nextMod = stats.nextModule || mods[0];
    const previewClip = u && nextMod && u.clips ? u.clips[nextMod.id] : null;

    const ringRadius = 26;
    const ringCirc = 2 * Math.PI * ringRadius;
    const ringOffset = ringCirc * (1 - stats.pct / 100);

    const statusText =
      stats.doneCount === 0
        ? "Prêt à démarrer ton parcours"
        : stats.doneCount === stats.total
        ? "Parcours terminé ! Bravo 🎉"
        : `Prochaine étape : Chapitre ${nextMod.number}`;

    $app.innerHTML = `
      <div class="home-view">
        <section class="hero">
          <div class="hero-copy">
            <span class="hero-kicker">Cours d'anglais progressif · Extraits de films</span>
            <h1>Apprends le vrai anglais,<br/>avec les séries que tu aimes.</h1>
            <p class="hero-sub">
              Un parcours clair étape par étape — petits mots essentiels, expressions de tous les jours et mots de liaison — illustré par de courts extraits vidéo de ton univers préféré.
            </p>

            <div class="hero-cta-row">
              ${
                nextMod
                  ? `<a href="#/module/${esc(nextMod.id)}" class="btn-primary">
                      ${stats.doneCount > 0 ? `Continuer · Chapitre ${nextMod.number}` : "Commencer le Chapitre 1"} →
                    </a>`
                  : ""
              }
              <button type="button" class="btn-secondary" id="heroPickUniverse">
                🎬 Changer de série
              </button>
            </div>

            <div class="where-card">
              <div class="ring-wrap">
                <svg class="progress-ring" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                  <circle class="ring-bg" cx="32" cy="32" r="${ringRadius}" />
                  <circle class="ring-fg" cx="32" cy="32" r="${ringRadius}"
                    stroke-dasharray="${ringCirc.toFixed(1)}"
                    stroke-dashoffset="${ringOffset.toFixed(1)}" />
                </svg>
                <span class="ring-label">${stats.pct}%</span>
              </div>
              <div class="where-text">
                <div class="where-title">Où j'en suis · <strong>${stats.doneCount}/${stats.total} chapitres</strong></div>
                <div class="where-sub">${esc(statusText)}</div>
              </div>
            </div>
          </div>

          ${
            u
              ? `
            <div class="hero-poster-card">
              <div class="hero-poster-media">
                <img class="hero-poster" src="${esc(u.poster)}" alt="${esc(u.name)}" />
                <span class="hero-poster-badge">${esc(u.emoji)} ${esc(u.name)}</span>
              </div>
              ${
                previewClip
                  ? `
                <div class="hero-quote-box">
                  <div class="hero-quote-top">
                    <span class="hero-quote-label">Extrait du chapitre ${nextMod ? nextMod.number : 1}</span>
                    <button type="button" class="audio-btn" data-speak="${esc(previewClip.lineEn)}" title="Écouter en anglais">🔊 Écouter</button>
                  </div>
                  <p class="hero-quote-en">“${highlightText(previewClip.lineEn, previewClip.focusWords)}”</p>
                  <p class="hero-quote-fr">${esc(previewClip.lineFr)}</p>
                </div>
              `
                  : ""
              }
            </div>
          `
              : ""
          }
        </section>

        <section class="universe-strip">
          <div class="section-head">
            <div>
              <h2>Choisis ta série ou ton film</h2>
              <p>Ton cours ne bouge pas — tu peux changer d'univers à tout moment pour varier les extraits.</p>
            </div>
          </div>
          <div class="universe-carousel">
            ${universes
              .map(
                (item, idx) => `
              <button type="button" class="universe-tile ${u && u.id === item.id ? "selected" : ""}"
                data-pick-universe="${esc(item.id)}"
                style="--u-accent:${esc(item.accent)}; --i:${idx}">
                <img src="${esc(item.poster)}" alt="${esc(item.name)}" loading="lazy" />
                <div class="universe-tile-overlay">
                  <span class="universe-tile-emoji">${esc(item.emoji)}</span>
                  <strong>${esc(item.shortName || item.name)}</strong>
                  <small>${esc(item.tagline)}</small>
                </div>
              </button>
            `
              )
              .join("")}
          </div>
        </section>

        <section class="path-section">
          <div class="section-head">
            <div>
              <h2>Ton parcours progressif</h2>
              <p>6 chapitres simples et concrets pour parler et comprendre l'anglais de tous les jours.</p>
            </div>
          </div>

          <div class="modules-grid">
            ${mods
              .map((m, idx) => {
                const pct = moduleCompletion(m.id);
                const done = isModuleDone(m.id);
                const isCurrent = !done && nextMod && nextMod.id === m.id;
                const statusClass = done ? "done" : isCurrent ? "current" : "upcoming";
                const statusLabel = done ? "Terminé ✓" : isCurrent ? "En cours" : pct > 0 ? `${pct}%` : "À découvrir";
                return `
                  <a href="#/module/${esc(m.id)}" class="module-card ${statusClass}" style="--m-color:${esc(m.color || "var(--accent)")}; --i:${idx}">
                    <div class="module-top">
                      <span class="module-num">Chapitre ${m.number}</span>
                      <span class="module-status">${esc(statusLabel)}</span>
                    </div>
                    <div class="module-icon">${esc(m.icon)}</div>
                    <div class="module-level">${esc(m.level)} · ${esc(m.duration || "8 min")}</div>
                    <h3>${esc(m.title)}</h3>
                    <p>${esc(m.subtitle)}</p>
                    <div class="module-bottom">
                      <div class="module-mini-bar">
                        <div class="module-mini-fill" style="width:${pct}%"></div>
                      </div>
                      <span class="module-go">${done ? "Revoir →" : "Ouvrir →"}</span>
                    </div>
                  </a>
                `;
              })
              .join("")}
          </div>
        </section>
      </div>
    `;

    const pickBtn = document.getElementById("heroPickUniverse");
    if (pickBtn) pickBtn.addEventListener("click", openUniverseModal);
  }

  // ---------- VUE 2 : Chapitre / Leçon guidée en 4 étapes ----------
  let activeLesson = {
    moduleId: null,
    step: 0, // 0: clip, 1: cards, 2: expr, 3: practice
    quickChecked: null,
    exIndex: 0,
    exScore: 0,
    exAnswered: false,
    exFinished: false,
    orderPicked: [],
    orderPool: [],
  };

  function openLesson(moduleId, resetStep = true) {
    const mod = getModule(moduleId);
    if (!mod) {
      location.hash = "#/";
      return;
    }
    state.lastModuleId = moduleId;
    saveState();

    if (resetStep || activeLesson.moduleId !== moduleId) {
      activeLesson = {
        moduleId,
        step: 0,
        quickChecked: null,
        exIndex: 0,
        exScore: 0,
        exAnswered: false,
        exFinished: false,
        orderPicked: [],
        orderPool: [],
      };
    }
    renderLesson();
  }

  function renderLesson() {
    const mod = getModule(activeLesson.moduleId);
    if (!mod) return renderHome();
    const u = getUniverse();
    const universes = getUniverses();
    const prog = modProg(mod.id);

    // Marquer la consultation des étapes passives
    if (activeLesson.step === 1 && !prog.cards) {
      prog.cards = true;
      saveState();
      updateTopbar();
    }
    if (activeLesson.step === 2 && !prog.expr) {
      prog.expr = true;
      saveState();
      updateTopbar();
    }

    const steps = [
      { idx: 0, icon: "🎬", label: "Extrait vidéo", done: prog.clip },
      { idx: 1, icon: "💡", label: "Le cours", done: prog.cards },
      { idx: 2, icon: "💬", label: "Expressions", done: prog.expr },
      { idx: 3, icon: "⚡", label: "Pratique", done: prog.practice },
    ];

    $app.innerHTML = `
      <div class="lesson-view">
        <div class="lesson-header">
          <div class="lesson-header-left">
            <a href="#/" class="btn-ghost">← Retour au parcours</a>
            <div class="lesson-title-wrap">
              <span class="lesson-kicker">Chapitre ${mod.number} · ${esc(mod.level)}</span>
              <h1>${esc(mod.icon)} ${esc(mod.title)}</h1>
              <p class="lesson-goal">${esc(mod.goal)}</p>
            </div>
          </div>

          <div class="inline-universe-switcher" aria-label="Changer d'extrait de film">
            <span class="switcher-label">Extrait :</span>
            <div class="switcher-chips">
              ${universes
                .map(
                  (item) => `
                <button type="button" class="switcher-chip ${u && u.id === item.id ? "active" : ""}"
                  data-pick-universe="${esc(item.id)}" title="${esc(item.name)}">
                  <span>${esc(item.emoji)}</span>
                  <span class="chip-name">${esc(item.shortName || item.name)}</span>
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        </div>

        <nav class="stepper" aria-label="Étapes du chapitre">
          ${steps
            .map(
              (s) => `
            <button type="button" class="step-tab ${activeLesson.step === s.idx ? "active" : ""} ${s.done ? "done" : ""}" data-go-step="${s.idx}">
              <span class="step-num">${s.done ? "✓" : s.idx + 1}</span>
              <span class="step-ico">${s.icon}</span>
              <span class="step-label">${s.label}</span>
            </button>
          `
            )
            .join("")}
        </nav>

        <section class="step-panel" id="stepPanel">
          ${renderStepBody(mod, u)}
        </section>

        <div class="lesson-footer">
          <button type="button" class="btn-ghost" id="prevStepBtn" ${activeLesson.step === 0 ? "disabled" : ""}>
            ← Étape précédente
          </button>
          ${
            activeLesson.step < 3
              ? `<button type="button" class="btn-primary" id="nextStepBtn">Étape suivante →</button>`
              : `<a href="#/" class="btn-secondary">Retour au parcours</a>`
          }
        </div>
      </div>
    `;

    bindStepEvents(mod, u);
  }

  function renderStepBody(mod, u) {
    if (activeLesson.step === 0) return renderClipStep(mod, u);
    if (activeLesson.step === 1) return renderCardsStep(mod);
    if (activeLesson.step === 2) return renderExpressionsStep(mod);
    return renderPracticeStep(mod);
  }

  // ----- Étape 1 : Extrait vidéo court + petite phrase -----
  function renderClipStep(mod, u) {
    const clip = u && u.clips ? u.clips[mod.id] : null;
    if (!clip) {
      return `<div class="empty-box">Aucun extrait configuré pour cet univers sur ce chapitre.</div>`;
    }
    const duration = Math.max(4, (clip.end || 20) - (clip.start || 0));
    const fmtSec = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
    const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(clip.videoId)}?start=${clip.start || 0}&end=${clip.end || 20}&rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=en`;
    const ytUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(clip.videoId)}&t=${clip.start || 0}s`;
    const qc = clip.quickCheck;
    const picked = activeLesson.quickChecked;

    return `
      <div class="clip-stage">
        <div class="video-column">
          <div class="video-frame-wrap">
            <iframe
              id="clipIframe"
              src="${embedUrl}"
              title="${esc(u.name)} — ${esc(clip.clipTitle || "Extrait court")}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          <div class="video-controls">
            <span class="clip-meta-pill">🎯 Synchronisé · ${fmtSec(clip.start || 0)} → ${fmtSec(clip.end || 20)} (${duration}s)</span>
            <div class="video-btns">
              <button type="button" class="btn-secondary" id="replayClipBtn">↺ Rejouer l'extrait</button>
              <a href="${ytUrl}" target="_blank" rel="noopener" class="btn-ghost">Ouvrir sur YouTube ↗</a>
            </div>
          </div>
        </div>

        <div class="quote-card">
          <div class="quote-head">
            <img class="quote-poster" src="${esc(u.poster)}" alt="${esc(u.name)}" />
            <div>
              <span class="quote-universe">${esc(u.emoji)} ${esc(u.name)}</span>
              <div class="quote-speaker">Réplique · ${esc(clip.speaker || "Extrait")}</div>
            </div>
          </div>

          <blockquote class="quote-en">“${highlightText(clip.lineEn, clip.focusWords)}”</blockquote>
          <p class="quote-fr">${esc(clip.lineFr)}</p>

          <div class="audio-row">
            <button type="button" class="audio-btn" data-speak="${esc(clip.lineEn)}">🔊 Écouter la phrase</button>
            <button type="button" class="audio-btn slow" data-speak-slow="${esc(clip.lineEn)}">🐢 Version lente</button>
          </div>

          <div class="breakdown-box">
            <h3>Ce qu'il faut repérer en anglais</h3>
            <div class="breakdown-list">
              ${(clip.breakdown || [])
                .map(
                  (b) => `
                <div class="breakdown-item">
                  <span class="bd-token">${esc(b.token)}</span>
                  <span class="bd-arrow">→</span>
                  <span class="bd-meaning">${esc(b.meaning)}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          ${
            qc
              ? `
            <div class="quick-check">
              <div class="quick-check-title">🎯 Mini-déclic sur la langue</div>
              <p class="quick-check-q">${esc(qc.question)}</p>
              <div class="quick-choices">
                ${(qc.choices || [])
                  .map((c, idx) => {
                    let cls = "choice-btn";
                    if (picked !== null) {
                      if (idx === qc.answer) cls += " correct";
                      else if (idx === picked) cls += " wrong";
                    }
                    return `<button type="button" class="${cls}" data-qc-pick="${idx}" ${picked !== null ? "disabled" : ""}>${esc(c)}</button>`;
                  })
                  .join("")}
              </div>
              ${
                picked !== null
                  ? `<div class="feedback-box ${picked === qc.answer ? "ok" : "bad"}">
                      <strong>${picked === qc.answer ? "Bien vu !" : "Presque !"}</strong> ${esc(qc.explain)}
                    </div>`
                  : ""
              }
            </div>
          `
              : ""
          }
        </div>
      </div>
    `;
  }

  // ----- Étape 2 : Cartes de cours claires et mémorables -----
  function renderCardsStep(mod) {
    const cards = mod.cards || [];
    return `
      <div class="step-intro">
        <h2>Les mots clés à maîtriser</h2>
        <p>Clique sur 🔊 pour entendre la prononciation, et retiens surtout l'astuce visuelle de chaque carte.</p>
      </div>
      <div class="cards-deck">
        ${cards
          .map(
            (c, idx) => `
          <article class="lesson-card" style="--i:${idx}">
            <div class="card-head">
              <div>
                <div class="card-word">${esc(c.word)}</div>
                ${c.phonetic ? `<div class="card-phonetic">${esc(c.phonetic)}</div>` : ""}
              </div>
              <button type="button" class="audio-btn" data-speak="${esc(c.word)}" title="Écouter le mot">🔊</button>
            </div>

            <div class="card-meaning">${esc(c.meaning)}</div>

            ${c.trick ? `<div class="card-trick"><span>💡 Astuce :</span> ${esc(c.trick)}</div>` : ""}

            <div class="card-examples">
              ${(c.examples || [])
                .map(
                  (ex) => `
                <div class="example-row">
                  <button type="button" class="mini-audio" data-speak="${esc(ex.en)}" title="Écouter l'exemple">🔊</button>
                  <div>
                    <div class="ex-en">${highlightText(ex.en, ex.highlight || c.word)}</div>
                    <div class="ex-fr">${esc(ex.fr)}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>

            ${c.pitfall ? `<div class="card-pitfall">⚠️ ${esc(c.pitfall)}</div>` : ""}
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ----- Étape 3 : Expressions du quotidien -----
  function renderExpressionsStep(mod) {
    const exprs = mod.expressions || [];
    return `
      <div class="step-intro">
        <h2>Expressions clés pour discuter tous les jours</h2>
        <p>Des tournures courtes et naturelles que les anglophones utilisent dans toutes les conversations.</p>
      </div>
      <div class="expressions-grid">
        ${exprs
          .map(
            (e, idx) => `
          <article class="expr-card" style="--i:${idx}">
            <div class="expr-head">
              <div>
                <div class="expr-en">${esc(e.en)}</div>
                <div class="expr-fr">${esc(e.fr)}</div>
              </div>
              <div class="expr-audio-btns">
                <button type="button" class="audio-btn" data-speak="${esc(e.en)}" title="Écouter">🔊</button>
                <button type="button" class="audio-btn slow" data-speak-slow="${esc(e.en)}" title="Écouter lentement">🐢</button>
              </div>
            </div>
            ${e.usage ? `<p class="expr-usage">${esc(e.usage)}</p>` : ""}
            ${
              e.dialogue
                ? `
              <div class="expr-dialogue">
                <div class="bubble bubble-a"><span>A</span> ${esc(e.dialogue.a)}</div>
                <div class="bubble bubble-b"><span>B</span> ${highlightText(e.dialogue.b, e.en)}</div>
              </div>
            `
                : ""
            }
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ----- Étape 4 : Pratique progressive -----
  function initOrderExercise(ex) {
    if (ex.type === "order") {
      activeLesson.orderPicked = [];
      activeLesson.orderPool = shuffle(ex.words.map((w, i) => ({ id: i, text: w })));
    }
  }

  function renderPracticeStep(mod) {
    const exs = mod.exercises || [];
    if (!exs.length) return `<div class="empty-box">Aucun exercice disponible.</div>`;

    if (activeLesson.exFinished) {
      const mods = getModules();
      const idx = mods.findIndex((m) => m.id === mod.id);
      const nextMod = idx >= 0 && idx + 1 < mods.length ? mods[idx + 1] : null;
      const pct = Math.round((activeLesson.exScore / exs.length) * 100);

      return `
        <div class="celebrate-card">
          <div class="celebrate-badge">${pct >= 70 ? "🎉" : "💪"}</div>
          <h2>${pct >= 70 ? "Chapitre validé !" : "Bien joué, continue comme ça !"}</h2>
          <p class="celebrate-score">Score : <strong>${activeLesson.exScore} / ${exs.length}</strong> (${pct}%)</p>
          <p class="celebrate-sub">Ta progression est sauvegardée automatiquement.</p>
          <div class="celebrate-actions">
            <button type="button" class="btn-secondary" id="retryPracticeBtn">↺ Refaire les exercices</button>
            ${
              nextMod
                ? `<a href="#/module/${esc(nextMod.id)}" class="btn-primary">Chapitre suivant : ${esc(nextMod.title)} →</a>`
                : `<a href="#/" class="btn-primary">Voir mon parcours complet →</a>`
            }
          </div>
        </div>
      `;
    }

    const ex = exs[activeLesson.exIndex];
    if (ex.type === "order" && activeLesson.orderPool.length === 0 && activeLesson.orderPicked.length === 0) {
      initOrderExercise(ex);
    }

    const barPct = Math.round((activeLesson.exIndex / exs.length) * 100);
    let bodyHtml = "";

    if (ex.type === "mcq") {
      bodyHtml = `
        <div class="choices-grid">
          ${ex.choices
            .map(
              (c, i) => `<button type="button" class="choice-btn" data-mcq="${i}">${esc(c)}</button>`
            )
            .join("")}
        </div>
      `;
    } else if (ex.type === "fill") {
      bodyHtml = `
        <form class="fill-row" id="fillForm">
          <input type="text" id="fillInput" class="fill-input" placeholder="Tape le mot en anglais…" autocomplete="off" autocapitalize="none" spellcheck="false" />
          <button type="submit" class="btn-primary">Vérifier</button>
        </form>
        ${ex.hint ? `<p class="hint-text">💡 Indice : ${esc(ex.hint)}</p>` : ""}
      `;
    } else if (ex.type === "order") {
      bodyHtml = `
        ${ex.fr ? `<p class="order-fr">🇫🇷 « ${esc(ex.fr)} »</p>` : ""}
        <div class="order-answer" id="orderAnswer">
          ${
            activeLesson.orderPicked.length
              ? activeLesson.orderPicked
                  .map((w, i) => `<button type="button" class="word-chip picked" data-unpick="${i}">${esc(w.text)}</button>`)
                  .join("")
              : `<span class="order-placeholder">Clique sur les mots ci-dessous pour former la phrase…</span>`
          }
        </div>
        <div class="order-bank" id="orderBank">
          ${activeLesson.orderPool
            .map(
              (w, i) => `<button type="button" class="word-chip ${w.used ? "used" : ""}" data-pick="${i}" ${w.used ? "disabled" : ""}>${esc(w.text)}</button>`
            )
            .join("")}
        </div>
        <div class="order-actions">
          <button type="button" class="btn-ghost" id="clearOrderBtn">Effacer</button>
          <button type="button" class="btn-primary" id="checkOrderBtn" ${activeLesson.orderPicked.length === 0 ? "disabled" : ""}>Vérifier la phrase</button>
        </div>
      `;
    }

    return `
      <div class="practice-box">
        <div class="ex-progress">
          <span>Question ${activeLesson.exIndex + 1} sur ${exs.length}</span>
          <div class="ex-bar"><div class="ex-bar-fill" style="width:${barPct}%"></div></div>
          <span>Score : ${activeLesson.exScore}</span>
        </div>

        <div class="ex-card" id="exCard">
          <div class="ex-type-tag">${
            ex.type === "mcq" ? "Choix multiple" : ex.type === "fill" ? "Complète la phrase" : "Remets dans l'ordre"
          }</div>
          <h3 class="ex-prompt">${esc(ex.prompt)}</h3>
          ${bodyHtml}
          <div id="exFeedback"></div>
        </div>
      </div>
    `;
  }

  function finishExerciseAnswer(mod, isOk, explain, correctAnswerText) {
    activeLesson.exAnswered = true;
    if (isOk) {
      activeLesson.exScore++;
      sfx("ok");
    } else {
      sfx("bad");
    }

    const exs = mod.exercises || [];
    const isLast = activeLesson.exIndex + 1 >= exs.length;
    const fb = document.getElementById("exFeedback");
    if (fb) {
      fb.innerHTML = `
        <div class="feedback-box ${isOk ? "ok" : "bad"}">
          <div class="fb-main">
            <strong>${isOk ? "✅ Exact !" : "❌ Pas tout à fait"}</strong>
            ${!isOk && correctAnswerText ? `<div class="fb-answer">Réponse attendue : <b>${esc(correctAnswerText)}</b></div>` : ""}
            <p>${esc(explain || "")}</p>
          </div>
          <div class="fb-actions">
            ${
              correctAnswerText
                ? `<button type="button" class="audio-btn" data-speak="${esc(correctAnswerText)}">🔊 Écouter</button>`
                : ""
            }
            <button type="button" class="btn-primary" id="nextExBtn">
              ${isLast ? "Voir mon résultat →" : "Question suivante →"}
            </button>
          </div>
        </div>
      `;
      const nextBtn = document.getElementById("nextExBtn");
      if (nextBtn) {
        nextBtn.focus();
        nextBtn.addEventListener("click", () => {
          if (isLast) {
            activeLesson.exFinished = true;
            const prog = modProg(mod.id);
            prog.practice = true;
            prog.bestScore = Math.max(prog.bestScore || 0, activeLesson.exScore);
            saveState();
            updateTopbar();
            sfx("win");
            launchConfetti();
          } else {
            activeLesson.exIndex++;
            activeLesson.exAnswered = false;
            activeLesson.orderPicked = [];
            activeLesson.orderPool = [];
          }
          renderLesson();
        });
      }
    }
  }

  function bindStepEvents(mod, u) {
    // Navigation par onglets d'étapes
    $app.querySelectorAll("[data-go-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-go-step"));
        if (!Number.isNaN(idx) && idx !== activeLesson.step) {
          activeLesson.step = idx;
          sfx("step");
          renderLesson();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    const prevBtn = document.getElementById("prevStepBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activeLesson.step > 0) {
          activeLesson.step--;
          renderLesson();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    const nextBtn = document.getElementById("nextStepBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (activeLesson.step === 0) {
          modProg(mod.id).clip = true;
          saveState();
          updateTopbar();
        }
        if (activeLesson.step < 3) {
          activeLesson.step++;
          sfx("step");
          renderLesson();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    // Étape 1 : Rejouer extrait + Mini-déclic
    const replayBtn = document.getElementById("replayClipBtn");
    if (replayBtn && u && u.clips && u.clips[mod.id]) {
      replayBtn.addEventListener("click", () => {
        const clip = u.clips[mod.id];
        const iframe = document.getElementById("clipIframe");
        if (iframe) {
          iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(clip.videoId)}?start=${clip.start || 0}&end=${clip.end || 20}&autoplay=1&rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=en&_=${Date.now()}`;
        }
        modProg(mod.id).clip = true;
        saveState();
        updateTopbar();
      });
    }

    $app.querySelectorAll("[data-qc-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-qc-pick"));
        const clip = u && u.clips ? u.clips[mod.id] : null;
        if (!clip || !clip.quickCheck) return;
        activeLesson.quickChecked = idx;
        modProg(mod.id).clip = true;
        saveState();
        updateTopbar();
        sfx(idx === clip.quickCheck.answer ? "ok" : "bad");
        renderLesson();
      });
    });

    // Étape 4 : Exercices
    const retryBtn = document.getElementById("retryPracticeBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        activeLesson.exIndex = 0;
        activeLesson.exScore = 0;
        activeLesson.exAnswered = false;
        activeLesson.exFinished = false;
        activeLesson.orderPicked = [];
        activeLesson.orderPool = [];
        renderLesson();
      });
    }

    const exs = mod.exercises || [];
    const ex = exs[activeLesson.exIndex];
    if (activeLesson.step === 3 && ex && !activeLesson.exFinished) {
      if (ex.type === "mcq") {
        $app.querySelectorAll("[data-mcq]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (activeLesson.exAnswered) return;
            const picked = Number(btn.getAttribute("data-mcq"));
            const ok = picked === ex.answer;
            $app.querySelectorAll("[data-mcq]").forEach((b, i) => {
              b.disabled = true;
              if (i === ex.answer) b.classList.add("correct");
              else if (i === picked) b.classList.add("wrong");
            });
            finishExerciseAnswer(mod, ok, ex.explain, ex.choices[ex.answer]);
          });
        });
      } else if (ex.type === "fill") {
        const form = document.getElementById("fillForm");
        const input = document.getElementById("fillInput");
        if (input) input.focus();
        if (form && input) {
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            if (activeLesson.exAnswered) return;
            const val = norm(input.value);
            if (!val) {
              input.focus();
              return;
            }
            const accepted = (ex.accepted || []).map(norm);
            const ok = accepted.includes(val);
            input.disabled = true;
            input.classList.add(ok ? "correct" : "wrong");
            const btn = form.querySelector("button[type=submit]");
            if (btn) btn.disabled = true;
            let fullSentence = ex.prompt.includes("___")
              ? ex.prompt.replace("___", ex.accepted[0])
              : ex.accepted[0];
            const quoted = fullSentence.match(/«([^»]+)»/);
            if (quoted) fullSentence = quoted[1].trim();
            fullSentence = fullSentence.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
            finishExerciseAnswer(mod, ok, ex.explain, fullSentence);
          });
        }
      } else if (ex.type === "order") {
        $app.querySelectorAll("[data-pick]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (activeLesson.exAnswered) return;
            const i = Number(btn.getAttribute("data-pick"));
            const item = activeLesson.orderPool[i];
            if (item && !item.used) {
              item.used = true;
              activeLesson.orderPicked.push(item);
              renderLesson();
            }
          });
        });
        $app.querySelectorAll("[data-unpick]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (activeLesson.exAnswered) return;
            const i = Number(btn.getAttribute("data-unpick"));
            const removed = activeLesson.orderPicked.splice(i, 1)[0];
            if (removed) {
              const orig = activeLesson.orderPool.find((x) => x.id === removed.id);
              if (orig) orig.used = false;
            }
            renderLesson();
          });
        });
        const clearBtn = document.getElementById("clearOrderBtn");
        if (clearBtn) {
          clearBtn.addEventListener("click", () => {
            if (activeLesson.exAnswered) return;
            activeLesson.orderPicked = [];
            activeLesson.orderPool.forEach((x) => (x.used = false));
            renderLesson();
          });
        }
        const checkBtn = document.getElementById("checkOrderBtn");
        if (checkBtn) {
          checkBtn.addEventListener("click", () => {
            if (activeLesson.exAnswered || !activeLesson.orderPicked.length) return;
            const userSentence = activeLesson.orderPicked.map((x) => x.text).join(" ");
            const expected = ex.words.join(" ");
            const ok = norm(userSentence) === norm(expected);
            checkBtn.disabled = true;
            if (clearBtn) clearBtn.disabled = true;
            finishExerciseAnswer(mod, ok, ex.explain, expected);
          });
        }
      }
    }
  }

  // ---------- Routage & événements globaux ----------
  function render() {
    updateTopbar();
    const hash = location.hash || "#/";
    const match = hash.match(/^#\/module\/([^/?#]+)/);
    if (match) {
      openLesson(decodeURIComponent(match[1]), activeLesson.moduleId !== decodeURIComponent(match[1]));
    } else {
      renderHome();
    }
  }

  // Délégation globale pour boutons audio & sélection d'univers
  document.addEventListener("click", (e) => {
    const speakEl = e.target.closest("[data-speak]");
    if (speakEl) {
      e.preventDefault();
      e.stopPropagation();
      speak(speakEl.getAttribute("data-speak"), 0.98);
      return;
    }
    const slowEl = e.target.closest("[data-speak-slow]");
    if (slowEl) {
      e.preventDefault();
      e.stopPropagation();
      speak(slowEl.getAttribute("data-speak-slow"), 0.72);
      return;
    }
    const pickU = e.target.closest("[data-pick-universe]");
    if (pickU) {
      e.preventDefault();
      const id = pickU.getAttribute("data-pick-universe");
      // Reset la mini-question de l'extrait si on change d'univers en pleine étape 1
      activeLesson.quickChecked = null;
      setUniverse(id);
      return;
    }
  });

  const universeTrigger = document.getElementById("universeTrigger");
  if (universeTrigger) universeTrigger.addEventListener("click", openUniverseModal);

  const closeModalBtn = document.getElementById("closeModalBtn");
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeUniverseModal);

  if ($modal) {
    $modal.addEventListener("click", (e) => {
      if (e.target === $modal) closeUniverseModal();
    });
  }

  const muteBtn = document.getElementById("muteBtn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      state.muted = !state.muted;
      saveState();
      updateTopbar();
      toast(state.muted ? "🔇 Sons désactivés" : "🔊 Sons activés");
    });
  }

  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  render();
})();
