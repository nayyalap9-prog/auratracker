import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { CreateExpenseInput, UpdateExpenseInput } from "../backend.d.ts";
import { currentMonthYear } from "../lib/utils";

// ─── Expense Queries ──────────────────────────────────────────────────────────

export function useExpenses(monthYear?: [bigint, bigint] | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["expenses", monthYear ?? null],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getExpenses(monthYear ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCurrentMonthExpenses() {
  const [month, year] = currentMonthYear();
  return useExpenses([month, year]);
}

export function useAllExpenses() {
  return useExpenses(null);
}

// ─── Monthly Total ────────────────────────────────────────────────────────────

export function useMonthlyTotal(month?: bigint, year?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  const [curMonth, curYear] = currentMonthYear();
  const m = month ?? curMonth;
  const y = year ?? curYear;
  return useQuery({
    queryKey: ["monthlyTotal", m.toString(), y.toString()],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getMonthlyTotal(m, y);
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Category Total ───────────────────────────────────────────────────────────

export function useCategoryTotal(
  category: string,
  month?: bigint,
  year?: bigint,
) {
  const { actor, isFetching } = useActor(createActor);
  const [curMonth, curYear] = currentMonthYear();
  const m = month ?? curMonth;
  const y = year ?? curYear;
  return useQuery({
    queryKey: ["categoryTotal", category, m.toString(), y.toString()],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getCategoryTotal(category, m, y);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

// ─── Spending Breakdown ───────────────────────────────────────────────────────

export function useSpendingBreakdown(month?: bigint, year?: bigint) {
  const { actor, isFetching } = useActor(createActor);
  const [curMonth, curYear] = currentMonthYear();
  const m = month ?? curMonth;
  const y = year ?? curYear;
  return useQuery({
    queryKey: ["spendingBreakdown", m.toString(), y.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSpendingBreakdown(m, y);
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Budget Settings ──────────────────────────────────────────────────────────

export function useBudgetSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["budgetSettings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBudgetSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Mutations ────────────────────────────────────────────────────────────────

export function useCreateExpense() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateExpenseInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createExpense(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["monthlyTotal"] });
      queryClient.invalidateQueries({ queryKey: ["spendingBreakdown"] });
      queryClient.invalidateQueries({ queryKey: ["categoryTotal"] });
    },
  });
}

export function useUpdateExpense() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: bigint;
      input: UpdateExpenseInput;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateExpense(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["monthlyTotal"] });
      queryClient.invalidateQueries({ queryKey: ["spendingBreakdown"] });
      queryClient.invalidateQueries({ queryKey: ["categoryTotal"] });
    },
  });
}

export function useDeleteExpense() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteExpense(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["monthlyTotal"] });
      queryClient.invalidateQueries({ queryKey: ["spendingBreakdown"] });
      queryClient.invalidateQueries({ queryKey: ["categoryTotal"] });
    },
  });
}

export function useDeleteExpenses() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (ids: bigint[]) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteExpenses(ids);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["monthlyTotal"] });
      queryClient.invalidateQueries({ queryKey: ["spendingBreakdown"] });
      queryClient.invalidateQueries({ queryKey: ["categoryTotal"] });
    },
  });
}

export function useSetMonthlyCap() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (cap: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setMonthlyCap(cap);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budgetSettings"] });
    },
  });
}

export function useSetCategoryLimit() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      category,
      limit,
    }: {
      category: string;
      limit: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setCategoryLimit(category, limit);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["budgetSettings"] });
    },
  });
}
