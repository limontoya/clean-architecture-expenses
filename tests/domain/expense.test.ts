import { describe, expect, test } from "bun:test";
import { DomainRuleViolation } from "@/domain/domain-rule-violation";
import { Expense, type CreateExpenseData } from "@/domain/expense";
import { employeeId, expenseId } from "@/domain/identifiers";

const valid: CreateExpenseData = {
  id: expenseId("expense-1"),
  employeeId: employeeId("employee-1"),
  description: "Comida de trabajo",
  category: "meals",
  amountInCents: 4500,
  submittedOn: "2026-12-22T09:00:00Z",
  decisionTime: "2026-12-22T09:01:00Z",
};

describe("Expense.create", () => {
  test("CRE-01: conserva los datos de presentación", () => {
    const expense = Expense.create({ ...valid });
    expect(expense.id).toBe(valid.id);
    expect(expense.employeeId).toBe(valid.employeeId);
    expect(expense.description).toBe(valid.description);
    expect(expense.category).toBe("meals");
    expect(expense.amountInCents).toBe(4500);
    expect(expense.submittedOn).toBe(valid.submittedOn);
  });

  test("CRE-02: acepta un céntimo", () => {
    expect(Expense.create({ ...valid, amountInCents: 1 }).amountInCents).toBe(1);
  });

  for (const [id, amountInCents] of [
    ["CRE-03", 0],
    ["CRE-04", -100],
    ["CRE-05", 45.5],
    ["CRE-06", Infinity],
    ["CRE-07", NaN],
    ["CRE-08", Number.MAX_SAFE_INTEGER + 1],
  ] as const) {
    test(`${id}: rechaza el importe ${amountInCents}`, () => {
      expect(() => Expense.create({ ...valid, amountInCents })).toThrow(DomainRuleViolation);
    });
  }

  for (const [id, description] of [["CRE-09", ""], ["CRE-10", "   "]] as const) {
    test(`${id}: rechaza la descripción "${description}"`, () => {
      expect(() => Expense.create({ ...valid, description })).toThrow(DomainRuleViolation);
    });
  }

  test("CRE-11: elimina los espacios exteriores de la descripción", () => {
    const expense = Expense.create({ ...valid, description: "  Comida de trabajo  " });
    expect(expense.description).toBe("Comida de trabajo");
  });

  test("CRE-12: rechaza shopping", () => {
    expect(() => Expense.create({ ...valid, category: "shopping" })).toThrow(DomainRuleViolation);
  });

  test("CRE-13: no crea un gasto personal con importe negativo", () => {
    const data = { ...valid, category: "personal", amountInCents: -100 };
    expect(() => Expense.create(data)).toThrow(DomainRuleViolation);
  });

  test("CRE-14: no crea un gasto personal con descripción vacía", () => {
    const data = { ...valid, category: "personal", description: "" };
    expect(() => Expense.create(data)).toThrow(DomainRuleViolation);
  });
});

describe("Política automática inicial", () => {
  for (const [id, category, amountInCents, status, role] of [
    ["POL-01", "meals", 4500, "approved"],
    ["POL-02", "training", 60000, "pending", "manager"],
    ["POL-03", "equipment", 150000, "pending", "finance"],
    ["POL-04", "personal", 2000, "rejected"],
    ["POL-05", "meals", 9999, "approved"],
    ["POL-06", "meals", 10000, "approved"],
    ["POL-07", "meals", 10001, "pending", "manager"],
    ["POL-08", "meals", 99999, "pending", "manager"],
    ["POL-09", "meals", 100000, "pending", "manager"],
    ["POL-10", "meals", 100001, "pending", "finance"],
    ["POL-11", "personal", 60000, "rejected"],
    ["POL-12", "personal", 150000, "rejected"],
  ] as const) {
    test(`${id}: ${category}, ${amountInCents} céntimos → ${status}`, () => {
      const { state } = Expense.create({ ...valid, category, amountInCents });
      expect(state.status).toBe(status);
      if (state.status === "pending") {
        expect(role).toBe(state.requiredRole);
        return;
      }

      expect(state.decision.actor.type).toBe("system");
      expect(state.decision.decidedAt).toBe(valid.decisionTime);
      if (state.status === "rejected") {
        expect(state.decision.reason.trim().length).toBeGreaterThan(0);
      }
    });
  }
});
