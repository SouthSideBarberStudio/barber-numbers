(function (root, factory) {
  const ledgerMath = factory();
  if (typeof module === 'object' && module.exports) module.exports = ledgerMath;
  else root.LedgerMath = ledgerMath;
})(globalThis, function () {
  const expenseCategories = ['fixed', 'variable', 'mixed'];

  function summarizeDay({ ef = 0, ta = 0, g = 0, c = 0 }) {
    const i = ef + ta;
    const o = Math.round((g + c + Number.EPSILON) * 100) / 100;
    return { ef, ta, i, g, c, o, net: i - o };
  }

  function normalizeExpenseCategory(category) {
    return expenseCategories.includes(category) ? category : '';
  }

  function summarizeExpenses(expenses = []) {
    const result = { fixed: 0, variable: 0, mixed: 0, unclassified: 0 };
    for (const expense of expenses) {
      const category = normalizeExpenseCategory(expense.category) || 'unclassified';
      result[category] += Number(expense.amt) || 0;
    }
    for (const category of Object.keys(result)) {
      result[category] = Math.round((result[category] + Number.EPSILON) * 100) / 100;
    }
    return result;
  }

  function expensesForMonth(days = {}) {
    const entries = [];
    for (const date of Object.keys(days).sort()) {
      for (const expense of days[date]?.out || []) entries.push({ date, expense });
    }
    return entries;
  }

  return { summarizeDay, normalizeExpenseCategory, summarizeExpenses, expensesForMonth };
});
