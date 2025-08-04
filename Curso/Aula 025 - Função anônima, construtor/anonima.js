/*
    - Função anônima serve para você chamar ativar a função somente quando eu chamar uma variável.
    - Você salva ela dentro de uma variável e não precisa de nome.
    - const soma = function(){}
    - A função contrutor, serve para você resolver coisas simples.
    - Sempre use "new" antes e "F" maiúsculo.
    - const simples = new Function ("v1","v2","return v1 + v2")
    - Para chamar ambas as funções, chame pelo nome da variável + os valores.
    - console.log(soma(2,4))
*/

// ANÔNIMA

const soma = function(v1,v2){
        return v1 + v2
}
console.log(soma(1,3))
let resp = soma(2,5)    // Salvei em outra variável
console.log(resp)

// ANÔNIMA CONSTRUTOR

const legal = new Function("l1","l2","return l1 * l2")
console.log(legal(4,8))

