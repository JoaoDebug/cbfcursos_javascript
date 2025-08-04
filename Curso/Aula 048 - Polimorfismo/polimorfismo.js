/*
    - Polimorfismo serve para caso usarmos duas funções em classes extendidas.
*/

class Nomes {
    constructor (nome, idade) {
        this.name = nome
        this.age = idade
    }

    info () {
        console.log("O nome é " + this.name)
        console.log("A idade é " + this.age)
    }
}

let joao = new Nomes("João", 24)
console.log(joao)
joao.info()

class Altura extends Nomes {
    constructor (nome, idade, altura) {
        super(nome, idade)
        this.height = altura
    }

    info () {
        super.info()    // Polimorfismo
        console.log("A altura é " + this.height)
    }
}

let joaoa = new Altura("João", 24, 1.80)

console.log(joaoa)
joaoa.info()