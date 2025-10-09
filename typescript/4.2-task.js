"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    address;
    constructor(name, address) {
        this.name = name;
        this.address = address;
    }
    get Name() {
        return this.name;
    }
    get Address() {
        return this.address;
    }
    set Address(address) {
        this.address = address;
    }
    toString() {
        return `Name: ${this.Name}, Address: ${this.Address}`;
    }
}
class Student extends Person {
    program;
    year;
    fee;
    constructor(name, address, program, year, fee) {
        super(name, address);
        this.program = program;
        this.year = year;
        this.fee = fee;
    }
    get Program() {
        return this.program;
    }
    set Program(program) {
        this.program = program;
    }
    get Year() {
        return this.year;
    }
    set Year(year) {
        this.year = year;
    }
    get Fee() {
        return this.fee;
    }
    set Fee(fee) {
        this.fee = fee;
    }
    toString() {
        return `Student[${super.toString()}, Program: ${this.Program}, Year: ${this.Year}, Fee: ${this.Fee}]`;
    }
}
class staff extends Person {
    school;
    pay;
    constructor(name, address, school, pay) {
        super(name, address);
        this.school = school;
        this.pay = pay;
    }
    get School() {
        return this.school;
    }
    set School(school) {
        this.school = school;
    }
    get Pay() {
        return this.pay;
    }
    set Pay(pay) {
        this.pay = pay;
    }
    toString() {
        return `Staff[${super.toString()}, School: ${this.School}, Pay: ${this.Pay}]`;
    }
}
let p1 = new Person("ali", "cairo");
console.log(p1.toString());
let s1 = new Student("mohamed", "giza", "cs", 2020, 2000);
console.log(s1.toString());
let st1 = new staff("ahmed", "alex", "school1", 3000);
console.log(st1.toString());
//# sourceMappingURL=4.2-task.js.map