"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangl {
    width;
    length;
    constructor(wid = 0, len = 0) {
        this.width = wid;
        this.length = len;
    }
    set Width(value) {
        this.width = value;
    }
    set Length(value) {
        this.length = value;
    }
    get widthValue() {
        return this.width;
    }
    get lengthValue() {
        return this.length;
    }
    get Area() {
        return this.widthValue * this.lengthValue;
    }
    get Perimeter() {
        return 2 * (this.widthValue + this.lengthValue);
    }
    toString() {
        return `width is : ${this.widthValue} , length is : ${this.lengthValue} , area is : ${this.Area} , perimeter is : ${this.Perimeter}`;
    }
}
let rectangle1 = new Rectangl(5.6, 7.8);
console.log(rectangle1.toString());
//# sourceMappingURL=1.3-task.js.map