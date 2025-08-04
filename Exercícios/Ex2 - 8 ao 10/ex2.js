// Exercícios

// 1- O que retorna 5 & 3?

/*
    5 = 0000000101
    6 = 0000000110
    & = 0000000100 = 4
*/
console.log(5 & 4)


// 2- O que retorna 5 | 3?

/*
    5 = 0000000101
    3 = 0000000011
    | = 0000000111 = 7
*/
console.log(5 | 3)


// 3- O que retorna 5 ^ 3?

/*
    5 = 0000000101
    3 = 0000000011
    ^ = 0000000110 = 6
*/
console.log(5 ^ 3)


// 4- O que retorna 5 << 1

/*
    5 = 0000000101
    << = 0000001010 = 10
*/
console.log(5 << 1)


// 5- O que retorna 8 >> 2?

/*
    8 = 00001000
    >> = 00000010 = 2
*/
console.log(8 >> 2)


// 6- O que retorna ~5?

/*
    x = -(5 + 1) = -6
*/
console.log(~5)


// 7- Dado let a = 5, o que retorna ++a?

let a = 5
console.log(++a) // 6


// 8- Dado let b = 5, o que retorna b++ e o valor final de b?

let b = 5
console.log(b++) // 5
console.log(b) // 6


// 9- Dado let c = 10, o que retorna --c?

let c = 10
console.log(--c) // 9


// 10- Dado let d = 10, o que retorna d-- e o valor final de d?

let d = 10
console.log(d--) // 10
console.log(d) // 9


// 11- Crie um ternário que retorne "maior" se x > 10, e "menor ou igual" se não.

let x = 0
console.log(x > 10 ? "Maior" : "Menor ou igual")


// 12- Faça um ternário que retorne "par" se o número for par, senão "ímpar".

console.log(x % 2 ? `Ímpar` : "Par")


// 13- Faça um ternário que retorne "autorizado" se a idade for >= 18, senão "negado".

console.log(x >= 18 ? "Autorizado" : "Negado")


// 14- Crie um ternário que diga "positivo" se o número for maior que 0, "negativo" se menor, e "zero" se igual a 0 (use ternário aninhado).

console.log(x > 0 ? "Positvo" : x == 0 ? "Zero" : "Negativo")
