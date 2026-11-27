let cuentaBancaria = {
    saldo: 1000,
    // Metodo toString

    toString: function () {
        return "Saldo: " + this.saldo + " EUR";
    }
};

// al juntarlo con un texto se llama solo al toString
console.log("" + cuentaBancaria);