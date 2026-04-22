import Map "mo:core/Map";
import Common "../types/common";
import Types "../types/budgets";

module {
  public type BudgetStore = Map.Map<Common.UserId, Types.BudgetSettings>;

  func defaultSettings() : Types.BudgetSettings {
    { monthlyCap = null; categoryLimits = [] }
  };

  public func getBudgetSettings(
    store : BudgetStore,
    caller : Common.UserId,
  ) : Types.BudgetSettings {
    switch (store.get(caller)) {
      case (?settings) settings;
      case null defaultSettings();
    }
  };

  public func setMonthlyCap(
    store : BudgetStore,
    caller : Common.UserId,
    cap : Nat,
  ) : () {
    let current = getBudgetSettings(store, caller);
    store.add(caller, { current with monthlyCap = ?cap });
  };

  public func setCategoryLimit(
    store : BudgetStore,
    caller : Common.UserId,
    category : Text,
    limit : Nat,
  ) : () {
    let current = getBudgetSettings(store, caller);
    let existing = current.categoryLimits.find(func(cl : Types.CategoryLimit) : Bool {
      cl.category == category
    });
    let newLimits : [Types.CategoryLimit] = switch (existing) {
      case (?_) {
        current.categoryLimits.map<Types.CategoryLimit, Types.CategoryLimit>(
          func(cl : Types.CategoryLimit) : Types.CategoryLimit {
            if (cl.category == category) { { cl with limit = limit } } else cl
          }
        )
      };
      case null {
        let newEntry : Types.CategoryLimit = { category; limit };
        current.categoryLimits.concat([newEntry])
      };
    };
    store.add(caller, { current with categoryLimits = newLimits });
  };
};
