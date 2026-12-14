/**
 * ============================================================================
 * IGNITION ACADEMY — 7-DAY STUDENT EXAM RESULTS & RANKING CLOUD SYNC (FREE)
 * ============================================================================
 * 4-STEP SETUP (Takes ~2 minutes, 100% Free Forever):
 * 1. Open https://sheets.new to create a blank Google Sheet.
 * 2. Click Extensions -> Apps Script, delete any default code, and paste this file.
 * 3. Click Deploy -> New deployment -> Select type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 *    Click Deploy & authorize -> Copy the Web App URL (https://script.google.com/macros/s/.../exec).
 * 4. Paste that URL into Owner Mode -> "ওনার রেজাল্ট ও র‍্যাঙ্কিং" -> Cloud Sync URL,
 *    OR paste it into `cloudSyncUrlDefault` inside `data-chapters.js` before uploading to GitHub Pages
 *    so EVERY student's phone automatically syncs exam results to your Owner Dashboard!
 */

const SHEET_NAME = "Results_7Days";
const TTL_MS = 7 * 24 * 60 * 60 * 1000; // Exact 7-day auto-expiry
const HEADERS = [
  "id", "ts", "date", "name", "roll", "topicId", "topicLabel",
  "total", "correct", "wrong", "skipped", "score", "pct", "negOn", "timeSec"
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  } else if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function pruneExpiredRows_(sh) {
  const lastRow = sh.getLastRow();
  if (lastRow <= 1) return [];
  const now = Date.now();
  const data = sh.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  const validRows = [];
  const validObjects = [];
  let removed = 0;

  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    const ts = Number(row[1]) || 0;
    if (ts > 0 && (now - ts) >= 0 && (now - ts) <= TTL_MS) {
      validRows.push(row);
      validObjects.push({
        id: String(row[0]),
        ts: ts,
        date: String(row[2]),
        name: String(row[3]),
        roll: String(row[4]),
        topicId: String(row[5]),
        topicLabel: String(row[6]),
        total: Number(row[7]) || 0,
        correct: Number(row[8]) || 0,
        wrong: Number(row[9]) || 0,
        skipped: Number(row[10]) || 0,
        score: Number(row[11]) || 0,
        pct: Number(row[12]) || 0,
        negOn: row[13] === true || row[13] === "true",
        timeSec: Number(row[14]) || 0
      });
    } else {
      removed++;
    }
  }

  if (removed > 0) {
    sh.getRange(2, 1, lastRow - 1, HEADERS.length).clearContent();
    if (validRows.length > 0) {
      sh.getRange(2, 1, validRows.length, HEADERS.length).setValues(validRows);
    }
  }
  return validObjects;
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const rec = body.record;
    if (!rec || !rec.id || !rec.name) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Invalid record" }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    const sh = getOrCreateSheet_();
    pruneExpiredRows_(sh);
    sh.appendRow([
      String(rec.id),
      Number(rec.ts) || Date.now(),
      String(rec.date || ""),
      String(rec.name).slice(0, 60),
      String(rec.roll || "—").slice(0, 32),
      String(rec.topicId || "ALL"),
      String(rec.topicLabel || "সব টপিক"),
      Number(rec.total) || 0,
      Number(rec.correct) || 0,
      Number(rec.wrong) || 0,
      Number(rec.skipped) || 0,
      Number(rec.score) || 0,
      Number(rec.pct) || 0,
      Boolean(rec.negOn),
      Number(rec.timeSec) || 1
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const sh = getOrCreateSheet_();
    const results = pruneExpiredRows_(sh);
    return ContentService.createTextOutput(JSON.stringify({ ok: true, count: results.length, results: results }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err), results: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
