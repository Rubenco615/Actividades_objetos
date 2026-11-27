// clase padre
class Vehicle {
    constructor(name) {
        this.name = name;
    }
    move() {
        console.log(this.name + " se está moviendo");
    }
}

// clase hija que hereda de Vehicle
class Car extends Vehicle {
    constructor(name, model) {
        super(name); // llamo al constructor de Vehicle
        this.model = model;
    }

    // sobrescribo el move del padre
    move() {
        console.log(this.name + " is Rolling out!");
    }
    info() {
        console.log("Nombre: " + this.name + " - Modelo: " + this.model);
    }
}

let myCar = new Car("Toyota", "corolla");
myCar.move();
myCar.info();