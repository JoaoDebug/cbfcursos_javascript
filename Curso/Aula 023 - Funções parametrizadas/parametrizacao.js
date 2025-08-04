/*
    - () serve para colocar parâmetros nas funções
*/


function soma(a){ 
    console.log(a)
}
soma("Bacana")
soma("Legal")
soma(54)

//

function teste(n1,n2) {
    console.log(n1 + n2)
}
teste(2,4)
teste(8,6)

//

function show(n4,n5) {
    let h = n4 * n5
    return h
}
console.log(show(5,4))

//

function hoje(k = 2,ph = 4) {
    let q = ph - k
    console.log(q)
}
hoje()
hoje(6)

//

function fresto(x,y) {
    return x % y
}
let resto = fresto(10,3)
console.log(resto)

//

let haha = 5

function uau(m1=haha,m2=haha) {
    return m1 >= m2
}
console.log(uau(2))

//

let valor = 0
console.log(valor)

function uai(n10) {
    valor += n10
}
console.log(valor)

uai(20)
console.log(valor)