/**
 * English Quest — back-end Google Sheets
 * À coller dans : Google Sheet > Extensions > Apps Script  (voir README.md)
 *
 * Onglets créés automatiquement :
 *  - "Réponses" : tout ce que l'élève envoie. Remplis les colonnes
 *                 "correction" et "note" : ça apparaît dans l'app (onglet Corrections).
 *  - "Devoirs"  : une ligne = un devoir. Il apparaît dans l'app (onglet Devoirs).
 */

const RESP = "Réponses";
const HW = "Devoirs";
const RESP_HEADERS = ["date", "student", "type", "unit", "question", "answer", "correct", "score", "correction", "note"];
const HW_HEADERS = ["id", "title", "instructions", "due", "active"];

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

// Lecture : devoirs + corrections
function doGet(e) {
  setup();
  const action = (e.parameter.action || "").toLowerCase();
  const student = String(e.parameter.student || "").trim().toLowerCase();

  if (action === "homework") {
    return json({ homework: sheetRows(HW) });
  }
  if (action === "feedback") {
    const fb = sheetRows(RESP)
      .filter(r => String(r.correction || r.note).trim() !== "")
      .filter(r => !student || String(r.student).trim().toLowerCase() === student)
      .map(r => ({ date: r.date, unit: r.unit, question: r.question, answer: r.answer, correction: r.correction, grade: r.note }));
    return json({ feedback: fb });
  }
  return json({ ok: true, message: "English Quest API" });
}

// Écriture : réponses de l'élève
function doPost(e) {
  setup();
  const d = JSON.parse(e.postData.contents || "{}");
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
