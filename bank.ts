export interface Account {
  id: string;
  owner: string;
  balance: number;
}

export class WookieeBank {
  private accounts: Map<string, Account> = new Map();

  createAccount(id: string, owner: string, initialBalance: number): Account {
    if (initialBalance < 0) {
      throw new Error("Startguthaben darf nicht negativ sein.");
    }
    const account: Account = { id, owner, balance: initialBalance };
    this.accounts.set(id, account);
    return account;
  }

  getBalance(id: string): number {
    const account = this.accounts.get(id);
    if (!account) {
      throw new Error("Konto nicht gefunden.");
    }
    return account.balance;
  }

  transfer(fromId: string, toId: string, amount: number): void {
    if (amount <= 0) {
      throw new Error("Überweisungsbetrag muss positiv sein.");
    }
    const fromAccount = this.accounts.get(fromId);
    const toAccount = this.accounts.get(toId);

    if (!fromAccount || !toAccount) {
      throw new Error("Quell- oder Zielkonto existiert nicht.");
    }
    if (fromAccount.balance < amount) {
      throw new Error("Nicht genügend Guthaben für diese Überweisung.");
    }

    fromAccount.balance -= amount;
    toAccount.balance += amount;
  }
}