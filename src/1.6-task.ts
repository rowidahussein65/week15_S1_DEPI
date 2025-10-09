class Account {
    private id: string;
    private name: string;
    private balance: number=0;

    constructor(id: string, name: string, balance: number) {
        this.id = id;
        this.name = name;
        this.balance = balance;
    }
    get Id(): string {
        return this.id;
    }
    get Name(): string {
        return this.name;
    }
    get Balance(): number {
        return this.balance;
    }
    credit(amount: number): number {
        this.balance += amount;
        return this.balance;
    }
    debit(amount: number): number {
        if (amount <= this.balance) {
            this.balance -= amount;
        }else{
            console.log("Amount exceeded balance");
        }
        return this.balance;
    }

    transferTo(another: Account, amount: number): number {
        if (amount <= this.balance) {
            //i didnt understand what to do here
            another.balance += amount;
        }else{
            console.log("Amount exceeded balance");
        }
        return this.balance;
    }
    toString(): string {
        return `Account[id=${this.id},name=${this.name},balance=${this.balance}]`;
    }
}
let account = new Account("1", "ali", 1000);
console.log(account.toString());
console.log(account.credit(500));
console.log(account.debit(200));
console.log(account.transferTo(account, 100));