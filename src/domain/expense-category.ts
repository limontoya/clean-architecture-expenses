import { DomainRuleViolation } from "@/domain/domain-rule-violation";

const categories = ["travel", "meals", "equipment", "training", "personal"] as const;

export type ExpenseCategory = (typeof categories)[number];

export function expenseCategory(value: string): ExpenseCategory {
  const category = categories.find((candidate) => candidate === value);
  if (category === undefined) {
    throw new DomainRuleViolation("Invalid expense category");
  }
  return category;
}
