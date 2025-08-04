/*
    - EVERY irá percorrer todo o array e informar se a condição existe ou não
    - "array.every((el,i) => {return el < 18})"
*/

// EVERY   Irá verificar todos os números

let array = [54,52,9,19,65,22]

let resp = array.every(
    (el, i) => {
        return el > 18
    }
)
console.log(resp)

// SOME     Apenas um número

let g = array.some(
    (e, o) => {
        return e > 18
    }
)
console.log(g)

// FOR Todos os números

let resp2 = 0

for (l = 0; l < array.length; l++) {
    if (array[l] >= 18) {
        resp2 = "Array correto"
    } else {
        resp2 = "Array incorreto"
        break
    }
}
console.log(resp2)

// FOR      Apenas um número

let resp3 = 0

for (i = 0; i < array.length; i++) {
    if (array[i] >= 18) {
        resp3 = "Array aprovado"
        break
    } else {
        resp3 = "Array errado"
    }
}
console.log(resp3)