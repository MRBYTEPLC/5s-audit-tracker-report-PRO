// ============================================================
// 5S AUDIT TRACKER — Google Apps Script Backend
// Toyota Production System (TPS) aligned checklist
// ============================================================

const SS = SpreadsheetApp.getActiveSpreadsheet();

const SH = {
  AUDITORS : 'AUDITORS',
  LINES    : 'LINES',
  CHECKLIST: 'CHECKLIST',
  AUDITS   : 'AUDITS',
  ACTIONS  : 'ACTIONS',
  DASHBOARD: 'DASHBOARD'
};

function doGet(e) {
  return HtmlService
    .createHtmlOutputFromFile('index')
    .setTitle('5S Audit Tracker')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ── SETUP ────────────────────────────────────────────────────
function setupSheets() {
  _setupAuditors();
  _setupLines();
  _setupChecklist();
  _setupAudits();
  _setupActions();
  _setupDashboard();
  SpreadsheetApp.flush();
  Logger.log('✅ Setup complete');
}

function _setupAuditors() {
  let sh = SS.getSheetByName(SH.AUDITORS) || SS.insertSheet(SH.AUDITORS);
  sh.clearContents();
  sh.getRange(1,1,1,4).setValues([['ID','NAME','PIN','ACTIVE']]);
  sh.getRange(2,1,3,4).setValues([
    [1,'John Smith','1234',true],
    [2,'Maria Garcia','5678',true],
    [3,'Carlos Ruiz','9012',true]
  ]);
  sh.setFrozenRows(1);
}

function _setupLines() {
  let sh = SS.getSheetByName(SH.LINES) || SS.insertSheet(SH.LINES);
  sh.clearContents();
  sh.getRange(1,1,1,3).setValues([['ID','LINE','ACTIVE']]);
  sh.getRange(2,1,4,3).setValues([
    [1,'ASSY LINE 1',true],
    [2,'ASSY LINE 2',true],
    [3,'PRESS LINE',true],
    [4,'WELD LINE',true]
  ]);
  sh.setFrozenRows(1);
}

function _setupChecklist() {
  let sh = SS.getSheetByName(SH.CHECKLIST) || SS.insertSheet(SH.CHECKLIST);
  sh.clearContents();
  // Toyota Production System (TPS) aligned 5S checklist — 5 items per S
  const items = [
    // 1S — SORT (Seiri)
    [1,1,'1.1','Red Tag system: are there any unidentified, unused, or obsolete items (tools, fixtures, WIP, paperwork) without a red tag at the station?'],
    [2,1,'1.2','Is all WIP at the station within the standard quantity defined by standardized work / kanban (no overproduction stock)?'],
    [3,1,'1.3','Are personal items, unused PPE, or unauthorized objects kept out of the work area and away from the line?'],
    [4,1,'1.4','Are all documents, work instructions, and labels current (no expired revisions, no obsolete control numbers)?'],
    [5,1,'1.5','Has a red-tag / unnecessary-item review been completed since the last audit, with items removed or sent to the holding area?'],
    // 2S — SET IN ORDER (Seiton)
    [6,2,'2.1','Does every tool, fixture, and gauge have a labeled home location (shadow board, foam-cut tray, marked shelf) and is it stored there?'],
    [7,2,'2.2','Are floor markings (aisle lines, station boundaries, WIP zones, safety zones) intact, visible, and followed?'],
    [8,2,'2.3','Are frequently used items positioned within the operator\'s normal reach per motion-economy principles (no extra walking, reaching, or bending)?'],
    [9,2,'2.4','Are containers, bins, and kanban cards correctly labeled, color-coded, and oriented so the next required part is visually obvious (FIFO respected)?'],
    [10,2,'2.5','Is mobile equipment (carts, totes, tooling on wheels) parked in its designated marked location when not in use?'],
    // 3S — SHINE (Seiso)
    [11,3,'3.1','Is the equipment, workstation, and floor free of oil, dust, chips, or debris (clean-as-inspection standard)?'],
    [12,3,'3.2','Are there any leaks (oil, air, coolant) and, if present, are they red-tagged and reported through the andon / maintenance process?'],
    [13,3,'3.3','Is the shift cleaning checklist (Seiso schedule) posted, signed, and up to date for this line?'],
    [14,3,'3.4','Are safety devices, guards, sensors, and fire/emergency equipment clean, unobstructed, and free of visible damage?'],
    [15,3,'3.5','Are operators following dress code / PPE requirements while performing cleaning and inspection tasks?'],
    // 4S — STANDARDIZE (Seiketsu)
    [16,4,'4.1','Is the visual standard (reference photo or sketch of "how it should look") posted, and does the current condition match it?'],
    [17,4,'4.2','Are standardized work instructions (SOP, Standardized Work Chart, takt time, work sequence) visible and current at the station?'],
    [18,4,'4.3','Are abnormality controls in place — andon triggers, color-coded tags, or visual alarms — clearly marked and functional?'],
    [19,4,'4.4','Is the 5S responsibility map (who cleans/checks what, and when) posted and assigned by name or role?'],
    [20,4,'4.5','Are floor markings, signage, and labels standardized in color and format, consistent with the plant-wide standard?'],
    // 5S — SUSTAIN (Shitsuke)
    [21,5,'5.1','Can the operator at this station explain the 5S standard for their area without prompting (ownership of the standard)?'],
    [22,5,'5.2','Is there evidence of a routine 5S self-check by the team leader / group leader, in addition to the formal audit?'],
    [23,5,'5.3','Are open items from the previous 5S audit closed or actively in progress with a visible owner and due date?'],
    [24,5,'5.4','Is a layered audit / leader standard work confirmation for 5S documented for this area (supervisor or manager sign-off)?'],
    [25,5,'5.5','Is continuous improvement visible — has a kaizen idea or standard update related to 5S been implemented or proposed recently?']
  ];
  sh.getRange(1,1,1,4).setValues([['ID','S','CODE','DESCRIPTION']]);
  sh.getRange(2,1,items.length,4).setValues(items);
  sh.setFrozenRows(1);
}

function _setupAudits() {
  let sh = SS.getSheetByName(SH.AUDITS) || SS.insertSheet(SH.AUDITS);
  sh.clearContents();
  sh.getRange(1,1,1,8).setValues([[
    'AUDIT_ID','TIMESTAMP','AUDITOR_ID','AUDITOR_NAME','LINE_ID','LINE_NAME','ITEM_CODE','RESULT'
  ]]);
  sh.setFrozenRows(1);
}

function _setupActions() {
  let sh = SS.getSheetByName(SH.ACTIONS) || SS.insertSheet(SH.ACTIONS);
  sh.clearContents();
  sh.getRange(1,1,1,12).setValues([[
    'ACTION_ID','AUDIT_ID','TIMESTAMP','AUDITOR_NAME','LINE_NAME',
    'ITEM_CODE','PROBLEM','ROOT_CAUSE','ACTION','PLANNED_DATE','ACTUAL_DATE','STATUS'
  ]]);
  sh.setFrozenRows(1);
}

function _setupDashboard() {
  let sh = SS.getSheetByName(SH.DASHBOARD) || SS.insertSheet(SH.DASHBOARD);
  sh.clearContents();
  sh.getRange('A1').setValue('DASHBOARD — auto-calculated. Do not edit manually.');
}

// ── Safe sheet reader — skips header, returns [] if empty ────
function _readSheet(name) {
  const sh = SS.getSheetByName(name);
  if (!sh) return [];
  const last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, sh.getLastColumn()).getValues();
}

// ── AUTH ─────────────────────────────────────────────────────
function login(name, pin) {
  const data = _readSheet(SH.AUDITORS);
  for (let i = 0; i < data.length; i++) {
    if (data[i][1] === name && String(data[i][2]) === String(pin) && data[i][3]) {
      return { ok: true, id: data[i][0], name: data[i][1] };
    }
  }
  return { ok: false };
}

function getAuditors() {
  return _readSheet(SH.AUDITORS).filter(r => r[3]).map(r => ({ id: r[0], name: r[1] }));
}

function getLines() {
  return _readSheet(SH.LINES).filter(r => r[2]).map(r => ({ id: r[0], name: r[1] }));
}

function getChecklist() {
  return _readSheet(SH.CHECKLIST).map(r => ({ id: r[0], s: r[1], code: r[2], description: r[3] }));
}

// ── LAST AUDIT CONTEXT ───────────────────────────────────────
function getLastAudit(lineId) {
  const auData = _readSheet(SH.AUDITS).filter(r => String(r[4]) === String(lineId));
  if (!auData.length) return null;

  auData.sort((a,b) => new Date(b[1]) - new Date(a[1]));
  const lastId = auData[0][0];
  const lastRows = auData.filter(r => r[0] === lastId);
  const ts = lastRows[0][1];
  const auditor = lastRows[0][3];
  const items = {};
  lastRows.forEach(r => { items[r[6]] = r[7]; });

  const acData = _readSheet(SH.ACTIONS).filter(r => r[1] === lastId);
  const actions = acData.map(r => ({
    code: r[5], problem: r[6], rootCause: r[7], action: r[8],
    plannedDate: r[9] ? Utilities.formatDate(new Date(r[9]), Session.getScriptTimeZone(), 'yyyy-MM-dd') : '',
    status: r[11]
  }));

  return { auditId: lastId, timestamp: ts, auditor, items, actions };
}

// ── SUBMIT AUDIT ─────────────────────────────────────────────
function submitAudit(payload) {
  const auditId = 'AUD-' + new Date().getTime();
  const ts = new Date();
  const auSh = SS.getSheetByName(SH.AUDITS);
  const acSh = SS.getSheetByName(SH.ACTIONS);

  payload.items.forEach(item => {
    auSh.appendRow([
      auditId, ts, payload.auditorId, payload.auditorName,
      payload.lineId, payload.lineName, item.code, item.result
    ]);
  });

  payload.actions.forEach(ac => {
    const actionId = 'AC-' + new Date().getTime() + '-' + Math.random().toString(36).substr(2,4);
    acSh.appendRow([
      actionId, auditId, ts, payload.auditorName, payload.lineName,
      ac.code, ac.problem, ac.rootCause, ac.action,
      ac.plannedDate ? new Date(ac.plannedDate) : '',
      '', 'OPEN'
    ]);
  });

  SpreadsheetApp.flush();
  return { ok: true, auditId };
}

// ── DASHBOARD ─────────────────────────────────────────────────
function getDashboardData() {
  try {
    const auData = _readSheet(SH.AUDITS);
    const acData = _readSheet(SH.ACTIONS);

    if (!auData.length) {
      return { byLine: [], byMonth: [], openActions: 0, recentAudits: [] };
    }

    // Group rows by auditId
    const audits = {};
    auData.forEach(r => {
      const id = r[0];
      if (!id) return;
      if (!audits[id]) audits[id] = { auditId: id, ts: r[1], auditor: r[3], lineId: r[4], line: r[5], ok: 0, total: 0 };
      audits[id].total++;
      if (r[7] === 'OK') audits[id].ok++;
    });

    const tz = Session.getScriptTimeZone();
    const auditList = Object.values(audits).map(a => ({
      ...a,
      score: a.total ? Math.round((a.ok / a.total) * 100) : 0,
      month: Utilities.formatDate(new Date(a.ts), tz, 'yyyy-MM')
    }));
    auditList.sort((a,b) => new Date(b.ts) - new Date(a.ts));

    // By line
    const lineMap = {};
    auditList.forEach(a => {
      if (!lineMap[a.line]) lineMap[a.line] = [];
      lineMap[a.line].push({ month: a.month, score: a.score, auditor: a.auditor });
    });
    const byLine = Object.entries(lineMap).map(([line, list]) => ({
      line,
      latest: list[0].score,
      auditor: list[0].auditor,
      trend: list.slice(0, 6).reverse()
    }));

    // By month
    const monthMap = {};
    auditList.forEach(a => {
      if (!monthMap[a.month]) monthMap[a.month] = [];
      monthMap[a.month].push(a.score);
    });
    const byMonth = Object.entries(monthMap)
      .map(([m, scores]) => ({ month: m, avg: Math.round(scores.reduce((s,v)=>s+v,0)/scores.length) }))
      .sort((a,b) => a.month.localeCompare(b.month))
      .slice(-12);

    // Open actions
    const openActions = acData.filter(r => r[11] === 'OPEN').length;

    // Recent 5 audits
    const recentAudits = auditList.slice(0, 5).map(a => ({
      auditId: a.auditId,
      line: a.line,
      auditor: a.auditor,
      score: a.score,
      ts: Utilities.formatDate(new Date(a.ts), tz, 'yyyy-MM-dd HH:mm')
    }));

    return { byLine, byMonth, openActions, recentAudits };
  } catch(e) {
    Logger.log('getDashboardData error: ' + e);
    return { byLine: [], byMonth: [], openActions: 0, recentAudits: [], error: e.toString() };
  }
}

// ── HISTORY ──────────────────────────────────────────────────
function getLineHistory(lineName) {
  try {
    const tz = Session.getScriptTimeZone();
    // If empty string, return all lines
    const auData = _readSheet(SH.AUDITS).filter(r => !lineName || r[5] === lineName);
    const acData = _readSheet(SH.ACTIONS).filter(r => !lineName || r[4] === lineName);

    if (!auData.length) return [];

    const audits = {};
    auData.forEach(r => {
      const id = r[0];
      if (!id) return;
      if (!audits[id]) audits[id] = { auditId: id, ts: r[1], auditor: r[3], line: r[5], ok: 0, total: 0, items: {} };
      audits[id].total++;
      if (r[7] === 'OK') audits[id].ok++;
      audits[id].items[r[6]] = r[7];
    });

    return Object.values(audits)
      .map(a => ({
        auditId: a.auditId,
        line: a.line,
        auditor: a.auditor,
        score: Math.round((a.ok / a.total) * 100),
        ts: Utilities.formatDate(new Date(a.ts), tz, 'yyyy-MM-dd HH:mm'),
        items: a.items,
        actions: acData.filter(r => r[1] === a.auditId).map(r => ({
          code: r[5], problem: r[6], action: r[8],
          plannedDate: r[9] ? Utilities.formatDate(new Date(r[9]), tz, 'yyyy-MM-dd') : '',
          status: r[11]
        }))
      }))
      .sort((a,b) => b.ts.localeCompare(a.ts));
  } catch(e) {
    Logger.log('getLineHistory error: ' + e);
    return [];
  }
}

// ── ALL ACTIONS (for Actions tab) ────────────────────────────
function getAllActions() {
  try {
    const tz = Session.getScriptTimeZone();
    const acData = _readSheet(SH.ACTIONS);
    if (!acData.length) return [];

    const today = new Date();
    today.setHours(0,0,0,0);

    return acData.map(r => {
      const plannedDate = r[9] ? new Date(r[9]) : null;
      const overdue = plannedDate && r[11] === 'OPEN' && plannedDate < today;
      return {
        actionId: r[0],
        auditId: r[1],
        ts: Utilities.formatDate(new Date(r[2]), tz, 'yyyy-MM-dd'),
        auditor: r[3],
        line: r[4],
        code: r[5],
        problem: r[6],
        rootCause: r[7],
        action: r[8],
        plannedDate: plannedDate ? Utilities.formatDate(plannedDate, tz, 'yyyy-MM-dd') : '',
        actualDate: r[10] ? Utilities.formatDate(new Date(r[10]), tz, 'yyyy-MM-dd') : '',
        status: r[11] || 'OPEN',
        overdue
      };
    }).sort((a,b) => {
      if (a.overdue && !b.overdue) return -1;
      if (!a.overdue && b.overdue) return 1;
      return b.ts.localeCompare(a.ts);
    });
  } catch(e) {
    Logger.log('getAllActions error: ' + e);
    return [];
  }
}

// ── UPDATE ACTION STATUS ──────────────────────────────────────
function updateActionStatus(actionId, status, actualDate) {
  try {
    const sh = SS.getSheetByName(SH.ACTIONS);
    const last = sh.getLastRow();
    if (last < 2) return { ok: false };
    const data = sh.getRange(2, 1, last - 1, 12).getValues();
    for (let i = 0; i < data.length; i++) {
      if (data[i][0] === actionId) {
        sh.getRange(i + 2, 12).setValue(status);
        if (actualDate) sh.getRange(i + 2, 11).setValue(new Date(actualDate));
        SpreadsheetApp.flush();
        return { ok: true };
      }
    }
    return { ok: false };
  } catch(e) {
    return { ok: false, error: e.toString() };
  }
}
