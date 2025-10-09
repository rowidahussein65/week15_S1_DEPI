"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    length;
    constructor(wid = 0, len = 0) {
        this.width = wid;
        this.length = len;
    }
    getarea() {
        return this.width * this.length;
    }
    getperimeter() {
        return 2 * (this.width + this.length);
    }
    displayInfo() {
        return `Area: ${this.getarea()}, Perimeter: ${this.getperimeter()}`;
    }
}
let rect1 = new Rectangle(5, 10);
console.log(rect1.displayInfo());
//# sourceMappingURL=rectangle.js.map