'use strict';

class RoundOne {
  constructor(r = 1.0) {
    this._radius = r;
    this._shade = 'red';
  }

  get radiusValue() {
    return this._radius;
  }

  computeArea() {
    return Math.PI * (this._radius ** 2);
  }

  toString() {
    return `RoundOne[radius=${this._radius}, shade=${this._shade}]`;
  }
}

class RoundTwo {
  constructor(r = 1.0) {
    this._radius = r;
  }

  fetchRadius() {
    return this._radius;
  }

  updateRadius(r) {
    if (r > 0) this._radius = r;
  }

  computeArea() {
    return Math.PI * (this._radius ** 2);
  }

  computePerimeter() {
    return 2 * Math.PI * this._radius;
  }

  asString() {
    return `RoundTwo[radius=${this._radius}]`;
  }
}

class Box {
  constructor(length = 1.0, width = 1.0) {
    this._length = length;
    this._width = width;
  }

  getLength() {
    return this._length;
  }
  setLength(l) {
    if (l > 0) this._length = l;
  }

  getWidth() {
    return this._width;
  }
  setWidth(w) {
    if (w > 0) this._width = w;
  }

  area() {
    return this._length * this._width;
  }

  perimeter() {
    return 2 * (this._length + this._width);
  }

  toString() {
    return `Box[length=${this._length}, width=${this._width}]`;
  }
}

class Worker {
  constructor(id, first, last, salary) {
    this._id = id;
    this._first = first;
    this._last = last;
    this._salary = salary >= 0 ? salary : 0;
  }

  getId() {
    return this._id;
  }
  getFirst() {
    return this._first;
  }
  getLast() {
    return this._last;
  }
  getFullName() {
    return `${this._first} ${this._last}`;
  }

  getSalary() {
    return this._salary;
  }
  setSalary(s) {
    if (s >= 0) this._salary = s;
  }

  annualPay() {
    return this._salary * 12;
  }

  giveRaise(percent) {
    if (percent > 0) {
      this._salary += (this._salary * percent) / 100;
    }
    return this._salary;
  }

  toString() {
    return `Worker[id=${this._id}, name=${this.getFullName()}, salary=${this._salary}]`;
  }
}

class BillLine {
  constructor(code, desc, qty, unit) {
    this._code = code;
    this._desc = desc;
    this._qty = qty >= 0 ? qty : 0;
    this._unit = unit >= 0 ? unit : 0;
  }

  getCode() {
    return this._code;
  }
  getDesc() {
    return this._desc;
  }

  getQty() {
    return this._qty;
  }
  setQty(q) {
    if (q >= 0) this._qty = q;
  }

  getUnit() {
    return this._unit;
  }
  setUnit(u) {
    if (u >= 0) this._unit = u;
  }

  total() {
    return this._qty * this._unit;
  }

  toString() {
    return `BillLine[code=${this._code}, desc=${this._desc}, qty=${this._qty}, unit=${this._unit}]`;
  }
}

class Ledger {
  constructor(id, owner, balance = 0) {
    this._id = id;
    this._owner = owner;
    this._balance = balance;
  }

  getId() {
    return this._id;
  }
  getOwner() {
    return this._owner;
  }
  getBalance() {
    return this._balance;
  }

  deposit(amount) {
    if (amount > 0) this._balance += amount;
    return this._balance;
  }

  withdraw(amount) {
    if (amount > 0) {
      if (amount <= this._balance) {
        this._balance -= amount;
      } else {
        console.log('Amount exceeded balance');
      }
    }
    return this._balance;
  }

  transferTo(other, amount) {
    if (amount > 0 && amount <= this._balance) {
      this._balance -= amount;
      other.deposit(amount);
    } else {
      console.log('Amount exceeded balance');
    }
    return this._balance;
  }

  toString() {
    return `Ledger[id=${this._id}, owner=${this._owner}, balance=${this._balance}]`;
  }
}

class Orb {
  constructor(r = 1.0, hue = 'red') {
    this._radius = r > 0 ? r : 1.0;
    this._hue = hue;
  }

  radius() {
    return this._radius;
  }

  hue() {
    return this._hue;
  }

  setRadius(r) {
    if (r > 0) this._radius = r;
  }

  setHue(h) {
    this._hue = h;
  }

  area() {
    return Math.PI * (this._radius ** 2);
  }

  circumference() {
    return 2 * Math.PI * this._radius;
  }

  toString() {
    return `Orb[radius=${this._radius}, hue=${this._hue}]`;
  }
}

class Tube extends Orb {
  constructor(r = 1.0, height = 1.0, hue = 'red') {
    super(r, hue);
    this._height = height > 0 ? height : 1.0;
  }

  getHeight() {
    return this._height;
  }
  setHeight(h) {
    if (h > 0) this._height = h;
  }

  volume() {
    return this.area() * this._height;
  }

  toString() {
    return `Tube[radius=${this._radius}, height=${this._height}, hue=${this._hue}]`;
  }
}

class Human {
  constructor(name, address) {
    this._name = name;
    this._address = address;
  }

  getName() {
    return this._name;
  }
  getAddress() {
    return this._address;
  }
  setAddress(address) {
    this._address = address;
  }
  toString() {
    return `Human[name=${this._name}, address=${this._address}]`;
  }
}

class Pupil extends Human {
  constructor(name, address, program, year, fee) {
    super(name, address);
    this._program = program;
    this._year = year;
    this._fee = fee;
  }

  getProgram() {
    return this._program;
  }
  setProgram(p) {
    this._program = p;
  }

  getYear() {
    return this._year;
  }
  setYear(y) {
    if (y > 0) this._year = y;
  }

  getFee() {
    return this._fee;
  }
  setFee(f) {
    if (f >= 0) this._fee = f;
  }

  toString() {
    return `Pupil[${super.toString()}, program=${this._program}, year=${this._year}, fee=${this._fee}]`;
  }
}

class Educator extends Human {
  constructor(name, address, school, salary) {
    super(name, address);
    this._school = school;
    this._salary = salary;
  }

  getSchool() {
    return this._school;
  }
  setSchool(s) {
    this._school = s;
  }

  getSalary() {
    return this._salary;
  }
  setSalary(s) {
    if (s >= 0) this._salary = s;
  }

  toString() {
    return `Educator[${super.toString()}, school=${this._school}, salary=${this._salary}]`;
  }
}

/* ================== Demo to show identical results ================== */
function demo() {
  console.log('--- Demo start ---');

  const c1 = new RoundOne(2.0);
  console.log(c1.toString());
  console.log('area:', c1.computeArea().toFixed(4));

  const c2 = new RoundTwo(3.0);
  console.log(c2.asString());
  console.log('radius:', c2.fetchRadius());
  console.log('circumference:', c2.computePerimeter().toFixed(4));

  const r = new Box(4, 5);
  console.log(r.toString());
  console.log('area:', r.area());
  console.log('perimeter:', r.perimeter());

  const e = new Worker(1, 'Ali', 'Omar', 1000);
  console.log(e.toString());
  console.log('annual:', e.annualPay());
  console.log('after raise 10%:', e.giveRaise(10));

  const inv = new BillLine('A1', 'Book', 3, 15.5);
  console.log(inv.toString());
  console.log('total:', inv.total());

  const a1 = new Ledger('acc1', 'Mona', 200);
  const a2 = new Ledger('acc2', 'Sami', 50);
  a1.transferTo(a2, 100);
  console.log(a1.toString());
  console.log(a2.toString());

  const cyl = new Tube(2, 3, 'green');
  console.log(cyl.toString());
  console.log('volume:', cyl.volume().toFixed(4));

  const s1 = new Pupil('Nora', 'Cairo', 'CS', 2, 2000);
  const st = new Educator('Hassan', 'Alex', 'HighSchool', 3000);
  console.log(s1.toString());
  console.log(st.toString());

  console.log('--- Demo end ---');
}

demo();
