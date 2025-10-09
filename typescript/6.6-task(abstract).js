"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    greets() {
        console.log("Meow");
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    greets() {
        console.log("Woof");
    }
    greetsAnotherDog(another) {
        console.log("Woooof");
    }
}
class BigDog extends Dog {
    constructor(name) {
        super(name);
    }
    greets() {
        console.log("WOOOOOOW");
    }
    greetsAnotherDog(another) {
        console.log("Woooooow");
    }
    greetsAnotherBigDog(another) {
        console.log("Wooooooooow");
    }
}
let cat = new Cat("CAT");
let dog = new Dog("DOG");
let bigDog1 = new BigDog("BIGDOG");
let bigDog2 = new BigDog("BIGDOG2");
cat.greets();
dog.greets();
dog.greetsAnotherDog(dog);
bigDog1.greets();
bigDog1.greetsAnotherDog(dog);
bigDog1.greetsAnotherBigDog(bigDog2);
//# sourceMappingURL=6.6-task(abstract).js.map