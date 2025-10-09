"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Cir {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
    toString() {
        return "Circle Area: " + this.getArea() + " Perimeter: " + this.getPerimeter();
    }
}
let cr1 = new Cir(5);
console.log(cr1.toString());
class Rec {
    width;
    length;
    constructor(width, length) {
        this.width = width;
        this.length = length;
    }
    getArea() {
        return this.width * this.length;
    }
    getPerimeter() {
        return 2 * (this.width + this.length);
    }
    toString() {
        return "Rectangle Area: " + this.getArea() + " Perimeter: " + this.getPerimeter();
    }
}
let re1 = new Rec(5, 10);
console.log(re1.toString());
//# sourceMappingURL=6.2-task(interface).js.map