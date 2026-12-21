import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeAudit,
  buildCleanCsvReport,
  buildIcsCalendar,
  buildMarkdownReport,
  extractTransactions,
  parseAmountCell,
  parseDateCell,
  parseDelimitedCsv,
} from '../src/auditEngine.js';

test('parses RFC-4180 CSV with quoted commas, escaped quotes, and BOM', () => {
  const csv = '\uFEFFDate,Description,Amount\r\n12/01/2026,"NETFLIX.COM, LOS GATOS, CA",-26.99\r\n12/02/2026,"GYM ""PRO"" CLUB",-(49.99)\r\n';
  const rows = parseDelimitedCsv(csv);
  assert.equal(rows.length, 3);
  assert.equal(rows[1][1], 'NETFLIX.COM, LOS GATOS, CA');
  assert.equal(rows[2][1], 'GYM "PRO" CLUB');
});

test('handles US/EU currencies, parentheses negatives, and European decimal commas', () => {
  assert.deepEqual(parseAmountCell('-$89.99'), { value: -89.99, currency: 'USD' });
  assert.deepEqual(parseAmountCell('(€19,99)'), { value: -19.99, currency: 'EUR' });
  assert.deepEqual(parseAmountCell('£12.50'), { value: 12.5, currency: 'GBP' });
  assert.deepEqual(parseAmountCell('1.234,56 €'), { value: 1234.56, currency: 'EUR' });
});

test('extracts Amex positive-charge format without treating payments as charges', () => {
  const amexCsv = [
    'Date,Description,Amount',
    '10/15/2026,YOUTUBE TV,82.99',
    '11/15/2026,YOUTUBE TV,82.99',
    '12/15/2026,YOUTUBE TV,89.99',
    '12/18/2026,AUTOPAY PAYMENT THANK YOU,-450.00',
  ].join('\n');
  const { txns } = extractTransactions([{ name: 'amex.csv', text: amexCsv }]);
  assert.equal(txns.length, 3);
  assert.equal(txns[2].amt, 89.99);
});

test('detects price creep, unknown recurring gym, trial jump, overlaps, and filters noisy retail', () => {
  const chaseCsv = [
    'Transaction Date,Description,Category,Type,Amount',
    '10/03/2026,"YOUTUBE TV *BILLING",Entertainment,Sale,-82.99',
    '11/03/2026,"YOUTUBE TV *BILLING",Entertainment,Sale,-82.99',
    '12/03/2026,"YOUTUBE TV *BILLING",Entertainment,Sale,-89.99',
    '10/05/2026,SPOTIFY USA,Music,Sale,-11.99',
    '11/05/2026,SPOTIFY USA,Music,Sale,-12.99',
    '12/05/2026,SPOTIFY USA,Music,Sale,-12.99',
    '11/10/2026,APPLE MUSIC,Music,Sale,-10.99',
    '10/12/2026,IRONWORKS FITNESS CLUB #104,Health,Sale,-45.00',
    '11/12/2026,IRONWORKS FITNESS CLUB #104,Health,Sale,-45.00',
    '12/12/2026,IRONWORKS FITNESS CLUB #104,Health,Sale,-45.00',
    '11/14/2026,SUPERSUPPLEMENT TRIAL,Shopping,Sale,-9.95',
    '12/14/2026,SUPERSUPPLEMENT TRIAL,Shopping,Sale,-89.95',
    '10/20/2026,STARBUCKS #112,Dining,Sale,-6.45',
    '11/20/2026,STARBUCKS #112,Dining,Sale,-14.80',
    '12/20/2026,TRADER JOES #45,Groceries,Sale,-72.10',
  ].join('\n');

  const audit = analyzeAudit([{ name: 'chase.csv', text: chaseCsv }]);
  const byName = new Map(audit.findings.map((f) => [f.name, f]));

  // Price hikes detected accurately
  assert.equal(byName.get('YouTube TV')?.isPriceHike, true);
  assert.equal(byName.get('YouTube TV')?.hikeDelta, 7);
  assert.equal(byName.get('Spotify')?.isPriceHike, true);
  assert.equal(byName.get('Spotify')?.hikeDelta, 1);

  // Unknown recurring gym clustered cleanly
  assert.equal(byName.get('IRONWORKS FITNESS CLUB')?.cadence, 'monthly');
  assert.equal(byName.get('IRONWORKS FITNESS CLUB')?.latestAmt, 45);

  // Trial jump flagged cleanly
  assert.equal(byName.get('SUPERSUPPLEMENT TRIAL')?.isTrialJump, true);

  // Music overlap flagged (Spotify + Apple Music)
  assert.ok(audit.overlaps.some((o) => o.group === 'music'));

  // Retail noise excluded
  assert.equal(byName.has('STARBUCKS'), false);
  assert.equal(byName.has('TRADER JOES'), false);

  // Export formats work cleanly
  assert.match(buildMarkdownReport(audit), /YouTube TV/);
  assert.match(buildCleanCsvReport(audit), /IRONWORKS FITNESS CLUB/);
  assert.match(buildIcsCalendar(audit), /BEGIN:VCALENDAR/);
});

test('handles European semicolon CSV with DD/MM/YYYY and Debit/Credit columns', () => {
  const euCsv = [
    'Date;Merchant;Debit;Credit',
    '21/10/2026;ADOBE SYSTEMS;24,99;',
    '21/11/2026;ADOBE SYSTEMS;29,99;',
    '25/11/2026;EMPLOYER SALARY;;2500,00',
  ].join('\n');
  const audit = analyzeAudit([{ name: 'eu.csv', text: euCsv }]);
  assert.equal(audit.currency, 'EUR');
  assert.equal(audit.findings.length, 1);
  assert.equal(audit.findings[0].isPriceHike, true);
  assert.equal(audit.findings[0].hikeDelta, 5);
});
