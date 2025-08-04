/*
    - Json é um formato de arquivo para APIs
    - Ele converto nosso Object para texto
*/

const pedido = {
    number: 873,
    name: "Pato Donald",
    products: {
        prd1: "Maçã",
        prd2: "Pêra",
        prd3: "Banana"
    },
    price: 17.90
}

console.log(pedido)
console.log(pedido.products)
console.log(pedido.products.prd2)

const j_pedido = JSON.stringify(pedido) // Converte object em string
console.log(j_pedido)
console.log(typeof(j_pedido))

const o_pedido = JSON.parse(j_pedido) // Converte string em object
console.log(o_pedido)
console.log(typeof(o_pedido))