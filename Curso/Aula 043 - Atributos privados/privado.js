/*
    - Atributos privados em classes servem para privar variáveis, funções ou o que seja dentro de uma classe
    - É impossível acessar ela fora da classe ou extender
    - "#" para atribuir algo privado
*/

class Imposto {
    constructor (nome,salario) {
        this.nome = nome
        this.salario = salario
    }

    #porcentagemImposto = 0.20

    #calcularImposto () {
        return this.salario * this.#porcentagemImposto
    }

    obterSalarioLiquido() {
        return this.salario - this.#calcularImposto()
    }
}

let pessoa1 = new Imposto("Melanie", 1000)

console.log("O salário da " + pessoa1.nome + " líquido é " + pessoa1.obterSalarioLiquido())

console.log(pessoa1.salario)

console.log(pessoa1.porcentagemImposto)     // Undefined

console.log(pessoa1.calcularImposto())      // TypeError