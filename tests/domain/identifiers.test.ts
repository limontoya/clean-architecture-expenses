import { describe, expect, test } from "bun:test";
import { DomainRuleViolation } from "@/domain/domain-rule-violation";
import { employeeId, expenseId } from "@/domain/identifiers";

for (const [name, createId, example] of [
  ["expenseId", expenseId, "expense-1"],
  ["employeeId", employeeId, "employee-1"],
] as const) {
  describe(name, () => {
    test("acepta un identificador no vacío", () => {
      expect<string>(createId(example)).toBe(example);
    });

    test("elimina los espacios exteriores", () => {
      expect<string>(createId(`  ${example}  `)).toBe(example);
    });

    test("rechaza una cadena vacía", () => {
      expect(() => createId("")).toThrow(DomainRuleViolation);
    });

    test("rechaza una cadena de solo espacios", () => {
      expect(() => createId("   ")).toThrow(DomainRuleViolation);
    });

    test("acepta un identificador sin prefijo", () => {
      expect<string>(createId("12345")).toBe("12345");
    });
  });
}
