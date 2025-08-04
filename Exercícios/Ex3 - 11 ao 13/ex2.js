// Exercícios

// 1- O que retorna typeof "João"?

console.log(typeof("João")) // String


// 2- O que retorna typeof 42?

console.log(typeof(42)) // Number


// 3- O que retorna typeof true?

console.log(typeof(true)) // Boolean


// 4- O que retorna typeof [1, 2, 3]?

console.log(typeof([1, 2, 3])) // Object


// 5- O que retorna typeof { nome: "Ana" }?

console.log(typeof({ nome: "Evelyn" })) // Object


// 6- O que retorna typeof null?

console.log(typeof(null)) // Object


// 7- O que retorna typeof undefined?

console.log(typeof(undefined)) // Undefined


// 8- O que retorna typeof function() {}?

console.log(typeof(function () {})) // Function


// 9- Crie um array com 3 frutas e exiba a segunda fruta.

const frutas = ["maçã", `banana`, 'pêra']
console.log(frutas[1])


// 10- Crie um objeto com as propriedades nome, idade e cidade, e exiba a idade.

const propri = {
    nome: "João",
    idade: 24,
    cidade: "BH"
}
console.log(propri.idade)


// 11- Adicione um novo item ao final de um array usando .push().

let itens = ["Desert Eagle", "Granadas", "AWM"]
itens.push("Munições")
console.log(itens)


// 12- Remova o primeiro item de um array com .shift() e mostre o resultado.

itens.shift()
console.log(itens)


// 13- Use for para exibir cada item do array ["a", "b", "c"].

for (i = 0; i < itens.length; i++) {
    console.log(itens[i])
}


// Inverter Array

let newarr = []
for (j = itens.length; j != 0;) {
    --j
    newarr.push(itens[j])
}
console.log(newarr)


// 14- Copie os elementos do array let a = [1, 2, 3] para outro array usando spread.

let a = [1, 2, 3]
let b = [...a]
console.log(b)


// 15- Junte dois arrays [1, 2] e [3, 4] com spread.

let c = [1, 2]
let d = [3, 4]
let e = [...c, ...d]
console.log(e)


// 16- Crie uma cópia de um objeto {x: 10, y: 20} usando spread.

let obj = {x: 10, y:20}
let copia = {...obj}
console.log(copia)


// 17- Junte dois objetos {a: 1} e {b: 2} usando spread.

let obj2 = {a: 1}
let obj3 = {b: 2}
let junto = {...obj2,...obj3}
console.log(junto)


// 18- Altere o valor de nome em uma cópia de {nome: "Lucas", idade: 30} usando spread.

let obj4 = {nome: "Lucas", idade: 30}
let att = {...obj4, nome: "João"}
console.log(att)