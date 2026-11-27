// constructor, this es el objeto nuevo que se crea con new
function Car(name, model, year) {
    this.name = name;
    this.model = model;
    this.year = year;
}
// creo el objeto usndo new
let coche1 = new Car("Ford", "Focus", 2018);
let coche2 = new Car("Kia", "Ceed", 2023);

// muestro los objetos
console.log(coche1);
console.log(coche2);