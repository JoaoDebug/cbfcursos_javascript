"use strict"
// Exercícios

// 1 - Use console.log() para exibir a frase: Olá, mundo!

console.log("Hello world")


// 2 - Exiba a frase: Meu nome é "João" usando aspas duplas dentro da string.

console.log(`Meu nomé é "João"`)


// 3 - Mostre a mensagem: Hoje é segunda-feira usando crase (``) para que seja possível incluir uma variável depois (template string).

console.log(`Hoje é segunda-feira`)


// 4 - Declare uma variável chamada dia com valor "segunda-feira" e use `` para exibir: Hoje é segunda-feira.

let dia = "Segunda-feira"

console.log(`Hoje é ${dia}.`)


//

const data = new Date()
console.log(data)

const diaSemana = data.getDay()
console.log(diaSemana)

const semanas = ["Domingo", `Segunda`, 'Terça', "Quarta", "Quinta", "Sexta", "Sábado"]
let semana = semanas[diaSemana]

console.log("Hoje é " + semana + ".")


// 5 - Ative o modo estrito e tente declarar uma variável sem usar let, var ou const.

console.log("Vai dar erro: ReferenceError: name is not defined")


// 6 - Crie uma função que declare uma variável x = 5 com var e exiba x fora da função (o que acontece?).

function escopo () {
    var x = 5
}
console.log(x) //ReferenceError: x is not defined
// Existe uma exceção para função, que nela não pode se acessar um VAR por fora


// 7 - Agora crie uma variável com let x = 5 dentro de um if, e tente acessar fora do if. Funciona?

if (true) {
    let y = 5
}
console.log(y) //ReferenceError: y is not defined
// Não se pode acessar LET fora de um escopo


// 8 - Teste o hoisting: use console.log(a) antes de declarar var a = 10.

console.log(a) // undefined
var a = 10


// 9 - Crie 3 variáveis com os mesmos nomes (nome) usando let, var e const e veja qual permite redeclarar.

var nome = "João"
let nome2 = "Evelyn"
const nome3 = "Passat"

var nome = "Brasileiro"
let nome2 = "Argentina" // SyntaxError: Identifier 'nome2' has already been declared
const nome3 = "Alemão" // SyntaxError: Identifier 'nome3' has already been declared


// 10 - Crie uma constante PI = 3.14 e tente alterar seu valor. O que acontece?

const PI = 3.14
PI = 3.1415 // SyntaxError: Identifier 'PI' has already been declared


// 11 - Use let idade = 20 e altere o valor depois. Funciona?

let idade = 20
idade = 24 // Funciona
let idade = 23 // Não funciona


// 12 - Use var cidade = "SP" e depois redeclare com outro valor. Funciona?

var cidade = "MG" // Funciona
cidade = "BC" // Funciona
var cidade = "JV" // Funciona


// 13 - Faça uma soma entre 10 + 5.

console.log(10 + 5) // 15


// 14 - Subtraia 20 - 7.

console.log(20-7) // 13


// 15 - Divida 12 por 4.

console.log(12 / 4) // 3


// 16 - Mostre o resto da divisão de 15 por 4.

console.log(15 % 4) // 3


// 17 - Eleve 2 ao cubo (2³).

console.log(2**3) // 8


// 18 - Incremente uma variável x = 5 com x++ e exiba o resultado.

let z = 5
z++

console.log(z) // 6


// 19 - Decremente uma variável y = 10 com --y e exiba.

let w = 10
--w

console.log(w) // 9


// 20 - Crie uma variável z = 3 e faça z += 7.

let v = 3
v += 7

console.log(v) // 10


// 21 - Agora faça z *= 2 com o mesmo valor.

v *= 2

console.log(v) // 20


// 22 - Divida z /= 5.

v /= 5

console.log(v) // 4


// 23 - Verifique se 10 é maior que 5.

console.log(10 > 5) // True


// 24 - Verifique se 7 é menor ou igual a 7.

console.log(7 <= 7) // True


// 25 - Compare 10 == "10" e 10 === "10". Qual retorna true?

console.log((10 == "10") + " e " + (10 === "10")) // True e False


// 26 - Compare 10 != "10" e 10 !== "10".

console.log((10 != "10") + ` e ` + (10 !== "10")) // False e True


// 27 - Use !false para inverter e ver o resultado.

console.log(!(10 != "10") + ` e ` + !(10 !== "10")) // True e False


// 28 - Crie duas variáveis e use && para verificar se as duas são verdadeiras.

let u = 10 < 11
let t = 5 > 10

console.log(u && t) // False

// 29 - Use || para verificar se ao menos uma delas é verdadeira.

console.log(u || t) // True


// 30 - Use ! para inverter o resultado de uma expressão que retorna true.

console.log(!(u || t)) // False