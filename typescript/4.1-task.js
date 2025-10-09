"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class cir {
    radius = 1.0;
    color = "red";
    constructor(radius, color) {
        this.radius = radius;
        this.color = color;
    }
    get Radius() {
        return this.radius;
    }
    set Radius(radius) {
        this.radius = radius;
    }
    get Color() {
        return this.color;
    }
    set Color(color) {
        this.color = color;
    }
    getArea() {
        return Math.pow(this.radius, 2) * Math.PI;
    }
    toString() {
        return `radius=${this.Radius}, color=${this.Color}`;
    }
}
let c1 = new cir(2.0, "blue");
console.log(c1.toString());
console.log(`Area: ${c1.getArea()}`);
class cyl extends cir {
    height = 1.0;
    constructor(radius, color, height) {
        super(radius, color);
        this.height = height;
    }
    get Height() {
        return this.height;
    }
    set Height(height) {
        this.height = height;
    }
    getVolume() {
        return this.getArea() * this.height;
    }
    toString() {
        return `Cylinder[${super.toString()}, height=${this.Height}]`;
    }
}
let cy1 = new cyl(3.0, "blue", 3.0);
console.log(cy1.toString());
console.log(`Volume: ${cy1.getVolume()}`);
//# sourceMappingURL=4.1-task.js.map