//      Array ou vetor
/*
    - Serve para armazenar vários valores, incluindo string, number ou booleand
    - "array.length" serve para mostrar a quantidade
    - "array.push" serve para colocar números
    - "Math.max(...array)" serve para ver o maior número
    - "array.reduce(..., 0)" serve para somar todos os números
    - "array.map((el,i) => {})" serve para pegar o conteúdo e a posição
    - "texto.trim()" serve para remover espaços entre a string
    - "array.filter(function)" serve para filtrar algo no array
    - "array.splice(posição, quantidade)" serve para remover o elemento do array na posição
    - "array.splice(posição)" remove todos depois dessa posição
    - "Math.floor()" Arredonda o número para baixo
    - "Math.round()" Arredonda para o próximo
    - "Math.ceil()" Arredonda para cima
    - "array.filter((el,i) => {})" Retorna só o número ou undefined
    - "array.every((el,i) => {return el < 18})" Retorna se é falso ou verdadeiro, ele percorre todo o array
*/

let teste = [45,17,23,"João", true]
console.log(teste) // Irá me mostrar todo o Array


//Reduce


let aoba = [5,6,7,3]

let soma = aoba.reduce((total, num) => total + num, 0)  // TOTAL é onde a soma fica guardada     NUM é o número dentro do array     0 é o valor inicial de TOTAL
console.log(soma)