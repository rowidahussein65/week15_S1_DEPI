declare abstract class Animal {
    private name;
    constructor(name: string);
    abstract greets(): void;
}
declare class Cat extends Animal {
    constructor(name: string);
    greets(): void;
}
declare class Dog extends Animal {
    constructor(name: string);
    greets(): void;
    greetsAnotherDog(another: Dog): void;
}
declare class BigDog extends Dog {
    constructor(name: string);
    greets(): void;
    greetsAnotherDog(another: Dog): void;
    greetsAnotherBigDog(another: BigDog): void;
}
declare let cat: Cat;
declare let dog: Dog;
declare let bigDog1: BigDog;
declare let bigDog2: BigDog;
//# sourceMappingURL=6.6-task(abstract).d.ts.map