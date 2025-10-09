"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class InvoiceItem {
    id;
    desc;
    qty;
    unitPrice;
    constructor(id, desc, qty, unitPrice) {
        this.id = id;
        this.desc = desc;
        this.qty = qty;
        this.unitPrice = unitPrice;
    }
    get Id() {
        return this.id;
    }
    get Desc() {
        return this.desc;
    }
    get Qty() {
        return this.qty;
    }
    set Qty(qty) {
        this.qty = qty;
    }
    get UnitPrice() {
        return this.unitPrice;
    }
    set UnitPrice(unitPrice) {
        this.unitPrice = unitPrice;
    }
    getTotal() {
        return this.qty * this.unitPrice;
    }
    toString() {
        return `InvoiceItem[id=${this.id}, desc=${this.desc}, qty=${this.qty}, unitPrice=${this.unitPrice}]`;
    }
}
let item = new InvoiceItem("1", "Laptop", 2, 1500);
console.log(item.toString());
console.log(`Total: ${item.getTotal()}`);
//# sourceMappingURL=1.5-task.js.map