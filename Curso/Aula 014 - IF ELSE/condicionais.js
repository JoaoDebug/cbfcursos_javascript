//  Condicionais
/*
    - IF é para caso da operação der TRUE
    - ELSE é para o caso da operação der FALSE
    - () é para informar a situação
    - {} é para separar as respostas
    - Não precisamos obrigatoriamente escrever ELSE
    - Não precisamos obrigatoriamente usar escopo {}
    - Podemos colocar um ELSE IF
    - Podemos colocar um IF dentro de outro IF
*/


// SEM ESCOPO

let n1 = 9
let n2 = 11
let n3 = 13
let n4 = 15
let n5 = 17

if (n1 > 10)
    console.log("É maior que 10")

console.log("Fim do programa")      // Smpre irá mostrar


// COM ELSE

if (n2 > 12)
    console.log("É maior que 12")
else
    console.log("Não é maior ou é igual a 12")


// COM ESCOPO - RECOMENDÁVEL

if (n3 > 14) {
    console.log("Maior que 14")
} else {
    console.log("Menor ou igual a 14")
}


// COM ELSE IF

if (n4 > 16) {
    console.log("Maior que 16")
} else if (n4 === 16) {
    console.log("Igual a 16")
} else {
    console.log("Menor que 16")
}


// IF DENTRO DO IF

if (n5 < 18) {
    console.log("É menor que 18")
    if (n5 > 10) {
        console.log("Está entre 10 e 18")
    }
} else if (n5 === 18) {
    console.log("Igual a 18")
} else {
    console.log("É maior que 18")
}