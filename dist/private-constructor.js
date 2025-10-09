"use strict";
class User {
    userName;
    age;
    constructor(userName, age) {
        this.userName = userName;
        this.age = age;
    }
    static createUser(userName, age) {
        if (age >= 18) {
            const user = new User(userName, age);
        }
    }
}
User.createUser("ahmed", 20);
//# sourceMappingURL=private-constructor.js.map