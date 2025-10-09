class Rectangle {
    private width: number;
    private length: number;
    constructor(wid : number=0, len: number=0) {
        this.width = wid;
        this.length = len;
    }

    public getarea(): number {
        return this.width * this.length;
    }
    public getperimeter(): number {
        return 2 * (this.width + this.length);
    }
    public displayInfo(): string {
        return `Area: ${this.getarea()}, Perimeter: ${this.getperimeter()}`;
    }


}
let rect1 = new Rectangle(5, 10);
console.log(rect1.displayInfo());