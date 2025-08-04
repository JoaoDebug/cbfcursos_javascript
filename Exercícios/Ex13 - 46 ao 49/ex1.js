// Exercícios

// 1️⃣ Converta este objeto para uma string JSON:

const pessoa = {
  nome: "Ana",
  idade: 30
}

const jsonPessoa = JSON.stringify(pessoa)
console.log(jsonPessoa)
console.log(typeof(jsonPessoa))


// 2️⃣ Converta a string JSON abaixo em objeto:

const jsonData = '{"nome":"Carlos","idade":25}'

const jsonDataobj = JSON.parse(jsonData)
console.log(jsonDataobj)
console.log(typeof(jsonDataobj))


// 3️⃣ Adicione um novo campo "cidade" ao objeto convertido:

jsonDataobj.cidade = "Belo Horizonte"
console.log(jsonDataobj)


// 4️⃣ Crie uma função construtora Pessoa com nome e idade, e um método no prototype:

class Pessoa {
    constructor (nome, cor) {
        this.name = nome
        this.color = cor
    }
}
let hugo = new Pessoa("hugo", "Branco")
console.log(hugo)

Pessoa.prototype.altura = 1.72

console.log(hugo)
console.log(hugo.altura)


// 5️⃣ Adicione um novo método ao prototype que retorna a idade:

Pessoa.prototype.age = function (idade) {
    console.log("Sua idade é " + idade)
}

hugo.age(55)


// 6️⃣ Crie duas classes Animal e Cachorro com um método falar(). Use polimorfismo para o método se comportar diferente:

class Animal {
    falar() {
        console.log("Este animal imbecíl está falando")
    }
}
let jumento = new Animal()

jumento.falar()

class Cachorro extends Animal {
    falar() {
        console.log("Mais respeito primata")
    }
}
let eu = new Cachorro()

eu.falar()


// 7️⃣ Simule uma classe abstrata e obrigue a sobrescrever um método:

class Cagar {
    constructor (privada,coco) {
        if (this.constructor === Cagar) {
            throw new TypeError ("Esta classe não pode ser instanciada")
        }
        
        this.privada = privada
        this.coco = coco
    
    
    }

    mover() {
        throw new TypeError("Este método precisa ser implementado")
    }
}

class Hope extends Cagar {
    mover() {
        return "Olóa AAAAAAAAAAAAAAAAAAAAA"
    }
}
let hgj = new Hope()
console.log(hgj.mover())