interface GeometricObject {
    getArea(): number;
    getPerimeter(): number;
}
declare class Cir implements GeometricObject {
    private radius;
    constructor(radius: number);
    getArea(): number;
    getPerimeter(): number;
    toString(): string;
}
declare let cr1: Cir;
declare class Rec implements GeometricObject {
    private width;
    private length;
    constructor(width: number, length: number);
    getArea(): number;
    getPerimeter(): number;
    toString(): string;
}
declare let re1: Rec;
//# sourceMappingURL=6.2-task(interface).d.ts.map