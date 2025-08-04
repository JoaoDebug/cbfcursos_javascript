// Exercícios

/*
✅ Exercício 1
Crie um objeto chamado pessoa com os seguintes dados: nome, idade e cidade. Mostre todos os valores com console.log().
*/

let pessoa = {
    nome: "João",
    idade: 24,
    cidade: "Belo Horizonte"
}

console.log(pessoa)


/*
✅ Exercício 2
Adicione dinamicamente uma nova propriedade chamada profissao no objeto pessoa e mostre no console.
*/

let profissao = {
    profissao: "Engenheiro de Software"
}
let pessoa_pro = {...pessoa,...profissao}

console.log(pessoa_pro)


/*
✅ Exercício 3
Crie uma função que recebe um objeto com as propriedades nome e idade, e retorna a frase:
"Olá, meu nome é NOME e tenho IDADE anos."
*/

const funcobj = (val) => {
    return "Olá, meu nome é " + val.nome + " e tenho " + val.idade + " anos."
}

console.log(funcobj({nome: "João",idade: 24}))


/* 
✅ Exercício 4
Crie uma função construtora chamada Carro com as propriedades marca, modelo e ano.
Use new para criar um novo carro e exiba no console.
*/

function carro(marca, modelo, ano) {
    this.marca = marca
    this.modelo = modelo
    this.ano = ano
}

console.log(new carro("Volkswagen", "Passat Variant", 2006))


/*
✅ Exercício 5
Altere a função construtora Carro para que tenha um método chamado descricao() que retorna uma frase como:
"O carro é um [marca] [modelo] de [ano]."
*/

function carros(marca, modelo, ano) {
    this.marca1 = marca
    this.modelo1 = modelo
    this.ano1 = ano
    this.descricao1 =  "O carro é um " + this.marca1 + " modelo " + this.modelo1 + " de " + this.ano1 + "."
}

console.log(new carros("Ford", "Mustang", 1976))


/*
✅ Exercício 6
Crie 3 objetos usando new Carro() com valores diferentes e chame o método descricao() de cada um.
*/

function carrro(marca, modelo, ano) {
    this.marca1 = marca
    this.modelo1 = modelo
    this.ano1 = ano
    this.descricao = function() {
        return "O carro é um " + this.marca1 + " modelo " + this.modelo1 + " de " + this.ano1 + "."
    }
}

let carrro1 = new carrro("Kia", "Sorento", 2006)
let carrro2 = new carrro("Volkswagen", "Gol", 1982)
let carrro3 = new carrro("Chevrolet", "Opala", 1975)

console.log(carrro1)
console.log(carrro1.descricao())

console.log(carrro2)
console.log(carrro2.descricao())

console.log(carrro3)
console.log(carrro3.descricao())


/*
✅ Exercício 7
Crie uma class chamada Animal com nome e tipo.
Adicione um método falar() que exiba:
"O [tipo] chamado [nome] está emitindo um som."
*/

class Animal {
    constructor (nome,tipo) {
        this.name = nome
        this.tipe = tipo
    }
    falar() {
        return `O ${this.tipe} chamado ${this.name} está emitindo um som.`
    }
}

let cachorro = new Animal("Zeus", "Cachorro")

console.log(cachorro)
console.log(cachorro.falar())


/*
✅ Exercício 8
Crie uma classe filha chamada Cachorro que herda de Animal e sobrescreve o método falar() para dizer:
"A cachorra [nome] está latindo."
*/

class Cachorro extends Animal {
    falar() {
        return "A cachorra "+ this.name + " está latindo."
    }
}

let latir = new Cachorro("Era", "Cachorro")

console.log(latir)
console.log(latir.falar())


/*
✅ Exercício 9
Instancie objetos de Animal e Cachorro e chame seus métodos para comparar o comportamento.
*/

let animal1 = new Animal("Juju", "Pássaro")
let animal2 = new Cachorro("Bia", "Cachorro")

console.log(animal1.falar())
console.log(animal2.falar())


/*
✅ Exercício 10
Na classe Pessoa, adicione:

Um construtor com nome e idade

Um método apresentar() que retorna: "Meu nome é X e tenho Y anos"

Crie dois objetos e chame apresentar() de ambos.
*/

class Pessoa {
    constructor (nome, idade) {
        this.name = nome
        this.age = idade
    }

    apresentar() {
        return `Meu nome é ${this.name} e tenho ${this.age} anos.`
    }
}

let yago = new Pessoa("Yago", 26)
let ruivo = new Pessoa("Gabriel", 24)

console.log(yago.apresentar())
console.log(ruivo.apresentar())


/*
✅ Exercício 11
Na mesma classe Pessoa, adicione um método fazerAniversario() que aumenta a idade em 1.
Use apresentar() novamente para verificar a mudança.
*/

class Niver extends Pessoa {
    fazerAniversario() {
        this.age = this.age + 1
    }
}

let anir = new Niver("Cristiano Ronaldo", 40)

console.log(anir)
console.log(anir.name)

console.log(anir.apresentar())
anir.fazerAniversario()
console.log(anir.apresentar())


/*
✅ Exercício 12
Adicione um método static chamado digaOi() que retorna "Olá, sou uma pessoa!".
Chame este método sem instanciar nenhum objeto.
*/

class stat {
    static digaOi() {
        return "Olá, sou uma pessoa!"
    }
}

console.log(stat.digaOi())