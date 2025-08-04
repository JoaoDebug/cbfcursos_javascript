/*
    - MAP se utiliza para pegar o conteúdo do meu array
    - EL é o conteúdo
    - I é a posição
    - array.map((el,i) => {})
*/

let array = [6,7,2,0]

array.map((el,i) => {
    console.log("Valor de " + el + " em posição de " + i)
})

//

const c = array.map((el,i) => {
    return el
})
console.log(c)

//

const d = array.map((el,i) => {
    return "<p>" + el + "</p>"
})
console.log(...d)

let k = 0

while (k < d.length) {
    console.log(d[k])
    k++
}