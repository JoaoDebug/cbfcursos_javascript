/*
    - BREAK é usado para encerrar um escopo ali, um loop por exemplo
    - CONTINUE pula todo um escopo ou loop e repete o loop
*/

// BREAK

let n = 0
let max = 100
let pares = 0

while (n < max) {
    console.log("Valor: " + n)
    if (n > 10) {
        break
    }
    n++
}
console.log("Fim")


for (n = 0; n < max; n++) {
    console.log("Value: " + n)
    if (n > 10) {
        break
    }
}
console.log("Acabou")

// CONTINUE

for (n = 0; n < max; n++) {
    if (n % 2 != 0) {
        continue
    }
    pares++
}
console.log("Pares: " + pares)