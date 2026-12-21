// Zero-dependency client-side bank CSV/TSV subscription & price-creep audit engine.
// Runs 100% locally in browser or Node.js — zero external calls, zero bank credentials.

export const SUB_CATALOG = [
  { key: 'youtubetv', sid: 'youtube', name: 'YouTube TV', cat: 'streaming', group: 'live_tv', re: /\bYOUTUBE\s*TV\b/i, url: 'https://money.earnbutler.com/cancel/youtube-tv', tip: 'Base jumped to $89.99/mo ahead of Jan 2027. Check slim genre bundles or Pause (keeps DVR).' },
  { key: 'youtube', sid: 'youtube', name: 'YouTube Premium', cat: 'streaming', group: 'video', re: /\b(YOUTUBE\s*PREMIUM|GOOGLE\s*\*?\s*YOUTUBE|YOUTUBEPREMIUM)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Check youtube.com/paid_memberships; avoid paying iOS 30% App Store markup.' },
  { key: 'netflix', sid: 'netflix', name: 'Netflix', cat: 'streaming', group: 'video', re: /\bNETFLIX(\.COM)?\b/i, url: 'https://money.earnbutler.com/cancel/netflix', tip: 'Rotate off months you are not actively watching; Standard ($19.99) / 4K ($26.99).' },
  { key: 'disney', sid: 'disney', name: 'Disney+', cat: 'streaming', group: 'video', re: /\bDISNEY(\s*\+|\s*PLUS|\s*STREAMING)\b/i, url: 'https://money.earnbutler.com/cancel/disney-plus', tip: 'Check if already included free on a Verizon Play More / Get More legacy line!' },
  { key: 'hulu', sid: 'hulu', name: 'Hulu', cat: 'streaming', group: 'video', re: /\bHULU(\.COM)?\b/i, url: 'https://money.earnbutler.com/cancel/disney-plus', tip: 'Stepping through cancel screen often triggers a 50–70% 3-month retention promo.' },
  { key: 'max', sid: 'max', name: 'Max / HBO', cat: 'streaming', group: 'video', re: /\b(HBO\s*MAX|MAX\.COM|WARNERMEDIA)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Check annual vs monthly rotation or carrier bundle overlap.' },
  { key: 'peacock', sid: 'peacock', name: 'Peacock', cat: 'streaming', group: 'video', re: /\bPEACOCK(\s*TV)?\b/i, url: 'https://money.earnbutler.com/guides/2026-streaming-price-hikes', tip: 'Pause once live sports / NBA season wraps ($12.99–$19.99/mo).' },
  { key: 'paramount', sid: 'paramount', name: 'Paramount+', cat: 'streaming', group: 'video', re: /\bPARAMOUNT(\s*\+|PLUS)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Clicking Cancel in web billing routinely reveals 1–2 free/discounted months.' },
  { key: 'appletv', sid: 'appletv', name: 'Apple TV+', cat: 'streaming', group: 'video', re: /\bAPPLE\s*TV\b/i, url: 'https://reportaproblem.apple.com', tip: 'Cancel in Apple Subscriptions or request refund at reportaproblem.apple.com.' },
  { key: 'spotify', sid: 'spotify', name: 'Spotify', cat: 'audio', group: 'music', re: /\bSPOTIFY\b/i, url: 'https://money.earnbutler.com/cancel/spotify', tip: 'Individual climbed to $12.99/mo; check Duo/Family overlap or 14-day zero-stream refunds.' },
  { key: 'applemusic', sid: 'applemusic', name: 'Apple Music', cat: 'audio', group: 'music', re: /\b(APPLE\s*MUSIC|ITUNES)\b/i, url: 'https://reportaproblem.apple.com', tip: 'Watch for duplicate music billing alongside Spotify.' },
  { key: 'audible', sid: 'audible', name: 'Audible', cat: 'audio', group: 'books', re: /\bAUDIBLE\b/i, url: 'https://money.earnbutler.com/cancel/audible', tip: 'Spend remaining credits before cancelling so unused credits do not expire!' },
  { key: 'siriusxm', sid: 'siriusxm', name: 'SiriusXM', cat: 'audio', group: 'audio', re: /\bSIRIUS\s*XM\b/i, url: 'https://money.earnbutler.com/cancel/siriusxm', tip: 'Never pay $18.99+ rack rate — chat/portal retention drops to ~$5–$8/mo.' },
  { key: 'prime', sid: 'prime', name: 'Amazon Prime', cat: 'shopping', group: 'delivery', re: /\b(AMAZON\s*PRIME|AMZN\s*PRIME|PRIME\s*VIDEO|AMZN\s*MKTP.*PRIME)\b/i, url: 'https://money.earnbutler.com/cancel/amazon-prime', tip: 'Push to "End Membership Now" — zero-usage annual renewals auto-refund.' },
  { key: 'walmartplus', sid: 'walmartplus', name: 'Walmart+', cat: 'shopping', group: 'delivery', re: /\bWALMART\s*(\+|PLUS)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Check if already covered free by Amex Platinum or partner card.' },
  { key: 'dashpass', sid: 'dashpass', name: 'DoorDash DashPass', cat: 'shopping', group: 'delivery', re: /\b(DASHPASS|DOORDASH\s*\*?\s*DASH)\b/i, url: 'https://money.earnbutler.com/cancel/doordash-dashpass', tip: 'Zero-order $96 annual charges can be reversed via live support chat.' },
  { key: 'uberone', sid: 'uberone', name: 'Uber One', cat: 'shopping', group: 'delivery', re: /\bUBER\s*\*?\s*ONE\b/i, url: 'https://money.earnbutler.com/cancel/uber-one', tip: '48h zero-order renewals often reverse inside Help -> Uber One billing.' },
  { key: 'instacart', sid: 'instacart', name: 'Instacart+', cat: 'shopping', group: 'delivery', re: /\bINSTACART\s*(\+|PLUS)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Watch for duplicate delivery passes alongside DashPass / Uber One.' },
  { key: 'adobe', sid: 'adobe', name: 'Adobe Creative Cloud', cat: 'software', group: 'creative', re: /\bADOBE\b/i, url: 'https://money.earnbutler.com/cancel/adobe-creative-cloud', tip: 'Switch to lower-cost monthly plan first ($0 fee) -> resets 14-day window -> cancel at $0 ETF!' },
  { key: 'chatgpt', sid: 'chatgpt', name: 'ChatGPT Plus', cat: 'software', group: 'ai', re: /\b(OPENAI|CHATGPT)\b/i, url: 'https://money.earnbutler.com/cancel/chatgpt-plus', tip: 'Watch for duplicate AI tools ($20/mo each across ChatGPT, Claude, Gemini).' },
  { key: 'claude', sid: '', name: 'Claude Pro', cat: 'software', group: 'ai', re: /\bANTHROPIC\b|\bCLAUDE\.AI\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Audit overlap if also paying for ChatGPT Plus or Copilot.' },
  { key: 'canva', sid: 'canva', name: 'Canva Pro', cat: 'software', group: 'creative', re: /\bCANVA\b/i, url: 'https://money.earnbutler.com/cancel/canva-pro', tip: 'Untouched annual Pro renewals within 7–14 days often auto-refund at canva.com/help.' },
  { key: 'linkedin', sid: 'linkedin', name: 'LinkedIn Premium', cat: 'software', group: 'career', re: /\bLINKEDIN\b/i, url: 'https://money.earnbutler.com/cancel/linkedin-premium', tip: 'Zero-InMail renewals within 7 days qualify for courtesy reversal at linkedin.com/help.' },
  { key: 'grammarly', sid: 'grammarly', name: 'Grammarly', cat: 'software', group: 'writing', re: /\bGRAMMARLY\b/i, url: 'https://money.earnbutler.com/cancel/grammarly', tip: 'Request downgrade + unused annual reversal within 72h if billed upfront.' },
  { key: 'nordvpn', sid: 'nordvpn', name: 'NordVPN', cat: 'software', group: 'security', re: /\bNORD\s*VPN\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Check auto-renewal steep jumps after Year-1 intro promo expires.' },
  { key: 'icloud', sid: 'icloud', name: 'iCloud+ / Apple One', cat: 'cloud', group: 'storage', re: /\b(ICLOUD|APPLE\.COM\/BILL|APPLE\s*ONE)\b/i, url: 'https://reportaproblem.apple.com', tip: 'Audit duplicate storage if also paying for Google One or Dropbox.' },
  { key: 'googleone', sid: 'googleone', name: 'Google One', cat: 'cloud', group: 'storage', re: /\bGOOGLE\s*\*?\s*(ONE|STORAGE)\b/i, url: 'https://play.google.com/store/account/subscriptions', tip: 'Manage via Google Play Subscriptions; compare storage overlap with iCloud+/Dropbox.' },
  { key: 'm365', sid: 'm365', name: 'Microsoft 365', cat: 'cloud', group: 'productivity', re: /\bMICROSOFT\s*\*?\s*(365|OFFICE)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Cancelling within 30 days at account.microsoft.com/services shows pro-rated/full refund.' },
  { key: 'dropbox', sid: 'dropbox', name: 'Dropbox', cat: 'cloud', group: 'storage', re: /\bDROPBOX\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: '72h zero-usage renewal exceptions via billing chat.' },
  { key: 'planetfitness', sid: 'planetfitness', name: 'Planet Fitness', cat: 'fitness', group: 'gym', re: /\bPLANET\s*FIT/i, url: 'https://money.earnbutler.com/cancel/planet-fitness', tip: 'Cancel before the 10th to block the annual fee; bank ACH/CPA stop if club stonewalls.' },
  { key: 'peloton', sid: 'peloton', name: 'Peloton', cat: 'fitness', group: 'gym', re: /\bPELOTON\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Pause/cancel online in Member Preferences if riding outdoors.' },
  { key: 'puregym', sid: 'puregym', name: 'PureGym', cat: 'fitness', group: 'gym', re: /\bPUREGYM\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Under UK FCA rules, your bank must block recurring CPA upon instruction.' },
  { key: 'gamepass', sid: 'gamepass', name: 'Xbox Game Pass', cat: 'gaming', group: 'gaming', re: /\b(XBOX|GAME\s*PASS)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Check account.microsoft.com/services for unused auto-renewals.' },
  { key: 'psplus', sid: 'psplus', name: 'PlayStation Plus', cat: 'gaming', group: 'gaming', re: /\b(PLAYSTATION|SONY\s*ENT)\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: '14-day cancellation rule applies in UK/EU for unused renewals.' },
  { key: 'nso', sid: 'nso', name: 'Nintendo Switch Online', cat: 'gaming', group: 'gaming', re: /\bNINTENDO\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Turn off automatic renewal inside eShop Account Information.' },
  { key: 'verizon', sid: '', name: 'Verizon Wireless', cat: 'telecom', group: 'mobile', re: /\bVERIZON\s*(WRLS|WIRELESS|VZWRLSS)?\b/i, url: 'https://money.earnbutler.com/lower-bill/verizon-2027-hike', tip: 'Jan 7, 2027 legacy hike (+$1–$5/line): Keep 1 line for Disney/Apple perks & split extra lines, or generate Transfer PIN.' },
  { key: 'att', sid: '', name: 'AT&T', cat: 'telecom', group: 'mobile', re: /\bAT&T|ATT\s*(BILL|MOB|FIBER|INTERNET)\b/i, url: 'https://money.earnbutler.com/lower-bill/cell-phone-bill', tip: 'Dial 611 -> "Cancel Account / Loyalty" for Retention credits.' },
  { key: 'tmobile', sid: '', name: 'T-Mobile', cat: 'telecom', group: 'mobile', re: /\bT-?MOBILE\b/i, url: 'https://money.earnbutler.com/lower-bill/cell-phone-bill', tip: 'Contact T-Force or Retention to audit post-promo rate jumps.' },
  { key: 'xfinity', sid: '', name: 'Comcast Xfinity', cat: 'telecom', group: 'internet', re: /\b(COMCAST|XFINITY)\b/i, url: 'https://money.earnbutler.com/guides/xfinity-december-2026-price-hike', tip: 'Dec 2026 TV box hike ($14 -> $16/mo) + TV tiers +$5–$6/mo. Return rented boxes & ask Retention for promo.' },
  { key: 'spectrum', sid: '', name: 'Spectrum', cat: 'telecom', group: 'internet', re: /\bSPECTRUM\b/i, url: 'https://money.earnbutler.com/guides/lower-spectrum-att-verizon-bill-2026', tip: 'Drop $7–$10 router rental if using your own Wi-Fi & cite competitor fiber/5G promo.' },
  { key: 'virginuk', sid: '', name: 'Virgin Media', cat: 'telecom', group: 'internet', re: /\bVIRGIN\s*MEDIA\b/i, url: 'https://earnbutler.com/vip-blackbook', tip: 'Dial 150 -> Option 4 ("Thinking of leaving") for Tier-2 Retention rates.' },
];

const NOISY_RETAIL_RE = /\b(WALMART(?!\s*\+)|\bAMZN\s*MKTP(?!.*PRIME)|\bAMAZON\.COM(?!.*PRIME)|TARGET|COSTCO\s*WHSE|STARBUCKS|MCDONALD|CHIPOTLE|CHICK-FIL-A|UBER\s*TRIP|LYFT|SHELL|CHEVRON|EXXON|TRADER\s*JOE|WHOLE\s*FOODS|KROGER|PUBLIX|SAFEWAY|ALDI|CVS|WALGREENS|HOME\s*DEPOT|LOWES|VENMO|ZELLE|PAYPAL\s*INST\s*XFER|ATM\s*WITHDRAW|CHECK\s*#?\d+|DIRECT\s*DEP|PAYROLL)\b/i;

const PAYMENT_CREDITS_RE = /\b(AUTOPAY|PAYMENT\s*THANK\s*YOU|CREDIT\s*CARD\s*PMT|ACH\s*CREDIT|DIRECT\s*DEPOSIT|PAYROLL|REFUND|RETURN|CASHBACK|INTEREST\s*PAID)\b/i;

/**
 * RFC-4180 compliant delimiter-aware CSV/TSV parser supporting quotes, escaped quotes, and BOM.
 */
export function parseDelimitedCsv(rawText) {
  const text = String(rawText || '').replace(/^\uFEFF/, '');
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (!lines.length) return [];

  // Auto-detect delimiter from first non-empty line
  const first = lines[0];
  let delim = ',';
  const commas = (first.match(/,/g) || []).length;
  const semis = (first.match(/;/g) || []).length;
  const tabs = (first.match(/\t/g) || []).length;
  if (tabs >= commas && tabs > 0) delim = '\t';
  else if (semis > commas) delim = ';';

  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((cell) => cell.length > 0)) rows.push(row);
  return rows;
}

/**
 * Parses amounts like "-$26.99", "(89.99)", "€19,99", "£12.50", "1,234.50".
 * Returns { value: signedNumber, currency: 'USD'|'EUR'|'GBP'|'CAD'|'AUD'|null } or null.
 */
export function parseAmountCell(raw) {
  const s0 = String(raw ?? '').trim();
  if (!s0) return null;
  let currency = null;
  if (/A\$|AUD/i.test(s0)) currency = 'AUD';
  else if (/CA\$|CAD/i.test(s0)) currency = 'CAD';
  else if (/£|GBP/i.test(s0)) currency = 'GBP';
  else if (/€|EUR/i.test(s0)) currency = 'EUR';
  else if (/\$|USD/i.test(s0)) currency = 'USD';

  let neg = /^\(.*\)$/.test(s0) || /(?:^|\s)-/.test(s0) || /-\s*$/.test(s0);
  let num = s0.replace(/[^0-9.,]/g, '');
  if (!num) return null;

  // Handle European decimal comma vs thousands comma (e.g. "19,99" or "1.234,56" vs "1,234.56")
  if (/,\d{2}$/.test(num) && (!num.includes('.') || num.lastIndexOf(',') > num.lastIndexOf('.'))) {
    num = num.replace(/\./g, '').replace(',', '.');
    if (!currency) currency = 'EUR';
  } else {
    num = num.replace(/,/g, '');
  }
  const v = parseFloat(num);
  if (!Number.isFinite(v) || v === 0 || v > 500000) return null;
  return { value: neg ? -Math.abs(v) : Math.abs(v), currency };
}

/**
 * Parses common bank export dates into UTC midnight Date objects.
 */
export function parseDateCell(raw, preferDayFirst = false) {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (m) {
    const dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return Number.isNaN(dt.getTime()) ? null : dt;
  }
  m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})/);
  if (m) {
    let a = +m[1], b = +m[2], y = +m[3];
    if (y < 100) y += 2000;
    let month = a, day = b;
    if (a > 12) { day = a; month = b; }
    else if (b > 12) { month = a; day = b; }
    else if (preferDayFirst) { day = a; month = b; }
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    const dt = new Date(Date.UTC(y, month - 1, day));
    return Number.isNaN(dt.getTime()) ? null : dt;
  }
  const parsed = Date.parse(s);
  if (!Number.isNaN(parsed)) {
    const d = new Date(parsed);
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  }
  return null;
}

export function normalizeMerchant(rawDesc) {
  let s = String(rawDesc || '').toUpperCase();
  s = s
    .replace(/^(POS\s+(PURCHASE|DEBIT)|DEBIT\s+CARD\s+PURCHASE|RECURRING\s+CARD\s+PURCHASE|ACH\s+(DEBIT|WITHDRAWAL)|CHECKCARD\s+\d*|PURCHASE\s+AUTHORIZED\s+ON\s+\d+\/\d+)\s*/i, '')
    .replace(/^(SQ\s*\*|TST\s*\*|SP\s+|PP\*|PAYPAL\s*\*|STRIPE\s*\*)\s*/i, '')
    .replace(/\b20\d{2}[-/]\d{1,2}[-/]\d{1,2}\b/g, ' ')
    .replace(/\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/g, ' ')
    .replace(/\b[A-Z]{2}\s*\d{5}(?:-\d{4})?\b/g, ' ')
    .replace(/#[A-Z0-9-]{2,}|\*[A-Z0-9-]{2,}|\b[X*]{3,}\d+\b|\b\d{5,}\b/g, ' ')
    .replace(/\b(HTTPS?:\/\/|WWW\.)\S+/g, ' ')
    .replace(/\.COM\b|\.NET\b|\.ORG\b|\.IO\b/g, ' ')
    .replace(/[^A-Z0-9+& ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = s.split(' ').filter(Boolean);
  if (words.length > 1 && /^[A-Z]{2}$/.test(words[words.length - 1]) && !['TV', 'AT', 'UK', 'US', 'IO'].includes(words[words.length - 1])) {
    words.pop();
  }
  return words.slice(0, 4).join(' ').trim() || String(rawDesc || '').trim().slice(0, 32).toUpperCase();
}

function detectColumns(headerRow, dataRows) {
  const lower = headerRow.map((h) => h.toLowerCase());
  const findCol = (pats) => lower.findIndex((h) => pats.some((p) => p.test(h)));

  const dateIdx = findCol([/transaction\s*date/, /^date$/, /posting\s*date/, /posted\s*date/, /^created/, /completed\s*date/]);
  const descIdx = findCol([/^description$/, /merchant/, /payee/, /original\s*description/, /^name$/, /^memo$/, /details/]);
  const amtIdx = findCol([/^amount$/, /transaction\s*amount/, /^total$/, /amount\s*\(/]);
  const debitIdx = findCol([/^debit$/, /outflow/, /withdrawal/, /money\s*out/]);
  const creditIdx = findCol([/^credit$/, /inflow/, /deposit/, /money\s*in/]);
  const typeIdx = findCol([/^type$/, /transaction\s*type/, /dr\/cr/]);

  if (dateIdx >= 0 && descIdx >= 0 && (amtIdx >= 0 || debitIdx >= 0)) {
    // Determine DMY vs MDY from column samples
    let preferDayFirst = false;
    for (const r of dataRows.slice(0, 60)) {
      const m = String(r[dateIdx] || '').match(/^(\d{1,2})[-/](\d{1,2})[-/]\d{2,4}/);
      if (m && +m[1] > 12) { preferDayFirst = true; break; }
    }
    return { hasHeader: true, dateIdx, descIdx, amtIdx, debitIdx, creditIdx, typeIdx, preferDayFirst };
  }
  return { hasHeader: false };
}

/**
 * Extracts normalized outflow transactions from an array of { name, text } files.
 */
export function extractTransactions(files) {
  const fileList = Array.isArray(files) ? files : [{ name: 'pasted.csv', text: String(files || '') }];
  const txns = [];
  const seen = new Set();
  const currencyCounts = new Map();

  for (const file of fileList) {
    const rows = parseDelimitedCsv(file.text || '');
    if (!rows.length) continue;

    const cols = detectColumns(rows[0], rows.slice(1));
    const body = cols.hasHeader ? rows.slice(1) : rows;

    if (cols.hasHeader && cols.amtIdx >= 0 && cols.debitIdx < 0) {
      // Infer sign convention: negative = charge (Chase/Monzo/Revolut) vs positive = charge (Amex US)
      let negCount = 0;
      let posNonPayment = 0;
      for (const r of body.slice(0, 120)) {
        const desc = String(r[cols.descIdx] || '');
        if (PAYMENT_CREDITS_RE.test(desc)) continue;
        const parsed = parseAmountCell(r[cols.amtIdx]);
        if (!parsed) continue;
        if (parsed.value < 0) negCount++;
        else if (parsed.value > 0) posNonPayment++;
      }
      const positiveMeansCharge = negCount === 0 && posNonPayment > 0;

      for (const r of body) {
        const dt = parseDateCell(r[cols.dateIdx], cols.preferDayFirst);
        const rawDesc = String(r[cols.descIdx] || '').trim();
        const parsed = parseAmountCell(r[cols.amtIdx]);
        if (!dt || !rawDesc || !parsed) continue;
        if (cols.typeIdx >= 0 && /^(credit|payment|refund|return)$/i.test(String(r[cols.typeIdx] || '').trim())) continue;
        if (PAYMENT_CREDITS_RE.test(rawDesc)) continue;
        const isCharge = positiveMeansCharge ? parsed.value > 0 : parsed.value < 0;
        if (!isCharge) continue;
        const amt = Math.round(Math.abs(parsed.value) * 100) / 100;
        if (parsed.currency) currencyCounts.set(parsed.currency, (currencyCounts.get(parsed.currency) || 0) + 1);
        pushTxn(dt, rawDesc, amt, file.name);
      }
    } else if (cols.hasHeader && cols.debitIdx >= 0) {
      for (const r of body) {
        const dt = parseDateCell(r[cols.dateIdx], cols.preferDayFirst);
        const rawDesc = String(r[cols.descIdx] || '').trim();
        const parsed = parseAmountCell(r[cols.debitIdx]);
        if (!dt || !rawDesc || !parsed) continue;
        if (PAYMENT_CREDITS_RE.test(rawDesc)) continue;
        const amt = Math.round(Math.abs(parsed.value) * 100) / 100;
        if (parsed.currency) currencyCounts.set(parsed.currency, (currencyCounts.get(parsed.currency) || 0) + 1);
        pushTxn(dt, rawDesc, amt, file.name);
      }
    } else {
      // Fallback: unstructured rows or headerless pasted text lines
      for (const r of rows) {
        const line = r.join(' ');
        if (PAYMENT_CREDITS_RE.test(line)) continue;
        let dt = null;
        let amtObj = null;
        for (const cell of r) {
          if (!dt) dt = parseDateCell(cell, false);
          const p = parseAmountCell(cell);
          if (p) amtObj = p;
        }
        if (!amtObj) {
          const m = line.match(/(?:US|AU|CA|A)?([$£€])\s*(-?\d[\d,]*(?:\.\d{1,2})?)|(-?\d{1,5}\.\d{2})\b/);
          if (m) amtObj = parseAmountCell(m[0]);
        }
        if (!amtObj) continue;
        const amt = Math.round(Math.abs(amtObj.value) * 100) / 100;
        if (amtObj.currency) currencyCounts.set(amtObj.currency, (currencyCounts.get(amtObj.currency) || 0) + 1);
        pushTxn(dt || new Date(Date.UTC(2026, 11, 1)), line, amt, file.name);
      }
    }
  }

  function pushTxn(dt, rawDesc, amt, fileName) {
    const isoDate = dt.toISOString().slice(0, 10);
    const catalog = SUB_CATALOG.find((c) => c.re.test(rawDesc));
    const norm = catalog ? catalog.name.toUpperCase() : normalizeMerchant(rawDesc);
    const dedupKey = `${isoDate}|${norm}|${amt.toFixed(2)}`;
    if (seen.has(dedupKey)) return;
    seen.add(dedupKey);
    txns.push({
      date: isoDate,
      ts: dt.getTime(),
      rawDesc,
      norm,
      amt,
      catalog: catalog || null,
      fileName,
    });
  }

  txns.sort((a, b) => a.ts - b.ts);
  let detectedCurrency = 'USD';
  let topC = 0;
  for (const [c, cnt] of currencyCounts.entries()) {
    if (cnt > topC) { topC = cnt; detectedCurrency = c; }
  }
  return { txns, detectedCurrency };
}

function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/**
 * Clusters transactions, detects recurring schedules, silent price hikes ("price creep"),
 * trial-to-paid jumps, and overlapping category subscriptions.
 */
export function analyzeAudit(files) {
  const { txns, detectedCurrency } = extractTransactions(files);
  const groups = new Map();

  for (const t of txns) {
    const k = t.catalog ? `cat:${t.catalog.key}` : `raw:${t.norm}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(t);
  }

  const findings = [];
  for (const [key, list] of groups.entries()) {
    list.sort((a, b) => a.ts - b.ts);
    const catalog = list[0].catalog;
    const label = catalog ? catalog.name : list[0].norm;

    if (!catalog && list.length < 2) continue;
    if (!catalog && NOISY_RETAIL_RE.test(list[0].rawDesc)) continue;

    // Interval analysis
    const gaps = [];
    for (let i = 1; i < list.length; i++) {
      const days = Math.round((list[i].ts - list[i - 1].ts) / 86400000);
      if (days >= 1) gaps.push(days);
    }
    const medGap = median(gaps);
    const amounts = list.map((x) => x.amt);
    const avgAmt = amounts.reduce((a, b) => a + b, 0) / amounts.length;
    const maxDev = Math.max(...amounts.map((a) => Math.abs(a - avgAmt)));
    const cv = avgAmt > 0 ? maxDev / avgAmt : 1;

    // Filter out non-catalog random sporadic spending (e.g., cafes/restaurants with erratic amounts or random 2-day gaps)
    let cadence = 'single';
    if (list.length >= 2) {
      if (medGap >= 24 && medGap <= 37) cadence = 'monthly';
      else if (medGap >= 11 && medGap <= 18) cadence = 'biweekly';
      else if (medGap >= 5 && medGap <= 10) cadence = 'weekly';
      else if (medGap >= 80 && medGap <= 105) cadence = 'quarterly';
      else if (medGap >= 330 && medGap <= 395) cadence = 'annual';
      else if (!catalog) continue; // skip irregular uncatalogued merchants
    }
    if (!catalog && cv > 0.42 && !amounts.some((v, idx) => idx > 0 && v >= amounts[idx - 1])) {
      continue;
    }

    const firstAmt = amounts[0];
    const latestAmt = amounts[amounts.length - 1];
    const hikeDelta = Math.round((latestAmt - firstAmt) * 100) / 100;
    const isTrialJump = list.length >= 2 && firstAmt <= 10.5 && latestAmt >= Math.max(20, firstAmt * 2.5);
    const isPriceHike = !isTrialJump && list.length >= 2 && hikeDelta >= 0.5 && hikeDelta / Math.max(1, firstAmt) <= 0.65;

    let monthlyEq = latestAmt;
    if (cadence === 'weekly') monthlyEq = latestAmt * 4.33;
    else if (cadence === 'biweekly') monthlyEq = latestAmt * 2.165;
    else if (cadence === 'quarterly') monthlyEq = latestAmt / 3;
    else if (cadence === 'annual') monthlyEq = latestAmt / 12;

    const lastDate = list[list.length - 1].date;
    let nextExpected = null;
    if (cadence !== 'single') {
      const stepDays = cadence === 'weekly' ? 7 : cadence === 'biweekly' ? 14 : cadence === 'quarterly' ? 91 : cadence === 'annual' ? 365 : 30;
      const d = new Date(list[list.length - 1].ts + stepDays * 86400000);
      nextExpected = d.toISOString().slice(0, 10);
    }

    findings.push({
      key,
      sid: catalog?.sid || '',
      name: label,
      cat: catalog?.cat || 'detected',
      group: catalog?.group || 'other',
      cadence,
      charges: list.length,
      firstAmt,
      latestAmt,
      hikeDelta,
      isPriceHike,
      isTrialJump,
      monthlyEq: Math.round(monthlyEq * 100) / 100,
      annualEq: Math.round(monthlyEq * 12 * 100) / 100,
      lastDate,
      nextExpected,
      url: catalog?.url || 'https://earnbutler.com/vip-blackbook',
      tip: catalog?.tip || 'Recurring charge spotted in your statements. Audit whether you still use it.',
      history: list.map((x) => ({ date: x.date, amt: x.amt })),
    });
  }

  findings.sort((a, b) => Number(b.isPriceHike || b.isTrialJump) - Number(a.isPriceHike || a.isTrialJump) || b.annualEq - a.annualEq);

  // Detect category overlaps (e.g., multiple music, cloud storage, AI, or delivery memberships)
  const groupCounts = new Map();
  for (const f of findings) {
    if (['music', 'storage', 'ai', 'delivery', 'video'].includes(f.group)) {
      if (!groupCounts.has(f.group)) groupCounts.set(f.group, []);
      groupCounts.get(f.group).push(f.name);
    }
  }
  const overlaps = [];
  for (const [grp, names] of groupCounts.entries()) {
    if (names.length >= 2) overlaps.push({ group: grp, names });
  }

  const totalMonthly = Math.round(findings.reduce((s, f) => s + f.monthlyEq, 0) * 100) / 100;
  const totalAnnual = Math.round(totalMonthly * 12);
  const hikeAnnual = Math.round(
    findings
      .filter((f) => f.isPriceHike)
      .reduce((s, f) => s + (f.cadence === 'annual' ? f.hikeDelta : f.hikeDelta * 12), 0)
  );

  return {
    txnCount: txns.length,
    currency: detectedCurrency,
    findings,
    overlaps,
    hikeCount: findings.filter((f) => f.isPriceHike).length,
    trialJumpCount: findings.filter((f) => f.isTrialJump).length,
    totalMonthly,
    totalAnnual,
    hikeAnnual,
  };
}

export function buildMarkdownReport(audit) {
  const lines = [
    `# Local Bank Statement Subscription & Price-Creep Audit`,
    `- Transactions scanned locally: **${audit.txnCount}**`,
    `- Recurring items found: **${audit.findings.length}** (**${audit.currency} ${audit.totalMonthly.toFixed(2)}/mo** · **${audit.currency} ${audit.totalAnnual}/yr**)`,
    `- Price hikes spotted: **${audit.hikeCount}** (+${audit.currency} ${audit.hikeAnnual}/yr extra)`,
    '',
    `| Service | Cadence | Latest | Trend / Flag | Est. / Yr | Action Link |`,
    `| :--- | :--- | :--- | :--- | :--- | :--- |`,
  ];
  for (const f of audit.findings) {
    const flag = f.isPriceHike
      ? `Hike +${f.hikeDelta.toFixed(2)} (was ${f.firstAmt.toFixed(2)})`
      : f.isTrialJump
        ? `Trial Jump (${f.firstAmt.toFixed(2)} -> ${f.latestAmt.toFixed(2)})`
        : 'Steady';
    lines.push(`| ${f.name} | ${f.cadence} | ${f.latestAmt.toFixed(2)} | ${flag} | ${f.annualEq} | ${f.url} |`);
  }
  return lines.join('\n');
}

export function buildCleanCsvReport(audit) {
  const escCsv = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
  const rows = [['Service', 'Cadence', 'Charges', 'FirstAmount', 'LatestAmount', 'HikeDelta', 'EstAnnual', 'NextExpectedDate', 'CancelOrGuideUrl']];
  for (const f of audit.findings) {
    rows.push([f.name, f.cadence, f.charges, f.firstAmt.toFixed(2), f.latestAmt.toFixed(2), f.hikeDelta.toFixed(2), f.annualEq.toFixed(2), f.nextExpected || '', f.url]);
  }
  return rows.map((r) => r.map(escCsv).join(',')).join('\n');
}

export function buildIcsCalendar(audit) {
  const events = audit.findings.filter((f) => f.nextExpected);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Local Bill Audit//Zero-Upload//EN'];
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  for (const f of events) {
    // Set reminder 3 days before expected next renewal
    const dueMs = Date.parse(`${f.nextExpected}T09:00:00Z`);
    if (Number.isNaN(dueMs)) continue;
    const remDate = new Date(dueMs - 3 * 86400000).toISOString().slice(0, 10).replaceAll('-', '');
    const uid = `${f.key.replace(/[^a-z0-9]/gi, '')}-${remDate}@localbillaudit`;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${remDate}`,
      `SUMMARY:Audit / Cancel Check: ${f.name} (~${audit.currency} ${f.latestAmt.toFixed(2)})`,
      `DESCRIPTION:Expected renewal on ${f.nextExpected}. Direct guide: ${f.url}`,
      'END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
