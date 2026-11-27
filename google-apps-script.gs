/**
 * English Quest — back-end Google Sheets (v2 : comptes élèves)
 * À coller dans : Google Sheet > Extensions > Apps Script  (voir README.md)
 * Après chaque modification : Déployer > Gérer les déploiements > ✏️ > Version : "Nouvelle version" > Déployer.
 *
 * Onglets créés automatiquement :
 *  - "Réponses" : tout ce que l'élève envoie. Remplis les colonnes
 *                 "correction" et "note" : ça apparaît dans l'app (onglet Corrections).
 *  - "Devoirs"  : une ligne = un devoir. Il apparaît dans l'app (onglet Devoirs).
 *  - "Comptes"  : un compte par élève (prénom + code secret). Sa progression y est
 *                 sauvegardée automatiquement. Tu peux lire les colonnes, mais ne modifie
 *                 pas "pin_hash", "token" ni "data".
 *                 Pour réinitialiser le code d'un élève : vide sa cellule "pin_hash".
 *                 Il choisira un nouveau code à sa prochaine connexion.
 */

const RESP = "Réponses";
const HW = "Devoirs";
const ACC = "Comptes";
const RESP_HEADERS = ["date", "student", "type", "unit", "question", "answer", "correct", "score", "correction", "note"];
const HW_HEADERS = ["id", "title", "instructions", "due", "active"];
const ACC_HEADERS = ["username", "name", "avatar", "created", "last_seen", "xp", "level", "badges", "universes", "pin_hash", "token", "data"];
const MAX_FAILS = 6;          // tentatives de code avant blocage
const LOCK_SECONDS = 15 * 60; // durée du blocage

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let r = ss.getSheetByName(RESP);
  if (!r) {
    r = ss.insertSheet(RESP);
    r.appendRow(RESP_HEADERS);
    r.setFrozenRows(1);
    r.getRange(1, 1, 1, RESP_HEADERS.length).setFontWeight("bold").setBackground("#f4d58d");
    r.setColumnWidth(5, 300); r.setColumnWidth(6, 400); r.setColumnWidth(9, 400);
  }
  let h = ss.getSheetByName(HW);
  if (!h) {
    h = ss.insertSheet(HW);
    h.appendRow(HW_HEADERS);
    h.appendRow([1, "Présente-toi !", "Écris un petit texte (60 mots minimum) pour te présenter en anglais : ton âge, tes passions, ton personnage préféré parmi Jack Sparrow, Aragorn, Ragnar et Tommy Shelby, et pourquoi.", "", "oui"]);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, HW_HEADERS.length).setFontWeight("bold").setBackground("#b6e3c6");
    h.setColumnWidth(3, 500);
  }
  let a = ss.getSheetByName(ACC);
  if (!a) {
    a = ss.insertSheet(ACC);
    a.appendRow(ACC_HEADERS);
    a.setFrozenRows(1);
    a.getRange(1, 1, 1, ACC_HEADERS.length).setFontWeight("bold").setBackground("#bcd4f6");
    a.setColumnWidth(12, 120);
  }
  return a;
}

function sheetRows(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh) return [];
  const values = sh.getDataRange().getValues();
  const head = values.shift();
  return values.map(row => Object.fromEntries(head.map((k, i) => [k, row[i]])));
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- Comptes ----------
function key(u) {
  return String(u || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
}
function hash(username, pin) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, "eq-v2|" + username + "|" + String(pin));
  return bytes.map(b => ((b + 256) % 256).toString(16).padStart(2, "0")).join("");
}
function findAccount(username) {
  const sh = setup();
  const values = sh.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === username) {
      return { sh, row: i + 1, rec: Object.fromEntries(ACC_HEADERS.map((k, j) => [k, values[i][j]])) };
    }
  }
  return { sh, row: -1, rec: null };
}
function writeAccount(sh, row, rec) {
  const line = ACC_HEADERS.map(k => rec[k] === undefined ? "" : rec[k]);
  if (row > 0) sh.getRange(row, 1, 1, line.length).setValues([line]);
  else sh.appendRow(line);
}
function summary(rec, data) {
  try {
    const d = typeof data === "string" ? JSON.parse(data || "{}") : (data || {});
    rec.xp = d.xp || 0;
    rec.level = Math.floor(Math.sqrt((d.xp || 0) / 40)) + 1;
    rec.badges = Object.keys(d.badges || {}).length;
    rec.universes = Object.keys(d.visited || {}).join(", ");
    if (d.avatar) rec.avatar = d.avatar;
  } catch (e) {}
  return rec;
}
function rateLimited(username) {
  const c = CacheService.getScriptCache();
  return Number(c.get("fail_" + username) || 0) >= MAX_FAILS;
}
function addFail(username) {
  const c = CacheService.getScriptCache();
  const n = Number(c.get("fail_" + username) || 0) + 1;
  c.put("fail_" + username, String(n), LOCK_SECONDS);
}
function clearFails(username) { CacheService.getScriptCache().remove("fail_" + username); }

function validPin(pin) { return /^\d{4}$/.test(String(pin || "")); }

function auth(d) {
  const username = key(d.username);
  const { sh, row, rec } = findAccount(username);
  if (!rec || !d.token || String(rec.token) !== String(d.token)) return null;
  return { sh, row, rec, username };
}

function handleAccount(d) {
  const action = d.action;
  const username = key(d.username);

  if (action === "check") {
    if (!username) return { ok: false, error: "Prénom invalide." };
    const { rec } = findAccount(username);
    return { ok: true, exists: !!rec, needsPin: !!rec && !String(rec.pin_hash) };
  }

  if (action === "register") {
    if (!username || username.length < 2) return { ok: false, error: "Choisis un prénom ou pseudo (au moins 2 lettres)." };
    if (!validPin(d.pin)) return { ok: false, error: "Le code secret doit contenir exactement 4 chiffres." };
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      const { sh, row, rec } = findAccount(username);
      if (rec && String(rec.pin_hash)) return { ok: false, error: "Ce prénom est déjà pris. Connecte-toi avec ton code, ou choisis un autre pseudo." };
      const now = new Date();
      // Compte existant dont le code a été réinitialisé : on garde sa progression et son avatar.
      const data = rec && rec.data ? String(rec.data) : (typeof d.data === "string" ? d.data : JSON.stringify(d.data || {}));
      const r = summary({
        username, name: rec ? rec.name : String(d.name || username).slice(0, 40), avatar: (rec && rec.avatar) || d.avatar || "",
        created: rec ? rec.created : now, last_seen: now,
        pin_hash: hash(username, d.pin), token: rec && rec.token ? rec.token : Utilities.getUuid(),
        data,
      }, data);
      writeAccount(sh, row, r);
      return { ok: true, username, name: r.name, token: r.token, data: r.data };
    } finally { lock.releaseLock(); }
  }

  if (action === "login") {
    if (!username) return { ok: false, error: "Écris ton prénom." };
    if (rateLimited(username)) return { ok: false, error: "Trop d'essais. Réessaie dans 15 minutes." };
    const { sh, row, rec } = findAccount(username);
    if (!rec) return { ok: false, error: "Aucun compte avec ce prénom. Crée-le !", notFound: true };
    if (!String(rec.pin_hash)) return { ok: false, error: "Ton code a été réinitialisé : choisis-en un nouveau.", needsPin: true };
    if (hash(username, d.pin) !== String(rec.pin_hash)) { addFail(username); return { ok: false, error: "Code incorrect." }; }
    clearFails(username);
    rec.last_seen = new Date();
    writeAccount(sh, row, rec);
    return { ok: true, username, name: rec.name, avatar: rec.avatar, token: rec.token, data: rec.data };
  }

  if (action === "save") {
    const a = auth(d);
    if (!a) return { ok: false, error: "Session expirée. Reconnecte-toi.", auth: false };
    const data = typeof d.data === "string" ? d.data : JSON.stringify(d.data || {});
    if (data.length > 49000) return { ok: false, error: "Sauvegarde trop volumineuse." };
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      a.rec.data = data;
      a.rec.last_seen = new Date();
      summary(a.rec, data);
      writeAccount(a.sh, a.row, a.rec);
    } finally { lock.releaseLock(); }
    return { ok: true };
  }

  if (action === "load") {
    const a = auth(d);
    if (!a) return { ok: false, error: "Session expirée. Reconnecte-toi.", auth: false };
    return { ok: true, name: a.rec.name, avatar: a.rec.avatar, data: a.rec.data };
  }

  if (action === "myfeedback") {
    const a = auth(d);
    if (!a) return { ok: false, error: "Session expirée. Reconnecte-toi.", auth: false };
    const names = [a.username, key(a.rec.name)];
    const fb = sheetRows(RESP)
      .filter(r => String(r.correction || r.note).trim() !== "")
      .filter(r => names.indexOf(key(r.student)) >= 0)
      .map(r => ({ date: r.date, unit: r.unit, question: r.question, answer: r.answer, correction: r.correction, grade: r.note }));
    return { ok: true, feedback: fb };
  }

  return null;
}

// ---------- Lecture : devoirs ----------
function doGet(e) {
  setup();
  const action = (e.parameter.action || "").toLowerCase();
  if (action === "homework") return json({ homework: sheetRows(HW) });
  if (action === "version") return json({ ok: true, version: 2 });
  return json({ ok: true, message: "English Quest API", version: 2 });
}

// ---------- Écriture : réponses + comptes ----------
function doPost(e) {
  setup();
  let d = {};
  try { d = JSON.parse(e.postData.contents || "{}"); } catch (err) { return json({ ok: false, error: "JSON invalide" }); }

  if (d.action && d.action !== "submit") {
    const res = handleAccount(d);
    return json(res || { ok: false, error: "Action inconnue" });
  }

  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RESP);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sh.appendRow([
      d.date ? new Date(d.date) : new Date(),
      d.student || "", d.type || "", d.unit || "", d.question || "",
      d.answer || "", d.correct === undefined ? "" : (d.correct ? "✅" : "❌"),
      d.score || "", "", ""
    ]);
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}
