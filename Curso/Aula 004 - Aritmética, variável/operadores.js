// ARITMÉTICA

/*
    - Eu consigo definir várias variáveis na mesma linha

    - SOMA  +
    - MULTIPLICAÇÃO  *
    - DIVISÃO  /
    - MOD  %  RESTO
    - Elevação  **
*/

let num1=5,num2=4,num3="legal"  // Valores diferentes

console.log(num1)
console.log(num2)
console.log(num3)

let box1=box2=box3 = 9  // mesmo valor   NÃO PODERÁ USAR "Use strict" no início

console.log(box1)
console.log(box2)
console.log(box3)

// SOMA  +

let bat1=bat2 = 0

bat1 = 5
bat2 = 10

let res = bat1 + bat2

console.log("O resultado é " + res + ".") // 15

console.log(res - bat2) // 5 // Também podemos colocar a equação dentro do console.log

// MULTIPLICAÇÃO  *

let pap1=pap2=0

pap1=10
pap2=10

let rep = 10*10

console.log(rep)  // 100

rep = (pap1 + pap2)*2

console.log(rep)  // 40

rep = pap1 * pap2 + rep

console.log(rep)  // 140

// DIVISÃO  /

let div1=div2 = 0

div1 = 5
div2 = 5

console.log(div1 / div2)  // 1

// MOD  %

let mod1=mod2 = 0

mod1 = 23
mod2 = 6

let red = mod1 % mod2

console.log(red)  // 5

/*
Pegamos 23 e dividimos por 6.
23 ÷ 6 = 3 e alguma coisa (inteiro) → O quociente é 3.
23 - 18 = 3→ Subtraimos o valor pelo número próximo a divisão exata.

*/

// ELEVADO

let gug1 = 2
let gug2 = 4

let gugo = (gug1 + gug2)**3

console.log(gugo)  // 216

// INCREMENTO  ++  --  +=  -=  *=  /=
// ++ Ele irá somar 1

let inc1 = 4
inc1++
inc1++
inc1++

console.log(inc1)  // 7 // Não funciona colocar dentro do console.log

// -- Ele irá diminuir 1

inc1--
inc1--

console.log(inc1)  // 5

// +=  -=   *=  /=   Ele irá somar/diminuir/multiplicar/dividir o número que eu colocar

inc1+=5

console.log(inc1)  // 10