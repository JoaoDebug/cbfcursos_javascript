// "use strict"

/*      Console.log
1️⃣ Exercício 1 – Crie um programa que imprima no console:
*/

console.log("Hello world")

/*
2️⃣ Exercício 2 – Declare duas variáveis nome e idade e use console.log() para imprimir a seguinte frase:
    Meu nome é [nome] e eu tenho [idade] anos.
*/

const name = "João"
const years = 23

console.log("Meu nome é " + name + " e eu tenho " + years + " anos.")

/*
3️⃣ Exercício 3 – Crie um array de 5 cores e use console.log() para exibir cada cor individualmente.
*/

const cores = ["Branco", "Azul", "Amarelo", "Vermelho", "Preto"]

for (i of cores) {
    console.log(i)
}


/*      Use Strict
4️⃣ Exercício 1 – Ative o "use strict" e tente usar uma variável sem declará-la antes. O que acontece?
*/

data = 2025
console.log(data)   // ReferenceError

/*
5️⃣ Exercício 2 – Ative "use strict" e tente declarar duas variáveis com o mesmo nome dentro do mesmo escopo. O que acontece?
*/
{
    let tyu = 55
    // let tyu = 88   SyntaxError
    console.log(tyu)
}

/*
6️⃣ Exercício 3 – Ative "use strict" e tente modificar uma propriedade de um objeto imutável (Object.freeze()).
*/

const carros = Object.freeze({ marca: "Volkswagen"})
carros.marca = "Honda"  // Com "use strict", da TypeError
console.log(carros)


/*      Declaração de variável
7️⃣ Exercício 1 – Declare uma variável com var dentro de um bloco {} e tente acessá-la fora do bloco.
*/
{
    var ouia = "legal"
}
console.log(ouia)   // Funciona

/*
8️⃣ Exercício 2 – Declare uma variável com let dentro de um bloco {} e tente acessá-la fora do bloco.
*/
{
    let sdf = "iae"
}
// console.log(sdf)     ReferenceError

/*
9️⃣ Exercício 3 – Declare uma variável const dentro de uma função e tente modificá-la. O que acontece?
*/

function oia() {
    const PI = 3.14
    return PI = 3,1415
}
// console.log(oia())   TypeError

/*
🔟 Exercício 4 – Crie um programa que tenta declarar uma variável var duas vezes no mesmo escopo e depois tente o mesmo com let. O que acontece?
*/

function dec () {
    var hgf = 15
    var hgf = 20
    return hgf
}
console.log(dec())

function duc() {
    let puy = 5
    // let puy = 9      SyntaxError
    return puy
}
console.log(duc())


/*      Aritmética
    1️⃣ Exercício 1 – Crie uma função que recebe dois números e retorna a soma deles.
*/
function some(q1, q2) {
    return q1 + q2
}
console.log(some(4,2))

/*
2️⃣ Exercício 2 – Crie uma função que recebe um número e retorna o dobro dele.
*/

function dub(aw) {
    return aw * 2
}
console.log(dub(4))

/*
3️⃣ Exercício 3 – Crie um programa que recebe dois números e imprime a multiplicação deles somente se o resultado for maior que 10.
*/

function ygf(hg1, hg2) {
    if ((hg1 * hg2) > 10) {
        return hg1 * hg2
    } else {
        return "Não é maior que 10"
    }
}
console.log(ygf(5,2))

/*
4️⃣ Exercício 4 - Crie uma função que divide um número por outro e retorna o resultado.
*/

function dsr(w1,w2) {
    return w1 / w2
}
console.log(dsr(8,4))

/*
5️⃣ Exercício 5 - Crie um programa que divide um número por outro somente se o divisor for maior que zero.
*/

const jyss = (e1, e2) => {
    return e2 > 0 ? e1 / e2 : "O divisor é menor ou igual a zero"
}
console.log(jyss(8,0))

/*
6️⃣ Exercício 6 - Crie uma função que recebe um número e retorna "Par" se ele for par e "Ímpar" se for ímpar.
*/

const sdth = (r1) => {
    return !(r1 % 2 == 0) ? "Ímpar" : "Par"
}
console.log(sdth(7))

/*
7️⃣ Exercício 7 - Crie uma função que recebe dois números e retorna o primeiro elevado à potência do segundo.
*/

const jyfad = (t1, t2) => {
    return t1 ** t2
}
console.log(jyfad(2,3))


/*      Operadores
1️⃣ Crie uma função que recebe dois números e retorna true se o primeiro for maior que o segundo.
*/

const aedt = function (t1, t2) {
    return t1 > t2
}
console.log(aedt(10,8))

/*
2️⃣ Crie uma função que recebe dois números e retorna true se o primeiro for menor que o segundo.
*/

const asd = new Function(
    "y1",
    "y2",
    "return y1 < y2"
)
console.log(asd(8,7))

/*
3️⃣ Crie uma função que recebe dois números e verifica se o primeiro é maior ou igual ao segundo.
4️⃣ Crie uma função que verifica se um número é menor ou igual a outro.
*/

function* lkj() {
    let [u1, u2] = yield
    yield u1 >= u2
    yield u1 <= u2
}
let qa = lkj()
qa.next()

console.log(qa.next([9,8]).value)
console.log(qa.next([7,5]).value)






async function consultaCep(cep) {
    try {
        const endpointCep = await fetch(`https://viacep.com.br/ws/${Number(cep)}/json/`)
        const recebeCep = await endpointCep.json()
        console.log(recebeCep)
    } catch (err) {
        console.log(err)
    }
}
consultaCep(30750050)