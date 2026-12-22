import { DomainRuleViolation } from "@/domain/domain-rule-violation";
import { expenseCategory, type ExpenseCategory } from "@/domain/expense-category";
import type { ExpenseState } from "@/domain/expense-state";
import type { EmployeeId, ExpenseId } from "@/domain/identifiers";

export type CreateExpenseData = {
  readonly id: ExpenseId;
  readonly employeeId: EmployeeId;
  readonly description: string;
  readonly category: string;
  readonly amountInCents: number;
  readonly submittedOn: string;
  readonly decisionTime: string;
};

export class Expense {
  private constructor(
    readonly id: ExpenseId,
    readonly employeeId: EmployeeId,
    readonly description: string,
    readonly category: ExpenseCategory,
    readonly amountInCents: number,
    readonly submittedOn: string,
    readonly state: ExpenseState,
  ) {}

  static create(data: CreateExpenseData): Expense {
    const { id, employeeId, amountInCents, submittedOn, decisionTime } = data;
    if (!Number.isSafeInteger(amountInCents) || amountInCents <= 0) {
      throw new DomainRuleViolation("Amount in cents must be a positive safe integer");
    }

    const description = data.description.trim();
    if (description.length === 0) {
      throw new DomainRuleViolation("Description cannot be empty");
    }

    const category = expenseCategory(data.category);
    const state = determineInitialState(category, amountInCents, decisionTime);
    return new Expense(id, employeeId, description, category, amountInCents, submittedOn, state);
  }
}

function determineInitialState(
  category: ExpenseCategory,
  amountInCents: number,
  decisionTime: string,
): ExpenseState {
  if (category === "personal") {
    return {
      status: "rejected",
      decision: {
        actor: { type: "system" },
        decidedAt: decisionTime,
        reason: "Personal expenses are not eligible for reimbursement",
      },
    };
  }

  if (amountInCents <= 10_000) {
    return {
      status: "approved",
      decision: { actor: { type: "system" }, decidedAt: decisionTime },
    };
  }

  if (amountInCents <= 100_000) {
    return { status: "pending", requiredRole: "manager" };
  }

  return { status: "pending", requiredRole: "finance" };
}
