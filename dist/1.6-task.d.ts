declare class Account {
    private id;
    private name;
    private balance;
    constructor(id: string, name: string, balance: number);
    get Id(): string;
    get Name(): string;
    get Balance(): number;
    credit(amount: number): number;
    debit(amount: number): number;
    transferTo(another: Account, amount: number): number;
    toString(): string;
}
declare let account: Account;
//# sourceMappingURL=1.6-task.d.ts.map