"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    radius;
    color;
    constructor(radius, color) {
        this.radius = radius;
        this.color = color;
    }
    getArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    toString() {
        return "circle Area: " + this.getArea();
    }
}
class Cylinder extends Circle {
    height;
    constructor(radius, color, height) {
        super(radius, color); // call the constructor of the parent class
        this.height = height;
    }
    getVolume() {
        return super.getArea() * this.height;
    }
    toString() {
        return super.toString() + " Volume: " + this.getVolume();
    }
}
const cylinder = new Cylinder(5, "red", 10);
console.log(cylinder.toString());
//# sourceMappingURL=circle.js.map