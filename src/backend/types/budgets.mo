import Common "common";

module {
  public type CategoryLimit = {
    category : Text;
    limit : Nat; // cents
  };

  public type BudgetSettings = {
    monthlyCap : ?Nat; // cents, null means no cap set
    categoryLimits : [CategoryLimit];
  };

  public type CategorySpending = {
    category : Text;
    total : Nat; // cents
  };
};
