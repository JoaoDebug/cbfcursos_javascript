/*
    - Operador ternário, se usa com ?
    - 0 = False 2°
    - 1 = True  1°
    - Podemos colocar quantas questões quisermos
*/

// Para saber se o número é par ou não

let num = 7
let num2 = 10

let res = (num % 2 ? "Impar" : "Par")
console.log(res)

// Usando a negação

let neg = (!(num % 2) ? "Par" : "Impar")
console.log(neg)

// Testando

let test = (num > num2 ? "Verdadeiro" : "Falso")
console.log(test)

// Com string

let st = "A"

let mens = (st === "A" ? "Ativo" : "Inativo")
console.log(mens)

// Com mais de uma questão

let idade = 18

let result = (idade > 18 ? "Você é de maior" : idade < 18 ? "Você é de menor" : "Você tem 18 anos")
console.log(result)