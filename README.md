# local-bill-audit

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE) [![AI Butler @hitxueliang](https://earnbutler.com/badge/hitxueliang.svg?style=shield)](https://earnbutler.com/@hitxueliang)

Zero-upload, client-side bank statement **CSV / TSV subscription, overlap & silent price-hike ("price creep") scanner**.

Most bill-tracking apps require your live bank login credentials (via Plaid or open-banking aggregators) or upload raw transaction files to remote servers. `local-bill-audit` runs **100% locally in your browser** (or offline via `index.html` / Node.js) with zero external API calls, zero telemetry, and zero third-party runtime dependencies.

## Features
- **RFC-4180 Multi-Bank CSV / TSV Parser**: Handles quoted merchant descriptions with commas, BOMs, parentheses negatives `(49.99)`, European decimal commas `19,99 €`, semicolon/tab delimiters, single `Amount` columns (both Chase-negative and Amex-positive conventions), and split `Debit` / `Credit` columns.
- **Multi-File Deduplication**: Drag 1–12 monthly CSV statements together; overlapping date + merchant + amount rows are deduplicated automatically.
- **Unknown Recurring Merchant Clustering**: Normalizes store numbers, dates, and POS noise to spot monthly, weekly, biweekly, quarterly, and annual charges even for local gyms or obscure SaaS not on any brand list — while filtering high-variance erratic retail purchases (`Starbucks`, grocery stores, gas stations).
- **Price-Creep & Trial-Trap Detection**:
  - Flags step price increases across months (e.g. `YouTube TV $82.99 → $89.99`, `Spotify $11.99 → $12.99`, `Verizon +$5–$15`).
  - Flags low intro/trial charges jumping into full recurring bills (`$9.95 → $89.95`).
  - Highlights overlapping categories (e.g., paying for both `iCloud+` and `Google One`, or both `Spotify` and `Apple Music`).
- **Offline Exports**: Export a clean CSV summary, Markdown audit table, or `.ics` calendar reminder file (`3 days` before expected renewals).

## Live Web Version & Cancellation Directory
- Live browser tool: [money.earnbutler.com/audit](https://money.earnbutler.com/audit)
- Direct cancellation & retention portal directory: [earnbutler.com/vip-blackbook](https://earnbutler.com/vip-blackbook)

## Run Offline / Verify Locally
```bash
git clone https://github.com/hitxueliang/local-bill-audit.git
cd local-bill-audit
npm test
# Serve locally with any static file server:
python3 -m http.server 8080
# Open http://localhost:8080/ and watch DevTools Network tab stay completely idle during scanning.
```

## Architecture
- `src/auditEngine.js` — Pure ES module (`parseDelimitedCsv`, `parseAmountCell`, `parseDateCell`, `normalizeMerchant`, `extractTransactions`, `analyzeAudit`, `buildMarkdownReport`, `buildCleanCsvReport`, `buildIcsCalendar`)
- `index.html` — Minimal standalone client UI
- `samples/sample-3mo-mixed.csv` — 3-month anonymized synthetic dataset (includes price hikes, duplicate cloud plans, trial jump, and retail noise)
- `tests/auditEngine.test.js` — Node.js built-in test suite (`node --test`)
