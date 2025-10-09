declare class Person {
    private name;
    private address;
    constructor(name: string, address: string);
    get Name(): string;
    get Address(): string;
    set Address(address: string);
    toString(): string;
}
declare class Student extends Person {
    private program;
    private year;
    private fee;
    constructor(name: string, address: string, program: string, year: number, fee: number);
    get Program(): string;
    set Program(program: string);
    get Year(): number;
    set Year(year: number);
    get Fee(): number;
    set Fee(fee: number);
    toString(): string;
}
declare class staff extends Person {
    private school;
    private pay;
    constructor(name: string, address: string, school: string, pay: number);
    get School(): string;
    set School(school: string);
    get Pay(): number;
    set Pay(pay: number);
    toString(): string;
}
declare let p1: Person;
declare let s1: Student;
declare let st1: staff;
//# sourceMappingURL=4.2-task.d.ts.map