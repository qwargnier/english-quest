/* English Quest — application (pas besoin de toucher ce fichier pour ajouter du contenu :
   univers dans content.js et units/*.js, cours dans lessons/*.js, devoirs/corrections dans le Google Sheet). */
(() => {
  const CFG = window.APP_CONFIG || {};
  const UNITS = window.UNITS || [];
  const $app = document.getElementById("app");
  const LEGACY_KEY = "englishQuest.v1";          // ancienne version (sans compte)
  const SESSION_KEY = "englishQuest.session";     // { username, token, name }
  const userKey = (u) => "englishQuest.user." + u;

  // ---------- State : un état par compte, sauvegardé localement ET dans le Google Sheet ----------
  const DEFAULTS = () => ({ name: "", avatar: "🏴‍☠️", xp: 0, progress: {}, writings: {}, homeworkDone: {}, outbox: [], seenFeedback: 0, badges: {}, streak: 0, lastDay: "", muted: false, visited: {} });
  const state = DEFAULTS();
  let session = readJSON(SESSION_KEY, null);
  function readJSON(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }
  function loadState(obj) {
    Object.keys(state).forEach((k) => delete state[k]);
    Object.assign(state, DEFAULTS(), obj || {});
  }
  if (session) loadState(readJSON(userKey(session.username), {}));

  let cloudTimer = null, syncStatus = "ok";
  const save = () => {
    if (!session) return;
    localStorage.setItem(userKey(session.username), JSON.stringify(state));
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(cloudSave, 2500);
  };
  const cloudData = () => { const { outbox, ...rest } = state; return JSON.stringify(rest); };
  async function cloudSave() {
    if (!session || !CFG.SHEET_URL) return;
    setSync("saving");
    const r = await api({ action: "save", data: cloudData() });
    if (r && r.ok) setSync("ok");
    else if (r && r.auth === false) { setSync("error"); toast("Session expirée : reconnecte-toi."); logout(true); }
    else setSync("error");
  }
  function setSync(s) {
    syncStatus = s;
    const el = document.getElementById("sync");
    if (el) { el.textContent = { ok: "☁️ sauvegardé", saving: "⏳ sauvegarde…", error: "⚠️ hors ligne" }[s]; el.className = "pill sync " + s; }
  }
  window.addEventListener("beforeunload", () => {
    if (cloudTimer && session && CFG.SHEET_URL) {
      try { navigator.sendBeacon(CFG.SHEET_URL, new Blob([JSON.stringify({ action: "save", username: session.username, token: session.token, data: cloudData() })], { type: "text/plain" })); } catch (e) {}
    }
  });
  async function api(body) {
    if (!CFG.SHEET_URL) return null;
    try {
      const r = await fetch(CFG.SHEET_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(Object.assign(session ? { username: session.username, token: session.token } : {}, body)),
      });
      return await r.json();
    } catch (e) { return null; }
  }
  function startSession(res, extra) {
    session = { username: res.username, token: res.token, name: res.name };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    let cloud = {};
    try { cloud = JSON.parse(res.data || "{}"); } catch (e) {}
    const local = readJSON(userKey(res.username), {});
    const best = (local.xp || 0) > (cloud.xp || 0) ? local : cloud;
    loadState(Object.assign({}, best, extra || {}, { name: res.name || best.name }));
    if (!state.avatar) state.avatar = res.avatar || "🏴‍☠️";
    updateStreak();
    save();
  }
  function logout(silent) {
    if (!silent && cloudTimer) { clearTimeout(cloudTimer); cloudSave(); }
    session = null; localStorage.removeItem(SESSION_KEY);
    loadState({});
    location.hash = "#/";
    router();
  }

  // ---------- Helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:"]/g, "").replace(/\s+/g, " ").trim();
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const words = (t) => (t.trim().match(/\S+/g) || []).length;
  const unitById = (id) => UNITS.find((u) => u.id === id);
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.remove("hidden");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), 2600);
  }
  function addXP(n) {
    const before = level(state.xp).n;
    state.xp += n; save();
    document.getElementById("xp").textContent = state.xp;
    const after = level(state.xp);
    if (after.n > before) { confetti(); sfx("level"); toast(`⭐ Niveau ${after.n} ! Tu es maintenant « ${after.title} »`); }
    checkBadges();
  }

  // ---------- Fun : niveaux, badges, série, sons, confettis ----------
  const LEVEL_TITLES = ["Moussaillon", "Apprenti", "Aventurier", "Explorateur", "Héros", "Champion", "Légende", "Maître des langues"];
  function level(xp) {
    const n = Math.floor(Math.sqrt(xp / 40)) + 1;
    const cur = 40 * (n - 1) ** 2, next = 40 * n ** 2;
    return { n, title: LEVEL_TITLES[Math.min(n - 1, LEVEL_TITLES.length - 1)], pct: ((xp - cur) / (next - cur)) * 100, toNext: next - xp };
  }
  const BADGES = [
    { id: "first-step", emoji: "👣", name: "Premier pas", desc: "Lire une première partie de cours", test: () => UNITS.some((u) => Object.keys(state.progress[u.id]?.read || {}).length) },
    { id: "scholar", emoji: "📚", name: "Érudit", desc: "Finir un cours en entier", test: () => UNITS.some((u) => Object.keys(state.progress[u.id]?.read || {}).length >= lessonOf(u).length && lessonOf(u).length) },
    { id: "perfect", emoji: "🎯", name: "Sans faute", desc: "Faire un sans-faute aux exercices", test: () => UNITS.some((u) => state.progress[u.id]?.perfect) },
    { id: "boss", emoji: "⚔️", name: "Tueur de boss", desc: "Vaincre un boss", test: () => UNITS.some((u) => state.progress[u.id]?.bossWon) },
    { id: "boss-3", emoji: "🐉", name: "Légende vivante", desc: "Vaincre 3 boss différents", test: () => UNITS.filter((u) => state.progress[u.id]?.bossWon).length >= 3 },
    { id: "cinephile", emoji: "🎬", name: "Cinéphile", desc: "Faire un sans-faute à « Qui a dit ça ? »", test: () => UNITS.some((u) => state.progress[u.id]?.quotesPerfect) },
    { id: "traveller", emoji: "🌍", name: "Voyageur", desc: "Visiter 5 univers", test: () => Object.keys(state.visited).length >= 5 },
    { id: "writer", emoji: "✍️", name: "Plume d'or", desc: "Envoyer une rédaction", test: () => Object.values(state.writings).some((w) => w.sent) },
    { id: "streak-3", emoji: "🔥", name: "En feu", desc: "3 jours de suite", test: () => state.streak >= 3 },
    { id: "streak-7", emoji: "🌋", name: "Inarrêtable", desc: "7 jours de suite", test: () => state.streak >= 7 },
    { id: "xp-500", emoji: "💎", name: "500 XP", desc: "Atteindre 500 XP", test: () => state.xp >= 500 },
    { id: "xp-2000", emoji: "👑", name: "2000 XP", desc: "Atteindre 2000 XP", test: () => state.xp >= 2000 },
  ];
  function checkBadges() {
    BADGES.forEach((b) => {
      if (!state.badges[b.id] && b.test()) {
        state.badges[b.id] = Date.now(); save();
        setTimeout(() => { confetti(); sfx("level"); toast(`🏅 Badge débloqué : ${b.emoji} ${b.name}`); }, 600);
        send({ type: "badge", unit: "-", question: b.name, answer: b.desc });
      }
    });
  }
  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastDay === today) return;
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    state.streak = state.lastDay === y ? state.streak + 1 : 1;
    state.lastDay = today; save();
  }
  let gameToken = 0; // invalide les chronos du boss quand on change de page / d'onglet
  let audioCtx;
  function sfx(kind) {
    if (state.muted) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { good: [660, 880], bad: [220, 160], level: [523, 659, 784, 1047], hit: [300, 500], click: [440] }[kind] || [440];
      notes.forEach((f, k) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = kind === "bad" ? "sawtooth" : "triangle"; o.frequency.value = f;
        const t = audioCtx.currentTime + k * 0.09;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + 0.2);
      });
    } catch (e) {}
  }
  function confetti(n = 90) {
    const box = document.createElement("div"); box.className = "confetti";
    const colors = ["#d4a84b", "#e0565b", "#3fb37f", "#4aa3df", "#b57edc", "#fff"];
    for (let k = 0; k < n; k++) {
      const c = document.createElement("i");
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[k % colors.length];
      c.style.animationDelay = Math.random() * 0.6 + "s";
      c.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(c);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 4000);
  }
  function floatXP(n, el) {
    const f = document.createElement("div"); f.className = "float-xp"; f.textContent = `+${n} XP`;
    const r = (el || document.body).getBoundingClientRect();
    f.style.left = r.left + r.width / 2 + "px"; f.style.top = r.top + window.scrollY + "px";
    document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
  }

  // ---------- Thème visuel par univers ----------
  function loadFonts() {
    const fams = [...new Set(UNITS.map((u) => u.skin?.font).filter(Boolean))];
    if (!fams.length) return;
    const l = document.createElement("link"); l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?" + fams.map((f) => "family=" + f.replace(/ /g, "+")).join("&") + "&display=swap";
    document.head.appendChild(l);
  }
  function applySkin(u) {
    const root = document.documentElement, fx = document.getElementById("fx");
    if (!u) {
      root.style.removeProperty("--bgimg"); root.style.removeProperty("--title-font"); root.style.removeProperty("--c");
      document.body.removeAttribute("data-unit");
      fx.innerHTML = particles("⚓ 💍 🪓 🎩 🦖 ⚡ 🌌 🏛️");
      return;
    }
    document.body.setAttribute("data-unit", u.id);
    root.style.setProperty("--c", u.theme);
    if (u.skin?.bg) root.style.setProperty("--bgimg", u.skin.bg);
    if (u.skin?.font) root.style.setProperty("--title-font", `"${u.skin.font}", "Cinzel", serif`);
    fx.innerHTML = particles(u.skin?.particles || u.emoji);
  }
  function particles(str) {
    const em = str.split(/\s+/).filter(Boolean);
    return Array.from({ length: 14 }, (_, k) => `<span style="left:${(k * 73) % 100}%;animation-delay:${-(k * 2.3) % 20}s;animation-duration:${16 + (k % 5) * 4}s;font-size:${18 + (k % 4) * 8}px">${em[k % em.length]}</span>`).join("");
  }
  function unitRank(u) {
    const r = u.ranks || ["Novice", "Apprenti", "Confirmé", "Expert", "Maître"];
    let p = unitProgress(u);
    if (state.progress[u.id]?.bossWon) p = Math.max(p, 100);
    return r[Math.min(r.length - 1, Math.floor((p / 100) * (r.length - 1) + 0.0001))];
  }
  function unitProgress(u) {
    const p = state.progress[u.id] || {};
    const L = (window.LESSONS && window.LESSONS[u.id]) || [];
    const done = Object.keys(p.ex || {}).length + Object.keys(p.read || {}).length;
    const total = u.exercises.filter((e) => e.type !== "writing").length + L.length;
    return Math.round((done / (total || 1)) * 100);
  }

  // ---------- Sync Google Sheet ----------
  async function send(record) {
    const payload = Object.assign({ date: new Date().toISOString(), student: state.name || session?.name || "" }, record);
    if (!CFG.SHEET_URL) { state.outbox.push(payload); save(); return false; }
    try {
      await fetch(CFG.SHEET_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "submit", ...payload }) });
      return true;
    } catch (e) {
      state.outbox.push(payload); save(); return false;
    }
  }
  async function flushOutbox() {
    if (!CFG.SHEET_URL || !state.outbox.length) return;
    const box = state.outbox.splice(0); save();
    for (const r of box) await send(r);
  }
  async function fetchSheet(action) {
    if (!CFG.SHEET_URL) return null;
    if (action === "feedback") {
      const r = await api({ action: "myfeedback" });
      return r && r.ok ? r : null;
    }
    try {
      const r = await fetch(`${CFG.SHEET_URL}?action=${action}`);
      return await r.json();
    } catch (e) { return null; }
  }

  // ---------- Router ----------
  const routes = {
    "": renderHome,
    unit: renderUnit,
    review: renderReview,
    homework: renderHomework,
    messages: renderMessages,
    trophies: renderTrophies,
  };
  function router() {
    gameToken++;
    document.body.classList.toggle("logged-out", !session);
    if (!session) { applySkin(null); return renderLogin(); }
    updateHeader();
    const [, page = "", arg] = (location.hash || "#/").split("/");
    if (page !== "unit") applySkin(null);
    (routes[page] || renderHome)(arg);
    window.scrollTo(0, 0);
  }
  function updateHeader() {
    const L = level(state.xp);
    document.getElementById("userName").textContent = `${state.avatar} ${state.name}`;
    document.getElementById("xp").textContent = state.xp;
    document.getElementById("lvl").textContent = L.n;
    document.getElementById("streak").textContent = state.streak;
    document.getElementById("muteBtn").textContent = state.muted ? "🔇" : "🔊";
    setSync(syncStatus);
  }
  window.addEventListener("hashchange", router);

  // ---------- Login / inscription (écran d'accueil cinéma) ----------
  const AVATARS = ["🏴‍☠️", "🧙‍♂️", "🧝", "🪓", "🎩", "🦖", "⚡", "🤖", "⚔️", "🦁", "🐉", "🦅"];
  const MEDIA = window.MEDIA || {};
  const posterOf = (u) => MEDIA[u.id]?.poster || "";
  const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  function renderLogin() {
    const posters = UNITS.filter(posterOf);
    const row = (list) => list.concat(list).map((u) => `<div class="mq-item" style="--c:${u.theme}"><img src="${posterOf(u)}" alt="${esc(u.title)}" loading="lazy" referrerpolicy="no-referrer"><span>${u.emoji}</span></div>`).join("");
    const bgVid = shuffle(UNITS.map((u) => MEDIA[u.id]?.videos?.[0]?.id).filter(Boolean))[0];
    let mode = "login", pick = AVATARS[0];

    $app.innerHTML = `
      <div class="splash">
        ${bgVid ? `<div class="splash-video" inert aria-hidden="true"><iframe src="https://www.youtube-nocookie.com/embed/${bgVid}?autoplay=1&mute=1&controls=0&loop=1&playlist=${bgVid}&modestbranding=1&playsinline=1&rel=0" allow="autoplay; encrypted-media" tabindex="-1" title="bande-annonce"></iframe></div>` : ""}
        <div class="marquee m1">${row(posters)}</div>
        <div class="marquee m2">${row(shuffle(posters))}</div>
        <div class="splash-shade"></div>
        <div class="splash-card panel">
          <div class="clap">🎬</div>
          <h1 class="glow title-anim">${esc(CFG.APP_NAME || "English Quest")}</h1>
          <p class="splash-sub">Apprends l'anglais dans <b>${UNITS.length} univers</b> de films et séries.<br>Cours, jeux, boss, bandes-annonces.</p>
          <div class="seg"><button data-m="login" class="on">Se connecter</button><button data-m="register">Créer mon compte</button></div>
          <div id="authForm"></div>
          <div id="authMsg" class="auth-msg"></div>
        </div>
      </div>`;

    const draw = () => {
      $app.querySelectorAll(".seg button").forEach((b) => b.classList.toggle("on", b.dataset.m === mode));
      const f = document.getElementById("authForm");
      f.innerHTML = `
        <input id="uName" type="text" placeholder="Ton prénom ou pseudo" autocomplete="username" maxlength="30" />
        <input id="uPin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Code secret (4 chiffres)" autocomplete="${mode === "login" ? "current-password" : "new-password"}" />
        ${mode === "register" ? `
          <input id="uPin2" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Confirme ton code" autocomplete="new-password" />
          <div class="small">Choisis ton avatar</div>
          <div class="avatars">${AVATARS.map((a) => `<button type="button" class="av ${a === pick ? "on" : ""}" data-a="${a}">${a}</button>`).join("")}</div>
          <div class="small hint">⚠️ Retiens bien ton prénom et ton code : ils te permettront de retrouver ta progression sur n'importe quel téléphone ou ordinateur.</div>` : `
          <div class="small hint">Pas encore de compte ? Clique sur « Créer mon compte ».</div>`}
        <button class="btn big" id="go">${mode === "login" ? "▶ Entrer dans l'aventure" : "✨ Créer mon compte"}</button>`;
      f.querySelectorAll(".av").forEach((b) => (b.onclick = () => { pick = b.dataset.a; f.querySelectorAll(".av").forEach((x) => x.classList.toggle("on", x === b)); sfx("click"); }));
      f.querySelectorAll("input").forEach((i) => (i.onkeydown = (e) => { if (e.key === "Enter") go(); }));
      f.querySelector("#go").onclick = go;
      window.focus();
      f.querySelector("#uName").focus();
    };
    const msg = (t, ok) => { const m = document.getElementById("authMsg"); m.textContent = t || ""; m.className = "auth-msg " + (ok ? "ok" : "err"); };

    async function go() {
      const name = document.getElementById("uName").value.trim();
      const pin = document.getElementById("uPin").value.trim();
      if (name.length < 2) return msg("Écris ton prénom ou pseudo (au moins 2 lettres).");
      if (!/^\d{4}$/.test(pin)) return msg("Le code secret doit faire exactement 4 chiffres.");
      if (!CFG.SHEET_URL) return msg("L'app n'est pas reliée au Google Sheet (config.js).");
      const btn = document.getElementById("go"); btn.disabled = true; msg("⏳ Connexion…", true);
      let res;
      if (mode === "register") {
        const pin2 = document.getElementById("uPin2").value.trim();
        if (pin !== pin2) { btn.disabled = false; return msg("Les deux codes ne sont pas identiques."); }
        const legacy = readJSON(LEGACY_KEY, null);
        const start = Object.assign(DEFAULTS(), legacy && legacy.xp ? legacy : {}, { name, avatar: pick });
        delete start.outbox;
        res = await api({ action: "register", username: name, name, pin, avatar: pick, data: JSON.stringify(start) });
        if (res && res.ok && res.token) { if (legacy) localStorage.removeItem(LEGACY_KEY); startSession(res, { name: res.name || name, avatar: pick }); }
      } else {
        res = await api({ action: "login", username: name, pin });
        if (res && res.ok && res.token) startSession(res);
        else if (res && res.notFound) { mode = "register"; draw(); document.getElementById("uName").value = name; }
        else if (res && res.needsPin) { mode = "register"; draw(); document.getElementById("uName").value = name; }
      }
      if (!res) { btn.disabled = false; return msg("Impossible de joindre le serveur. Vérifie ta connexion internet."); }
      if (res.ok && !res.token) { btn.disabled = false; return msg("Le serveur n'est pas encore à jour (script Google à redéployer). Préviens " + (CFG.TEACHER_NAME || "ton prof") + " !"); }
      if (!res.ok) { btn.disabled = false; return msg(res.error || "Erreur."); }
      msg("");
      send({ type: mode === "register" ? "inscription" : "connexion", unit: "-", question: mode === "register" ? "Nouveau compte" : "Connexion", answer: state.avatar });
      confetti(); sfx("level");
      toast(mode === "register" ? `🎉 Bienvenue ${state.name} ! Ton compte est créé.` : `👋 Content de te revoir, ${state.name} !`);
      router(); checkBadges(); updateBadges();
    }

    $app.querySelectorAll(".seg button").forEach((b) => (b.onclick = () => { mode = b.dataset.m; msg(""); draw(); }));
    draw();
  }

  // ---------- Home ----------
  function renderHome() {
    const L = level(state.xp);
    const nBadges = Object.keys(state.badges).length;
    const last = UNITS.find((u) => u.id === state.lastUnit);
    const withVid = UNITS.filter((u) => MEDIA[u.id]?.videos?.length);
    const day = Math.floor(Date.now() / 864e5);
    const fu = withVid[day % (withVid.length || 1)];
    const featured = fu ? { u: fu, v: MEDIA[fu.id].videos[0] } : null;
    $app.innerHTML = `
      <section class="panel hero">
        <div class="hero-top">
          <div class="hero-avatar">${state.avatar}</div>
          <div style="flex:1">
            <h1>Welcome back, ${esc(state.name)}!</h1>
            <div class="small">Niveau <b>${L.n}</b> · ${esc(L.title)} · encore ${L.toNext} XP avant le niveau ${L.n + 1}</div>
            <div class="progress xpbar"><div style="width:${L.pct}%"></div></div>
          </div>
        </div>
        <div class="stats">
          <div class="stat"><b>${state.xp}</b><span>XP</span></div>
          <div class="stat"><b>🔥 ${state.streak}</b><span>jour${state.streak > 1 ? "s" : ""} de suite</span></div>
          <a class="stat" href="#/trophies"><b>🏅 ${nBadges}/${BADGES.length}</b><span>badges</span></a>
          <div class="stat"><b>⚔️ ${UNITS.filter((u) => state.progress[u.id]?.bossWon).length}/${UNITS.length}</b><span>boss vaincus</span></div>
        </div>
        ${last ? `<a class="btn" href="#/unit/${last.id}" style="margin-top:14px">▶ Reprendre : ${last.emoji} ${esc(last.title)}</a>` : ""}
      </section>
      ${featured ? `
      <section class="featured" style="--c:${featured.u.theme}">
        <div class="featured-media" data-vid="${featured.v.id}">
          <img src="${ytThumb(featured.v.id)}" alt="" referrerpolicy="no-referrer">
          <button class="play" aria-label="Lire la bande-annonce">▶</button>
        </div>
        <div class="featured-info">
          <div class="small">🎞️ BANDE-ANNONCE DU JOUR</div>
          <h2>${featured.u.emoji} ${esc(featured.u.title)}</h2>
          <p class="small">${esc(featured.v.title)}</p>
          <p>Regarde-la en anglais, puis lance-toi dans la mission : <b>${esc(featured.u.subtitle)}</b>.</p>
          <a class="btn" href="#/unit/${featured.u.id}">Entrer dans l'univers →</a>
        </div>
      </section>` : ""}
      <h2 class="section-title">🎬 Choisis ton univers</h2>
      <div class="grid">
        ${UNITS.map((u) => {
          const p = unitProgress(u), won = state.progress[u.id]?.bossWon;
          return `
          <a class="card movie" href="#/unit/${u.id}" style="--c:${u.theme};--cardbg:${u.skin?.bg || "var(--panel)"};--cf:'${u.skin?.font || "Cinzel"}'">
            <div class="poster ${posterOf(u) ? "has-img" : ""}">
              ${posterOf(u) ? `<img src="${posterOf(u)}" alt="${esc(u.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}
              <div class="emoji">${u.emoji}</div>
              ${won ? `<div class="won" title="Boss vaincu">⚔️</div>` : ""}
              ${MEDIA[u.id]?.videos?.length ? `<div class="has-trailer">▶ bande-annonce</div>` : ""}
            </div>
            <h3>${esc(u.title)}</h3>
            <div class="sub">${esc(u.subtitle)}</div>
            <div class="tagline">« ${esc(u.tagline || "")} »</div>
            <div class="progress"><div style="width:${p}%"></div></div>
            <div class="small" style="margin-top:6px">${p}% · Grade : <b>${esc(unitRank(u))}</b></div>
          </a>`;
        }).join("")}
      </div>
      <h2 class="section-title">🧰 Entraînement</h2>
      <div class="grid">
        <a class="card" href="#/review" style="--c:#7d5ba6">
          <div class="emoji">📜</div><h3>Verbes irréguliers</h3><div class="sub">10 verbes au hasard, illimité</div>
        </a>
        <a class="card" href="#/homework" style="--c:#3fb37f">
          <div class="emoji">✍️</div><h3>Devoirs</h3><div class="sub">Donnés par ${esc(CFG.TEACHER_NAME || "ton prof")}</div>
        </a>
        <a class="card" href="#/trophies" style="--c:#d4a84b">
          <div class="emoji">🏆</div><h3>Salle des trophées</h3><div class="sub">${nBadges} badge${nBadges > 1 ? "s" : ""} débloqué${nBadges > 1 ? "s" : ""}</div>
        </a>
      </div>
      <p class="small" style="margin-top:30px;text-align:center">
        Connecté en tant que <b>${esc(state.name)}</b> · <a href="#" id="logout">Se déconnecter</a> · <a href="#" id="avatarBtn">Changer d'avatar</a>
        ${!CFG.SHEET_URL ? ` · <a href="#" id="export">Exporter mes réponses</a>` : ""}
      </p>`;
    document.getElementById("logout").onclick = (e) => { e.preventDefault(); if (confirm("Se déconnecter ? Ta progression est sauvegardée, tu la retrouveras avec ton prénom et ton code.")) logout(); };
    const fm = $app.querySelector(".featured-media");
    if (fm) fm.onclick = () => playVideo(fm, fm.dataset.vid);
    document.getElementById("avatarBtn").onclick = (e) => {
      e.preventDefault();
      const i = AVATARS.indexOf(state.avatar);
      state.avatar = AVATARS[(i + 1) % AVATARS.length]; save(); updateHeader(); renderHome();
    };
    const ex = document.getElementById("export");
    if (ex) ex.onclick = (e) => {
      e.preventDefault();
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `english-quest-${state.name}.json`; a.click();
    };
  }

  // ---------- Trophées ----------
  function renderTrophies() {
    $app.innerHTML = `
      <div class="unit-head" style="--c:var(--gold)"><a href="#/" class="small">← Retour</a><h1>🏆 Salle des trophées</h1><p>Débloque tous les badges et deviens une légende.</p></div>
      <div class="badges">${BADGES.map((b) => {
        const got = state.badges[b.id];
        return `<div class="badge-card ${got ? "got" : ""}"><div class="be">${got ? b.emoji : "🔒"}</div><b>${esc(b.name)}</b><div class="small">${esc(b.desc)}</div>${got ? `<div class="small">✅ ${new Date(got).toLocaleDateString("fr-FR")}</div>` : ""}</div>`;
      }).join("")}</div>
      <h2 class="section-title">🎖️ Tes grades</h2>
      <div class="panel"><table class="irr"><tr><th>Univers</th><th>Grade</th><th>Progression</th><th>Boss</th></tr>
      ${UNITS.map((u) => `<tr><td>${u.emoji} ${esc(u.title)}</td><td><b>${esc(unitRank(u))}</b></td><td>${unitProgress(u)}%</td><td>${state.progress[u.id]?.bossWon ? "⚔️ vaincu" : "–"}</td></tr>`).join("")}
      </table></div>`;
  }

  // ---------- Unit ----------
  function renderUnit(id) {
    const u = unitById(id);
    if (!u) return renderHome();
    applySkin(u);
    state.lastUnit = u.id; state.visited[u.id] = true; save(); checkBadges();
    $app.innerHTML = `
      <div class="unit-hero" style="--c:${u.theme}">
        <a href="#/" class="small">← Tous les univers</a>
        <div class="unit-title">
          ${posterOf(u) ? `<img class="unit-poster" src="${posterOf(u)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ""}
          <span class="big-emoji">${u.emoji}</span><div><h1>${esc(u.title)}</h1><div class="tagline">« ${esc(u.tagline || "")} »</div></div>
        </div>
        <p>${esc(u.intro)}</p>
        <div class="rankline">Grade : <b>${esc(unitRank(u))}</b> · ${unitProgress(u)}% <div class="progress"><div style="width:${unitProgress(u)}%"></div></div></div>
      </div>
      <div class="tabs" style="--c:${u.theme}">
        ${MEDIA[u.id]?.videos?.length ? `<button data-t="cinema">🎞️ Ciné-club</button>` : ""}
        <button data-t="lesson">📖 Cours</button>
        <button data-t="vocab">🃏 Vocabulaire</button>
        <button data-t="quiz">🎯 Quiz</button>
        <button data-t="ex">⚔️ Exercices</button>
        ${u.quotes?.length ? `<button data-t="quotes">🎬 Qui a dit ça ?</button>` : ""}
        <button data-t="boss" class="boss-tab">${u.boss?.emoji || "👹"} Boss</button>
        <button data-t="write">✍️ Rédaction</button>
      </div>
      <div id="tab" style="--c:${u.theme}"></div>`;
    const tabs = { cinema: tabCinema, lesson: tabLesson, vocab: tabVocab, quiz: tabVocabQuiz, ex: tabExercises, write: tabWriting, quotes: tabQuotes, boss: tabBoss };
    const btns = $app.querySelectorAll(".tabs button");
    btns.forEach((b) => (b.onclick = () => {
      btns.forEach((x) => x.classList.toggle("active", x === b));
      gameToken++;
      sfx("click");
      tabs[b.dataset.t](u, document.getElementById("tab"));
    }));
    ([...btns].find((b) => b.dataset.t === "lesson") || btns[0]).click();
  }

  // --- Lecteur YouTube (chargé seulement au clic, avec repli vers YouTube)
  function playVideo(box, id) {
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=en" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="vidéo"></iframe>
      <a class="yt-fallback" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">La vidéo ne se lance pas ? Ouvrir sur YouTube ↗</a>`;
    box.classList.add("playing");
  }

  // --- Ciné-club : bandes-annonces + mission d'écoute
  function tabCinema(u, el) {
    const vids = MEDIA[u.id]?.videos || [];
    const key = `${u.id}-cinema`;
    const w = state.writings[key] || {};
    el.innerHTML = `
      <div class="panel cinema">
        <div class="small">🎞️ CINÉ-CLUB · Regarde en anglais (sous-titres anglais si possible)</div>
        <div class="screen" data-vid="${vids[0].id}">
          <img src="${ytThumb(vids[0].id)}" alt="" referrerpolicy="no-referrer">
          <button class="play" aria-label="Lire">▶</button>
        </div>
        <h3 class="now">${esc(vids[0].title)}</h3>
        ${vids.length > 1 ? `<div class="playlist">${vids.map((v, k) => `<button class="pl ${k === 0 ? "on" : ""}" data-k="${k}"><img src="${ytThumb(v.id)}" alt="" referrerpolicy="no-referrer"><span>${esc(v.title)}</span></button>`).join("")}</div>` : ""}
      </div>
      <div class="panel ex">
        <h3 style="margin-top:0">🎧 Mission d'écoute</h3>
        <ol>
          <li>Regarde la bande-annonce <b>une première fois</b> sans rien écrire.</li>
          <li>Regarde-la <b>une deuxième fois</b> et note <b>5 mots ou expressions en anglais</b> que tu as entendus ou lus.</li>
          <li>Écris <b>3 phrases en anglais</b> : qui sont les personnages ? Que se passe-t-il ? Est-ce que tu as envie de voir le film et pourquoi ?</li>
        </ol>
        <textarea id="cineTxt" placeholder="5 words I heard: ...&#10;&#10;In this trailer, ...">${esc(w.text || "")}</textarea>
        <div class="wc"><span id="cineCnt">0</span> mots ${w.sent ? "· ✅ envoyé le " + new Date(w.sent).toLocaleDateString("fr-FR") : ""}</div>
        <div class="row" style="justify-content:flex-start;margin-top:10px">
          <button class="btn" id="cineSend">Envoyer à ${esc(CFG.TEACHER_NAME || "mon prof")} (+20 XP)</button>
        </div>
      </div>`;
    const screen = el.querySelector(".screen");
    screen.onclick = () => !screen.classList.contains("playing") && playVideo(screen, screen.dataset.vid);
    el.querySelectorAll(".pl").forEach((b) => (b.onclick = () => {
      const v = vids[+b.dataset.k];
      el.querySelectorAll(".pl").forEach((x) => x.classList.toggle("on", x === b));
      el.querySelector(".now").textContent = v.title;
      screen.dataset.vid = v.id; playVideo(screen, v.id);
    }));
    const ta = el.querySelector("#cineTxt"), cnt = el.querySelector("#cineCnt");
    const upd = () => { cnt.textContent = words(ta.value); state.writings[key] = { ...(state.writings[key] || {}), text: ta.value }; save(); };
    ta.oninput = upd; cnt.textContent = words(ta.value);
    el.querySelector("#cineSend").onclick = async () => {
      if (words(ta.value) < 15) return toast("Écris au moins 5 mots + 3 phrases !");
      const first = !state.writings[key].sent;
      state.writings[key].sent = Date.now(); save();
      await send({ type: "cine-club", unit: u.id, question: "Mission d'écoute : bande-annonce", answer: ta.value });
      if (first) addXP(20);
      confetti(); toast("🎬 Envoyé !" + (first ? " +20 XP" : ""));
      tabCinema(u, el);
    };
  }

  const lessonOf = (u) => (window.LESSONS && window.LESSONS[u.id]) || u.lesson || [];
  function lessonRead(u) { return ((state.progress[u.id] || {}).read) || {}; }

  function tabLesson(u, el, start) {
    const L = lessonOf(u);
    if (!L.length) { el.innerHTML = '<div class="panel">Cours à venir.</div>'; return; }
    let i = start ?? Math.min((state.progress[u.id] || {}).lastSection || 0, L.length - 1);

    const draw = () => {
      const read = lessonRead(u);
      const nRead = Object.keys(read).length;
      el.innerHTML = `
        <div class="lesson-layout">
          <aside class="panel toc">
            <div class="small"><b>Sommaire</b> · ${nRead}/${L.length} lues</div>
            <div class="progress"><div style="width:${(nRead / L.length) * 100}%"></div></div>
            <ol>${L.map((s, k) => `<li class="${k === i ? "cur" : ""}"><a href="#" data-k="${k}">${read[k] ? "✅ " : ""}${esc(s.title.replace(/^\d+\.\s*/, ""))}</a></li>`).join("")}</ol>
          </aside>
          <div class="lesson-main">
            <section class="panel lesson">
              <div class="small">Partie ${i + 1} / ${L.length}</div>
              <h2>${esc(L[i].title)}</h2>
              ${L[i].html}
            </section>
            <div class="row lesson-nav">
              <button class="btn ghost" id="lp" ${i === 0 ? "disabled" : ""}>← Précédent</button>
              <button class="btn" id="ln">${i === L.length - 1 ? "✅ Terminé : vers le vocabulaire" : "J'ai compris, suite →"}</button>
            </div>
          </div>
        </div>`;
      el.querySelectorAll(".toc a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); go(+a.dataset.k); }));
      el.querySelector("#lp").onclick = () => go(i - 1);
      el.querySelector("#ln").onclick = () => {
        markRead(i);
        if (i === L.length - 1) return $app.querySelectorAll(".tabs button")[1].click();
        go(i + 1);
      };
      // Bouton "écouter" sur les exemples en anglais
      el.querySelectorAll(".lesson blockquote, .lesson .story p").forEach((b) => {
        const s = document.createElement("button");
        s.className = "say"; s.title = "Écouter"; s.textContent = "🔊";
        s.onclick = () => speak(b.innerText.replace("🔊", ""));
        b.appendChild(s);
      });
    };
    const go = (k) => { i = k; const p = (state.progress[u.id] = state.progress[u.id] || {}); p.lastSection = i; save(); draw(); el.scrollIntoView({ behavior: "smooth" }); };
    const markRead = (k) => {
      const p = (state.progress[u.id] = state.progress[u.id] || {});
      p.read = p.read || {};
      if (!p.read[k]) {
        p.read[k] = true; save(); addXP(5); sfx("good");
        send({ type: "cours-lu", unit: u.id, question: L[k].title, answer: "lu" });
      }
    };
    draw();
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    const s = new SpeechSynthesisUtterance(text); s.lang = "en-GB"; s.rate = 0.9;
    speechSynthesis.cancel(); speechSynthesis.speak(s);
  }

  function tabVocab(u, el) {
    let i = 0;
    const draw = () => {
      const v = u.vocab[i];
      el.innerHTML = `
        <div class="panel flash-wrap">
          <div class="small">Carte ${i + 1} / ${u.vocab.length} — clique pour retourner</div>
          <div class="flash" id="card">
            <div class="flash-inner">
              <div class="flash-face"><div class="word">${esc(v.en)}</div><div class="ex">${esc(v.example)}</div></div>
              <div class="flash-face back"><div class="word">${esc(v.fr)}</div></div>
            </div>
          </div>
          <div class="row">
            <button class="btn ghost" id="prev">←</button>
            <button class="btn ghost" id="say">🔊 Écouter</button>
            <button class="btn ghost" id="next">→</button>
          </div>
        </div>
        <section class="panel"><h3>Liste complète</h3>
          <table class="irr"><tr><th>English</th><th>Français</th><th>Exemple</th></tr>
          ${u.vocab.map((x) => `<tr><td><b>${esc(x.en)}</b></td><td>${esc(x.fr)}</td><td><i>${esc(x.example)}</i></td></tr>`).join("")}
          </table></section>`;
      el.querySelector("#card").onclick = (e) => e.currentTarget.classList.toggle("flipped");
      el.querySelector("#prev").onclick = () => { i = (i - 1 + u.vocab.length) % u.vocab.length; draw(); };
      el.querySelector("#next").onclick = () => { i = (i + 1) % u.vocab.length; draw(); };
      el.querySelector("#say").onclick = () => speak(`${v.en}. ${v.example}`);
    };
    draw();
  }

  function tabVocabQuiz(u, el) {
    const qs = shuffle(u.vocab).slice(0, 8);
    let i = 0, score = 0;
    const draw = () => {
      if (i >= qs.length) {
        addXP(score * 2); if (score >= qs.length - 1) confetti();
        send({ type: "quiz-vocab", unit: u.id, question: "Quiz vocabulaire", answer: `${score}/${qs.length}`, correct: score === qs.length, score: `${score}/${qs.length}` });
        el.innerHTML = `<div class="panel" style="text-align:center"><div class="score">Score : ${score} / ${qs.length}</div><p>+${score * 2} XP</p><button class="btn" id="again">Recommencer</button></div>`;
        el.querySelector("#again").onclick = () => tabVocabQuiz(u, el);
        return;
      }
      const v = qs[i];
      const fromEn = Math.random() < 0.5;
      const opts = shuffle([v, ...shuffle(u.vocab.filter((x) => x !== v)).slice(0, 3)]);
      el.innerHTML = `
        <div class="panel ex">
          <div class="small">Question ${i + 1} / ${qs.length}</div>
          <div class="q" style="font-size:1.3rem">${fromEn ? `Que veut dire <b>« ${esc(v.en)} »</b> ?` : `Comment dit-on <b>« ${esc(v.fr)} »</b> ?`}</div>
          <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(fromEn ? o.fr : o.en)}</button>`).join("")}</div>
          <div id="fb"></div>
        </div>`;
      el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
        const ok = opts[+b.dataset.k] === v;
        if (ok) score++;
        sfx(ok ? "good" : "bad");
        el.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (opts[+x.dataset.k] === v) x.classList.add("good"); });
        if (!ok) b.classList.add("bad");
        el.querySelector("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}">${ok ? "✅ Correct !" : `❌ C'était « ${esc(v.en)} » = « ${esc(v.fr)} »`}<br><i>${esc(v.example)}</i></div>
          <div class="row" style="margin-top:12px"><button class="btn" id="nx">Suivant →</button></div>`;
        el.querySelector("#nx").onclick = () => { i++; draw(); };
      }));
    };
    draw();
  }

  // --- Exercises
  function tabExercises(u, el) {
    const list = u.exercises.map((e, idx) => ({ ...e, idx })).filter((e) => e.type !== "writing");
    const results = {};
    el.innerHTML = list.map((e, n) => `<div class="panel ex" id="ex${e.idx}"><div class="q"><span class="num">${n + 1}.</span>${exQuestion(e)}</div><div class="body"></div><div class="fbk"></div></div>`).join("") +
      `<div class="panel" style="text-align:center"><div class="score" id="sc">Réponds à toutes les questions</div></div>`;

    const finish = (e, ok, given) => {
      results[e.idx] = ok;
      sfx(ok ? "good" : "bad");
      if (ok) floatXP(5, el.querySelector(`#ex${e.idx}`));
      const box = el.querySelector(`#ex${e.idx} .fbk`);
      const good = e.type === "mcq" ? e.options[e.answer] : e.type === "order" ? e.answer : (e.answers || [])[0];
      box.innerHTML = `<div class="feedback ${ok ? "good" : "bad"}">${ok ? "✅ Bien joué !" : `❌ Réponse attendue : <b>${esc(good)}</b>`}${e.explain ? `<br><span class="small">💡 ${esc(e.explain)}</span>` : ""}</div>`;
      send({ type: "exercice", unit: u.id, question: e.q || e.fr || e.answer, answer: given, correct: ok });
      const done = Object.keys(results).length;
      if (done === list.length) {
        const score = Object.values(results).filter(Boolean).length;
        const p = (state.progress[u.id] = state.progress[u.id] || {});
        p.ex = p.ex || {};
        list.forEach((x) => (p.ex[x.idx] = true));
        p.best = `${Math.max(parseInt(p.best) || 0, score)}/${list.length}`;
        if (score === list.length) { p.perfect = true; confetti(150); }
        else if (score >= list.length * 0.7) confetti(60);
        save(); addXP(score * 5);
        send({ type: "bilan", unit: u.id, question: "Score exercices", answer: `${score}/${list.length}`, score: `${score}/${list.length}` });
        const msg = score === list.length ? "🏆 SANS FAUTE ! Légendaire !" : score >= list.length * 0.7 ? "💪 Très bien joué !" : score >= list.length * 0.5 ? "👍 Pas mal, continue !" : "📖 Relis le cours et retente ta chance !";
        el.querySelector("#sc").innerHTML = `${msg}<br>Score : ${score} / ${list.length} · +${score * 5} XP<br><button class="btn" id="redo" style="margin-top:10px">Recommencer</button>`;
        el.querySelector("#redo").onclick = () => tabExercises(u, el);
      }
    };

    list.forEach((e) => {
      const body = el.querySelector(`#ex${e.idx} .body`);
      if (e.type === "mcq") {
        body.innerHTML = `<div class="opts">${e.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
        body.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
          const k = +b.dataset.k, ok = k === e.answer;
          body.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === e.answer) x.classList.add("good"); });
          if (!ok) b.classList.add("bad");
          finish(e, ok, e.options[k]);
        }));
      } else if (e.type === "gap" || e.type === "translate") {
        body.innerHTML = `<div class="inline"><input type="text" placeholder="${e.type === "gap" ? "Ta réponse" : "Ta traduction en anglais"}" /><button class="btn">Valider</button></div>${e.hint ? `<div class="small" style="margin-top:6px">Indice : ${esc(e.hint)}</div>` : ""}`;
        const inp = body.querySelector("input"), btn = body.querySelector("button");
        const check = () => {
          if (!inp.value.trim()) return;
          const ok = e.answers.some((a) => norm(a) === norm(inp.value));
          inp.disabled = btn.disabled = true;
          inp.style.borderColor = ok ? "var(--good)" : "var(--bad)";
          finish(e, ok, inp.value);
        };
        btn.onclick = check; inp.onkeydown = (ev) => { if (ev.key === "Enter") check(); };
      } else if (e.type === "order") {
        let picked = [];
        const pool = shuffle(e.words.map((w, k) => ({ w, k })));
        const draw = () => {
          body.innerHTML = `<div class="chips">${picked.map((p) => `<button class="chip" data-k="${p.k}">${esc(p.w)}</button>`).join("") || '<span class="small">Clique sur les mots dans l\'ordre…</span>'}</div>
            <div class="chips">${pool.filter((p) => !picked.includes(p)).map((p) => `<button class="chip" data-k="${p.k}">${esc(p.w)}</button>`).join("")}</div>
            <button class="btn" ${picked.length !== e.words.length ? "disabled" : ""}>Valider</button>`;
          const [top, bottom] = body.querySelectorAll(".chips");
          top.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { picked = picked.filter((p) => p.k !== +c.dataset.k); draw(); }));
          bottom.querySelectorAll(".chip").forEach((c) => (c.onclick = () => { picked.push(pool.find((p) => p.k === +c.dataset.k)); draw(); }));
          body.querySelector(".btn").onclick = () => {
            const given = picked.map((p) => p.w).join(" ");
            const ok = norm(given) === norm(e.answer);
            body.querySelectorAll("button").forEach((b) => (b.disabled = true));
            finish(e, ok, given);
          };
        };
        draw();
      }
    });
  }
  function exQuestion(e) {
    if (e.type === "translate") return `Traduis : <i>« ${esc(e.fr)} »</i>`;
    if (e.type === "order") return "Remets les mots dans l'ordre :";
    return esc(e.q).replace(/___/g, "<b>_____</b>");
  }

  // --- Qui a dit ça ? (citations de films)
  function tabQuotes(u, el) {
    const qs = shuffle(u.quotes || []);
    let i = 0, score = 0;
    const draw = () => {
      if (i >= qs.length) {
        const perfect = score === qs.length;
        if (perfect) { (state.progress[u.id] = state.progress[u.id] || {}).quotesPerfect = true; save(); confetti(140); }
        addXP(score * 3);
        send({ type: "citations", unit: u.id, question: "Qui a dit ça ?", answer: `${score}/${qs.length}`, score: `${score}/${qs.length}` });
        el.innerHTML = `<div class="panel" style="text-align:center"><div class="big-emoji">🎬</div><div class="score">${perfect ? "Cinéphile absolu !" : "Fin de la séance !"} ${score} / ${qs.length}</div><p>+${score * 3} XP</p><button class="btn" id="again">Rejouer</button></div>`;
        el.querySelector("#again").onclick = () => tabQuotes(u, el);
        return;
      }
      const q = qs[i];
      el.innerHTML = `
        <div class="panel quote-card">
          <div class="small">Réplique ${i + 1} / ${qs.length}</div>
          <blockquote class="movie-quote">“${esc(q.quote)}”</blockquote>
          <div class="row"><button class="btn ghost" id="say">🔊 Écouter</button></div>
          <div class="q" style="text-align:center">Qui a dit ça ?</div>
          <div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <div id="fb"></div>
        </div>`;
      el.querySelector("#say").onclick = () => speak(q.quote);
      el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
        const ok = +b.dataset.k === q.answer;
        if (ok) score++;
        sfx(ok ? "good" : "bad");
        el.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.answer) x.classList.add("good"); });
        if (!ok) b.classList.add("bad");
        el.querySelector("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}">${ok ? "✅ Exact !" : `❌ C'était <b>${esc(q.who)}</b>`}</div>
          <div class="row" style="margin-top:12px"><button class="btn" id="nx">Suivant →</button></div>`;
        el.querySelector("#nx").onclick = () => { i++; draw(); };
      }));
    };
    draw();
  }

  // --- Combat de boss : questions mélangées, chrono, 3 vies
  function tabBoss(u, el) {
    const boss = u.boss || { name: "The Boss", emoji: "👹", intro: "Un boss t'attend !" };
    const pool = [];
    u.exercises.forEach((e) => { if (e.type === "mcq") pool.push({ q: e.q, options: e.options, answer: e.answer, explain: e.explain }); });
    u.vocab.forEach((v) => {
      const wrong = shuffle(u.vocab.filter((x) => x !== v)).slice(0, 3).map((x) => x.fr);
      const options = shuffle([v.fr, ...wrong]);
      pool.push({ q: `Que veut dire « ${v.en} » ?`, options, answer: options.indexOf(v.fr) });
    });
    const rounds = shuffle(pool).slice(0, 12);
    const BOSS_HP = 10, TIME = 15;
    let hp = BOSS_HP, lives = 3, i = 0, timer = null, t = TIME, combo = 0, token;

    el.innerHTML = `
      <div class="panel boss-intro">
        <div class="boss-big">${boss.emoji}</div>
        <h2>${esc(boss.name)}</h2>
        <p>${esc(boss.intro)}</p>
        <p class="small">⚔️ Chaque bonne réponse inflige des dégâts (un combo en inflige plus). ❤️ Tu as 3 vies. ⏱️ ${TIME} secondes par question.</p>
        <button class="btn big" id="fight">⚔️ COMBATTRE</button>
        ${state.progress[u.id]?.bossWon ? `<p class="small">Déjà vaincu ✅, mais tu peux recommencer pour l'XP.</p>` : ""}
      </div>`;
    el.querySelector("#fight").onclick = () => { token = ++gameToken; sfx("level"); round(); };

    const end = (won) => {
      clearInterval(timer);
      if (won) {
        const p = (state.progress[u.id] = state.progress[u.id] || {});
        const first = !p.bossWon; p.bossWon = true; save();
        confetti(200); sfx("level");
        addXP(first ? 100 : 30);
        send({ type: "boss", unit: u.id, question: `Boss : ${boss.name}`, answer: `Victoire (${lives} vie(s) restante(s))`, correct: true });
        el.innerHTML = `<div class="panel boss-intro win"><div class="boss-big defeated">${boss.emoji}</div><h2>VICTOIRE !</h2><p>${esc(boss.name)} est vaincu. Ton grade : <b>${esc(unitRank(u))}</b></p><p>+${first ? 100 : 30} XP</p><button class="btn" id="again">Rejouer</button></div>`;
      } else {
        sfx("bad");
        send({ type: "boss", unit: u.id, question: `Boss : ${boss.name}`, answer: `Défaite (boss à ${hp}/${BOSS_HP} PV)`, correct: false });
        el.innerHTML = `<div class="panel boss-intro lose"><div class="boss-big">${boss.emoji}</div><h2>DÉFAITE…</h2><p>${esc(boss.name)} s'en sort cette fois. Révise le cours et reviens plus fort !</p><button class="btn" id="again">Revanche ⚔️</button></div>`;
      }
      el.querySelector("#again").onclick = () => tabBoss(u, el);
    };

    function round() {
      if (token !== gameToken) return clearInterval(timer);
      if (hp <= 0) return end(true);
      if (lives <= 0 || i >= rounds.length) return end(hp <= 0);
      const r = rounds[i]; t = TIME;
      el.innerHTML = `
        <div class="panel boss-arena">
          <div class="arena-top">
            <div class="fighter"><div class="avatar-big">${state.avatar}</div><div>${"❤️".repeat(lives)}${"🖤".repeat(3 - lives)}</div></div>
            <div class="vs">VS</div>
            <div class="fighter"><div class="avatar-big boss-anim" id="bossFace">${boss.emoji}</div><div class="hpbar"><div style="width:${(hp / BOSS_HP) * 100}%"></div></div><div class="small">${esc(boss.name)} · ${hp}/${BOSS_HP} PV</div></div>
          </div>
          <div class="timer"><div id="tbar"></div></div>
          ${combo >= 2 ? `<div class="combo">🔥 COMBO x${combo}</div>` : ""}
          <div class="q" style="font-size:1.2rem;text-align:center">${esc(r.q).replace(/___/g, "<b>_____</b>")}</div>
          <div class="opts">${r.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
          <div id="fb"></div>
        </div>`;
      const bar = el.querySelector("#tbar");
      clearInterval(timer);
      timer = setInterval(() => {
        if (token !== gameToken) return clearInterval(timer);
        t -= 0.1; bar.style.width = (t / TIME) * 100 + "%";
        if (t <= 0) { clearInterval(timer); answer(-1); }
      }, 100);
      el.querySelectorAll(".opt").forEach((b) => (b.onclick = () => answer(+b.dataset.k)));
      function answer(k) {
        clearInterval(timer);
        const ok = k === r.answer;
        el.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === r.answer) x.classList.add("good"); });
        if (ok) {
          combo++; const dmg = combo >= 3 ? 2 : 1; hp = Math.max(0, hp - dmg);
          sfx("hit"); el.querySelector("#bossFace").classList.add("hit");
          el.querySelector("#fb").innerHTML = `<div class="feedback good">💥 Touché ! -${dmg} PV${dmg > 1 ? " (combo !)" : ""}</div>`;
        } else {
          combo = 0; lives--;
          sfx("bad"); el.querySelector(".boss-arena").classList.add("shake");
          if (k >= 0) el.querySelector(`.opt[data-k="${k}"]`).classList.add("bad");
          el.querySelector("#fb").innerHTML = `<div class="feedback bad">${k < 0 ? "⏱️ Trop lent !" : "🩸 Raté !"} Tu perds une vie.${r.explain ? `<br><span class="small">💡 ${esc(r.explain)}</span>` : ""}</div>`;
        }
        i++;
        setTimeout(round, ok ? 900 : 2200);
      }
    }
  }

  // --- Writing (texte libre corrigé par le prof)
  function tabWriting(u, el) {
    const items = u.exercises.filter((e) => e.type === "writing");
    el.innerHTML = items.map((e, n) => {
      const key = `${u.id}-${n}`, w = state.writings[key] || {};
      return `<div class="panel ex">
        <div class="q">✍️ ${esc(e.prompt)}</div>
        <textarea data-key="${key}" placeholder="Write in English here...">${esc(w.text || "")}</textarea>
        <div class="wc"><span class="cnt">0</span> mots (minimum ${e.minWords || 0}) ${w.sent ? "· ✅ envoyé le " + new Date(w.sent).toLocaleDateString("fr-FR") : ""}</div>
        <div class="row" style="justify-content:flex-start;margin-top:10px">
          <button class="btn send">Envoyer à ${esc(CFG.TEACHER_NAME || "mon prof")}</button>
          <span class="small">Ton brouillon est sauvegardé automatiquement.</span>
        </div></div>`;
    }).join("") || '<div class="panel">Pas de rédaction pour cette unité.</div>';
    el.querySelectorAll(".ex").forEach((box, n) => {
      const e = items[n], ta = box.querySelector("textarea"), key = ta.dataset.key, cnt = box.querySelector(".cnt");
      const upd = () => { cnt.textContent = words(ta.value); state.writings[key] = { ...(state.writings[key] || {}), text: ta.value }; save(); };
      ta.oninput = upd; upd();
      box.querySelector(".send").onclick = async () => {
        if (words(ta.value) < (e.minWords || 0)) return toast(`Encore un effort : au moins ${e.minWords} mots !`);
        state.writings[key].sent = Date.now(); save();
        const ok = await send({ type: "redaction", unit: u.id, question: e.prompt, answer: ta.value });
        addXP(30); confetti();
        toast(ok ? "📨 Envoyé ! +30 XP" : "Enregistré (sera envoyé dès que la connexion au Sheet est configurée)");
        tabWriting(u, el);
      };
    });
  }

  // ---------- Review: irregular verbs ----------
  function renderReview() {
    const verbs = shuffle(window.IRREGULAR_VERBS || []).slice(0, 10);
    let i = 0, score = 0;
    $app.innerHTML = `<div class="unit-head" style="--c:#7d5ba6"><a href="#/" class="small">← Retour</a><h1>📜 Verbes irréguliers</h1><p>Donne le prétérit et le participe passé. 10 verbes au hasard à chaque partie.</p></div><div id="rv" style="--c:#7d5ba6"></div>`;
    const el = document.getElementById("rv");
    const draw = () => {
      if (i >= verbs.length) {
        addXP(score * 3);
        send({ type: "irreguliers", unit: "review", question: "Verbes irréguliers", answer: `${score}/${verbs.length}`, score: `${score}/${verbs.length}` });
        el.innerHTML = `<div class="panel" style="text-align:center"><div class="score">${score} / ${verbs.length}</div><p>+${score * 3} XP</p><button class="btn" id="again">Rejouer</button></div>`;
        return (el.querySelector("#again").onclick = renderReview);
      }
      const [base, pret, part, fr] = verbs[i];
      el.innerHTML = `<div class="panel ex">
        <div class="small">${i + 1} / ${verbs.length}</div>
        <div class="q" style="font-size:1.4rem"><b>${esc(base)}</b> <span class="small">(${esc(fr)})</span></div>
        <div class="inline"><input id="p1" type="text" placeholder="Prétérit" /><input id="p2" type="text" placeholder="Participe passé" /><button class="btn" id="ok">Valider</button></div>
        <div id="fb"></div></div>`;
      const p1 = el.querySelector("#p1"); p1.focus();
      const check = () => {
        const ok1 = pret.split("/").some((x) => norm(x) === norm(p1.value));
        const ok2 = norm(part) === norm(el.querySelector("#p2").value);
        const ok = ok1 && ok2; if (ok) score++;
        sfx(ok ? "good" : "bad");
        el.querySelector("#fb").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}">${ok ? "✅" : "❌"} ${esc(base)} – <b>${esc(pret)}</b> – <b>${esc(part)}</b></div><div class="row" style="margin-top:10px"><button class="btn" id="nx">Suivant →</button></div>`;
        el.querySelector("#ok").disabled = true;
        const nx = el.querySelector("#nx"); nx.focus(); nx.onclick = () => { i++; draw(); };
      };
      el.querySelector("#ok").onclick = check;
      el.querySelectorAll("input").forEach((x) => (x.onkeydown = (ev) => { if (ev.key === "Enter") check(); }));
    };
    draw();
  }

  // ---------- Homework (défini par le prof dans le Google Sheet) ----------
  async function renderHomework() {
    $app.innerHTML = `<div class="unit-head" style="--c:#3fb37f"><a href="#/" class="small">← Retour</a><h1>✍️ Devoirs</h1><p>Les devoirs donnés par ${esc(CFG.TEACHER_NAME || "ton prof")}.</p></div><div id="hw" style="--c:#3fb37f"><div class="panel">Chargement…</div></div>`;
    const el = document.getElementById("hw");
    const data = await fetchSheet("homework");
    if (!data) {
      el.innerHTML = `<div class="panel">${CFG.SHEET_URL ? "Impossible de charger les devoirs pour le moment." : "Les devoirs apparaîtront ici quand le Google Sheet sera connecté (voir README)."}</div>`;
      return;
    }
    const list = (data.homework || []).filter((h) => h.id && String(h.active).toLowerCase() !== "non");
    if (!list.length) { el.innerHTML = `<div class="panel">🎉 Aucun devoir pour l'instant !</div>`; return; }
    el.innerHTML = list.map((h) => {
      const draft = state.homeworkDone[h.id] || {};
      return `<div class="panel ex" data-id="${esc(h.id)}">
        <h3 style="margin-top:0">${esc(h.title)}</h3>
        ${h.due ? `<div class="small">📅 À rendre pour le ${esc(new Date(h.due).toLocaleDateString("fr-FR"))}</div>` : ""}
        <p style="white-space:pre-wrap">${esc(h.instructions)}</p>
        <textarea placeholder="Ta réponse...">${esc(draft.text || "")}</textarea>
        <div class="row" style="justify-content:flex-start;margin-top:10px">
          <button class="btn">${draft.sent ? "Renvoyer" : "Envoyer"}</button>
          <span class="small">${draft.sent ? "✅ envoyé le " + new Date(draft.sent).toLocaleDateString("fr-FR") : ""}</span>
        </div></div>`;
    }).join("");
    el.querySelectorAll(".ex").forEach((box) => {
      const id = box.dataset.id, ta = box.querySelector("textarea"), h = list.find((x) => String(x.id) === id);
      ta.oninput = () => { state.homeworkDone[id] = { ...(state.homeworkDone[id] || {}), text: ta.value }; save(); };
      box.querySelector(".btn").onclick = async () => {
        if (!ta.value.trim()) return toast("Ta réponse est vide !");
        state.homeworkDone[id] = { text: ta.value, sent: Date.now() }; save();
        await send({ type: "devoir", unit: "devoir-" + id, question: h.title, answer: ta.value });
        addXP(40); toast("📨 Devoir envoyé ! +40 XP"); renderHomework();
      };
    });
  }

  // ---------- Corrections ----------
  async function renderMessages() {
    $app.innerHTML = `<div class="unit-head" style="--c:var(--gold)"><a href="#/" class="small">← Retour</a><h1>📬 Corrections</h1><p>Les retours de ${esc(CFG.TEACHER_NAME || "ton prof")} sur tes rédactions et devoirs.</p></div><div id="ms"><div class="panel">Chargement…</div></div>`;
    const el = document.getElementById("ms");
    const data = await fetchSheet("feedback");
    if (!data) { el.innerHTML = `<div class="panel">${CFG.SHEET_URL ? "Impossible de charger les corrections." : "Les corrections apparaîtront ici quand le Google Sheet sera connecté."}</div>`; return; }
    const list = (data.feedback || []).reverse();
    state.seenFeedback = list.length; save(); updateBadges(0, 0);
    el.innerHTML = list.length ? list.map((f) => `
      <div class="panel msg">
        <div class="meta">${esc(new Date(f.date).toLocaleDateString("fr-FR"))} · ${esc(f.unit)} ${f.grade ? ` · <b style="color:var(--gold)">Note : ${esc(f.grade)}</b>` : ""}</div>
        <div class="small" style="margin-top:6px">${esc(f.question)}</div>
        <div class="answer">${esc(f.answer)}</div>
        <div class="corr">💬 ${esc(f.correction)}</div>
      </div>`).join("") : `<div class="panel">Pas encore de correction. Envoie une rédaction !</div>`;
  }

  async function updateBadges(hw, fb) {
    const set = (id, n) => { const b = document.getElementById(id); b.textContent = n; b.classList.toggle("hidden", !n); };
    if (hw !== undefined) { set("hwBadge", hw); set("fbBadge", fb); return; }
    if (!CFG.SHEET_URL || !session) return;
    const [h, f] = await Promise.all([fetchSheet("homework"), fetchSheet("feedback")]);
    const pending = (h?.homework || []).filter((x) => x.id && String(x.active).toLowerCase() !== "non" && !state.homeworkDone[x.id]?.sent).length;
    const newFb = Math.max(0, (f?.feedback || []).length - (state.seenFeedback || 0));
    set("hwBadge", pending); set("fbBadge", newFb);
  }

  // ---------- Boot ----------
  document.getElementById("appName").textContent = CFG.APP_NAME || "English Quest";
  document.title = CFG.APP_NAME || "English Quest";
  document.getElementById("muteBtn").onclick = () => { state.muted = !state.muted; save(); updateHeader(); };
  loadFonts();
  if (session) updateStreak();
  router();
  if (session && CFG.SHEET_URL) {
    api({ action: "load" }).then((r) => {
      if (r && r.auth === false) { toast("Session expirée : reconnecte-toi."); return logout(true); }
      if (r && r.ok && r.data) {
        let cloud = {}; try { cloud = JSON.parse(r.data); } catch (e) {}
        if ((cloud.xp || 0) > (state.xp || 0)) { loadState(Object.assign({}, cloud, { outbox: state.outbox })); save(); router(); toast("☁️ Progression récupérée depuis ton compte"); }
        else if ((cloud.xp || 0) < (state.xp || 0)) cloudSave();
      }
    });
  }
  checkBadges();
  flushOutbox();
  updateBadges();
})();
