// creo el objeto persona con nombre, edad y trabajo
const persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};
// muestro el objeto antes de cambiarlo
console.log("Objeto original:", persona);

// saco el nombre y la edad 
console.log("Nombre:", persona.nombre);
console.log("Edad:", persona.edad);

// añado la propiedad pais
persona.pais = "España";

// borro trabajo con delete
delete persona.trabajo;

// lo vuelvo a mostrar para ver los cambios
console.log("Objeto modificado:", persona);

// ahora saco la edad pero con corchetes
console.log("Edad (corchetes):", persona["edad"]);