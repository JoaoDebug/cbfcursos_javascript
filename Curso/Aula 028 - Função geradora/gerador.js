/*
    - Função geradora serve para retornar vários valores
    - O valor atualiza sempre que eu chamar ela
    - Use yield para retornar os valores
    - function* cores(){yield}
    - Para chamar, basta salvar em uma variável: let itp = cores()
    - console.log(itp.next().value)
*/


function* cores() {
    yield "Vermelho"
    yield "Azul"
    yield "Verde"
}

let itc = cores()
console.log(itc.next())
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)

//

function* perguntas() {
    const name = yield "Qual seu nome?"
    const years = yield `Qual sua idade?`
    return "Seu nome é " + name + ` e sua idade é ${years}.`
}

const itp = perguntas()
console.log(itp.next().value)
console.log(itp.next("João").value)
console.log(itp.next(`23`).value)

//

function* contador() {
    let i = 0
    while(true){
        yield ++i
    }
}
const itb = contador()
console.log(itb.next().value)
console.log(itb.next().value)
console.log(itb.next().value)

//

function* contador2() {
    let j = 0
    while(true){
        yield ++j
    }
}
const itq = contador2()
for (p = 0; p < 10; p++) {
    console.log(itq.next().value)
}

//

function* contador3() {
    let k = 0
    while(true){
        yield k++
        if (k > 12){
            break
        }
    }
}
const itr = contador3()
for (o of itr) {
    console.log(o)
}