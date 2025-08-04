// 1. Operador Ternário
// Crie um código que pergunte a idade de uma pessoa e exiba "Maior de idade" se for 18 anos ou mais e "Menor de idade" se for menor. Use operador ternário.

let idade = 23

let idade2 = (idade >= 18 ? "Maior de idade" : "Menor de idade")
console.log(idade2)


// 2. Pré e Pós-Incremento
// Qual será o valor de x e y no final da execução do código abaixo?

let x = 5;
let y = x++ + ++x;  // 6 + 6
console.log(x, y);  // 7, 12


// 3. Inverter o Sinal com -
// Qual será a saída do console?

let a = 10;
console.log(-a);    // -10
console.log(-(-a)); // 10


// Operador % (Módulo)
// Escreva um código que peça ao usuário dois números e exiba o resto da divisão entre eles.

let num1 = 10      //   Number(prompt("Digite um número:"));
let num2 = 7      //   Number(prompt("Digite outro número:"));

let resp = num1 % num2
console.log(resp)
console.log(num1 % num2)

// 5. Operador && (AND) e || (OR)
// O que será exibido no console?

console.log(true && false || true);     //  True
console.log(false || (true && false));  //  False


// 6. Operadores Relacionais
// O que será exibido no console?

console.log(10 > 5);      //  True
console.log(7 <= 7);      //  True
console.log(8 !== "8");   //  True
console.log("5" == 5);    //  True
console.log("5" === 5);   //  False


// 7. Operadores Bitwise
// O que será exibido no console?

console.log(5 & 3);     // 00000101 e 00000011 - 00000001 = 1
console.log(5 | 3);     // 00000101 e 00000011 - 00000111 = 7
console.log(5 ^ 3);     // 00000101 e 00000011 - 00000110 = 6
console.log(~5);        // 00000101 = 11111010 - ~n = -(n + 1) = -6


// 8. Testando um Múltiplo de 3
// Escreva um código que peça ao usuário um número e diga se ele é múltiplo de 3.

let mult = 9 // Number(prompt("Digite um número:"));

if (mult % 3 === 0){
    console.log("Este número é divisível por 3")
} else {
    console.log("Este número não é divisível por 3")
}
//  OU
console.log(mult % 3 === 0 ? "Este número é divisível por 3" : "Este número não é divisível por 3")


// 9. Número Par ou Ímpar com Operador Ternário
// Peça ao usuário um número e informe se ele é par ou ímpar usando operador ternário.

let numero = 2   // Number(prompt("Digite um número:"));

console.log(!(numero % 2 === 0) ? "Impar" : "Par")


// 10. Conversão de String para Número
// O que será exibido no console?

console.log("10" - 2);  // 8
console.log("10" + 2);  // 102
console.log(10 + +"5"); // 15  O mais atras da strng, transforma me número


// 11. Diferença entre let e var
// Qual será a saída do código abaixo?

var u = 10;
{
    let u = 5;
    console.log(u); // 5
}
console.log(u);     // 10


// 12. Testando Pré e Pós-Incremento
// Qual será a saída do console?

let w = 1;
let b = w++ + ++w;
console.log(w, b);  // 3, 4


// 14. Operação com | (Bitwise OR)
// O que será exibido no console?

console.log(8 | 2);     // 00001000 - 00000010 = 00001010 = 10
console.log(8 | 4);     // 00001000 - 00000100 = 00001100 = 12


// 15. Conversão de Booleanos em Números
// O que será exibido no console?

console.log(+true);     // 1
console.log(+false);    // 0
console.log(!!0);       // False    // Converte de number para string
console.log(!!1);       // True