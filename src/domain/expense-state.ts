import type { EmployeeId } from "@/domain/identifiers";

export type ApprovalRole = "manager" | "finance";

export type SystemActor = {
  readonly type: "system";
  readonly employeeId?: never;
  readonly role?: never;
};

export type EmployeeActor = {
  readonly type: "employee";
  readonly employeeId: EmployeeId;
  readonly role: ApprovalRole;
};

export type DecisionActor = SystemActor | EmployeeActor;

type DecisionDetails = {
  readonly actor: DecisionActor;
  /** Fecha y hora en formato ISO 8601 UTC. */
  readonly decidedAt: string;
};

export type ApprovedDecision = DecisionDetails;

export type RejectedDecision = DecisionDetails & {
  readonly reason: string;
};

export type ExpenseState =
  | { readonly status: "pending"; readonly requiredRole: ApprovalRole }
  | { readonly status: "approved"; readonly decision: ApprovedDecision }
  | { readonly status: "rejected"; readonly decision: RejectedDecision };
