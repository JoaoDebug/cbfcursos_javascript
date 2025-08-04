/*
    - "..." para utilizar Spread
    - Spread no ARRAY, serve para juntar os dois em um
    - Spread no OBJECT, serve para comparar os dados, mantem o último que ja existe, e adiciona o que falta
    - Isto serve para caso eu queira fazer algo com os elementos, por exemplo na função
    - Também podemos utilizar em um HTML, para pegar as tags e separar dentro de um array
*/

// ARRAY

let ar1 = [1,2,3,4,5,11,11]
let ar2 = [6,7,8,9,10,11,11]
let ar3 = [ar1,ar2]         // Mantem os dois arrays separados
let ar4 = [...ar1,...ar2]   // Junta os dois Arrays

console.log(ar1)
console.log(ar2)
console.log(ar3)            // Junta os dois Arrays mas mantem separados
console.log(ar4)            // Vai me mostrar os dois arrays juntos


// OBJECT

let ob1 = {nome: "João",altura: 1.80,nascimento: 2001,cor: "branco"}
let ob2 = {nome: "Samanuske",altura: 1.80, nascimento: 1536}
let ob3 = {ob1,ob2}
let ob4 = {...ob1,...ob2}

console.log(ob1)
console.log(ob2)
console.log(ob3)    // Mostra os dois objetos, indicando qual é qual pelo nome da variável
console.log(ob4)    // Mostra separadamente as informações dentro do objeto, mas ele compara se ja existe e mostra sempre o último, e adiciona o que não tem.


// FUNÇÃO

const soma=(v1,v2,v3)=>{
    return v1+v2+v3
}
console.log(soma(1,5,4))        // Vai me mostrar normal


const some=(v4,v5,v6)=>{
    return v4+v5+v6
}
let valores = [1,5,4]
console.log(some(valores))      // Vai retornar undefined, pois isto é um objeto
console.log(some(...valores))   // Iá me retornar certo, pois eu destrinchei o array


//  HTML

let legal = document.getElementsByTagName("p")          // Vai pegar tudo que tem dentro da tag P
console.log(legal)                                      // Vai me mostrar um objeto

let legal2 = [...document.getElementsByTagName("p")]    // Vai pegar tudo que tem dentro da tag P, destrinchado dentro de um array
console.log(legal2)                                     // Vai me mostrar um Array, mas separando os P

let legal3 = legal2[1]                                  // Estou pegando o 2° item do Array
console.log(legal3)                                     // Irá me mostrar 2025