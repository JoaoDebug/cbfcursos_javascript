/*
    - Uma classe é como um molde para criar objetos.
    - Ela serve para organizar código e reutilizar estruturas, facilitando a criação de múltiplos objetos com as mesmas características e comportamentos
    - Organizar código – Facilita a criação e manutenção
    - Reutilizar código – Criamos um "molde" e depois só geramos novos objetos
    - Facilitar modificações – Se precisar mudar algo, basta alterar a classe e todos os objetos seguirão o novo padrão
    - Ao indicar as variáveis, deve começar com "constructor" e usar "this" antes das variáveis
    - Tem como colocar funções dentro da classe
    - Sempre que for acessar uma variável de dentro de um objeto, use this.variável
*/

class Pedido {
    constructor (codigo, itens, valor) {
        this.codigo = codigo
        this.itens = itens
        this.valor = valor
    }
}
let pedido = new Pedido(81, ["Camisa", "Meia", "Chuteira"], 490)

console.log(pedido)
console.log(`O valor é R$${pedido.valor} reais.`)

// funções

class Calculadora {
    soma (a,b) {
        return a + b
    }

    subtracao (a,b) {
        return a - b
    }

    multiplicacao (a,b) {
        return a * b
    }

    divisao (a,b) {
        return a / b
    }

    resto (a,b) {
        return a % b
    }
}
let calculadora = new Calculadora()

console.log(calculadora.soma(8,4))
console.log(calculadora.subtracao(8,4))
console.log(calculadora.multiplicacao(8,4))
console.log(calculadora.divisao(8,4))
console.log(calculadora.resto(8,4))

// junto

class data {
    constructor () {
        this.data = new Date
    }

    som () {
        console.log("tic tac")
    }
}
let retorno = new data()
console.log(retorno)
retorno.som()