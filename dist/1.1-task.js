"use strict";
class Circl {
    radius;
    color;
    constructor(radius) {
        this.radius = radius;
        this.color = "red";
    }
    getRadius() {
        return this.radius;
    }
    getArea() {
        return Math.PI * Math.pow(this.getRadius(), 2);
    }
}
const circle = new Circl(5);
console.log("Circle Area: " + circle.getArea());
//# sourceMappingURL=1.1-task.js.map