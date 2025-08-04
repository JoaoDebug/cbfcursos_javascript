// 1. Usando typeof
// Qual será a saída do código abaixo?

console.log(typeof 42);             // Number
console.log(typeof "Hello");        // String
console.log(typeof true);           // Boolean
console.log(typeof undefined);      // Undefined
console.log(typeof null);           // Object
console.log(typeof []);             // Object
console.log(typeof {});             // Object
console.log(typeof function() {});  // function


// 2. Verificando Tipos Dinamicamente
// Crie um código que peça ao usuário um valor e exiba "Número" se for um número, "Texto" se for uma string e "Outro tipo" caso contrário.

let valor = 8 * 2 == 4       // prompt("Digite algo:")

// IF ELSE

if (typeof(valor) === "number") {
    console.log("Este é um número")
} else if (typeof(valor) === "string") {
    console.log("Este é um texto")
} else {
    console.log("Outro tipo")
}

// OPERADOR TERNÁRIO

console.log(typeof(valor) === "number" ? "Este é um número" : typeof(valor) === "string" ? "Este é um texto" : "Outro tipo")


// 3. Mistura de Tipos
// Qual será a saída do console?

console.log(typeof (5 + "5"));      // String
console.log(typeof (5 - "5"));      // Number
console.log(typeof (true + 10));    // Number   true = 1, 1 + 10 = 11
console.log(typeof ([] + {}));      // String  Está concatenando


// 4. Copiando Arrays com Spread (...)
// Complete o código abaixo para que copia seja uma cópia exata de original, mas sem modificar o array original.

let original = [1, 2, 3, 4, 5];

let copia = [...original]

copia.push(6);         // Ele coloca o valor dentro do parênteses no final do array
console.log(original); // Deve continuar [1, 2, 3, 4, 5]
console.log(copia);    // Deve ser [1, 2, 3, 4, 5, 6]


// 5. Juntando Arrays com Spread (...)
// Complete o código abaixo para juntar arr1 e arr2 em um só array chamado juntos.

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let juntos = [...arr1,...arr2]

console.log(juntos); // Deve exibir [1, 2, 3, 4, 5, 6]


// 6. Usando Spread em Objetos
// Dado o objeto abaixo, crie um novo objeto chamado pessoa2 copiando pessoa, mas alterando a idade para 30 anos.

let pessoa = { nome: "Carlos", idade: 25, cidade: "São Paulo" };

let pessoa2 = {...pessoa, idade: 30}

console.log(pessoa2); // Deve exibir { nome: "Carlos", idade: 30, cidade: "São Paulo" }


// 7. Extraindo o Primeiro e o Último Elemento de um Array
// Usando spread, extraia o primeiro elemento de numeros em uma variável chamada primeiro e o resto do array em resto.

let numeros = [10, 20, 30, 40, 50];

let [primeiro, ...resto] = numeros      // primeiro, é para pegar o primeiro elemento do array e colocar nesta variável, depos usando spread, é para continuar o array.

console.log(primeiro); // Deve exibir 10
console.log(resto);    // Deve exibir [20, 30, 40, 50]

// EXEMPLO

let arr = [15,16,17,18,19,20]
console.log(arr)

let [ui,ab,...abc] = arr
console.log(ui)     // 15
console.log(ab)     // 16
console.log(abc)    // [17,18,19,20]


// 8. Passando Elementos Separados para uma Função
// Usando spread, passe os elementos do array valores como argumentos individuais para a função soma().

function soma(a, b, c) {
    return a + b + c;
}

let valores = [3, 4, 5];

let resultado = soma(...valores)

console.log(resultado); // Deve exibir 12


// 9. Mesclando Objetos com Spread
// Dado os objetos dados1 e dados2, mescle-os em um único objeto dadosCompletos.

let dados1 = { nome: "João", idade: 28 };
let dados2 = { cidade: "Rio de Janeiro", profissão: "Engenheiro" };

let dadosCompletos = {...dados1,...dados2}

console.log(dadosCompletos); 
// Deve exibir { nome: "João", idade: 28, cidade: "Rio de Janeiro", profissão: "Engenheiro" }


// 10. Verificando o Tipo de uma Função
// Complete o código para verificar se teste é uma função.

function teste() {
    return "Olá!";
}

let ehFuncao = typeof(teste) === "function"

console.log(ehFuncao); // Deve exibir true