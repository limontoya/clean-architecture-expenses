import { describe, expect, test } from "bun:test";
import { DomainRuleViolation } from "@/domain/domain-rule-violation";
import { expenseCategory } from "@/domain/expense-category";

describe("expenseCategory", () => {
  for (const [id, value] of [
    ["CAT-01", "travel"],
    ["CAT-02", "meals"],
    ["CAT-03", "equipment"],
    ["CAT-04", "training"],
    ["CAT-05", "personal"],
  ] as const) {
    test(`${id}: devuelve ${value}`, () => {
      expect(expenseCategory(value)).toBe(value);
    });
  }

  for (const [id, value] of [
    ["CAT-06", "shopping"],
    ["CAT-07", "Meals"],
    ["CAT-08", ""],
  ] as const) {
    test(`${id}: rechaza "${value}" con DomainRuleViolation`, () => {
      expect(() => expenseCategory(value)).toThrow(DomainRuleViolation);
    });
  }
});
