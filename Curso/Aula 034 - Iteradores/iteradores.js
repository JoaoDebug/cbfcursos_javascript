/*
    - Iteradores em JavaScript são objetos que permitem percorrer elementos de uma estrutura de dados (como arrays, strings e maps) um por um. Eles usam o método .next() para acessar o próximo valor.
    - "array[Symbol.iterator]()" Para informar que será um iterador
    - "iterador.next()" Para puxar o próximo iterador
    - "iterador.next().value" Para puxar o próximo
*/

const array = [5,9,2,4]
const i_array = array[Symbol.iterator]()

console.log(i_array)
console.log(i_array.next())
console.log(i_array.next())
console.log(i_array.next().value)
console.log(i_array.next().value)
console.log(i_array.next())
console.log(i_array.next().value)


const string = "João"
const i_string = string[Symbol.iterator]()

console.log(i_string.next())
console.log(i_string.next())
console.log(i_string.next().value)
console.log(i_string.next().value)
console.log(i_string.next())
console.log(i_string.next().value)

//

let name = "Guilherme"
let i_name = name[Symbol.iterator]()
let aname = []

for (i = 0; i < name.length; i++) {
    aname.push(i_name.next().value)
}
console.log(aname)








let texto = ""





for (t = 0; t < aname.length; t++) {
    texto += aname[t]
}
console.log(texto)