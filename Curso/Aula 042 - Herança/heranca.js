/*
    - Herança é quando um objeto ou classe aproveita as características (métodos e propriedades) de outro.
    - "extends"	Usado para herdar uma classe.
    - "super()"	Chama o construtor da classe mãe.
    - "Object.create()"	Cria um objeto herdando de outro.
*/

class Pessoa {
    constructor(nome, telefone, email) {
        this.nome = nome
        this.telefone = telefone
        this.email = email
    }
    
    falar () {
        console.log(`${this.nome} está falando.`)
    }

    telefonar () {
        console.log(`${this.telefone} está ligando.`)
    }
}
    
class PessoaFisica extends Pessoa {
    constructor(nome, telefone, email, cpf) {
        super(nome, telefone, email)
            
        this.cpf = cpf
    }
}  

class PessoaJuridica extends Pessoa {
    constructor(nome, telefone, email, cnpj) {
        super(nome, telefone, email)
            
        this.cnpj = cnpj
    }

    pagarSalarios () {
        console.log("O CNPJ " + this.cnpj + " pagou os salários.")
    }
}

let pessoa1 = new PessoaFisica("Camilla", 3194108034, "camilas2@gmail.com", 18964621420)
pessoa1.telefonar()
console.log(Pessoa)
console.log(PessoaFisica)
console.log(pessoa1)
console.log(pessoa1.nome, pessoa1.cpf)

let pessoa2 = new PessoaJuridica("Ana Ávila", 3193662888, "avila@gmail.com", "155.487.58/659-01")
pessoa2.pagarSalarios()
console.log(PessoaJuridica)
console.log(pessoa2)
console.log(pessoa2.cnpj)