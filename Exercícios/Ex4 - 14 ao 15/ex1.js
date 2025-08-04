// 1. Maior ou Menor de Idade
// Peça ao usuário sua idade e use um if else para exibir "Maior de idade" se for 18 anos ou mais, e "Menor de idade" caso contrário.

// IF ELSE

let idade = 23

if (idade >= 18) {
    console.log("Você é maior de idade")
} else {
    console.log("Você é menor de idade")
}

// OPERADOR TERNÁRIO

console.log(idade >= 23 ? "Você é maior de idade" : "Você é menor de idade")


// 2. Verificação de Número Positivo, Negativo ou Zero
// Crie um código que peça um número ao usuário e use if else para exibir:

// "Número positivo" se for maior que zero.
// "Número negativo" se for menor que zero.
// "É zero" se for igual a zero.

let numero = -8

if (numero > 0){
    console.log("Seu número é maior que 0")
} else if (numero < 0) {
    console.log("Seu número é menor que 0")
} else {
    console.log("Seu número é 0")
}


// 3. Par ou Ímpar
// Peça um número ao usuário e use if else para exibir "Par" se for par e "Ímpar" se for ímpar.

let ver = 14

if (ver % 2 == 0) {
    console.log("Seu número é par")
} else {
    console.log("Seu número é ímpar")
}


// 4. Calculadora Simples
// Peça dois números e uma operação (+, -, *, /) ao usuário. Use switch case para realizar a operação escolhida e mostrar o resultado.

let num1 = 10
let num2 = 2
let oper = "+"

switch (oper) {
    case "+":
        var resp = num1 + num2
        console.log("Resposta: " + resp)
        break
    case "-":
        resp = num1 - num2
        console.log(`Resposta: ${resp}`)
        break
    case "*":
        resp = num1 * num2
        console.log("Resposta: " + resp)
        break
    case "/":
        resp = num1 / num2
        console.log("Resposta: " + resp)
        break
    default:
        console.log("O operador está incorreto")
        break
}


// Nota do Aluno
// Peça uma nota ao usuário e use if else para exibir:

// "Aprovado" se for 7 ou mais.
// "Recuperação" se for entre 5 e 6.9.
// "Reprovado" se for menor que 5.

let nota = 3

if (nota >= 7) {
    console.log("Aprovado")
} else if (nota < 7 && nota >= 5) {
    console.log("Recuperação")
} else {
    console.log("Reprovado")
}


// 6. Dia da Semana
// Peça ao usuário um número de 1 a 7 e use switch case para exibir o nome do dia correspondente (1 = Domingo, 2 = Segunda, ..., 7 = Sábado).

let semana = 6

switch (semana) {
    case 1:
        console.log("Domingo")
        break
    case 2:
        console.log("Segunda")
        break
    case 3:
        console.log("Terça")
        break
    case 4:
        console.log("Quarta")
        break
    case 5:
        console.log("Quinta")
        break
    case 6:
        console.log("Sexta")
        break
    case 7:
        console.log("Sábado")
        break
    default:
        console.log("Dia da semana informado incorretamente")
        break
}


// 7. Verificação de Login
// Crie um código que peça um nome de usuário e uma senha ao usuário.

// Se o usuário for "admin" e a senha for "1234", exiba "Login bem-sucedido".
// Caso contrário, exiba "Usuário ou senha incorretos".

let usuario = "admin"
let senha = "1234"

if (usuario === "admin" && senha === "1234") {
    console.log("Login bem-sucedido")
} else {
    console.log("Usuário ou senha incorretos")
}


// 8. Tradutor Simples
// Peça ao usuário uma palavra entre "hello", "bye" ou "thanks" e use switch case para exibir a tradução em português:

// "hello" → "Olá"
// "bye" → "Tchau"
// "thanks" → "Obrigado"
// Se a palavra não for reconhecida, exiba "Palavra não encontrada".


let eng = "hello"

switch (eng) {
    case "hello":
        console.log("Olá")
        break
    case "bye":
        console.log("Tchau")
        break
    case "thanks":
        console.log("Obrigado")
        break
    default:
        console.log("Palavra não encontrada")
        break
}


// 9. Nível de Experiência
// Peça ao usuário sua quantidade de anos de experiência em programação e exiba:

// "Iniciante" se for de 0 a 1 ano.
// "Intermediário" se for de 2 a 4 anos.
// "Avançado" se for de 5 a 9 anos.
// "Mestre" se for 10 anos ou mais.


let exp = -2

if (exp >= 0 && exp <= 1) {
    console.log("Iniciante")
} else if (exp >= 2 && exp <= 4) {
    console.log("Intermediário")
} else if (exp >= 5 && exp <= 9) {
    console.log("Avançado")
} else if (exp >= 10) {
    console.log("Mestre")
} else {
    console.log("Incorreto")
}


/*
    10.  Exercício: Sistema de Cadastro de Usuário
Crie um sistema que peça ao usuário seu nome, idade e profissão.

Se a idade for menor que 18, exiba: "Cadastro negado: idade mínima é 18 anos."
Se for 18 ou mais, continue e peça para escolher um nível de experiência digitando um número:
1 - Iniciante
2 - Intermediário
3 - Avançado
4 - Mestre
Use switch case para exibir uma mensagem de acordo com o nível escolhido.
No final, exiba um resumo dos dados cadastrados usando template strings (Olá, Nome! Você tem X anos e trabalha como Y).
*/

let name = "Jhon"
let years = 23
let prof = "Programador"

if (years < 18) {
    console.log("Cadastro negado: idade mínima é 18 anos.")
} else {
    let nivel = 2     // Number(prompt("Escolha seu nível de experiência: 1 - Iniciante \ 2 - Intermediário \ 3 - Avançado \ 4 - Mestre"))

    switch (nivel) {
        case 1:
            console.log("Você está começando sua jornada! Boa sorte!")
            var expe = "Iniciante"
            break
        case 2:
            console.log("Bom progresso! Continue praticando!")
            var expe = "Intermediário"
            break
        case 3:
            console.log("Ótimo! Você já tem bastante conhecimento!")
            var expe = "Avançado"
            break
        case 4:
            console.log("Incrível! Você é um mestre na área!")
            var expe = "Mestre"
            break
        default:
            console.log("Opção inválida. Tente novamente.")
            break
    }
    console.log(nivel <= 4 && nivel >= 1 ? "Olá, " + name + "! Você tem " + years + " anos e trabalha como " + prof + ". Sua experiência é " + expe + "." : "")
}