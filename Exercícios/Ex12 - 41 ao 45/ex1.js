// Exercícios

/*
✅ 1️⃣ Herança
Exercício 1:
Crie uma classe Animal com um método falar() que exibe "Algum som".
Crie uma classe Cachorro que herda de Animal e sobrescreva o método para dizer "Latindo".
*/

class Animal {
    falar() {
        return "Algum som"
    }
}

let passaro = new Animal()
console.log(passaro.falar())

class Cachorro extends Animal {
    falar() {
        return "Latindo"
    }
}

let rex = new Cachorro()
console.log(rex.falar())


/*
Exercício 2:
Crie uma classe Veiculo com uma propriedade marca.
Crie uma classe Carro que herda de Veiculo e adiciona modelo.
Imprima no console: "O carro é um [marca] [modelo]".
*/

class Veiculo {
    constructor (marca) {
        this.marca = marca
    }
}

let honda = new Veiculo("Honda")
console.log(honda.marca)

class Carro extends Veiculo {
    constructor (marca, modelo) {
        super(marca)
        this.modelo = modelo
    }
}

let car = new Carro("Honda", "Civic")
console.log(car)

console.log(`O carro é um ${car.marca} ${car.modelo}`)


/*
Exercício 3:
Crie uma classe Funcionario com nome e salário.
Crie uma classe Gerente que recebe um bônus e calcule o salário total com método salarioTotal().
*/

class Funcionario {
    constructor (nome, salario) {
        this.name = nome
        this.wage = salario
    }
}
let operador = new Funcionario("Marcos", 1650)
console.log(operador)

class Gerente extends Funcionario {
    bonusSalario = 1.4

    salarioTotal() {
        let salar = this.bonusSalario * this.wage
        salar = Math.round(salar)
        this.wage = salar
    }
}
let gerente = new Gerente("Lucas", 5600)
console.log(gerente)
gerente.salarioTotal()
console.log(gerente)


/*
✅ 2️⃣ Get e Set
Exercício 4:
Crie uma classe Pessoa com propriedade privada _nome.
Use get e set para acessar e modificar o nome com validação:
(se o nome for vazio, não altera).
*/

class Pessoa {
    constructor (nome) {
        this._name = nome
    }

    get pegar() {
        return this._name
    }

    set mudar(val) {
        this._name = val
    }
}

let mineiro = new Pessoa("Joaquim")

console.log(mineiro)
console.log(mineiro.pegar)

mineiro.mudar = "José"
console.log(mineiro.pegar)


/*
Exercício 5:
Crie uma classe Produto com preco.
Use set para garantir que o preço nunca seja negativo.
Se for, definir como 0.
Use get para retornar "Preço atual: R$X".
*/

class Produto {
    constructor (preco) {
        this._price = preco
    }

    set nega(preco) {
        if (preco < 0) {
            this._price = 0
            console.log("O preço é negativo")
        } else {
            console.log("O preço é positivo")
        }
    }

    get pres() {
        return "Preço atual: R$" + this._price
    }
}

let pedido = new Produto(80)

console.log(pedido)
console.log(pedido._price)

console.log(pedido.pres)

pedido.nega = -2
console.log(pedido.pres)


/*
Exercício 6:
Crie uma classe Temperatura com temperatura em Celsius.
Implemente:

get fahrenheit()

set fahrenheit(f) → que converte e define em Celsius.
*/

class Celsius {
    constructor (temp) {
        this.temp = temp
    }

    get fahrenheit() {
        return this.temp
    }

    set fahrenheit(f) {
        this.temp = Math.round((f - 32) / 1.8)
    }
}
let tempe = new Celsius(22)

console.log(tempe)
console.log(tempe.temp)

console.log(tempe.fahrenheit)

tempe.fahrenheit = 64.4
console.log(tempe.fahrenheit)


/*
✅ 3️⃣ Static
Exercício 7:
Crie uma classe Matematica com método estático soma(a, b).
Teste sem instanciar a classe.
*/

class Matematica {
    static soma(a,b) {
        return a + b
    }
}
console.log(Matematica.soma(5,5))
console.log(Matematica)


/*
Exercício 8:
Crie uma classe Contador com método estático proximo() que aumenta e retorna um contador global.
*/

class Contador{
    static valor = 0
    
    static proximo() {
        return ++this.valor
    }
}
console.log(Contador.proximo())
console.log(Contador.proximo())
console.log(Contador.proximo())

/*
Exercício 9:
Crie uma classe Usuario com método estático logar(usuario) que retorna "Usuário [nome] logado".
*/

class Usuario {
    constructor (nome) {
        this.name = nome
    }

    static logar(uau) {
        return "Usuário " + uau.name + " logado"
    }
}
let joao = new Usuario("João")
console.log(joao.name)
console.log(Usuario.logar(joao))


/*
✅ 4️⃣ Privado (ES2022: #)
Exercício 10:
Crie uma classe Banco com saldo privado #saldo.
Adicione métodos:

depositar(valor)

sacar(valor)

verSaldo() → exibe o saldo
*/

class Banco {
    #saldo = 7000

    get mostrar() {
        return "Seu saldo é de R$" + this.#saldo
    }

    set depositar(valor) {
        this.#saldo += valor
    }

    set sacar(valor) {
        this.#saldo -= valor
    }
}
let kaka = new Banco()  // instanciar
console.log(kaka)

console.log(kaka.mostrar)
kaka.depositar = 800
console.log(kaka.mostrar)
kaka.sacar = 4426
console.log(kaka.mostrar)


/*
Exercício 11:
Crie uma classe Conta com:

propriedade privada #senha

método autenticar(senhaTentativa)

exiba "Acesso permitido" ou "Acesso negado"
*/

class Conta {
    #senha = 5498

    set autenticar(SenhaTentativa) {
        SenhaTentativa === this.#senha ? console.log("Acesso permitido") : console.log("Acesso negado")
    }
}
let Karia = new Conta()
console.log(Karia)

Karia.autenticar = 5874
Karia.autenticar = 5498


/*
Exercício 12:
Crie uma classe CartaoCredito com limite privado #limite.
Adicione método usar(valor) que só deixa usar se houver limite.
Se ultrapassar, diga "Limite excedido".
*/

class CartaoCredito {
    #limite = 600

    set usar(valor) {
        valor > this.#limite ? console.log("Limite excedido") : console.log("Liberado")
    }
}

let limite = new CartaoCredito()
console.log(limite)

limite.usar = 400
limite.usar = 900