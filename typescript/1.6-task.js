"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    name;
    balance = 0;
    constructor(id, name, balance) {
        this.id = id;
        this.name = name;
        this.balance = balance;
    }
    get Id() {
        return this.id;
    }
    get Name() {
        return this.name;
    }
    get Balance() {
        return this.balance;
    }
    credit(amount) {
        this.balance += amount;
        return this.balance;
    }
    debit(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        }
        else {
            console.log("Amount exceeded balance");
        }
        return this.balance;
    }
    transferTo(another, amount) {
        if (amount <= this.balance) {
            //i didnt understand what to do here
            another.balance += amount;
        }
        else {
            console.log("Amount exceeded balance");
        }
        return this.balance;
    }
    toString() {
        return `Account[id=${this.id},name=${this.name},balance=${this.balance}]`;
    }
}
let account = new Account("1", "ali", 1000);
console.log(account.toString());
console.log(account.credit(500));
console.log(account.debit(200));
console.log(account.transferTo(account, 100));
//# sourceMappingURL=1.6-task.js.map