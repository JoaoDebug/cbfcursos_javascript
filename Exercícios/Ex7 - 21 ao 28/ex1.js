/*
1) Manipulação de Variáveis e Operadores
Crie uma variável x com o valor 10 e outra y com o valor "5".
📌 Escreva expressões que retornem os seguintes resultados:

- Soma de x e y como número
- Concatenação de x e y como string
- Subtração de x e y
- Multiplicação de x e y
- x elevado à potência de y
*/

let x = 10
let y = "5"

function* opera() {
    let z = Number(y)
    yield x + z
    yield x + y
    yield x - y
    yield x * y
    yield x**y
}
let result = opera()
console.log(result.next().value)
console.log(result.next().value)
console.log(result.next().value)
console.log(result.next().value)
console.log(result.next().value)



/*
2) Condicionais (IF/ELSE e Switch)
Crie uma função verificarIdade(idade) que recebe a idade como parâmetro e retorna:

"Menor de idade" se for menor que 18
"Maior de idade" se for maior ou igual a 18
"Idade inválida" se for menor que 0
Use if else para resolver.
📌 Depois, crie uma função avaliarNota(nota) que recebe uma nota de 0 a 10 e retorna:

"Aprovado" se a nota for maior ou igual a 7
"Recuperação" se estiver entre 5 e 6
"Reprovado" se for menor que 5
Use switch case para resolver.
*/

const verificarIdade = (idade) => {
    if (idade >= 18) {
        return "Maior de idade"
    } else if (idade > 0){
        return "Menor de idade"
    } else {
        return "Idade inválida"
    }
}
console.log(verificarIdade(23))


const avaliarNota = (nota) => {
    switch(true){
        case nota >= 7:
            return "Aprovado"
        case nota >= 5:
            return "Recuperação"
        case nota < 5:
            return "Reprovado"
        default:
            return "ERRO"
    }
}
console.log(avaliarNota(9))



/*
3) Loop FOR e Arrays
Dado um array let numeros = [2, 4, 6, 8, 10];, escreva um loop for que:

- Some todos os números do array
- Multiplique todos os números por 2 e armazene em um novo array dobrados
- Encontre o maior número no array sem usar Math.max()
*/

let numeros = [2, 4, 6, 8, 10]
let somaa = 0
for (i = 0; i < numeros.length; i++) {
    somaa += numeros[i]
}
console.log(somaa)



let dobrados = []
for(v of numeros) {
    dobrados.push(v * 2)
}
console.log(dobrados)



let maior = numeros[0];
for (i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}
console.log(maior); // 10



/*
4) Funções e Arrow Functions
Crie uma função calcularAreaRetangulo(base, altura) que retorna a área de um retângulo.
📌 Depois, transforme essa função em uma Arrow Function.
*/

function area(altura, base) {
    let area = altura * base
    return "A área do retângulo é: " + area
}
console.log(area(10,4))

// Arrow function

const area2 = (altura2, base2) => {
    let area2 = altura2 * base2
    return `A área do retângulo é ${area2}`
}
console.log(area2(12,6))



/*
5) Loops WHILE, DO WHILE e FOR
Crie um código que peça para o usuário digitar uma senha (usando prompt()).

Se a senha for "1234", exiba "Acesso permitido".
Caso contrário, peça para tentar novamente até acertar.
*/

// HTML 5



/*
6) Operador Spread e REST
📌 Crie uma função somaNumeros(...numeros) que recebe quantos números quiser e retorna a soma deles.
*/

const somaNumeros = (...numeros) => {
    let soma = 0
    for (i of numeros) {
        soma += i
    }
    return `A soma é ${soma}.`
}
let array = [1,6,7,2,3]
console.log(somaNumeros(...array))

// reduce

console.log(array.reduce((total, nume) => total + nume, 0))



/*
7) Função Geradora
Crie uma função geradora chamada contador() que gere números de 1 a 5.
Use yield para pausar a função a cada número.
*/

function* gerador() {
    yield 1
    yield 2
    yield 3
    yield 4
    yield 5
}
let itc = gerador()
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)