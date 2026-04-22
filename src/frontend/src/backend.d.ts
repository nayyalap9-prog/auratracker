import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface CreateExpenseInput {
    date: Timestamp;
    description?: string;
    category: string;
    amount: bigint;
}
export interface BudgetSettings {
    categoryLimits: Array<CategoryLimit>;
    monthlyCap?: bigint;
}
export type ExpenseId = bigint;
export interface CategorySpending {
    total: bigint;
    category: string;
}
export interface Expense {
    id: ExpenseId;
    owner: UserId;
    date: Timestamp;
    description?: string;
    category: string;
    amount: bigint;
}
export interface CategoryLimit {
    limit: bigint;
    category: string;
}
export interface UpdateExpenseInput {
    date: Timestamp;
    description?: string;
    category: string;
    amount: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createExpense(input: CreateExpenseInput): Promise<Expense>;
    deleteExpense(id: ExpenseId): Promise<boolean>;
    deleteExpenses(ids: Array<ExpenseId>): Promise<bigint>;
    getBudgetSettings(): Promise<BudgetSettings>;
    getCallerUserRole(): Promise<UserRole>;
    getCategoryLimit(category: string): Promise<bigint | null>;
    getCategoryTotal(category: string, month: bigint, year: bigint): Promise<bigint>;
    getExpenses(monthYear: [bigint, bigint] | null): Promise<Array<Expense>>;
    getMonthlyTotal(month: bigint, year: bigint): Promise<bigint>;
    getSpendingBreakdown(month: bigint, year: bigint): Promise<Array<CategorySpending>>;
    isCallerAdmin(): Promise<boolean>;
    setCategoryLimit(category: string, limit: bigint): Promise<void>;
    setMonthlyCap(cap: bigint): Promise<void>;
    updateExpense(id: ExpenseId, input: UpdateExpenseInput): Promise<Expense | null>;
}
