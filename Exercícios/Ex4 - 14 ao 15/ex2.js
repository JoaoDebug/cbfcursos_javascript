// Exercícios

// 1- Verifique se um número é positivo, negativo ou zero.

let num = 10

if (num > 0) {
    console.log(num + " é positivo.")
} else if (num < 0){
    console.log(num + " é negativo.")
} else {
    console.log(`${num} é igual a zero.`)
}


// Operador ternário

console.log(num > 0 ? `${num} é positivo.` : num < 0 ? `${num} é negativo.` : `${num} é igual a zero.`)


// 2- Verifique se a idade permite votar (idade >= 16) ou não

if (num >= 16) {
    var j = "É prermitido votar"
} else {
    var j = "Não é permitido votar"
}
console.log(j)


// 3- Verifique se um número é par ou ímpar

if (num % 2 == 0) {
    console.log("Par")
} else {
    console.log("ímpar")
}


// 4- Receba um nome e compare com "admin". Se for, mostre "Bem-vindo, administrador", senão mostre "Acesso comum"

let name = "Admin"

if (name === "Admin") {
    console.log("Bem-vindo, administrador")
} else {
    console.log("Acesso comum")
}


/* 5- Crie um sistema que recebe a hora (0 a 23) e imprime:

"Bom dia" se for até 11h

"Boa tarde" se for até 18h

"Boa noite" caso contrário
*/

const data = new Date()
const hora = data.getHours()
console.log(data)
console.log(hora)

if (hora < 12 && hora > 5) {
    console.log("Bom dia")
} else if (hora < 19 && hora > 11) {
    console.log("Boa tarde")
} else {
    console.log("Boa noite")
}


// 6- Verifique se o número está entre 10 e 50 (inclusive) e imprima uma mensagem adequada

if (num >= 10 && num <= 50) {
    console.log(`Este número está entre`)
} else {
    console.log('Este número não está entre')
}


// 7- Verifique se três valores podem formar um triângulo (a + b > c e outras duas combinações).

let a = 10
let b = 12
let c = 14

if (a + b > c && a + c > b && b + c > a) {  // Para formar um triângulo com três valores, a soma de dois quaisquer desses valores deve ser sempre maior que o terceiro valor
    console.log("Pode formar um triangulo")
} else {
    console.log("Não pode formar um triangulo")
}


// 8- Receba um número de 1 a 7 e mostre o dia da semana correspondente.

const semana = data.getDay()

switch (semana) {
    case 0:
        console.log("Domingo")
        break
    case 1:
        console.log("Segunda")
        break
    case 2:
        console.log("Terça")
        break
    case 3:
        console.log("Quarta")
        break
    case 4:
        console.log("Quinta")
        break
    case 5:
        console.log("Sexta")
        break
    case 6:
        console.log("Sábado")
        break
    default:
        console.log("ERRO")
        break
}


// 9- Receba uma letra (a, b, c, d) e imprima uma mensagem personalizada para cada uma

let letra = "a"

switch (letra) {
    case "a":
        console.log("Letra A")
        break
    case `b`:
        console.log(`Letra B`)
        break
    case 'c':
        console.log('Letra C')
        break
    case "d":
        console.log("Letra D")
        break
    default:
        console.log("ERRO")
        break
}


/* 10- Crie um menu com:

1 - Depositar

2 - Sacar

3 - Sair
*/

const opcao = 1

switch (opcao) {
    case 1:
        console.log("Depositar")
        break
    case 2:
        console.log(`Sacar`)
        break
    case 3:
        console.log('Sair')
        break
    default:
        console.log("Opção inválida")
        break
}


/*
  11- Receba uma nota de A a F e diga:

A ou B → "Excelente"

C ou D → "Regular"

E ou F → "Precisa melhorar"
*/

let nota = "A"

switch (nota) {
    case "A":
    case "B":
        console.log("Excelente")
        break
    case `C`:
    case `D`:
        console.log(`Regular`)
        break
    case 'E':
    case 'F':
        console.log('Precisa melhorar')
        break
    default:
        console.log("Nota incorreta")
        break
}

// IF ELSE

if (nota == "A" || nota == "B") {
    console.log("Excelente")
} else if (nota == "C" || nota == "D") {
    console.log("Regular")
} else if (nota == "E" || nota == "F") {
    console.log("Precisa melhorar")
} else {
    console.log("Nota incorreta")
}

// Operador ternário

console.log(nota == "A" || nota == "B" ? "Excelente" : nota == "C" || nota == "D" ? "Regular" : nota == "E" || nota == "F" ? "Precisa melhorar" : "Nota incorreta")


// 12- Com base no nome de um mês ("Janeiro", "Fevereiro", etc), imprima quantos dias ele tem

let mes = data.getMonth()

if (mes == 0 || mes == 2 || mes == 4 || mes == 6 || mes == 7 || mes == 9 || mes == 11) {
    console.log("Este mês tem 31 dias")
} else if (mes == 1) {
    console.log("Este mês tem 28 dias")
} else {
    console.log("Este mês tem 30 dias")
}


// 13- Verifique se um número entre 1 e 12 representa um mês de verão, inverno, outono ou primavera (no Brasil)

switch (mes) {
    case 0:
    case 1:
    case 2:
        console.log("Verão")
        break
    case 3:
    case 4:
    case 5:
        console.log("Outono")
        break
    case 6:
    case 7:
    case 8:
        console.log("Inverno")
        break
    case 9:
    case 10:
    case 11:
        console.log("Primavera")
    default:
        console.log("Mês incorreto")
}