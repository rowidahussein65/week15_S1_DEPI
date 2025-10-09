class student {
   private id: number;
   private name: string;
   private points: number;

    constructor(id: number, name: string, points: number) {
        this.id = id;
        this.name = name;
        this.points = points;
    }
     public checkPassOrFail() : string {
        if (this.points > 70){
            return "pass";
        }
        return "fail";
    }

    public displayInfo(): void {
        console.log(`ID: ${this.id}, Name: ${this.name}, Points: ${this.points},
             Result: ${this.checkPassOrFail()}`);

}
}

const student1 = new student(1, "John Doe", 85);
const student2 = new student(2, "Jane Smith", 90);

student1.displayInfo();
student2.displayInfo();