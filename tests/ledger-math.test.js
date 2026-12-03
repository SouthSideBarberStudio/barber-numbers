const test = require('node:test');
const assert = require('node:assert/strict');
const { summarizeDay, normalizeExpenseCategory, summarizeExpenses, expensesForMonth } = require('../ledger-math.js');

test('daily close breaks out cash and card without adding either twice', () => {
  const result = summarizeDay({ ef: 120, ta: 80, g: 25, c: 60 });

  assert.equal(result.ef, 120);
  assert.equal(result.ta, 80);
  assert.equal(result.i, 200);
  assert.equal(result.o, 85);
  assert.equal(result.net, 115);
});

test('daily result deducts business expenses and commissions once', () => {
  const result = summarizeDay({ ef: 100, ta: 50, g: 12.35, c: 10.25 });

  assert.equal(result.o, 22.6);
  assert.equal(result.net, 127.4);
});

test('empty and legacy-shaped daily totals remain zero-safe', () => {
  assert.deepEqual(summarizeDay({}), {
    ef: 0, ta: 0, i: 0, g: 0, c: 0, o: 0, net: 0
  });
});

test('expense totals group fixed, variable, mixed, and legacy unclassified entries', () => {
  const result = summarizeExpenses([
    { amt: 40, category: 'fixed' },
    { amt: 12.5, category: 'variable' },
    { amt: 7.25, category: 'mixed' },
    { amt: 3 },
    { amt: 2, category: 'unknown' }
  ]);

  assert.deepEqual(result, {
    fixed: 40, variable: 12.5, mixed: 7.25, unclassified: 5
  });
  assert.equal(normalizeExpenseCategory('unexpected'), '');
});

test('monthly expense listing includes dated expenses from every day without changing records', () => {
  const days = {
    '2026-03-02': { in: {}, out: [{ id: 'later', amt: 12, category: 'variable' }] },
    '2026-03-01': { in: {}, out: [{ id: 'earlier', amt: 30, category: 'fixed' }] }
  };

  assert.deepEqual(expensesForMonth(days), [
    { date: '2026-03-01', expense: days['2026-03-01'].out[0] },
    { date: '2026-03-02', expense: days['2026-03-02'].out[0] }
  ]);
  assert.deepEqual(days['2026-03-01'].out[0], { id: 'earlier', amt: 30, category: 'fixed' });
});
