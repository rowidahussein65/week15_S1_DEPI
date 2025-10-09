class Employee {
    private id : number;
    private firstName : string;
    private lastName : string;
    private salary : number;

    constructor(id: number ,firstname: string , lastname: string , salary: number) {
        this.id = id;
        this.firstName = firstname;
        this.lastName = lastname;
        this.salary = salary;
    }

    get Id() : number {
        return this.id;
    }

    get FirstName() : string {
        return this.firstName;
    }

    get LastName() : string {
        return this.lastName;
    }
    get Name(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    get Salary() : number {
        return this.salary;
    }

    set Salary(salary: number) {
        this.salary = salary;
    }

    getAnnualSalary() : number {
        return this.salary * 12;
    }

    raiseSalary(percent: number) : number {
        this.salary += (this.salary * percent) / 100;
        return this.salary;
    }

    toString() : string {
        return `Employee[id=${this.id}, name=${this.firstName} ${this.lastName}, salary=${this.salary}]`;
    }

}
let emp = new Employee(1, "John", "Doe", 5000);
console.log(emp.toString());