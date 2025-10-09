"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    id;
    firstName;
    lastName;
    salary;
    constructor(id, firstname, lastname, salary) {
        this.id = id;
        this.firstName = firstname;
        this.lastName = lastname;
        this.salary = salary;
    }
    get Id() {
        return this.id;
    }
    get FirstName() {
        return this.firstName;
    }
    get LastName() {
        return this.lastName;
    }
    get Name() {
        return `${this.firstName} ${this.lastName}`;
    }
    get Salary() {
        return this.salary;
    }
    set Salary(salary) {
        this.salary = salary;
    }
    getAnnualSalary() {
        return this.salary * 12;
    }
    raiseSalary(percent) {
        this.salary += (this.salary * percent) / 100;
        return this.salary;
    }
    toString() {
        return `Employee[id=${this.id}, name=${this.firstName} ${this.lastName}, salary=${this.salary}]`;
    }
}
let emp = new Employee(1, "John", "Doe", 5000);
console.log(emp.toString());
//# sourceMappingURL=1.4-task.js.map