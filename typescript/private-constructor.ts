class User {
    private userName: string;
    private age: number;

    private constructor(userName: string, age: number) {
        this.userName = userName;
        this.age = age;
    }

    static createUser(userName: string, age: number){
        if (age >=18){
            const user = new User(userName, age);
        }
    }    
}
User.createUser("ahmed", 20);