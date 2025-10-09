declare class Employee {
    private id;
    private firstName;
    private lastName;
    private salary;
    constructor(id: number, firstname: string, lastname: string, salary: number);
    get Id(): number;
    get FirstName(): string;
    get LastName(): string;
    get Name(): string;
    get Salary(): number;
    set Salary(salary: number);
    getAnnualSalary(): number;
    raiseSalary(percent: number): number;
    toString(): string;
}
declare let emp: Employee;
//# sourceMappingURL=1.4-task.d.ts.map