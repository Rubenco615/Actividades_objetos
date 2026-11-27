let id = Symbol("id");

let empleado = {
    nombre: "Javier",
    departamento: "Ventas"
};

// añado el id usando el simbolo como clave
empleado[id] = 5;

// recorro con for, el id no aparece
for (let clave in empleado) {
    console.log(clave + ": " + empleado[clave]);
}

// pero existe, si lo pido con el simbolo sale
console.log("id del empleado: " + empleado[id]);