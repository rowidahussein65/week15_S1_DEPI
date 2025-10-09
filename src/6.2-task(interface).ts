interface GeometricObject {

    getArea(): number;
    getPerimeter(): number;

}

class Cir implements GeometricObject {
    private radius: number;
    constructor(radius: number) {
        this.radius = radius;
    }
    getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
  getPerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
    toString(): string {
        return "Circle Area: " + this.getArea() + " Perimeter: " + this.getPerimeter();
    }
}

let cr1 = new Cir(5);
console.log(cr1.toString());

class Rec implements GeometricObject {
    private width: number;
    private length: number;
    constructor(width: number, length: number) {
        this.width = width;
        this.length = length;
    }

    getArea(): number {
        return this.width * this.length;
    }
    getPerimeter(): number {
        return 2 * (this.width + this.length);
    }
    toString(): string {
        return "Rectangle Area: " + this.getArea() + " Perimeter: " + this.getPerimeter();
    }

}
let re1 = new Rec(5, 10);
console.log(re1.toString());