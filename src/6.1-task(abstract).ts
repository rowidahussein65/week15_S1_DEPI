abstract class Shape {
    protected color: string="red";
    protected filled: boolean= true;

    constructor(color: string, filled: boolean) {
        this.color = color;
        this.filled = filled;
    }

    get Color(): string {
        return this.color;
    }

    set Color(color: string) {
        this.color = color;
    }

    isFilled(): boolean {
        return this.filled;
    }
    set Filled(filled: boolean) {
        this.filled = filled;
    }

    abstract getArea(): number;
    abstract getPerimeter(): number;

    toString(): string {
        return `shape[color= ${this.Color} and filled= ${ this.isFilled()}]`;
    }
}

class Crcle extends Shape {
    protected radius: number=1.0;

    constructor(radius: number, color: string, filled: boolean) {
        super(color, filled);
        this.radius = radius;
    }

    get Radius(): number {
        return this.radius;
    }
    set Radius(radius: number) {
        this.radius = radius;
    }
    getArea(): number {
        return Math.PI * this.radius * this.radius;   
    }
    getPerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
    toString(): string {
        return `circle ${super.toString()}, radius= ${this.radius}`;
    }
}

let cir1 = new Crcle(5, "blue", false);
console.log(cir1.toString());

class Rect extends Shape {
    protected width: number=1.0;
    protected length: number=1.0;

    constructor(width: number, length: number, color: string, filled: boolean) { 
        super(color, filled);
        this.width = width;
        this.length = length;
    }
    get Width(): number {
        return this.width;
    }
    get Length(): number {
        return this.length;
    }
    set Width(width: number) {
        this.width = width;
    }
    set Length(length: number) {
        this.length = length;
    }
    getArea(): number {
        return this.width * this.length;
    }
    getPerimeter(): number {
        return 2 * (this.width + this.length);
    }
    toString(): string {
        return `rectangle ${super.toString()}, width= ${this.Width} and length= ${this.Length}`;
    }
}

let rec1 = new Rect(5, 10, "yellow", true);
console.log(rec1.toString());

class Square extends Rect {
    constructor(side: number, color: string, filled: boolean) {
        super(side, side, color, filled);
    }

    get Side(): number {
        return this.Width;
    }
    set Side(side: number) {
        this.Width = side;
        this.Length = side;
    }
    toString(): string {
        return `square ${super.toString()}`;
    }
}
let sq1 = new Square(7, "green", true);
console.log(sq1.toString());
console.log(sq1.getArea());