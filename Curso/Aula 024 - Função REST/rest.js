/*
    - REST serve para que possamos colocar vários valores dentro deuma função, um ARRAY por exemplo.
    - Se usa "..." antes da variável.
*/

function soma(...valores) {
    return valores.length       // length é a quantidade
}
console.log(soma(15,8,3,10))    // 4

//

let rest = 0

function soma2(...valores2) {
    for (i = 0; i < valores2.length; i++) {
        rest += valores2[i]
    }
    return rest
}
console.log(soma2(2,4,8,10))

//

let rest2 = 0

function soma3(...valores3) {
    for (v of valores3) {
        rest2 += v
    }
    return rest2
}
console.log(soma3(5,8))

//

let rest3 = 0

function soma4(...valores4) {
    for (c in valores4) {
        rest3 += valores4[c]
    }
    return rest3
}
console.log(soma4(6,7,1))