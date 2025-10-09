declare class Circle {
    private radius;
    private color;
    constructor(radius: number, color: string);
    getArea(): number;
    toString(): string;
}
declare class Cylinder extends Circle {
    private height;
    constructor(radius: number, color: string, height: number);
    getVolume(): number;
    toString(): string;
}
declare const cylinder: Cylinder;
//# sourceMappingURL=circle.d.ts.map