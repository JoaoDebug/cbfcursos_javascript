/*
    - Todos os números ou letras, possuem um código binário com 1 Byte contendo 8 Bit
    - "&" serve para fazer a equivalência entre os bit
    - Caso use uma string, transformará para NaN, e dará sempre 0
    - 1 - 1 = 1
    - 1 - 0 = 0
    - 0 - 1 = 0
    - 0 - 0 = 0
    - "|" serve para fazer a equivalência entre os bit
    - Caso use uma string, transformará para NaN, e dará sempre o número do código binário
    - 1 - 1 = 1
    - 1 - 0 = 1
    - 0 - 1 = 1
    - 0 - 0 = 0
    - "^" serve para fazer a equivalência entre os bit
    - Caso use uma string, transformará para NaN, e dará sempre o número do código binário
    - 1 - 1 = 0
    - 1 - 0 = 1
    - 0 - 1 = 1
    - 0 - 0 = 0
    - "<<" Serve para mover todo os bit para a esquerda, começando pelo 1
    - ">>" Serve para mover todo os bit para a direita, começando pelo 1
    - "~" Ele inverte todos os números e soma +1 deixando sempre negativo. ~n = -(n + 1)
*/

let n1 = 10
let n2 = 16
let n3 = 47
let n4 = "a"

console.log(n1 & n2)   // 0 
/* 
   n1 = 00001010
   n2 = 00010000 
        00000000 = 0
*/

console.log(n1 & n3)   // 10
/* 
    n1 = 00001010
    n3 = 00101111
         00001010 = 10
*/

console.log(n4 & n2)   // 0
/*
    n4 = 01000001    NaN
    n2 = 00010000    Ignora
         00000000 = 0
*/

console.log(n1 | n2)   // 26
/* 
   n1 = 00001010
   n2 = 00010000 
        00011010 = 26
*/

console.log(n4 | n2)   // 16
/*
    n4 = 01000001    NaN
    n2 = 00010000    Repete
         00010000 = 16
*/

console.log(n1 ^ n2)   // 26
/* 
   n1 = 00001010
   n2 = 00010000 
        00011010 = 26
*/

console.log(n4 ^ n2)   // 16
/*
    n4 = 01000001    NaN
    n2 = 00010000    Repete
         00010000 = 16
*/

console.log(n1 << 1)   // estou movendo 1 vez para a esquerda
/* 
   n1 = 00001010
        00010100 = 20
*/

console.log(n1 >> 1)   // estou movendo 1 vez para a direita
/* 
   n1 = 00001010
        00000101 = 5
*/

console.log(~n1)  // -11

let n5 = 903592100  // Máximo de 9 números
let n6 = n5 >> 1
console.log(n5)
console.log(n6)
n6 = n6 << 1
console.log(n6)