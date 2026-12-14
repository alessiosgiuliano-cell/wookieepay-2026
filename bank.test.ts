import { describe, it, expect } from "vitest";
import { WookieeBank } from "./bank";

describe("WookieeBank Überweisungen", () => {
  it("führt eine gültige Überweisung korrekt durch", () => {
    const bank = new WookieeBank();
    bank.createAccount("ACC-1", "Chewbacca", 1000);
    bank.createAccount("ACC-2", "Han Solo", 500);

    bank.transfer("ACC-1", "ACC-2", 300);

    expect(bank.getBalance("ACC-1")).toBe(700);
    expect(bank.getBalance("ACC-2")).toBe(800);
  });

  it("verhindert Überweisungen bei zu geringem Guthaben", () => {
    const bank = new WookieeBank();
    bank.createAccount("ACC-1", "Chewbacca", 100);
    bank.createAccount("ACC-2", "Han Solo", 500);

    expect(() => bank.transfer("ACC-1", "ACC-2", 250)).toThrow(
      "Nicht genügend Guthaben für diese Überweisung."
    );
  });

  it("verhindert negative Überweisungsbeträge", () => {
    const bank = new WookieeBank();
    bank.createAccount("ACC-1", "Chewbacca", 1000);
    bank.createAccount("ACC-2", "Han Solo", 500);

    expect(() => bank.transfer("ACC-1", "ACC-2", -50)).toThrow(
      "Überweisungsbetrag muss positiv sein."
    );
  });
});