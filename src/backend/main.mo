import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ExpenseTypes "types/expenses";
import BudgetTypes "types/budgets";
import ExpenseLib "lib/expenses";
import BudgetLib "lib/budgets";
import ExpensesApi "mixins/expenses-api";
import BudgetsApi "mixins/budgets-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let expenseStore : ExpenseLib.ExpenseStore = Map.empty<Principal, List.List<ExpenseTypes.Expense>>();
  let nextExpenseId = { var value : Nat = 0 };
  let budgetStore : BudgetLib.BudgetStore = Map.empty<Principal, BudgetTypes.BudgetSettings>();

  include ExpensesApi(accessControlState, expenseStore, nextExpenseId);
  include BudgetsApi(accessControlState, budgetStore);
};
