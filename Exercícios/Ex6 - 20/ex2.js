// Exercícios

// 1. Encontre o primeiro número maior que 20 em um array e pare o loop

let array = [4,2,6,14,50,15,26,17]

for (i of array) {
    if (i > 20) {
        break
    }
    console.log(i)
}
console.log("Parou em " + i)


// 2. Conte de 1 a 100, mas pare quando chegar em 30

for (i = 1; i <= 100; i++) {
    if (i == 30) {
        console.log(i)
        break
    }else {
        console.log(i)
    }
}


// 3. Percorra um array de nomes, pare quando encontrar "João"

const nomes = ["Evelyn", "Priscila", "Matheus", "João", "Vanessa"]

for (i in nomes) {
    if (nomes[i] === "João") {
        console.log(nomes[i])
        break
    }
    console.log(nomes[i])
}


// 4. Use um while para contar de 10 a 100, pare quando encontrar múltiplo de 7

i = 10
while (i <= 100) {
    console.log(i)
    if (i % 7 === 0) {
        break
    }
    i++
}


// 5. Em uma tabuada de 5, pare quando o resultado for maior que 30

let result = 0
for (i = 0; i <= 10; i++) {
    result = 5*i
    console.log("5 x " + i + " = " + result)
    if (result == 30) {
        break
    }
}


// 6. Mostre os números de 1 a 20, mas pule os múltiplos de 3

for (i = 1; i <= 20; i++) {
    if (i % 3 == 0) {
        continue
    }
    console.log(i)
}


// 7. Mostre os elementos de um array, pulando os que são menores que 10

for (i of array) {
    if (i < 10) {
        continue
    }
    console.log(i)
}


// 8. Conte de 1 a 10, mas pule o número 5

i = 0
do {
    i++
    if (i == 5) {
        continue
    }
    console.log(i)
} while (i < 10)


// 9. Percorra um array de strings, pule as que tiverem menos de 5 letras

for (i = 0; i < nomes.length; i++) {
    if (nomes[i].length < 5) {
        continue
    }
    console.log(nomes[i])
}


// 10. Mostre a tabuada do 6, mas pule quando o número for par

i = 0
while (i <= 10) {
    if (i % 2 == 0) {
        i++
        continue
    }
    resp = i * 6
    console.log(`6 x ${i} = ${resp}`)
    i++
}