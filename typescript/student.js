"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class student {
    id;
    name;
    points;
    constructor(id, name, points) {
        this.id = id;
        this.name = name;
        this.points = points;
    }
    checkPassOrFail() {
        if (this.points > 70) {
            return "pass";
        }
        return "fail";
    }
    displayInfo() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Points: ${this.points},
             Result: ${this.checkPassOrFail()}`);
    }
}
const student1 = new student(1, "John Doe", 85);
const student2 = new student(2, "Jane Smith", 90);
student1.displayInfo();
student2.displayInfo();
//# sourceMappingURL=student.js.map