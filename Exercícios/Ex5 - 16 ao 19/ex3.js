// Exercícios

// 1. Imprima os números de 1 a 10

for (a = 1; a <= 10; a++) {
    console.log(a)
}


// 2. Imprima os números pares de 0 a 20

for (b = 0; b <= 20; b++) {
    if (b % 2 == 0) {
        console.log(b)
    }
}


// 3. Some todos os números de 1 a 100

let soma = 0
for (c = 1; c <= 100; c++) {
    soma += c
}
console.log(soma)


// 4. Calcule a tabuada do número 7

for (d = 0; d <= 10; d++) {
    console.log(`7 * ${d} = ${7*d}`)
}


// 5. Crie um array com 5 nomes e imprima todos

let names = ["João", `Evelyn`, 'Passat', "Joinvile", "Sul"]

for (e = 0; e < names.length; e++) {
    console.log(names[e])
}


// 6. Inverta um array sem usar reverse()

let inver = []
for (f = names.length; f != 0;) {
    --f
    inver.push(names[f])
}
console.log(inver)


// 7. Crie um objeto com 3 propriedades e use for...in para mostrar chave e valor

const obj = {
    nome: "João",
    idade: 24,
    altura: 1.80
}

for (g in obj) {
    console.log(g + ": " + obj[g])
}


// 8. Crie um array com 5 frutas e use for...of para mostrar todas

const frutas = ["Banana", "Maçã", "Laranja", "Pêra", "Kiwi"]

for (h of frutas) {
    console.log(h)
}


// 9. Use for...in para contar quantas propriedades um objeto tem

let qtd = 0
for (i in obj) {
    ++qtd
}
console.log(qtd)


// 10. Use for...of para somar todos os elementos de um array de números

let arr = [2,4,6,8,10]
let somas = 0

for (j of arr) {
    somas = somas + j
}
console.log(somas)


// 11. Conte de 1 até 10 usando while

let k = 1
while (k <= 10) {
    console.log(k)
    k++
}


// 12. Conte os múltiplos de 3 até 30 usando while

let mult = 0
while (mult <= 30) {
    if (mult % 3 == 0) {
        console.log(mult)
    }
    mult++
}


// 13. Some os números de 1 a 50 usando while

let m = 1
let result = 0
while (m <= 50) {
    result += m
    m++
}
console.log(result)


// 14. Leia valores de um array com while e imprima

let n = 0
while (n < frutas.length) {
    console.log(frutas[n])
    n++
}


// 15. Conte de 1 a 5 com do...while

let o = 1
do {
    console.log(o)
    o++
} while (o <= 5)


// 16. Peça ao usuário (simulado com prompt) uma senha até digitar a correta

do {
    senha = 1234
} while (senha !== 1234)
    console.log("Senha correta")


// 17. Crie um contador que pare ao chegar no número 8

let p = 0
do {
    console.log(p)
    p++
} while (p <= 8)


// 18. Crie um número aleatório e continue perguntando até acertar (simulado)

do {
    pergu = 9
} while (pergu !== 9)
    console.log("Número correto")


// Array

const array = ["Uau", "Ei", 87, "bacana", 4.5]

// for
for (q = 0; q < array.length; q++) {
    console.log(array[q])
}

// for in
for (r in array) {
    console.log(array[r])
}

// for of
for (s of array) {
    console.log(s)
}

// while

let t = 0
while (t < array.length) {
    console.log(array[t])
    t++
}

// do while

let u = 0
do {
    console.log(array[u])
    u++
} while (u < array.length)