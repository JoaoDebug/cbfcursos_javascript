/*
    - Podemos colocar funções dentro de outras funções
    - Os valores de uma função, passarão para outra função quando eu chamar no console
    - É uma função que serve para chamar outra função
*/



const a = (you) => {
    const b = (and) => {
        let or = and
        return or
    }
    return b(you)
}
console.log("uau")

//

const soma = (...valores) => {
    const somar = (val) => {
        let res = 0
        for (v of val) {
            res += v
        }
        return res
    }
    return somar(valores)
}
console.log(soma(10,2,4))

//

const somos = (val) => {
    let res = 0
    for (v of val) {
        res += v
    }
    return res
}

const somo = (...valores) => {
    return somos(valores)
}
console.log(somo(8,2,4))
let array = [10,20,30]
console.log(somo(...array))

//

const h = (n1,n2) => {
    const j = (valo) => {
        return n1 + n2
    }
    return j(n1,n2)
}
console.log(h(2,4))