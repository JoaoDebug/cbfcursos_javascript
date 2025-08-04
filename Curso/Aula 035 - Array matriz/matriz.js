/*
    - Array Matriz serve para colocar array dentro de array
    - "array = ["João", "Bia", array2]"
    - "array[2][3]" serve para acessar a matriz
*/

// Array vetor

let arrayv = ["João", 23, "Trevas", 666]

console.log(arrayv)

// Array matriz

let arraym = ["Passat", 2006, ["Virabrequim", "Pistão", 2.0]]
let arraym2 = ["Rodas", "Pneu", arraym]

console.log(arraym)
console.log(arraym2)
console.log(arraym2[2][2])
console.log(typeof(arraym[1]))
console.log(typeof(arraym[2]))
console.log(typeof(arraym2[2]))
console.log(typeof(arraym[6]))

//

let teste1 = ["bacana", "legal",["you", "tube"]]
let teste2 = ["Passat", "Variant", "FSI", 2006, [2.0, teste1,"Bobinas", "Injeção"]]
let teste3 = ["Carro", "Nave", teste2, "Elegância"]
let p = 0

for (i = 0; i < teste2.length; i++) {
    var teste4 = typeof(teste2[i]) == "object" ? teste2[i] : "Este array não tem matriz"
    if (typeof(teste4) == "object") {
        while (p < teste4.length) {
            var teste5 = typeof(teste4[p]) == "object" ? teste4[p] : p++
            if (teste5 == teste4[p]) {
                teste4 = teste5
                p = 0
            }
        } break
    }
}
console.log(teste4)