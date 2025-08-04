"Use strict"
/*
    - > Maior
    - < Menor
    - >= Maior ou igual
    - <= Menor ou igual
    - == Igual, comparação
    - === Igual, mas confere o tipo se é o mesmo, "string" ou "int" etc...
    - != Diferente
    - !== Diferente, mas confere o tipo se é o mesmo, "string" ou "int" etc...
    - ! Negação   Usado como exemplo dentro do console log, para inverter a situação
*/

let num1 = 2
let num2 = 4
let num3 = 2

console.log(num2 > num1)  // Será um "bold"    NÃO funciona colocar texto
console.log(!(num2 > num1))  // Exclamação serve para inverter o processo

let num4 = "6"
let num5 = 6

console.log(num4 == num5)  // True
console.log(num4 === num5)  // false

let object1 = {nome:"joao"}
let object2 = {nome:"joao"}

console.log(object1)
console.log(object1 === object2)  // False, pois os dois estão alocados em espaços diferentes na memória RAM
