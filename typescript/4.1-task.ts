class cir{
    private radius:number=1.0;
    private color:string="red";

    constructor(radius:number,color:string){
        this.radius=radius;
        this.color=color;
    }
    get Radius():number{
        return this.radius;
    }

    set Radius(radius:number){
        this.radius=radius;
    }

    get Color():string{
        return this.color;
    }

    set Color(color:string){
        this.color=color;
    }
    getArea():number{
        return Math.pow(this.radius,2) * Math.PI;
    }

    toString():string{
        return `radius=${this.Radius}, color=${this.Color}`;
    }

}

let c1=new cir(2.0,"blue");
console.log(c1.toString());
console.log(`Area: ${c1.getArea()}`);

class cyl extends cir{
    private height:number=1.0;

    constructor(radius:number,color:string,height:number){
        super(radius,color);
        this.height=height;
    }
    get Height():number{
        return this.height;
    }
    set Height(height:number){
        this.height=height;
    }

    getVolume():number{
        return this.getArea() * this.height;
    }
    toString():string{
        return `Cylinder[${super.toString()}, height=${this.Height}]`;
    }
}

let cy1=new cyl(3.0,"blue",3.0);
console.log(cy1.toString());
console.log(`Volume: ${cy1.getVolume()}`);