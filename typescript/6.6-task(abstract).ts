abstract class Animal {
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract greets(): void;
}

class Cat extends Animal {
    constructor(name: string) {
        super(name);
    }
    greets(): void {
        console.log("Meow");
    }
}

class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }
    greets(): void {
        console.log("Woof");
    }

    greetsAnotherDog(another: Dog): void {
        console.log("Woooof");
    }
    
}
class BigDog extends Dog {
    constructor(name: string) {
        super(name);
    }
    greets(): void {
        console.log("WOOOOOOW");
    }
    greetsAnotherDog(another: Dog): void {
        console.log("Woooooow");
    }

    greetsAnotherBigDog(another:BigDog): void {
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