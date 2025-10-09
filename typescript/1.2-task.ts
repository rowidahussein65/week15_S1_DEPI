class Circ{
    private radius:number;

    constructor(radius:number=1.1){
        this.radius=radius;
    }
    public get Radius():number{
        return this.radius;
    }

    public set Radius(value:number){
        this.radius=value;
    }
    public get Area():number{
        return Math.PI * Math.pow(this.Radius,2);
    }

    public get Circumference():number{
        return 2 * Math.PI * this.Radius;
    }

    public toString():string{
        return `radius is : ${this.Radius} , area is : ${this.Area} , circumference is : ${this.Circumference}`;
}
}
const circle1 = new Circ(2.2);
console.log(circle1.toString());
const circle2 = new Circ();
console.log(circle2.toString());