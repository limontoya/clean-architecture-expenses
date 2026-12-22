import type { DecisionActor, ExpenseState, SystemActor } from "@/domain/expense-state";
import type { EmployeeId } from "@/domain/identifiers";

declare const employeeId: EmployeeId;
const decidedAt = "2026-12-22T09:00:00Z";

// ACT-01.a
const system = { type: "system" } satisfies DecisionActor;
// @ts-expect-error ACT-01.b: sistema con identificador.
({ type: "system", employeeId } satisfies DecisionActor);

const systemWithRole = { ...system, role: "manager" as const };
// @ts-expect-error ACT-01.c: sistema con rol en una variable.
systemWithRole satisfies SystemActor;

const systemWithId = { ...system, employeeId };
// @ts-expect-error ACT-01.d: sistema con identificador en una variable.
systemWithId satisfies SystemActor;

// ACT-02.a
const manager = { type: "employee", employeeId, role: "manager" } satisfies DecisionActor;
// ACT-02.b
const finance = { type: "employee", employeeId, role: "finance" } satisfies DecisionActor;

// @ts-expect-error ACT-03: falta el identificador.
({ type: "employee", role: "manager" } satisfies DecisionActor);
// @ts-expect-error ACT-04: rol no admitido.
({ type: "employee", employeeId, role: "admin" } satisfies DecisionActor);
// @ts-expect-error ACT-05: falta el rol.
({ type: "employee", employeeId } satisfies DecisionActor);

// EST-01
({ status: "pending", requiredRole: "manager" } satisfies ExpenseState);
// EST-02
({ status: "pending", requiredRole: "finance" } satisfies ExpenseState);
// @ts-expect-error EST-03: falta el rol requerido.
({ status: "pending" } satisfies ExpenseState);

// EST-04
({ status: "approved", decision: { actor: system, decidedAt } } satisfies ExpenseState);
// EST-05
({ status: "approved", decision: { actor: manager, decidedAt } } satisfies ExpenseState);
// @ts-expect-error EST-06: falta la decisión de aprobación.
({ status: "approved" } satisfies ExpenseState);

// EST-07.a
({ status: "rejected", decision: { actor: system, decidedAt, reason: "Personal" } } satisfies ExpenseState);
// EST-07.b
({ status: "rejected", decision: { actor: finance, decidedAt, reason: "Duplicado" } } satisfies ExpenseState);
// @ts-expect-error EST-08: falta el motivo.
({ status: "rejected", decision: { actor: finance, decidedAt } } satisfies ExpenseState);
// @ts-expect-error EST-09: rol no admitido.
({ status: "pending", requiredRole: "admin" } satisfies ExpenseState);
// @ts-expect-error EST-10: falta la decisión de rechazo.
({ status: "rejected" } satisfies ExpenseState);
