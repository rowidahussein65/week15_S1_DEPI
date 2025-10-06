
/* ---------- 1) Circle1---------- */
class RoundOne {
  private _radius: number = 1.0;
  private _shade: string = "red";

  constructor(r: number = 1.0) {
    this._radius = r;
  }

  public get radiusValue(): number {
    return this._radius;
  }

  public computeArea(): number {
    return Math.PI * this._radius ** 2;
  }
}

/* ---------- 2)Circle2 ---------- */
class RoundTwo {
  private _radius: number = 1.0;

  constructor(r: number = 1.0) {
    this._radius = r;
  }

  public fetchRadius(): number {
    return this._radius;
  }

  public updateRadius(r: number): void {
    if (r > 0) this._radius = r;
  }

  public computeArea(): number {
    return Math.PI * this._radius ** 2;
  }

  public computePerimeter(): number {
    return 2 * Math.PI * this._radius;
  }

  public asString(): string {
    return `RoundTwo[radius=${this._radius}]`;
  }
}

/* ---------- 3) Rectangle ---------- */
class Box {
  private _length: number = 1.0;
  private _width: number = 1.0;

  constructor(length: number = 1.0, width: number = 1.0) {
    this._length = length;
    this._width = width;
  }

  public getLength(): number {
    return this._length;
  }
  public setLength(length: number): void {
    if (length > 0) this._length = length;
  }

  public getWidth(): number {
    return this._width;
  }
  public setWidth(width: number): void {
    if (width > 0) this._width = width;
  }

  public area(): number {
    return this._length * this._width;
  }

  public perimeter(): number {
    return 2 * (this._length + this._width);
  }

  public toString(): string {
    return `Box[length=${this._length}, width=${this._width}]`;
  }
}

/* ---------- 4) Worker  ---------- */
class Worker {
  private _id: number;
  private _first: string;
  private _last: string;
  private _salary: number;

  constructor(id: number, first: string, last: string, salary: number) {
    this._id = id;
    this._first = first;
    this._last = last;
    this._salary = salary >= 0 ? salary : 0;
  }

  public getId(): number {
    return this._id;
  }
  public getFirst(): string {
    return this._first;
  }
  public getLast(): string {
    return this._last;
  }
  public getFullName(): string {
    return `${this._first} ${this._last}`;
  }

  public getSalary(): number {
    return this._salary;
  }
  public setSalary(s: number): void {
    if (s >= 0) this._salary = s;
  }

  public annualPay(): number {
    return this._salary * 12;
  }

  public giveRaise(percent: number): number {
    if (percent > 0) {
      this._salary += (this._salary * percent) / 100;
    }
    return this._salary;
  }

  public toString(): string {
    return `Worker[id=${this._id}, name=${this.getFullName()}, salary=${
      this._salary
    }]`;
  }
}

/* ---------- 5) BillLine (InvoiceItem) ---------- */
class BillLine {
  private _code: string;
  private _desc: string;
  private _qty: number;
  private _unit: number;

  constructor(code: string, desc: string, qty: number, unit: number) {
    this._code = code;
    this._desc = desc;
    this._qty = qty >= 0 ? qty : 0;
    this._unit = unit >= 0 ? unit : 0;
  }

  public getCode(): string {
    return this._code;
  }
  public getDesc(): string {
    return this._desc;
  }

  public getQty(): number {
    return this._qty;
  }
  public setQty(q: number): void {
    if (q >= 0) this._qty = q;
  }

  public getUnit(): number {
    return this._unit;
  }
  public setUnit(u: number): void {
    if (u >= 0) this._unit = u;
  }

  public total(): number {
    return this._qty * this._unit;
  }

  public toString(): string {
    return `BillLine[code=${this._code}, desc=${this._desc}, qty=${this._qty}, unit=${this._unit}]`;
  }
}

/* ---------- 6) Ledger ---------- */
class Ledger {
  private _id: string;
  private _owner: string;
  private _balance: number = 0;

  constructor(id: string, owner: string, balance: number = 0) {
    this._id = id;
    this._owner = owner;
    this._balance = balance;
  }

  public getId(): string {
    return this._id;
  }
  public getOwner(): string {
    return this._owner;
  }
  public getBalance(): number {
    return this._balance;
  }

  public deposit(amount: number): number {
    if (amount > 0) this._balance += amount;
    return this._balance;
  }

  public withdraw(amount: number): number {
    if (amount > 0) {
      if (amount <= this._balance) {
        this._balance -= amount;
      } else {
        console.log("Amount exceeded balance");
      }
    }
    return this._balance;
  }

  public transferTo(other: Ledger, amount: number): number {
    if (amount > 0 && amount <= this._balance) {
      this._balance -= amount;
      other.deposit(amount);
    } else {
      console.log("Amount exceeded balance");
    }
    return this._balance;
  }

  public toString(): string {
    return `Ledger[id=${this._id}, owner=${this._owner}, balance=${this._balance}]`;
  }
}

/* ---------- 7) Circle & Cylinder  ---------- */
class Circle {
  protected _radius: number = 1.0;
  protected _hue: string = "red";

  constructor(r: number = 1.0, hue: string = "red") {
    if (r > 0) this._radius = r;
    this._hue = hue;
  }

  public radius(): number {
    return this._radius;
  }

  public hue(): string {
    return this._hue;
  }

  public setRadius(r: number): void {
    if (r > 0) this._radius = r;
  }

  public setHue(h: string): void {
    this._hue = h;
  }

  public area(): number {
    return Math.PI * this._radius ** 2;
  }

  public circumference(): number {
    return 2 * Math.PI * this._radius;
  }

  public toString(): string {
    return `Orb[radius=${this._radius}, hue=${this._hue}]`;
  }
}

class Tube extends Circle {
  private _height: number = 1.0;

  constructor(r: number = 1.0, height: number = 1.0, hue: string = "red") {
    super(r, hue);
    this.setHeight(height);
  }

  public getHeight(): number {
    return this._height;
  }

  public setHeight(h: number): void {
    if (h > 0) this._height = h;
  }

  public volume(): number {
    return this.area() * this._height;
  }

  public toString(): string {
    return `Tube[radius=${this._radius}, height=${this._height}, hue=${this._hue}]`;
  }
}

/* ---------- 8) Person/Student/Staff ---------- */
class Human {
  private _name: string;
  private _address: string;

  constructor(name: string, address: string) {
    this._name = name;
    this._address = address;
  }

  public getName(): string {
    return this._name;
  }

  public getAddress(): string {
    return this._address;
  }

  public setAddress(address: string): void {
    this._address = address;
  }

  public toString(): string {
    return `Human[name=${this._name}, address=${this._address}]`;
  }
}

class Pupil extends Human {
  private _program: string;
  private _year: number;
  private _fee: number;

  constructor(
    name: string,
    address: string,
    program: string,
    year: number,
    fee: number
  ) {
    super(name, address);
    this._program = program;
    this._year = year;
    this._fee = fee;
  }

  public getProgram(): string {
    return this._program;
  }
  public setProgram(p: string): void {
    this._program = p;
  }

  public getYear(): number {
    return this._year;
  }
  public setYear(y: number): void {
    if (y > 0) this._year = y;
  }

  public getFee(): number {
    return this._fee;
  }
  public setFee(f: number): void {
    if (f >= 0) this._fee = f;
  }

  public toString(): string {
    return `Pupil[${super.toString()}, program=${this._program}, year=${
      this._year
    }, fee=${this._fee}]`;
  }
}

class Educator extends Human {
  private _school: string;
  private _salary: number;

  constructor(name: string, address: string, school: string, salary: number) {
    super(name, address);
    this._school = school;
    this._salary = salary;
  }

  public getSchool(): string {
    return this._school;
  }
  public setSchool(s: string): void {
    this._school = s;
  }

  public getSalary(): number {
    return this._salary;
  }
  public setSalary(s: number): void {
    if (s >= 0) this._salary = s;
  }

  public toString(): string {
    return `Educator[${super.toString()}, school=${this._school}, salary=${
      this._salary
    }]`;
  }
}

/* ================== Demo to show identical results ================== */
function runDemo(): void {
  console.log("=== TypeScript demo start ===");

  const r1 = new RoundOne(2.0);
  console.log(r1.toString?.() ?? `RoundOne radius=${r1.radiusValue}`);
  console.log("area:", r1.computeArea().toFixed(4));

  const r2 = new RoundTwo(3.0);
  console.log(r2.asString());
  console.log("radius:", r2.fetchRadius());
  console.log("circumference:", r2.computePerimeter().toFixed(4));

  const bx = new Box(4, 5);
  console.log(bx.toString());
  console.log("area:", bx.area());
  console.log("perimeter:", bx.perimeter());

  const wk = new Worker(1, "Ali", "Omar", 1000);
  console.log(wk.toString());
  console.log("annual:", wk.annualPay());
  console.log("after raise 10%:", wk.giveRaise(10));

  const bl = new BillLine("A1", "Book", 3, 15.5);
  console.log(bl.toString());
  console.log("total:", bl.total());

  const L1 = new Ledger("acc1", "Mona", 200);
  const L2 = new Ledger("acc2", "Sami", 50);
  L1.transferTo(L2, 100);
  console.log(L1.toString());
  console.log(L2.toString());

  const tube = new Tube(2, 3, "green");
  console.log(tube.toString());
  console.log("volume:", tube.volume().toFixed(4));

  const p = new Pupil("Nora", "Cairo", "CS", 2, 2000);
  const t = new Educator("Hassan", "Alex", "HighSchool", 3000);
  console.log(p.toString());
  console.log(t.toString());

  console.log("=== TypeScript demo end ===");
}

runDemo();
