/*
    - Tem como colocar várias funções dentro de um array
*/

const functions = [
    (val) => {
        let resp = 0
        for (v of val) {
            resp += v
        }
        return resp
    },
    function (val){
        let resp = val[0]
        for (i = 1; i < val.length; i++) {
            resp -= val[i]
        }
        return resp
    },
    (val) => {
        console.log("Olá " + val)
    },
    function* cores() {
        yield "Azul"
        yield "Vermelho"
        yield "Verde"
    }
]

let itd = functions[3]()

console.log(functions[0]([2,4,2]))

console.log(functions[1]([5,4]))

console.log(itd.next().value)
console.log(itd.next().value)

functions[2]("João")

console.log(functions)