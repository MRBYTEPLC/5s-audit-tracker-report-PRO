# 5S Audit Tracker — Deployment Guide
## Google Apps Script + Google Sheets — Toyota Production System (TPS) Edition

---

## What's new in this version

- **All-English interface and backend** — sheet names, field names, and UI text are now fully in English.
- **New checklist questions** — all 25 audit items were rewritten to reflect how Toyota actually applies 5S on the shop floor: Red Tag system, kanban/WIP discipline, shadow boards, motion economy, andon/abnormality controls, layered audits, leader standard work, and kaizen follow-up.
- **Line filter on the Actions tab** — filter the action list by production line in addition to status (All / Open / Closed / Overdue), for a cleaner view when you only care about one line.
- **Print to PDF** — both the **History** tab and the **Actions** tab now have a "Print PDF" button. It opens the browser's print dialog with a clean, black-and-white report layout (choose "Save as PDF" as the destination). The report respects whatever line/status filter is currently selected.

---

## STEP 1 — Create the Google Sheet

1. Go to https://sheets.google.com
2. Create a new blank spreadsheet
3. Name it: **5S Audit Tracker**

---

## STEP 2 — Open Apps Script Editor

1. In the spreadsheet, click **Extensions → Apps Script**
2. The editor opens in a new tab
3. Delete the default `myFunction()` code

---

## STEP 3 — Add the backend code

1. In the editor, rename the default file `Code.gs` (it usually already is)
2. **Paste the entire contents of `Code.gs`** into that file

---

## STEP 4 — Add the frontend HTML

1. Click the **+** icon next to "Files" in the left panel
2. Select **HTML**
3. Name it exactly: `index` (without .html — Apps Script adds it)
4. **Paste the entire contents of `index.html`** into that file

---

## STEP 5 — Run the Setup function

1. In the editor, make sure `Code.gs` is selected
2. In the function dropdown (top center), select **setupSheets**
3. Click ▶ **Run**
4. Grant permissions when prompted (click "Allow")
5. Wait ~10 seconds — check the Spreadsheet, you should see 6 new sheets created:
   - **AUDITORS, LINES, CHECKLIST, AUDITS, ACTIONS, DASHBOARD**

> Note: if you are updating an existing tracker built from the previous (Spanish) version, running `setupSheets` again will **clear and recreate** AUDITORS, LINES, CHECKLIST, AUDITS, and ACTIONS with the new English headers and the new 25-item checklist. Export/back up your old AUDITORIAS and ACCIONES data first if you need to keep historical records — the column order changed (English headers), so old rows won't map automatically into the new sheets.

---

## STEP 6 — Deploy as Web App

1. Click **Deploy → New deployment**
2. Click the gear icon ⚙ next to "Select type" → choose **Web app**
3. Fill in:
   - Description: `5S Audit Tracker v2 (TPS)`
   - Execute as: **Me** (your Google account)
   - Who has access: **Anyone within [your organization]** ← recommended for plant use
     OR **Anyone** if you want external access
4. Click **Deploy**
5. Copy the **Web App URL** — this is the link you share with auditors

---

## STEP 7 — Configure your data

### Add your auditors
1. Open the `AUDITORS` sheet
2. Replace the example rows with your real auditors:
   ```
   ID | NAME           | PIN  | ACTIVE
   1  | John Smith     | 1234 | TRUE
   2  | Maria Garcia   | 5678 | TRUE
   ```
   - PIN must be exactly 4 digits
   - Set ACTIVE to FALSE to deactivate an auditor without deleting

### Add your production lines
1. Open the `LINES` sheet
2. Replace the example rows with your actual lines:
   ```
   ID | LINE           | ACTIVE
   1  | ASSY LINE 1    | TRUE
   2  | PRESS LINE 2   | TRUE
   ```

### The 5S checklist (Toyota-style)
The `CHECKLIST` sheet ships with 25 items (5 per S), written to match real TPS shop-floor practice:

- **1S — Sort (Seiri):** Red Tag system, WIP/kanban discipline, unauthorized items, document currency, red-tag review closure.
- **2S — Set in Order (Seiton):** shadow boards/home locations, floor markings, motion economy, kanban/FIFO labeling, mobile equipment parking.
- **3S — Shine (Seiso):** clean-as-inspection standard, leak detection via andon, shift cleaning checklist, safety devices, dress code/PPE.
- **4S — Standardize (Seiketsu):** visual standards ("how it should look"), standardized work charts/takt time, andon/abnormality controls, 5S responsibility map, standardized signage.
- **5S — Sustain (Shitsuke):** operator ownership of the standard, team-leader self-checks, closure of prior audit findings, layered audit/leader standard work sign-off, kaizen follow-up.

You can edit the wording of any item directly in the `CHECKLIST` sheet (columns: ID, S, CODE, DESCRIPTION) — no code changes needed, as long as you keep one row per item and the S column as 1–5.

---

## Usage

### For auditors (mobile/tablet):
1. Open the Web App URL in any browser
2. Select your name and enter your 4-digit PIN
3. Select the line to audit
4. **Read the previous audit context** (who audited last, what was NOK)
5. Mark OK/NOK for each of the 25 items
6. For each NOK: fill in Problem → Root Cause → Action → Planned date
7. Tap **Save Audit** — data goes directly to the Spreadsheet

### For supervisors (Dashboard):
- Open the same URL → Dashboard tab
- See real-time scores by line
- See trend bars for last 6 audits
- See all open actions count

### Actions tab:
- Filter by status: All / Open / Closed / Overdue
- **New:** filter by production line using the line dropdown — combine both filters for a focused view
- **New:** click **Print PDF** to generate a clean report of the currently filtered action list (use your browser's "Save as PDF" option in the print dialog)

### Traceability (History):
- Open History tab → select a line (or "All lines") → View
- See every audit ever done on that line
- Expandable cards showing all 25 items + actions
- **New:** click **Print PDF** to generate a report of the audits currently shown, including the full item-by-item OK/NOK grid and any related actions

---

## Updating after deployment

If you modify the code:
1. Go to **Deploy → Manage deployments**
2. Click the pencil icon on your deployment
3. Change version to **New version**
4. Click **Deploy**

---

## Tips

- Share the Web App URL as a QR code posted at each line — auditors scan and go
- Bookmark the URL on shared tablets in the plant
- The Spreadsheet is the single source of truth — you can run your own Pivot Tables or charts from the raw AUDITS and ACTIONS sheets
- To add a new line: just add a row to the LINES sheet — no code changes needed
- To add a new auditor: add a row to AUDITORS — no code changes needed
- Use the Actions line filter + Print PDF combo to hand a line leader a focused, single-line action report during a gemba walk

---

## Troubleshooting

| Problem | Solution |
|---|---|
| "Script function not found: getAuditors" | Make sure you saved Code.gs before deploying |
| Blank page on the web app | Check that the HTML file is named exactly `index` |
| "Authorization required" popup | Run `setupSheets` from editor first to grant permissions |
| Data not appearing in sheets | Run `setupSheets` again — sheets may not have been created |
| PIN not working | Check AUDITORS sheet — PIN column must be text (add a ' before the number if needed) |
| Print PDF button does nothing / blank page | Make sure you clicked "View" (History) or that the Actions list isn't empty before printing — the button needs loaded data first |
| Print preview shows the whole app, not just the report | Make sure you're using a Chromium-based browser (Chrome/Edge) or current Firefox; the print stylesheet hides the app UI automatically on print |
