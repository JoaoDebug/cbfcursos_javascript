"use strict" // Modo estrito, onde eu obrigatoriamente preciso declarar variáveis

// No console log, podemos informar tanto a variável, quanto uma string

console.log("Teste string")

let name = "Jhon"

console.log(name)
console.log("Seu nome é " + name + ". Parabéns!")  // Adicionar String com variável
console.log(`Seu nome é ${name}. Parabéns!`)   // Adicionar String com variável


// Não precisamos declarar variáveis no JS, mas como estamos usando "use strict" no início, precisamos obrigatoriamente declarar

caixa = "kaka"  // Dará erro
console.log(caixa)

// Para declarar um objeto, basta usar {}

let objeto = {olha: "bacana"}

console.log(objeto)  // Irá me mostrar o objeto