/*
    - Armazena valores únicos (sem pares chave-valor).
    - Não permite valores duplicados.
    - Mantém a ordem de inserção.
    - Pode armazenar qualquer tipo de valor (números, strings, objetos, etc.).
    - let conjunto = new Set()
*/

/* Criando um Set */
let conjunto = new Set([1, 2, 3, 4, 5]); 

/* .add(valor) => Adiciona um valor ao Set */
conjunto.add(6); // Set {1, 2, 3, 4, 5, 6}

/* .delete(valor) => Remove um valor do Set */
conjunto.delete(3); // Remove o número 3

/* .has(valor) => Verifica se o valor existe no Set (retorna true ou false) */
console.log(conjunto.has(2)); // true
console.log(conjunto.has(10)); // false

/* .size => Retorna o número de elementos do Set */
console.log(conjunto.size); // 5 (pois removemos o 3)

/* .clear() => Remove todos os elementos do Set */
conjunto.clear(); // Agora o Set está vazio

/* Criando um novo Set para os exemplos abaixo */
let numeros = new Set([10, 20, 30, 40, 50]);

/* .values() => Retorna um iterador com os valores do Set */
console.log(numeros.values()); // SetIterator {10, 20, 30, 40, 50}

/* .keys() => Funciona igual a .values(), pois Set não tem chaves */
console.log(numeros.keys()); // SetIterator {10, 20, 30, 40, 50}

/* .entries() => Retorna um iterador com [valor, valor] (não chave-valor, pois Set não tem chaves) */
console.log(numeros.entries()); // SetIterator { [10, 10], [20, 20], [30, 30] ... }

/* .forEach(callback) => Executa uma função para cada valor do Set */
numeros.forEach(valor => console.log(valor)); // Exibe cada número

/* Convertendo Set para Array */
let arrayDeNumeros = [...numeros]; 
console.log(arrayDeNumeros); // [10, 20, 30, 40, 50]