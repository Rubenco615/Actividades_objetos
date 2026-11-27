const persona = {
    nombre: "Ana",
    edad: 28,
    pais: "España"
};

// .keys me da un array con los nombres de las propiedades y puedo usar un forEach
const claves = Object.keys(persona);

// variables para saber si existen las propiedades
let tieneNombre = false;
let tieneApellido = false;

// recorro y miro si estan
claves.forEach((clave) => {
    if (clave === "nombre") tieneNombre = true;
    if (clave === "apellido") tieneApellido = true;
});

console.log("¿Existe nombre?", tieneNombre);
console.log("¿Existe apellido?", tieneApellido);

// recorro otra vez y saco cada clave con su valor
claves.forEach((clave) => {
    console.log(`${clave}: ${persona[clave]}`);
});