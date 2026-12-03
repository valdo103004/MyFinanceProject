export type FinanceTransaction = {
  Type: 'INCOME' | 'EXPENSE';
  Amount: number;
};

export function calculateDashboard(
  transactions: FinanceTransaction[]
) {
  let totalIncome = 0;
  let totalExpense = 0;

  for (const transaction of transactions) {
    if (transaction.Type === 'INCOME') {
      totalIncome += transaction.Amount;
    } else {
      totalExpense += transaction.Amount;
    }
  }

  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0
    ? Number(((balance / totalIncome) * 100).toFixed(2))
    : 0;

  return {
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    transactionCount: transactions.length,
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}
