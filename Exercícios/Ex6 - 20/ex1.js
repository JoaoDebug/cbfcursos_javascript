// CALCULAR MÉDIA DE UM ARRAY

// FOR

let array = [6,4,8,2,1,2,4,3]
let quantidade = array.length
let soma = 0

for (i = 0; i < quantidade; i++) {
    soma = array[i] + soma
}
let resultado = soma / quantidade

console.log(resultado)


// FOR IN

let array2 = [5,7,1,3]
let j = 0
let soma2 = 0
let quantidade2 = 0

for (j in array2) {
    quantidade2 = j
    soma2 += array2[j]
}
quantidade2++

let resultado2 = soma2 / quantidade2

console.log(resultado2)


// FOR OF

let array3 = [8,6,4,7,2,1]
let h = 0
let soma3 = 0
let k = 0

for (h of array3) {
    soma3 += h
    k++
}
let resultado3 = soma3 / k

console.log(resultado3)


// WHILE

let array4 = [5,6,4,2,0,3]
let quantidade4 = array4.length
let l = 0
let soma4 = 0


while (l < quantidade4) {
        soma4 += array4[l]
        l++
}
let resultado4 = soma4 / l

console.log(resultado4)


// DO WHILE

let array5 = [9,2,4,5]
let m = 0
let soma5 = 0

do {
    soma5 += array5[m]
    m++
} while(m < array5.length) {
    let resultado5 = soma5 / m
    console.log(resultado5)
}


// FUNÇÃO

let array6 = [5, 6, 4, 2, 0, 3];

function calcularMedia(arr, soma = 0, index = 0) {
    if (index === arr.length) {
        return soma / arr.length;
    }
    return calcularMedia(arr, soma + arr[index], index + 1);
}

console.log("Média:", calcularMedia(array6));



/*
📌 Exercício 1 - Função com Retorno Simples
Crie uma função chamada soma que recebe dois números como parâmetros e retorna a soma deles. Depois, chame a função e mostre o resultado no console.
*/

function somab(p1,p2) {
    return p1 + p2
}
console.log(somab(6,4))



/*
📌 Exercício 2 - Função de Multiplicação
Crie uma função chamada multiplicar que recebe dois números e retorna o produto deles. Teste a função com diferentes valores.
*/

function multi(p3,p4) {
    return p3 * p4
}
console.log(multi(4,6))



/*
📌 Exercício 3 - Parâmetro Opcional
Crie uma função chamada saudacao que recebe um nome como parâmetro e retorna "Olá, [nome]!".
Caso nenhum nome seja passado, retorne "Olá, visitante!".
*/

function saudacao(nome) {
    if (nome) {
        return "Olá, " + nome + "!"
    } else {
        return "Olá, visitante!"
    }
}
console.log(saudacao())

//

function saudacao2(nome2 = "visitante") {
    return `Olá, ${nome2}!`
}
console.log(saudacao2("Uau"))



/*
📌 Exercício 4 - Função com Condição (return)
Crie uma função chamada ehPar que recebe um número como parâmetro e retorna true se for par e false se for ímpar.
*/

function ehPar (m1) {
    if (m1 % 2 == 0) {
        return "True"
    } else {
        return "False"
    }
}
console.log(ehPar(16))

//

function ehPar2(numero) {
    return numero % 2 == 0
}
console.log(ehPar2(7))



/*
📌 Exercício 5 - Maior Número
Crie uma função chamada maiorNumero que recebe três números como parâmetros e retorna o maior deles.
*/

function maior(l1,l2,l3) {
    if (l1 >= l2 && l1 >= l3) {
        return l1
    } else if (l2 >= l1 && l2 >= l3) {
        return l2
    } else if (l3 >= l1 && l3 >= l2) {
        return l3
    } else {
        return "ERRO"
    }
}
console.log(maior(10,9,9))

//

function maiorNumero(a, b, c) {
    return Math.max(a, b, c);
}
console.log(`O maior número é: ${maiorNumero(3, 8, 9)}`)



/*
📌 Exercício 6 - Média de Notas
Crie uma função calcularMedia que recebe três notas como parâmetros, calcula a média e retorna se o aluno foi "Aprovado" (média >= 7) ou "Reprovado" (média < 7).
*/

function media(o1, o2, o3) {
    let nota = (o1 + o2 + o3) / 3
    return nota >= 7 ? "Aprovado" : "Reprovado"
}

console.log(media(5,6,10))



/*
📌 Exercício 7 - Fatorial com Função Recursiva
Enunciado: Crie uma função fatorial que retorna o fatorial de n.
*/

function fatorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * fatorial(n - 1);
}

console.log(fatorial(5)); // 120



/*
📌 Exercício 8 - Contar Vogais
Crie uma função chamada contarVogais que recebe uma string e retorna quantas vogais (a, e, i, o, u) existem nela.
*/


function contarVogais(texto) {
    let vogais = "aeiouAEIOU";
    let contador = 0;
    
    for (let letra of texto) {
        if (vogais.includes(letra)) {
            contador++;
        }
    }
    
    return contador;
}
console.log(contarVogais("banana")); // 3