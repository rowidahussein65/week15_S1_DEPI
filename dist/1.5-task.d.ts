declare class InvoiceItem {
    private id;
    private desc;
    private qty;
    private unitPrice;
    constructor(id: string, desc: string, qty: number, unitPrice: number);
    get Id(): string;
    get Desc(): string;
    get Qty(): number;
    set Qty(qty: number);
    get UnitPrice(): number;
    set UnitPrice(unitPrice: number);
    getTotal(): number;
    toString(): string;
}
declare let item: InvoiceItem;
//# sourceMappingURL=1.5-task.d.ts.map