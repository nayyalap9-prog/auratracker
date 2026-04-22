import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ExpenseLib "../lib/expenses";
import BudgetTypes "../types/budgets";
import Types "../types/expenses";

mixin (
  accessControlState : AccessControl.AccessControlState,
  expenseStore : ExpenseLib.ExpenseStore,
  nextExpenseId : { var value : Nat },
) {
  /// Get all expenses for the caller; optionally filter by month (1-12) and year
  public query ({ caller }) func getExpenses(monthYear : ?(Nat, Nat)) : async [Types.Expense] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.getUserExpenses(expenseStore, caller, monthYear)
  };

  /// Create a new expense
  public shared ({ caller }) func createExpense(input : Types.CreateExpenseInput) : async Types.Expense {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = nextExpenseId.value;
    nextExpenseId.value += 1;
    ExpenseLib.createExpense(expenseStore, caller, id, input)
  };

  /// Update an expense by id (must be owner)
  public shared ({ caller }) func updateExpense(id : Types.ExpenseId, input : Types.UpdateExpenseInput) : async ?Types.Expense {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.updateExpense(expenseStore, caller, id, input)
  };

  /// Delete an expense by id (must be owner)
  public shared ({ caller }) func deleteExpense(id : Types.ExpenseId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.deleteExpense(expenseStore, caller, id)
  };

  /// Delete multiple expenses by ids (must be owner of each)
  public shared ({ caller }) func deleteExpenses(ids : [Types.ExpenseId]) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.deleteExpenses(expenseStore, caller, ids)
  };

  /// Get total spending for the caller in a given month+year
  public query ({ caller }) func getMonthlyTotal(month : Nat, year : Nat) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.getMonthlyTotal(expenseStore, caller, month, year)
  };

  /// Get total spending in a specific category for a given month+year
  public query ({ caller }) func getCategoryTotal(category : Text, month : Nat, year : Nat) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.getCategoryTotal(expenseStore, caller, category, month, year)
  };

  /// Get spending breakdown across all categories for a given month+year
  public query ({ caller }) func getSpendingBreakdown(month : Nat, year : Nat) : async [BudgetTypes.CategorySpending] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpenseLib.getSpendingBreakdown(expenseStore, caller, month, year)
  };
};
