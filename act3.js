let usuario1 = {
    nombre: "Carlos",
    edad: 25,
    email: "carlos@gmail.com"
};
// copia por referencia 
let usuario2 = usuario1;

usuario2.nombre = "Pepe";

// usuario1 tambien sale con Pepe
console.log("usuario1:", usuario1);
console.log("usuario2:", usuario2);

// clonacion superficial con Object.assign
let usuario3 = Object.assign({}, usuario1);

usuario3.nombre = "Laura";
// usuario1 no cambia, solo usuario3
console.log("usuario1:", usuario1);
console.log("usuario3 (clon):", usuario3);