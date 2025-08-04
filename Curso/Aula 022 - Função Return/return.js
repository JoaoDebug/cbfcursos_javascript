/*
    - Return serve para que a função retorne um resultado
    - A função sempre irá retornar apenas 1 resultado
*/

let num1 = 5
let num2 = 10



function a() {
    return "Legal"
}
console.log(a())



function b() {
    let soma = num1 + num2
    return soma
}
console.log(b())



function c() {
    let resu = (num1 + num2) % 2 != 0 ? "Ímpar" : "Par"
    return resu
}
console.log(c())



function d() {
    if (num1 <= num2) {
        return "O primeiro número é menor ou igual ao segundo"
    } else {
        return "O segundo número é maior que o primeiro"
    }
}
console.log(d())