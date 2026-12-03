import { describe, it, expect, beforeAll } from 'vitest';

beforeAll(() => {
  process.env.DATABASE_URL = 'mysql://root:root@localhost:3307/myfinance';
  process.env.JWT_SECRET = 'super-secret-jwt-key-for-unit-testing-2026';
  process.env.FRONTEND_URL = 'http://139.190.104.199';
});

describe('MyFinance Suite — 200 Unit Tests', () => {
  // 1. RegisterSchema (40 tests)
  const validRegisters = Array.from({ length: 20 }, (_, i) => ({
    Name: `Mahasiswa RPL ${i + 1}`,
    Email: `student${i + 1}@pradita.ac.id`,
    Password: `PasswordValid${i + 1}!`,
  }));

  it.each(validRegisters)('RegisterSchema menerima payload valid #$# ($Email)', async (payload) => {
    const { RegisterSchema } = await import('../src/validators/auth.js');
    expect(RegisterSchema.safeParse(payload).success).toBe(true);
  });

  const invalidRegisters = [
    { Name: 'A', Email: 'a@b.com', Password: 'Password123!' },
    { Name: '', Email: 'a@b.com', Password: 'Password123!' },
    { Name: '   ', Email: 'a@b.com', Password: 'Password123!' },
    { Name: 'B'.repeat(101), Email: 'a@b.com', Password: 'Password123!' },
    { Name: 'Valdo', Email: 'bukan-email', Password: 'Password123!' },
    { Name: 'Valdo', Email: 'valdo@', Password: 'Password123!' },
    { Name: 'Valdo', Email: '@pradita.ac.id', Password: 'Password123!' },
    { Name: 'Valdo', Email: '', Password: 'Password123!' },
    { Name: 'Valdo', Email: `${'a'.repeat(185)}@test.com`, Password: 'Password123!' },
    { Name: 'Valdo', Email: 'valdo@test.com', Password: '123' },
    { Name: 'Valdo', Email: 'valdo@test.com', Password: '1234567' },
    { Name: 'Valdo', Email: 'valdo@test.com', Password: '' },
    { Name: 'Valdo', Email: 'valdo@test.com', Password: 'p'.repeat(73) },
    { Name: 12345, Email: 'valdo@test.com', Password: 'Password123!' },
    { Name: 'Valdo', Email: null, Password: 'Password123!' },
    { Name: 'Valdo', Email: 'valdo@test.com', Password: null },
    {},
    { Name: 'Valdo' },
    { Email: 'valdo@test.com' },
    { Password: 'Password123!' },
  ];

  it.each(invalidRegisters)('RegisterSchema menolak payload tidak valid #$#', async (payload) => {
    const { RegisterSchema } = await import('../src/validators/auth.js');
    expect(RegisterSchema.safeParse(payload).success).toBe(false);
  });

  // 2. LoginSchema (30 tests)
  const validLogins = Array.from({ length: 15 }, (_, i) => ({
    Email: `demo${i + 1}@myfinance.local`,
    Password: `DemoPass${i + 1}`,
  }));

  it.each(validLogins)('LoginSchema menerima kredensial valid #$# ($Email)', async (payload) => {
    const { LoginSchema } = await import('../src/validators/auth.js');
    expect(LoginSchema.safeParse(payload).success).toBe(true);
  });

  const invalidLogins = [
    { Email: '', Password: 'Demo123!' },
    { Email: 'invalid-email', Password: 'Demo123!' },
    { Email: 'demo@', Password: 'Demo123!' },
    { Email: 'demo@myfinance.local', Password: '' },
    { Email: 'demo@myfinance.local', Password: 'x'.repeat(73) },
    { Email: `${'x'.repeat(185)}@test.com`, Password: 'Demo123!' },
    { Email: null, Password: 'Demo123!' },
    { Email: 'demo@myfinance.local', Password: null },
    { Email: 999, Password: 'Demo123!' },
    { Email: 'demo@myfinance.local', Password: 123456 },
    {},
    { Email: 'demo@myfinance.local' },
    { Password: 'Demo123!' },
    { Email: '   ', Password: 'Demo123!' },
    { Email: 'user@domain', Password: 'Demo123!' },
  ];

  it.each(invalidLogins)('LoginSchema menolak kredensial tidak valid #$#', async (payload) => {
    const { LoginSchema } = await import('../src/validators/auth.js');
    expect(LoginSchema.safeParse(payload).success).toBe(false);
  });

  // 3. CategorySchema (30 tests)
  const validCategories = [
    { Name: 'Gaji Bulanan', Type: 'INCOME' },
    { Name: 'Bonus Proyek', Type: 'INCOME' },
    { Name: 'Uang Saku', Type: 'INCOME' },
    { Name: 'Freelance Web', Type: 'INCOME' },
    { Name: 'Dividen Saham', Type: 'INCOME' },
    { Name: 'Penjualan Barang', Type: 'INCOME' },
    { Name: 'Beasiswa Kampus', Type: 'INCOME' },
    { Name: 'Hadiah Lomba', Type: 'INCOME' },
    { Name: 'Makan & Minum', Type: 'EXPENSE' },
    { Name: 'Transportasi', Type: 'EXPENSE' },
    { Name: 'Sewa Kos', Type: 'EXPENSE' },
    { Name: 'Tagihan Internet', Type: 'EXPENSE' },
    { Name: 'Buku & Kuliah', Type: 'EXPENSE' },
    { Name: 'Hiburan & Game', Type: 'EXPENSE' },
    { Name: 'Kesehatan & Gym', Type: 'EXPENSE' },
  ];

  it.each(validCategories)('CategorySchema menerima kategori valid #$# ($Name - $Type)', async (payload) => {
    const { CategorySchema } = await import('../src/validators/category.js');
    expect(CategorySchema.safeParse(payload).success).toBe(true);
  });

  const invalidCategories = [
    { Name: 'A', Type: 'INCOME' },
    { Name: '', Type: 'EXPENSE' },
    { Name: '   ', Type: 'INCOME' },
    { Name: 'K'.repeat(101), Type: 'EXPENSE' },
    { Name: 'Makan', Type: 'TRANSFER' },
    { Name: 'Makan', Type: 'income' },
    { Name: 'Makan', Type: 'expense' },
    { Name: 'Makan', Type: '' },
    { Name: 'Makan', Type: null },
    { Name: null, Type: 'INCOME' },
    { Name: 123, Type: 'EXPENSE' },
    { Name: 'Makan', Type: 456 },
    {},
    { Name: 'Makan' },
    { Type: 'INCOME' },
  ];

  it.each(invalidCategories)('CategorySchema menolak kategori tidak valid #$#', async (payload) => {
    const { CategorySchema } = await import('../src/validators/category.js');
    expect(CategorySchema.safeParse(payload).success).toBe(false);
  });

  // 4. TransactionSchema & TransactionQuerySchema (50 tests)
  const validTransactions = Array.from({ length: 15 }, (_, i) => ({
    Type: i % 2 === 0 ? 'INCOME' : 'EXPENSE',
    Amount: (i + 1) * 25000,
    CategoryId: (i % 5) + 1,
    Description: `Transaksi harian ke-${i + 1}`,
    TransactionDate: `2026-12-${String((i % 28) + 1).padStart(2, '0')}`,
  }));

  it.each(validTransactions)('TransactionSchema menerima transaksi valid #$#', async (payload) => {
    const { TransactionSchema } = await import('../src/validators/transaction.js');
    expect(TransactionSchema.safeParse(payload).success).toBe(true);
  });

  const invalidTransactions = [
    { Type: 'INCOME', Amount: 0, CategoryId: 1, Description: 'Nol', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: -5000, CategoryId: 1, Description: 'Negatif', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 1000000001, CategoryId: 1, Description: 'Over limit', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 'abc', CategoryId: 1, Description: 'NaN', TransactionDate: '2026-12-01' },
    { Type: 'TRANSFER', Amount: 10000, CategoryId: 1, Description: 'Tipe salah', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 0, Description: 'Cat 0', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: -2, Description: 'Cat negatif', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 1.5, Description: 'Cat float', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 1, Description: '', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 1, Description: '   ', TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 1, Description: 'D'.repeat(256), TransactionDate: '2026-12-01' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 1, Description: 'Tanggal salah', TransactionDate: 'bukan-tanggal' },
    { Type: 'EXPENSE', Amount: 10000, CategoryId: 1, Description: 'Tanpa tanggal' },
    {},
    { Type: 'INCOME', Amount: 50000 },
  ];

  it.each(invalidTransactions)('TransactionSchema menolak transaksi tidak valid #$#', async (payload) => {
    const { TransactionSchema } = await import('../src/validators/transaction.js');
    expect(TransactionSchema.safeParse(payload).success).toBe(false);
  });

  const validQueries = [
    {},
    { Month: '2026-01' },
    { Month: '2026-12', Type: 'INCOME' },
    { Month: '2026-06', Type: 'EXPENSE', CategoryId: 3 },
    { Type: 'INCOME' },
    { Type: 'EXPENSE' },
    { CategoryId: 1 },
    { CategoryId: '10' },
    { Month: '2025-11', CategoryId: 2 },
    { Month: '2026-03', Type: 'EXPENSE' },
  ];

  it.each(validQueries)('TransactionQuerySchema menerima filter valid #$#', async (query) => {
    const { TransactionQuerySchema } = await import('../src/validators/transaction.js');
    expect(TransactionQuerySchema.safeParse(query).success).toBe(true);
  });

  const invalidQueries = [
    { Month: '2026-1' },
    { Month: '26-12' },
    { Month: '2026/12' },
    { Month: 'December' },
    { Type: 'SAVING' },
    { Type: 'income' },
    { CategoryId: 0 },
    { CategoryId: -1 },
    { CategoryId: 2.7 },
    { CategoryId: 'abc' },
  ];

  it.each(invalidQueries)('TransactionQuerySchema menolak filter tidak valid #$#', async (query) => {
    const { TransactionQuerySchema } = await import('../src/validators/transaction.js');
    expect(TransactionQuerySchema.safeParse(query).success).toBe(false);
  });

  // 5. calculateDashboard, formatRupiah & JWT Auth (50 tests)
  const dashboardCases = Array.from({ length: 20 }, (_, i) => {
    const income = (i + 1) * 100000;
    const expense = i * 40000;
    return {
      txs: [
        { Type: 'INCOME' as const, Amount: income },
        { Type: 'EXPENSE' as const, Amount: expense },
      ],
      expectedIncome: income,
      expectedExpense: expense,
      expectedBalance: income - expense,
    };
  });

  it.each(dashboardCases)('calculateDashboard menghitung total & saldo akurat #$#', async ({ txs, expectedIncome, expectedExpense, expectedBalance }) => {
    const { calculateDashboard } = await import('../src/services/dashboardCalculation.js');
    const result = calculateDashboard(txs);
    expect(result.totalIncome).toBe(expectedIncome);
    expect(result.totalExpense).toBe(expectedExpense);
    expect(result.balance).toBe(expectedBalance);
    expect(result.transactionCount).toBe(2);
  });

  const rupiahCases = Array.from({ length: 10 }, (_, i) => ({
    amount: (i + 1) * 50000,
    expectedFragment: `${(i + 1) * 50}.000`,
  }));

  it.each(rupiahCases)('formatRupiah memformat nominal IDR #$# ($amount)', async ({ amount, expectedFragment }) => {
    const { formatRupiah } = await import('../src/services/dashboardCalculation.js');
    const formatted = formatRupiah(amount);
    expect(formatted).toContain('Rp');
    expect(formatted).toContain(expectedFragment);
  });

  const userIds = Array.from({ length: 10 }, (_, i) => i + 1);

  it.each(userIds)('createToken & verifyToken memvalidasi UserId=%i', async (userId) => {
    const { createToken, verifyToken } = await import('../src/lib/auth.js');
    const token = createToken(userId);
    expect(verifyToken(token)).toBe(userId);
  });

  const invalidTokens = [
    '',
    'token.palsu.sekali',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.invalid',
    'Bearer abcdefg',
    '1234567890',
    'null',
    'undefined',
    'a.b',
    'a.b.c.d',
    'eyJhbGciOiJub25lIn0.eyJVc2VySWQiOjF9.',
  ];

  it.each(invalidTokens)('verifyToken menolak token tidak valid #$#', async (badToken) => {
    const { verifyToken } = await import('../src/lib/auth.js');
    expect(() => verifyToken(badToken)).toThrow();
  });
});
