// Loops

// 🚀 Exercícios de Loops em JavaScript

/*
1️⃣ Imprimir os números de 1 a 10
Crie um loop que imprima os números de 1 até 10, um por linha.
*/

// For

for (i = 1; i <= 10; i++) {
    console.log(i)
}

// While

i = 1
while (i <= 10) {
    console.log(i)
    i++
}

// Do While

i = 1
do {
    console.log(i)
    i++
} while (i <= 10)


/*
2️⃣ Somar os números de 1 a 100
Crie um loop que calcule a soma de todos os números de 1 a 100 e mostre o resultado no console.
*/

// For

let resp = 0
for (i = 1; i <= 100; i++) {
    resp += i
}
console.log(resp)

// While

i = 1
resp = 0
while (i <= 100) {
    resp += i
    i++
}
console.log(resp)

// Do While

i = 1
resp = 0
do {
    resp += i
    i++
} while (i <= 100)
console.log(resp)


/*
3️⃣ Mostrar apenas os números pares de 0 a 20
Utilize um loop para mostrar apenas os números pares de 0 a 20.
*/

// For

for (i = 0; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i)
    }
}

// While

i = 0
while (i <= 20) {
   i % 2 == 0 ? console.log(i) : ""
   i++
}

// Do while

i = 0
do {
    if (i % 2 == 0) {
        console.log(i)
    }
    i++
} while (i <= 20)


/*
4️⃣ Contar quantas letras "a" existem em uma string
Exemplo: "JavaScript é bacana" → resposta: 4
*/

// For

const string = "JavaScript é bacana"
let contador = 0

for (i = 0; i < string.length; i++) {
    if (string[i].toLowerCase() === "a") {
        contador++
    }
}
console.log(contador)

// While

i = 0
contador = 0

while (i < string.length) {
    string[i].toLowerCase() === "a" ? contador++ : ""
    i++
}
console.log(contador)

// Do while

i = 0
contador = 0

do {
    if (string[i].toLowerCase() === "a") {
        contador++
    }
    i++
} while (i < string.length)
console.log(contador)


/*
5️⃣ Mostrar todos os elementos de um array
Use um loop para mostrar todas as frutas.
*/

const frutas = ["Maçã", "Banana", "Laranja", "Uva"]

// For

for (i = 0; i < frutas.length; i++) {
    console.log(frutas[i])
}

// For in

for (i in frutas) {
    console.log(frutas[i])
}

// For of

for (i of frutas) {
    console.log(i)
}

// While

i = 0

while (i < frutas.length) {
    console.log(frutas[i])
    i++
}

// Do while

i = 0

do {
    console.log(frutas[i])
    i++
} while (i < frutas.length)

// Map

frutas.map(
    (el,i) => {
        console.log(el)
    }
)


/*
6️⃣ Inverter um array manualmente (sem usar reverse())
Mostre: [5, 4, 3, 2, 1]
*/
const numeros = [1, 2, 3, 4, 5]

// For

let inverso = []

for (i = numeros.length; i != 0;) {
    --i
    inverso.push(numeros[i])
}
console.log(inverso)

// For in

inverso = []

for (i in numeros) {
    inverso.unshift(numeros[i])
}
console.log(inverso)

// For of

inverso = []

for (i of numeros) {
    inverso.unshift(i)
}
console.log(inverso)

// While

i = numeros.length
inverso = []

while (i != 0) {
    --i
    inverso.push(numeros[i])
}
console.log(inverso)

// Do while

i = numeros.length
inverso = []

do {
    --i
    inverso.push(numeros[i])
} while (i != 0)
console.log(inverso)

// Map

inverso = []

numeros.map(
    (el,i) => {
        inverso.unshift(el)
    }
)
console.log(inverso)


/*
7️⃣ Imprimir os índices de um objeto
Use um loop para imprimir as chaves do objeto (modelo, marca, ano).
*/
let carro = {
  modelo: "Civic",
  marca: "Honda",
  ano: 2022
}

// For

let objarr = Object.keys(carro)

for (i = 0; i < objarr.length; i++) {
    console.log(objarr[i])
}

// For in

for (i in carro) {
    console.log(i)
}

// For of

for (i of Object.keys(carro)) {
    console.log(i)
}

// While

i = 0

while (i < objarr.length) {
    console.log(objarr[i])
    i++
}

// Do while

i = 0

do {
    console.log(objarr[i])
    i++
} while (i < objarr.length)

// Map

objarr.map(
    (el,i) => {
        console.log(el)
    }
)


/*
8️⃣ Calcular o fatorial de um número N
Exemplo: entrada 5 → saída 120 (5 × 4 × 3 × 2 × 1)
*/

// For

let resultado = 1

for (i = 5; i >= 1; i--) {
    resultado *= i
}
console.log(resultado)

// While

i = 5
resultado = 1

while (i != 0) {
    resultado *= i
    i--
}
console.log(resultado)

// Do while

i = 5
resultado = 1

do {
    resultado *= i
    i--
} while (i > 0)
console.log(resultado)


/*
9️⃣ Mostrar a tabuada do número 7
Mostre a tabuada de multiplicação do número 7 (de 1 a 10).
*/

// For

for (i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7*i}`)
}

// While

i = 1

while (i < 11) {
    console.log("7 x " + i + " = " + i*7)
    i++
}

// Do while

i = 1

do {
    console.log('7 x ' + i + ' = ' + i*7)
    i++
} while (i != 11)


/*
🔟 Verificar se um número existe no array
Dado um array, verifique se o número 33 existe nele.
Exemplo: [10, 20, 33, 40] → "Existe" ou "Não existe"
*/

const numbers = [10, 20, 33, 40]

// For

resp = 0

for (i = 0; i < numbers.length; i++) {
    if (numbers[i] === 33) {
        resp = true
        break
    } else {
        resp = false
    }
}
console.log(resp)

// For in

resp = 0

for (i in numbers) {
    if (numbers[i] === 33) {
        resp = true
        break
    } else {
        resp = false
    }
}
console.log(resp)

// For of

resp = 0

for (i of numbers) {
    if (i === 33) {
        resp = true
        break
    } else {
        resp = false
    }
}
console.log(resp)

// While

i = 0
resp = 0

while (i < numbers.length) {
    if (numbers[i] === 33) {
        resp = true
        break
    } else {
        resp = false
    }
    i++
}
console.log(resp)

// Do while

i = 0
resp = 0

do {
    if (numbers[i] === 33) {
        resp = true
        break
    } else {
        resp = false
    }
    i++
} while (i < numbers.length)
console.log(resp)

// Map

resp = false

numbers.map(
    (el,i) => {
        if (el === 33) {
            resp = true
        }
    }
)
console.log(resp)

// Some

resp = numbers.some(
    (el,i) => {
        return el === 33
    }
)
console.log(resp)

// Find

resp = numbers.find(
    (el,i) => {
        if (el === 33) {
            return el
    }
}
)
resp = resp === 33 ? true : false
console.log(resp)

// Filter

resp = false

numbers.filter(
    (el,i) => {
        if (el === 33) {
            return resp = true
        }
    }
)
console.log(resp)