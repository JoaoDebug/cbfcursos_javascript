/*
    - Para comentar automático, basta segurar "ctrl + ;"
    - && AND e       Ele confere sempre se todos são verdadeiros
    - || OR ou       Se algum for verdadeiro
    - !  NOT não     Negar, mostrar o contrário

    - &&                ||
      V - V = V         V - V = V
      V - F = F         V - F = V
      F - V = F         F - V = V
      F - F = F         F - F = F
*/

let n1,n2,n3,n4
n1 = 10
n2 = 5
n3 = 15
n4 = 2

console.log((n1>n2)&&(n1>n3))  // False
console.log((n1>n2)||(n1>n3))  // True
console.log(!((n1>n2)||(n1>n3))) // False