class Circl {
    private radius: number;
    private color: string;

    constructor(radius: number) {
        this.radius = radius;
        this.color = "red";
    }

    public getRadius(): number {
        return this.radius;
    }
    public getArea(): number {
        return Math.PI * Math.pow(this.getRadius(), 2);        
    }
}
const circle = new Circl(5);
console.log("Circle Area: " + circle.getArea());
