class Rectangl {
    private width: number;
    private length: number;
    constructor(wid : number=0, len: number=0) {
        this.width = wid;
        this.length = len;
    }

    public set Width(value: number) {
        this.width = value;
    }
    public set Length(value: number) {
        this.length = value;
    }   
    
    public get widthValue(): number {
        return this.width;
    }
    public get lengthValue(): number {
        return this.length;
    }

    public get Area(): number {
        return this.widthValue * this.lengthValue;
    }

    public get Perimeter(): number {
        return 2 * (this.widthValue + this.lengthValue);
    }

    public toString(): string {
        return `width is : ${this.widthValue} , length is : ${this.lengthValue} , area is : ${this.Area} , perimeter is : ${this.Perimeter}`;
    }
}
let rectangle1 = new Rectangl(5.6, 7.8);
console.log(rectangle1.toString());