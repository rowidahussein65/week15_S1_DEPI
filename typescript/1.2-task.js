"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circ {
    radius;
    constructor(radius = 1.1) {
        this.radius = radius;
    }
    get Radius() {
        return this.radius;
    }
    set Radius(value) {
        this.radius = value;
    }
    get Area() {
        return Math.PI * Math.pow(this.Radius, 2);
    }
    get Circumference() {
        return 2 * Math.PI * this.Radius;
    }
    toString() {
        return `radius is : ${this.Radius} , area is : ${this.Area} , circumference is : ${this.Circumference}`;
    }
}
const circle1 = new Circ(2.2);
console.log(circle1.toString());
const circle2 = new Circ();
console.log(circle2.toString());
//# sourceMappingURL=1.2-task.js.map