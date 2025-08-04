/*
    - Ao somar um "int" ou "float" com "string", ele irá transforar o número em string e concatenar
    - Ao diminuir "int" ou "float" com "string", ele irá transforar o string em número e subtrair
    - Ao multiplicar/dividir "int" ou "float" com "string", ele irá transforar o string em número e calcular
    - Números múltiplos são números onde a divisão não gera um número decimal, ou seja, o resto "%" é 0
*/


// EX1    CALCULE

console.log(10 + "5")               // dará "105"  Concatenou
console.log(10 - "5")               // dará 5    Subtraiu
console.log(5 + 3 * 2);             // 11
console.log(10 / 2 + 5);            // 10
console.log(7 > 5 && 10 < 20);      // True
console.log(15 % 4);                // 3*4=12  15-12= 3
console.log(!false);                // True
console.log(3 + 2 + "5");           // "55"   Primeiro a equação, depois concatena
console.log("5" * "2");             // 10
console.log("10" === 10);           // False


// EX2  INFORME SE ELE É DE MAIOR OU DE MENOR

let idade = 23

if (idade >= 18){
    console.log("Você é maior de idade")
} else {
    console.log("Você é menor de idade")
}


// EX3  VERIFIQUE SE É POSITIVO OU NEGATIVO

let number = 17

if (number > 0){
    console.log("positivo")
} else if (number < 0){
    console.log("Negativo")
} else {
    console.log("O número é 0")
}


// EX4 corrija o erro do código abaixo

"use strict";
z = 10;             // Quando se usa "use strict", deverá sempre definir uma variável com "let", "var" ou "const"
console.log(z);


// EX5 Qual o resultado?

console.log(true && false);     // False
console.log(false || true);     // True
console.log(!true);             // False
console.log(10 > 5 && 5 < 2);   // False
console.log(10 !== "10");       // True


// EX6 Soma de dois números com pronpt

let soma1 = Number(prompt("insira um número"))          // Number é sempre com N maiúsculo
let soma2 = Number(prompt("insira outro número"))       // Coloque antes se receber alguma variável

let resp = soma1 + soma2

document.getElementById("soma").innerText = `A soma é: ${resp}`;


// EX7 Ressolva

let a = 5;              
let b = "5";
console.log(a == b);        // True
console.log(a === b);       // False
console.log(a != b);        // False
console.log(a !== b);       // True


//  EX8  Verifique se o número é par ou ímpar.

let numero = 30

if (numero % 2 === 0) {
    console.log("Par")
} else {
    console.log("Ímpar")
}


//  EX9  Qual o resultado?

console.log(2 + 3 * 4 - 8 / 2);  // 10


//  EX10  Qual o resultado?

console.log(8 % 3);     // 2
console.log(12 % 5);    // 2
console.log(7 % 2);     // 1
console.log(15 % 4);    // 3
console.log(10 % 10);   // 0


//  EX11  Código para verificar múltiplo

let mult1 = 10
let mult2 = 5

if (mult1 % mult2 === 0){
    console.log(`Os números são múltiplos`)
} else {
    console.log(`Os números não são múltiplos`)
}


//  EX12  Qual a saída do código?

let x = 5;
let y = "5";

console.log(x == y);    // True
console.log(x === y);   // False
console.log(x !== y);   // True
console.log(x != y);    // False
console.log(x + y);     // 55
console.log(x - y);     // 0


//  EX13 Qual será a saída do console?

console.log(true && false);     // False
console.log(false || true);     // True
console.log(!false);            // True
console.log(10 > 5 && 5 > 2);   // True
console.log(10 < 5 || 5 > 2);   // True


//  EX14 Responda

let a1 = 10;
let b1 = 20;
let temp = a1;
a1 = b1;
b1 = temp;

console.log(a1, b1);  // 20, 10


//  EX15 Mostre qual é o maior número

let hg1 = 10
let hg2 = 20

if (hg1 > hg2){
    console.log(`${hg1} é maior que ${hg2}`)
} else if (hg1 < hg2) {
    console.log(hg1 + " é menor que " + hg2)
} else {
    console.log("Os dois números são iguais")
}


//  EX16 Resolva a expressão e veja se acertou!

console.log(5 + 3 * 2 - 8 / 4);  // 9