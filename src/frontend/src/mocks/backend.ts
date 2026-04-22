import type { backendInterface, Expense, BudgetSettings, CategorySpending, UserRole } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);
const oneDay = BigInt(86_400_000_000_000);

const sampleExpenses: Expense[] = [
  {
    id: BigInt(1),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: now - oneDay * BigInt(1),
    description: "Grocery shopping",
    category: "Food",
    amount: BigInt(8500),
  },
  {
    id: BigInt(2),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: now - oneDay * BigInt(2),
    description: "Netflix subscription",
    category: "Entertainment",
    amount: BigInt(1599),
  },
  {
    id: BigInt(3),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: now - oneDay * BigInt(3),
    description: "Monthly gym membership",
    category: "Health",
    amount: BigInt(4999),
  },
  {
    id: BigInt(4),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: now - oneDay * BigInt(5),
    description: "Uber ride downtown",
    category: "Transport",
    amount: BigInt(2340),
  },
  {
    id: BigInt(5),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: now - oneDay * BigInt(7),
    description: "Electric bill",
    category: "Utilities",
    amount: BigInt(12000),
  },
  {
    id: BigInt(6),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: now - oneDay * BigInt(9),
    description: "Amazon purchase",
    category: "Shopping",
    amount: BigInt(6799),
  },
];

const sampleBudgetSettings: BudgetSettings = {
  monthlyCap: BigInt(200000),
  categoryLimits: [
    { category: "Food", limit: BigInt(50000) },
    { category: "Entertainment", limit: BigInt(20000) },
    { category: "Health", limit: BigInt(30000) },
    { category: "Transport", limit: BigInt(25000) },
    { category: "Utilities", limit: BigInt(40000) },
    { category: "Shopping", limit: BigInt(35000) },
  ],
};

const sampleBreakdown: CategorySpending[] = [
  { category: "Food", total: BigInt(35000) },
  { category: "Entertainment", total: BigInt(9500) },
  { category: "Health", total: BigInt(14999) },
  { category: "Transport", total: BigInt(8200) },
  { category: "Utilities", total: BigInt(24000) },
  { category: "Shopping", total: BigInt(18700) },
];

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  assignCallerUserRole: async (_user, _role) => undefined,
  createExpense: async (input) => ({
    id: BigInt(99),
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: input.date,
    description: input.description,
    category: input.category,
    amount: input.amount,
  }),
  deleteExpense: async (_id) => true,
  deleteExpenses: async (ids) => BigInt(ids.length),
  getBudgetSettings: async () => sampleBudgetSettings,
  getCallerUserRole: async () => "user" as unknown as UserRole,
  getCategoryLimit: async (category) => {
    const found = sampleBudgetSettings.categoryLimits.find((c) => c.category === category);
    return found ? found.limit : null;
  },
  getCategoryTotal: async (_category, _month, _year) => BigInt(15000),
  getExpenses: async (_monthYear) => sampleExpenses,
  getMonthlyTotal: async (_month, _year) => BigInt(110399),
  getSpendingBreakdown: async (_month, _year) => sampleBreakdown,
  isCallerAdmin: async () => false,
  setCategoryLimit: async (_category, _limit) => undefined,
  setMonthlyCap: async (_cap) => undefined,
  updateExpense: async (id, input) => ({
    id,
    owner: { _isPrincipal: true, toText: () => "aaaaa-aa" } as any,
    date: input.date,
    description: input.description,
    category: input.category,
    amount: input.amount,
  }),
};
