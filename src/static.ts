class Product {
    private static numOfProducts: number = 1;

    constructor(){
        Product.numOfProducts++;
    }
    static displayNumberOfProducts(): void {
        console.log(`Number of products: ${Product.numOfProducts}`);
    }
}

let pr1 = new Product();
let pr2 = new Product();
let pr3 = new Product();
let pr4 = new Product();
Product.displayNumberOfProducts(); // Output: Number of products: 5
