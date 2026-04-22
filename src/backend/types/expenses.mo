import Common "common";

module {
  public type ExpenseId = Nat;

  public type Expense = {
    id : ExpenseId;
    owner : Common.UserId;
    date : Common.Timestamp;
    amount : Nat; // cents
    category : Text;
    description : ?Text;
  };

  public type CreateExpenseInput = {
    date : Common.Timestamp;
    amount : Nat;
    category : Text;
    description : ?Text;
  };

  public type UpdateExpenseInput = {
    date : Common.Timestamp;
    amount : Nat;
    category : Text;
    description : ?Text;
  };

  public type CategorySpending = {
    category : Text;
    total : Nat; // cents
  };
};
