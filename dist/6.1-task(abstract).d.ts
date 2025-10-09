declare abstract class Shape {
    protected color: string;
    protected filled: boolean;
    constructor(color: string, filled: boolean);
    get Color(): string;
    set Color(color: string);
    isFilled(): boolean;
    set Filled(filled: boolean);
    abstract getArea(): number;
    abstract getPerimeter(): number;
    toString(): string;
}
declare class Crcle extends Shape {
    protected radius: number;
    constructor(radius: number, color: string, filled: boolean);
    get Radius(): number;
    set Radius(radius: number);
    getArea(): number;
    getPerimeter(): number;
    toString(): string;
}
declare let cir1: Crcle;
declare class Rect extends Shape {
    protected width: number;
    protected length: number;
    constructor(width: number, length: number, color: string, filled: boolean);
    get Width(): number;
    get Length(): number;
    set Width(width: number);
    set Length(length: number);
    getArea(): number;
    getPerimeter(): number;
    toString(): string;
}
declare let rec1: Rect;
declare class Square extends Rect {
    constructor(side: number, color: string, filled: boolean);
    get Side(): number;
    set Side(side: number);
    toString(): string;
}
declare let sq1: Square;
//# sourceMappingURL=6.1-task(abstract).d.ts.map