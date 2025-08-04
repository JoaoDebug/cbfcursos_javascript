/*
    - Filter serve para filtrar elementos dentro de um Array. Ele trás todos os elementos
    - "array.filter((el,i) => {})"
*/

const array = [15,22,23,98,14,0]

function achar(valor) {
    if (valor >= 18) {
        return valor
    }
}

let filtro = array.filter(achar)

console.log(filtro)

// Arrow Function

let jaja = array.filter(
    (vala) => {
        if (vala >= 18) {
            return vala
        }
    }
)
console.log(jaja)

// FOR

let filtrado = []

for (i = 0; i < array.length; i++) {
    if (array[i] <= 18) {
        filtrado.push(array[i])
    }
}
console.log(filtrado)

// FOR OF

let opa = []

for (o of array) {
    o >= 18 ? opa.push(o) : ""
}
console.log(opa)

// FOR IN

let how = []

for (k in array) {
    if (array[k] <= 18) {
        how.push(array[k])
    }
}
console.log(how)

// WHILE

let q = 0
let ç = []

while (q < array.length) {
    array[q] >= 18 ? ç.push(array[q]) : ""
    q++
}
console.log(ç)

// DO WHILE

let t = 0
let z = []

do {
    if (array[t] <= 18) {
        z.push(array[t])
    }
    t++
} while (t < array.length)
console.log(z)

