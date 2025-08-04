/*
    - Podemos usar "get" para pegar uma variável
    - O "get" cria um método especial que parece uma propriedade, mas na verdade é uma função. Ele serve para retornar um valor quando alguém tenta acessar uma propriedade
    - Podemos usar "set" para setar uma variável
    - O "set" cria um método especial que é chamado quando tentamos definir um novo valor para a propriedade. Ele é útil para validar ou modificar valores antes de salvá-los
*/

class Pessoa {
    constructor(nome) {
        this._nome = nome // Convenção: usar "_" indica que é uma propriedade "privada"
    }

    get nome() {
        return this._nome.toUpperCase() // Retorna sempre em maiúsculas
    }
}

const p1 = new Pessoa("Billie")
console.log(p1._nome)
console.log(p1.nome) // "BILLIE" (parece uma propriedade, mas chama o método get)

//

class Ser {
    constructor(apelido) {
        this._apelido = apelido
    }

    get apelido1() {
        return this._apelido
    }

    set apelido2(novoApelido) {
        if (novoApelido.length < 3) {
            return console.log("O apelido deve ter pelo menos 3 letras.")
        }
        this._apelido = novoApelido
    }
}

const p2 = new Ser("Eilish");
console.log(p2); // "Ser { _apelido: 'Eilish' }"

p2.apelido2 = "El";  // ❌ Erro: "O nome deve ter pelo menos 3 letras."
p2.apelido2 = "Eilish2"; // ✅ Nome alterado
console.log(p2.apelido1); // "Eilish2"