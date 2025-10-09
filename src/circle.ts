class Circle {
    private radius: number;
    private color: string;
    
    constructor(radius: number, color: string) {
        this.radius = radius;
        this.color = color;
    }
    public getArea(): number {
        return Math.PI * Math.pow(this.radius, 2);
    }
    public toString(): string {
        return "circle Area: " + this.getArea();
    }
}
class Cylinder extends Circle {
    private height: number;
    constructor(radius: number, color: string, height: number) {
        super(radius, color); // Call the constructor of the parent class (Circle) and initialize radius and color
        this.height = height;
    }
    getVolume(): number {
        return super.getArea() * this.height;
    }
    toString(): string {
        return super.toString() + " Volume: " + this.getVolume();
    }
}
const cylinder = new Cylinder(5, "red", 10);
console.log(cylinder.toString());