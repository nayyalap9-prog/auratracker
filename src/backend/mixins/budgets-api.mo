import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import BudgetLib "../lib/budgets";
import Types "../types/budgets";

mixin (
  accessControlState : AccessControl.AccessControlState,
  budgetStore : BudgetLib.BudgetStore,
) {
  /// Get the caller's budget settings (monthly cap + category limits)
  public query ({ caller }) func getBudgetSettings() : async Types.BudgetSettings {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BudgetLib.getBudgetSettings(budgetStore, caller)
  };

  /// Set the caller's monthly total budget cap (in cents)
  public shared ({ caller }) func setMonthlyCap(cap : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BudgetLib.setMonthlyCap(budgetStore, caller, cap)
  };

  /// Set a per-category spending limit for the caller (in cents)
  public shared ({ caller }) func setCategoryLimit(category : Text, limit : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BudgetLib.setCategoryLimit(budgetStore, caller, category, limit)
  };

  /// Get the caller's per-category limit for a specific category
  public query ({ caller }) func getCategoryLimit(category : Text) : async ?Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let settings = BudgetLib.getBudgetSettings(budgetStore, caller);
    let found = settings.categoryLimits.find(func(cl : Types.CategoryLimit) : Bool {
      cl.category == category
    });
    switch (found) {
      case (?cl) ?cl.limit;
      case null null;
    }
  };
};
