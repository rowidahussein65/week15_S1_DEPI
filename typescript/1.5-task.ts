class InvoiceItem {
    private id : string;
    private desc : string;
    private qty : number;
    private unitPrice : number;

    constructor(id: string, desc: string, qty: number, unitPrice: number) {
        this.id = id;
        this.desc = desc;
        this.qty = qty;
        this.unitPrice = unitPrice;
    }

    get Id() : string {
        return this.id;
    }
    get Desc() : string {
        return this.desc;
    }

    get Qty() : number {
        return this.qty;
    }
    set Qty(qty: number) {
        this.qty = qty;
    }

    get UnitPrice() : number {
        return this.unitPrice;
    }
    set UnitPrice(unitPrice: number) {
        this.unitPrice = unitPrice;
    }

    getTotal() : number {
        return this.qty * this.unitPrice;
    }
    toString() : string {
        return `InvoiceItem[id=${this.id}, desc=${this.desc}, qty=${this.qty}, unitPrice=${this.unitPrice}]`;
    }
}
let item = new InvoiceItem("1", "Laptop", 2, 1500);
console.log(item.toString());
console.log(`Total: ${item.getTotal()}`);