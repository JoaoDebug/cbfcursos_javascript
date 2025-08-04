/*
    - Classe abstrata serve para definir que ela seja apenas para extender, ou definir algo
    - Use "throw"
*/

class Carro {
    constructor (portas, rodas) {
        if (this.constructor === Carro) {
            throw new TypeError("Esta classe não pode ser instanciada") // Estou dizendo que esta classe serve só para servir de modelo, não pode ser instanciada
        }
        if (this.ignition === undefined) {
            throw new TypeError("É obrigatório o uso de ignição") // Estou obrigando a ter uma função chamada ignition
        }
        this.doors = portas
        this.wheels = rodas
    }
}

class Moto extends Carro {
    ignition() {}
}

let cbx750 = new Moto(0,2)
console.log(cbx750)