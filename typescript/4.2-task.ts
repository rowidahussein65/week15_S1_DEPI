class Person{
    private name:string;
    private address:string;

    constructor(name:string,address:string){
        this.name=name;
        this.address=address;
    }

    get Name():string{
        return this.name;
    }
    get Address():string{
        return this.address;
    }

    set Address(address:string){
        this.address=address;
    }

    toString():string{
        return `Name: ${this.Name}, Address: ${this.Address}`;
    }
}

class Student extends Person{
    private program:string;
    private year:number;
    private fee:number;

    constructor(name:string,address:string,program:string,year:number,fee:number){
        super(name,address);
        this.program=program;
        this.year=year;
        this.fee=fee;
    }

    get Program():string{
        return this.program;
    }

    set Program(program:string){
        this.program=program;
    }

    get Year():number{
        return this.year;
    }

    set Year(year:number){
        this.year=year;
    }
    get Fee():number{
        return this.fee;
    }
    set Fee(fee:number){
        this.fee=fee;
    }
    
    toString():string{
        return `Student[${super.toString()}, Program: ${this.Program}, Year: ${this.Year}, Fee: ${this.Fee}]`;
    }
}

class staff extends Person{
    private school:string;
    private pay:number;

    constructor(name:string,address:string,school:string,pay:number){
        super(name,address);
        this.school=school;
        this.pay=pay;
    }
    get School():string{
        return this.school;
    }
    set School(school:string){
        this.school=school;
    }

    get Pay():number{
        return this.pay;
    }
    set Pay(pay:number){
        this.pay=pay;
    }
    toString():string{
        return `Staff[${super.toString()}, School: ${this.School}, Pay: ${this.Pay}]`;
    }

}

let p1=new Person("ali","cairo");
console.log(p1.toString());
let s1=new Student("mohamed","giza","cs",2020,2000);
console.log(s1.toString());
let st1=new staff("ahmed","alex","school1",3000);
console.log(st1.toString());