/*
    - MAP serve para armazenar dados com senhas
    - Armazena pares chave-valor.
    - As chaves podem ser de qualquer tipo (números, strings, objetos, funções, etc.).
    - Mantém a ordem de inserção das chaves.
    - Permite valores duplicados, mas as chaves são únicas.
    - let mapa = new Map()
*/


// Criando um novo Map
let mapa = new Map()

// Adicionando elementos ao Map
mapa.set(10, "Goku") // Adiciona a chave 10 com o valor "Goku"
mapa.set("nome", "Vegeta") // Adiciona a chave "nome" com o valor "Vegeta"

// Acessando elementos
console.log(mapa.get(10)) // Retorna "Goku"
console.log(mapa.has(10)) // Retorna true se a chave existir
console.log(mapa.has(20)) // Retorna false se a chave não existir

// Removendo elementos
mapa.delete(10) // Remove a chave 10 do Map
console.log(mapa.has(10)) // Agora retorna false

// Removendo todos os elementos
//teste.clear() // Limpa o Map
console.log(mapa.size) // Retorna 0, pois está vazio

// Propriedades e Iteração
console.log(mapa.size) // Retorna a quantidade de elementos no Map

// Obtendo todas as chaves
let chaves = mapa.keys()
console.log([...chaves]) // Exibe as chaves em formato de array

// Obtendo todos os valores
let valores = mapa.values()
console.log([...valores]) // Exibe os valores em formato de array

// Obtendo todas as entradas (pares chave-valor)
let entradas = mapa.entries()
console.log([...entradas]) // Exibe as entradas em formato de array

// Iterando sobre os elementos do Map
mapa.forEach((valor, chave) => {
    console.log(`Chave: ${chave}, Valor: ${valor}`)
})

//

let segredos = new Map()

segredos.set(23, "João")
segredos.set(2006, "Passat")

console.log(segredos)
console.log(segredos.get(23))
console.log(segredos.get(5))

let chavess = segredos.keys()
console.log(...chavess)

segredos.forEach((valor, chave) => {
    console.log(`Chave: ${chave}, Valor: ${valor}`)
})

let key = 23
console.log(segredos.get(key))

let guardar = new Map()
guardar.set(87, "bacana")
console.log(guardar)