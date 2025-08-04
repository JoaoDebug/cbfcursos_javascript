/*
    - O operador new em JavaScript é usado para criar instâncias de objetos a partir de construtores. Ele é essencial para instanciar objetos de classes e funções construtoras
    - "new" serve para criar objetos a partir de um modelo (função ou classe)
    - Sem "new", você teria que criar cada objeto manualmente
    - Com "new", você reutiliza código e cria vários objetos facilmente
    - "this" dentro da função construtora passa a referenciar o novo objeto
*/

// object

function pessoa(nome, idade) {
    this.nome = nome
    this.idade = idade
}
let pessoa1 = new pessoa("João", 23)

console.log(pessoa1)
console.log(pessoa1.nome)
console.log(pessoa1.idade)

// class

class Carro {
    constructor(modelo, ano) {
        this.modelo = modelo
        this.ano = ano
    }
}
let meucarro = new Carro("Passat Variant", 2006)

console.log(meucarro)

// constructor function

const soma = new Function(
    "a",
    "b",
    "return a + b"
)
console.log(soma(2,4))

console.log(new Date)  // Para ver a data e hora atual

console.log(new Date().toLocaleString("pt-BR"))