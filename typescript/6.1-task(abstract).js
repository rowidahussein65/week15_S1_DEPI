"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    color = "red";
    filled = true;
    constructor(color, filled) {
        this.color = color;
        this.filled = filled;
    }
    get Color() {
        return this.color;
    }
    set Color(color) {
        this.color = color;
    }
    isFilled() {
        return this.filled;
    }
    set Filled(filled) {
        this.filled = filled;
    }
    toString() {
        return `shape[color= ${this.Color} and filled= ${this.isFilled()}]`;
    }
}
class Crcle extends Shape {
    radius = 1.0;
    constructor(radius, color, filled) {
        super(color, filled);
        this.radius = radius;
    }
    get Radius() {
        return this.radius;
    }
    set Radius(radius) {
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
    getPerimeter() {
        return 2 * Math.PI * this.radius;
    }
    toString() {
        return `circle ${super.toString()}, radius= ${this.radius}`;
    }
}
let cir1 = new Crcle(5, "blue", false);
console.log(cir1.toString());
class Rect extends Shape {
    width = 1.0;
    length = 1.0;
    constructor(width, length, color, filled) {
        super(color, filled);
        this.width = width;
        this.length = length;
    }
    get Width() {
        return this.width;
    }
    get Length() {
        return this.length;
    }
    set Width(width) {
        this.width = width;
    }
    set Length(length) {
        this.length = length;
    }
    getArea() {
        return this.width * this.length;
    }
    getPerimeter() {
        return 2 * (this.width + this.length);
    }
    toString() {
        return `rectangle ${super.toString()}, width= ${this.Width} and length= ${this.Length}`;
    }
}
let rec1 = new Rect(5, 10, "yellow", true);
console.log(rec1.toString());
class Square extends Rect {
    constructor(side, color, filled) {
        super(side, side, color, filled);
    }
    get Side() {
        return this.Width;
    }
    set Side(side) {
        this.Width = side;
        this.Length = side;
    }
    toString() {
        return `square ${super.toString()}`;
    }
}
let sq1 = new Square(7, "green", true);
console.log(sq1.toString());
console.log(sq1.getArea());
//# sourceMappingURL=6.1-task(abstract).js.map