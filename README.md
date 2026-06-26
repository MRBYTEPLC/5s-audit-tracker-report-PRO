# 5S Audit Tracker — Toyota Production System (TPS) Edition

A lightweight, mobile-first **5S workplace audit application** built on
**Google Apps Script + Google Sheets**. No database server, no hosting
cost, no app store — just a Google Sheet as the single source of truth and
a web app auditors can open from any phone or tablet on the plant floor.

The checklist is written to reflect how 5S is actually practiced on a TPS
(Toyota Production System) shop floor — Red Tag discipline, kanban/WIP
control, shadow boards, andon-style abnormality signaling, layered audits,
and kaizen follow-up — rather than a generic "is it clean?" checklist.

> 📌 **Educational project.** This is an independent, unofficial
> implementation built to demonstrate how to digitize a 5S audit workflow.
> It is not affiliated with, endorsed by, or sponsored by Toyota Motor
> Corporation. See [LICENSE](./LICENSE) for the full disclaimer.

---

## Why this exists

Most plants run 5S audits on paper or in a shared Excel file: scores get
typed in manually, action items get lost between shifts, and nobody has a
clean way to see trends over time or hand a line leader a focused PDF
report during a gemba walk. This project replaces that with:

- A guided digital checklist auditors complete in minutes on a tablet
- Automatic scoring by line and by each of the 5 S's
- Full traceability — every past audit, every NOK item, every action,
  searchable by line
- A live dashboard for supervisors
- One-click PDF reports filtered by line and by action status

---

## Features

- 🔐 **PIN-based login** for auditors (no Google account required for end users)
- 📋 **25-item checklist**, 5 questions per S, written in TPS language (see
  [Checklist Reference](#checklist-reference) below)
- 🧭 **Context banner** — before starting a new audit, the auditor sees the
  previous audit's score, who did it, and which items were still open
- 📊 **Dashboard** — average score, open action count, lines tracked,
  per-line score bars, 6-audit trend sparkline, recent audits feed
- 🕘 **History tab** — every audit ever logged for a line, expandable to see
  the full 25-item OK/NOK grid plus related corrective actions
- ✅ **Actions tab** — all open/closed/overdue corrective actions in one
  place, with a **line filter** to focus on a single area
- 🖨️ **Print to PDF** — both the History and Actions tabs generate a clean,
  print-ready report (via the browser's native print dialog) that respects
  whatever line/status filter is active
- 🌐 Fully bilingual-ready architecture — current build ships in English;
  swap the string literals to localize
- 🧩 Zero external dependencies — pure Apps Script (backend) + vanilla
  HTML/CSS/JS (frontend), runs entirely inside Google's free tier

---

## Architecture

```
Google Sheet  ──────────────────────────────────────────────
  ├─ AUDITORS    (id, name, pin, active)
  ├─ LINES       (id, line, active)
  ├─ CHECKLIST   (id, S-number, code, description)   ← 25 rows
  ├─ AUDITS      (one row per item per audit submission)
  ├─ ACTIONS     (one row per NOK corrective action)
  └─ DASHBOARD   (reserved, not used for manual entry)

Code.gs  ───────────────────────────────────────────────────
  doGet()              → serves index.html as a Web App
  setupSheets()        → one-time sheet/schema bootstrap
  login() / getAuditors() / getLines() / getChecklist()
  getLastAudit(lineId) → continuity banner for a new audit
  submitAudit(payload) → writes AUDITS + ACTIONS rows
  getDashboardData()   → aggregates scores/trends/open actions
  getLineHistory(line) → full audit history for a line
  getAllActions()      → flat action list for the Actions tab
  updateActionStatus() → marks a corrective action CLOSED

index.html  ─────────────────────────────────────────────────
  Single-file frontend (HTML + CSS + vanilla JS)
  Talks to Code.gs via google.script.run (no REST API, no CORS)
  4 tabs: New Audit · Dashboard · History · Actions
```

Data flow is intentionally simple: the **Sheet is the database**. Anyone
comfortable with Google Sheets can run pivot tables, build their own
charts, or export the raw data — no SQL, no exports needed.

---

## Checklist Reference

5 questions per S, 25 total. Full wording lives in `Code.gs` →
`_setupChecklist()` (and is editable directly in the `CHECKLIST` sheet
after setup — no code changes required to tweak wording).

| S | Focus | Sample TPS concept tested |
|---|---|---|
| **1S — Sort** (Seiri) | Remove what isn't needed | Red Tag system, WIP/kanban quantity limits, document currency |
| **2S — Set in Order** (Seiton) | A place for everything | Shadow boards/home locations, motion economy, FIFO/kanban labeling |
| **3S — Shine** (Seiso) | Clean = inspect | Leak detection via andon, shift cleaning schedule, PPE/dress code |
| **4S — Standardize** (Seiketsu) | Make the standard visible | Visual standards, Standardized Work Charts/takt time, andon controls |
| **5S — Sustain** (Shitsuke) | Make it stick | Operator ownership, layered audits, leader standard work, kaizen follow-up |

---

## Getting Started

Full step-by-step setup (creating the Sheet, pasting the code, deploying
as a Web App, configuring auditors/lines, and using each tab) is in
**[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**.

Quick version:

1. Create a new Google Sheet
2. **Extensions → Apps Script** → paste [`Code.gs`](./Code.gs)
3. Add an HTML file named `index` → paste [`index.html`](./index.html)
4. Run `setupSheets()` once (grants permissions, builds all 6 sheets)
5. **Deploy → New deployment → Web app** → copy the URL
6. Replace the example rows in `AUDITORS` and `LINES` with real data
7. Share the Web App URL (or a QR code of it) with your auditors

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Google Apps Script (JavaScript, V8 runtime) |
| Database | Google Sheets |
| Frontend | Vanilla HTML5 / CSS3 / JavaScript (no build step, no frameworks) |
| Hosting | Google Apps Script Web App (free, no server to maintain) |
| Reporting | Browser-native print-to-PDF (no PDF library dependency) |

---

## Repository Contents

```
.
├── Code.gs               # Apps Script backend (data model + business logic)
├── index.html             # Single-file frontend (UI + client logic)
├── DEPLOYMENT_GUIDE.md     # Full setup & usage walkthrough
├── LICENSE                 # MIT License + educational/trademark disclaimer
└── README.md               # This file
```

---

## Roadmap Ideas

- [ ] Multi-language toggle (EN/ES) driven by a single strings table
- [ ] Photo attachment per NOK item (Google Drive integration)
- [ ] Email/Slack notification when an action becomes overdue
- [ ] Role-based dashboard (auditor vs. supervisor vs. plant manager view)
- [ ] CSV export button alongside the existing PDF print flow

Contributions and forks welcome — open an issue or submit a PR.

---

## Author

Built by **MrBytePLC** — industrial automation & STEM education content.
More projects: [YouTube — MrBytePLC](https://www.youtube.com/@MrBytePLC)

## License

MIT License with an educational/trademark disclaimer regarding TPS and
Toyota-related terminology. See [LICENSE](./LICENSE) for details.
