import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/expenses";
import BudgetTypes "../types/budgets";

module {
  public type ExpenseStore = Map.Map<Common.UserId, List.List<Types.Expense>>;

  // Convert nanosecond timestamp to (month: 1-12, year: e.g. 2024)
  func timestampToMonthYear(ts : Common.Timestamp) : (Nat, Nat) {
    // ts is nanoseconds since epoch; convert to seconds
    let seconds : Int = ts / 1_000_000_000;
    // Days since epoch
    let days : Int = seconds / 86400;
    // Use proleptic Gregorian calendar algorithm
    let z : Int = days + 719468;
    let era : Int = (if (z >= 0) z else z - 146096) / 146097;
    let doe : Int = z - era * 146097;
    let yoe : Int = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y : Int = yoe + era * 400;
    let doy : Int = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp : Int = (5 * doy + 2) / 153;
    let m : Int = mp + (if (mp < 10) 3 else -9);
    let year : Int = y + (if (m <= 2) 1 else 0);
    (m.toNat(), year.toNat())
  };

  func inMonthYear(ts : Common.Timestamp, month : Nat, year : Nat) : Bool {
    let (m, y) = timestampToMonthYear(ts);
    m == month and y == year
  };

  func getUserList(store : ExpenseStore, caller : Common.UserId) : List.List<Types.Expense> {
    switch (store.get(caller)) {
      case (?list) list;
      case null {
        let list = List.empty<Types.Expense>();
        store.add(caller, list);
        list
      };
    }
  };

  public func getUserExpenses(
    store : ExpenseStore,
    caller : Common.UserId,
    monthYear : ?(Nat, Nat),
  ) : [Types.Expense] {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return [];
    };
    switch (monthYear) {
      case null list.toArray();
      case (?(month, year)) {
        let filtered = list.filter(func(e : Types.Expense) : Bool {
          inMonthYear(e.date, month, year)
        });
        filtered.toArray()
      };
    }
  };

  public func createExpense(
    store : ExpenseStore,
    caller : Common.UserId,
    nextId : Nat,
    input : Types.CreateExpenseInput,
  ) : Types.Expense {
    let expense : Types.Expense = {
      id = nextId;
      owner = caller;
      date = input.date;
      amount = input.amount;
      category = input.category;
      description = input.description;
    };
    let list = getUserList(store, caller);
    list.add(expense);
    expense
  };

  public func updateExpense(
    store : ExpenseStore,
    caller : Common.UserId,
    id : Types.ExpenseId,
    input : Types.UpdateExpenseInput,
  ) : ?Types.Expense {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return null;
    };
    var updated : ?Types.Expense = null;
    list.mapInPlace(func(e : Types.Expense) : Types.Expense {
      if (e.id == id and Principal.equal(e.owner, caller)) {
        let newExpense : Types.Expense = {
          e with
          date = input.date;
          amount = input.amount;
          category = input.category;
          description = input.description;
        };
        updated := ?newExpense;
        newExpense
      } else {
        e
      }
    });
    updated
  };

  public func deleteExpense(
    store : ExpenseStore,
    caller : Common.UserId,
    id : Types.ExpenseId,
  ) : Bool {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return false;
    };
    let sizeBefore = list.size();
    let kept = list.filter(func(e : Types.Expense) : Bool {
      not (e.id == id and Principal.equal(e.owner, caller))
    });
    let sizeAfter = kept.size();
    if (sizeAfter < sizeBefore) {
      list.clear();
      list.append(kept);
      true
    } else {
      false
    }
  };

  public func deleteExpenses(
    store : ExpenseStore,
    caller : Common.UserId,
    ids : [Types.ExpenseId],
  ) : Nat {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return 0;
    };
    let sizeBefore = list.size();
    let kept = list.filter(func(e : Types.Expense) : Bool {
      if (not Principal.equal(e.owner, caller)) return true;
      let found = ids.find(func(targetId : Types.ExpenseId) : Bool { e.id == targetId });
      switch (found) {
        case (?_) false;
        case null true;
      }
    });
    let sizeAfter = kept.size();
    let deleted = sizeBefore - sizeAfter;
    if (deleted > 0) {
      list.clear();
      list.append(kept);
    };
    deleted
  };

  public func getMonthlyTotal(
    store : ExpenseStore,
    caller : Common.UserId,
    month : Nat,
    year : Nat,
  ) : Nat {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return 0;
    };
    list.foldLeft<Nat, Types.Expense>(
      0,
      func(acc : Nat, e : Types.Expense) : Nat {
        if (inMonthYear(e.date, month, year)) acc + e.amount else acc
      },
    )
  };

  public func getCategoryTotal(
    store : ExpenseStore,
    caller : Common.UserId,
    category : Text,
    month : Nat,
    year : Nat,
  ) : Nat {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return 0;
    };
    list.foldLeft<Nat, Types.Expense>(
      0,
      func(acc : Nat, e : Types.Expense) : Nat {
        if (inMonthYear(e.date, month, year) and e.category == category) {
          acc + e.amount
        } else acc
      },
    )
  };

  public func getSpendingBreakdown(
    store : ExpenseStore,
    caller : Common.UserId,
    month : Nat,
    year : Nat,
  ) : [BudgetTypes.CategorySpending] {
    let list = switch (store.get(caller)) {
      case (?l) l;
      case null return [];
    };
    // Accumulate totals per category using a Map
    let catMap = Map.empty<Text, Nat>();
    list.forEach(func(e : Types.Expense) {
      if (inMonthYear(e.date, month, year)) {
        let current = switch (catMap.get(e.category)) {
          case (?v) v;
          case null 0;
        };
        catMap.add(e.category, current + e.amount);
      }
    });
    let iter = catMap.entries();
    let mapped = iter.map(
      func((cat, total) : (Text, Nat)) : BudgetTypes.CategorySpending {
        { category = cat; total = total }
      },
    );
    mapped.toArray()
  };
};
