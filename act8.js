class CajaFuerte {
    #codigo; // es privado solo se puede utilizar en esta clase
    constructor(propietario, codigoInicial) {
        this.propietario = propietario;
        this.#codigo = codigoInicial;
    }

    verCodigo() {
        return this.#codigo;
    }
    cambiarCodigo(nuevoCodigo) {
        // tiene que tener 4 digitos (entre 1000 y 9999)
        if (nuevoCodigo >= 1000 && nuevoCodigo <= 9999) {
            this.#codigo = nuevoCodigo;
            console.log("Codigo cambiado");
        } else {
            console.log("El codigo tiene que ser de 4 digitos");
        }
    }
}

let miCaja = new CajaFuerte("pepe", 1234);

console.log("Codigo: " + miCaja.verCodigo());

miCaja.cambiarCodigo(5678);
console.log("Codigo nuevo: " + miCaja.verCodigo());

// si quito el comentario de abajo da error porque #codigo es privado
// console.log(miCaja.#codigo);
console.log(miCaja.codigo); // undefined