"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    static numOfProducts = 1;
    constructor() {
        Product.numOfProducts++;
    }
    static displayNumberOfProducts() {
        console.log(`Number of products: ${Product.numOfProducts}`);
    }
}
let pr1 = new Product();
let pr2 = new Product();
let pr3 = new Product();
let pr4 = new Product();
Product.displayNumberOfProducts();
//# sourceMappingURL=static.js.map