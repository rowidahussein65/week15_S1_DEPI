declare class cir {
    private radius;
    private color;
    constructor(radius: number, color: string);
    get Radius(): number;
    set Radius(radius: number);
    get Color(): string;
    set Color(color: string);
    getArea(): number;
    toString(): string;
}
declare let c1: cir;
declare class cyl extends cir {
    private height;
    constructor(radius: number, color: string, height: number);
    get Height(): number;
    set Height(height: number);
    getVolume(): number;
    toString(): string;
}
declare let cy1: cyl;
//# sourceMappingURL=4.1-task.d.ts.map