/*
    - Serve para filtrar apenas 1 elemento dentro do aray, junto com seu índice
    - Ele só retorna o número ou undefined
    - array.find(function)
*/

const array = [5,6,48,20,33,159]

let number = array.find(
    (el,i) => {
        if (el == 48){
            return el
        }
    }
)
console.log(number)

let v = number == undefined ? "Não existe este número" : "O número é " + number

console.log(v)