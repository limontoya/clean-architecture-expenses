import { EmployeeId, ExpenseId } from "@/domain/identifiers";

export class Expense {
    private constructor(
        readonly id: ExpenseId,
        readonly employeeId: EmployeeId,
        readonly description: string,
        readonly amountEuro: number,
        
    ) {}
}