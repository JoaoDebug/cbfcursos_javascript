/*
    - Arrow function é a nova função do ECMA, serve para deixar mais resumido
    - const a = ()=>{return }
    - Para funções com apenas um valor e uma situação simples, não precisa usar return, nem () e {}
    - const a = n => n+10
*/

const a = (v1,v2,v3) => {
    let resp = (v1 + v2) / v3
    return resp
}
console.log(a(4,6,2))

//

const b = n => n + 6
console.log(b(2))

//

const c = h => "Nome: " + h
console.log(c("João"))