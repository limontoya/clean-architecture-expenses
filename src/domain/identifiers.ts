import { DomainRuleViolation } from "@/domain/domain-rule-violation";

export type ExpenseId = string & { readonly __brand: "ExpenseId" };
export type EmployeeId = string & { readonly __brand: "EmployeeId" };

//YAGNI - No requieren identidad idependiente, no necesitan ser creadas ni modificadas
//  en este reto, las comentamos para ver la transición a un modelo más simple y directo
//export type CategoryId = string & { readonly __brand: "CategoryId" };
//export type StateId = string & { readonly __brand: "StateId" };

function createIdentifier<T extends string>(value: string, name: string): T {
  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new DomainRuleViolation(`${name} cannot be empty`);
  }
  return normalized as T;
}

export const expenseId = (value: string): ExpenseId =>
  createIdentifier<ExpenseId>(value, "Expense id");

export const employeeId = (value: string): EmployeeId =>
  createIdentifier<EmployeeId>(value, "Employee id");
