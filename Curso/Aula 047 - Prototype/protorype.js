/*
    - Prototype serve para adicionar novos itens a minha class
    - Class.prototype.key = value
*/

class Nave {
    constructor (energia) {
        this.energia = energia
        this.disparos = 100
    }
}

const n1 = new Nave(100)

console.log(n1)
console.log(n1.energia)
console.log(n1.disparos)

Nave.prototype.vidas = 3

console.log(n1)
console.log(n1.vidas)

Nave.prototype.disparar = function () {
    if (this.disparos > 0) {
        this.disparos--
    }
}

n1.disparar()
n1.disparar()
n1.disparar()
n1.disparar()

console.log(n1.disparos)