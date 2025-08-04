/*                  ARRAY
Aqui está uma lista com os principais métodos de array em JavaScript, com uma breve descrição:

📌 Métodos de Arrays em JavaScript
1️⃣ Métodos Básicos
 - array.length → Retorna o número de elementos no array.
 - array.push(elemento) → Adiciona um elemento ao final do array.
 - array.pop() → Remove o último elemento do array.
 - array.shift() → Remove o primeiro elemento do array.
 - array.unshift(elemento) → Adiciona um elemento no início do array.
 - Math.max(...array) serve para ver o maior número.
 - Math.min(...array) serve para ver o menor número.
 
 2️⃣ Métodos de Modificação
 - array.splice(início, quantos, ...itens) → Remove, substitui ou adiciona elementos.
 - array.slice(início, fim) → Retorna uma cópia de parte do array.

 3️⃣ Métodos de Busca
 - array.indexOf(valor) → Retorna a posição do valor (ou -1 se não encontrar).
 - array.lastIndexOf(valor) → Retorna a última posição do valor.
 - array.includes(valor) → Retorna true se o valor existir no array.

 4️⃣ Métodos de Ordenação e Transformação
 - array.reverse() → Inverte a ordem dos elementos.
 - array.sort() → Ordena os elementos como strings (use função para ordenar números).
 - array.join(separador) → Junta os elementos em uma string com um separador.
 - array.concat(outroArray) → Junta dois ou mais arrays em um só.

 5️⃣ Métodos de Iteração
 - array.forEach(função) → Executa uma função para cada elemento.
 - array.map(função) → Retorna um novo array com os elementos transformados.
 - array.filter(função) → Retorna um novo array apenas com os elementos que passaram no teste.
 - array.find(função) → Retorna o primeiro elemento que passa no teste.
 - array.findIndex(função) → Retorna o índice do primeiro elemento que passa no teste.
 - array.every(função) → Retorna true se todos os elementos passarem no teste.
 - array.some(função) → Retorna true se algum elemento passar no teste.

 6️⃣ Métodos de Redução
 - array.reduce(função, valorInicial) → Reduz o array a um único valor.
 - array.reduceRight(função, valorInicial) → Igual ao reduce(), mas da direita para a esquerda.

 7️⃣ Métodos de Preenchimento e Cópia
 - array.fill(valor, início, fim) → Preenche parte do array com um valor.
 - array.copyWithin(alvo, início, fim) → Copia elementos dentro do próprio array.
 - Array.isArray(variavel) → Retorna true se for um array.

 8️⃣ Métodos de Conversão
 - array.toString() → Converte o array em uma string.
 - array.at(índice) → Retorna o elemento no índice especificado (suporta índices negativos).

 9️⃣ Métodos de Arrays Aninhados
 - array.flat() → Achata arrays aninhados em um único nível.
 - array.flatMap(função) → Mapeia e achata o resultado em um único array.


 📌 Exemplos de Métodos de Arrays
1️⃣ Métodos Básicos

let array = [10, 20, 30, 40, 50];


// length - Retorna o tamanho do array
console.log(array.length); // 5


// push - Adiciona um elemento no final
array.push(60);
console.log(array); // [10, 20, 30, 40, 50, 60]


// pop - Remove o último elemento
array.pop();
console.log(array); // [10, 20, 30, 40, 50]


// shift - Remove o primeiro elemento
array.shift();
console.log(array); // [20, 30, 40, 50]


// unshift - Adiciona um elemento no início
array.unshift(10);
console.log(array); // [10, 20, 30, 40, 50]


2️⃣ Métodos de Modificação

let nums = [1, 2, 3, 4, 5];


// splice - Remove ou adiciona elementos
nums.splice(2, 1, 99); // Remove 1 elemento na posição 2 e adiciona 99
console.log(nums); // [1, 2, 99, 4, 5]


// slice - Retorna parte do array (não modifica o original)
let parte = nums.slice(1, 4);
console.log(parte); // [2, 99, 4]


3️⃣ Métodos de Busca

let letras = ["a", "b", "c", "d", "e"];


// indexOf - Posição do elemento
console.log(letras.indexOf("c")); // 2


// lastIndexOf - Última posição do elemento
console.log(letras.lastIndexOf("c")); // 2


// includes - Verifica se existe
console.log(letras.includes("d")); // true


4️⃣ Métodos de Ordenação e Transformação

let numeros = [3, 1, 4, 2, 5];


// reverse - Inverte os elementos
numeros.reverse();
console.log(numeros); // [5, 2, 4, 1, 3]


// sort - Ordena os elementos
numeros.sort((a, b) => a - b);
console.log(numeros); // [1, 2, 3, 4, 5]


// join - Transforma o array em string
console.log(numeros.join("-")); // "1-2-3-4-5"


5️⃣ Métodos de Iteração

let valores = [1, 2, 3, 4, 5];


// forEach - Percorre o array
valores.forEach(num => console.log(num * 2)); // 2, 4, 6, 8, 10


// map - Cria um novo array transformado
let dobrados = valores.map(num => num * 2);
console.log(dobrados); // [2, 4, 6, 8, 10]


// filter - Retorna apenas os que atendem à condição
let maioresQue3 = valores.filter(num => num > 3);
console.log(maioresQue3); // [4, 5]


// find - Retorna o primeiro que atende à condição
let primeiroMaiorQue3 = valores.find(num => num > 3);
console.log(primeiroMaiorQue3); // 4


// findIndex - Retorna o índice do primeiro que atende à condição
console.log(valores.findIndex(num => num > 3)); // 3


6️⃣ Métodos de Redução

let numeros2 = [1, 2, 3, 4, 5];


// reduce - Soma todos os elementos
let soma = numeros2.reduce((total, num) => total + num, 0);
console.log(soma); // 15


7️⃣ Métodos de Preenchimento e Cópia

let lista = [10, 20, 30, 40, 50];


// fill - Preenche o array com um valor
lista.fill(0, 1, 3);
console.log(lista); // [10, 0, 0, 40, 50]


// copyWithin - Copia partes do array dentro dele mesmo
lista.copyWithin(1, 3);
console.log(lista); // [10, 40, 50, 40, 50]


8️⃣ Métodos de Conversão

let numeros3 = [5, 10, 15];


// toString - Converte array em string
console.log(numeros3.toString()); // "5,10,15"


// at - Retorna um elemento pelo índice (aceita índices negativos)
console.log(numeros3.at(-1)); // 15


9️⃣ Métodos de Arrays Aninhados

let matriz = [1, [2, 3], [4, 5]];


// flat - Achata arrays aninhados
console.log(matriz.flat()); // [1, 2, 3, 4, 5]


// flatMap - Mapeia e achata ao mesmo tempo
let duplicados = matriz.flatMap(num => (Array.isArray(num) ? num : [num, num]));
console.log(duplicados); // [1, 1, 2, 3, 4, 5]
 */



/*                  STRING
Aqui está a lista completa de comandos para manipulação de strings em JavaScript, com descrições curtas e diretas! 🚀

📌 Manipulação de Strings em JavaScript
1️⃣ Métodos Básicos
 - texto.length → Retorna o tamanho da string.
 - texto[índice] → Retorna o caractere na posição específica.
 - texto.charAt(índice) → Retorna o caractere na posição específica.
 - texto.concat(outraString) → Junta duas ou mais strings.
 - texto.toUpperCase() → Converte para maiúsculas.
 - texto.toLowerCase() → Converte para minúsculas.
 - \n → Desce a linha

2️⃣ Métodos de Busca
 - texto.indexOf("palavra") → Retorna a posição da primeira ocorrência da palavra.
 - texto.lastIndexOf("palavra") → Retorna a última posição da palavra na string.
 - texto.includes("palavra") → Verifica se a string contém a palavra (true ou false).
 - texto.startsWith("palavra") → Verifica se começa com a palavra.
 - texto.endsWith("palavra") → Verifica se termina com a palavra.

3️⃣ Métodos de Extração
 - texto.slice(início, fim) → Corta parte da string entre os índices informados.
 - texto.substring(início, fim) → Similar ao slice, mas não aceita índices negativos.
 - texto.substr(início, comprimento) → Corta um trecho com o número de caracteres informado (obsoleto).

4️⃣ Métodos de Substituição
 - texto.replace("velho", "novo") → Substitui a primeira ocorrência da palavra.
 - texto.replaceAll("velho", "novo") → Substitui todas as ocorrências da palavra.

5️⃣ Métodos de Remoção e Formatação
 - texto.trim() → Remove espaços no início e no final da string.
 - texto.trimStart() → Remove espaços apenas no início.
 - texto.trimEnd() → Remove espaços apenas no final.
 - texto.padStart(tamanho, "preenchimento") → Preenche o início até o tamanho desejado.
 - texto.padEnd(tamanho, "preenchimento") → Preenche o final até o tamanho desejado.

6️⃣ Métodos de Quebra e Transformação
 - texto.split("separador") → Divide a string em um array.
 - texto.repeat(número) → Repete a string várias vezes.

7️⃣ Métodos de Conversão
 - texto.toString() → Converte para string (geralmente usado em números).
 - String(valor) → Converte qualquer valor para string.


📌 Exemplos de Métodos de Strings
1️⃣ Métodos Básicos

 let texto = "JavaScript";


// Retorna o tamanho da string
console.log(texto.length); // 10


// Retorna o caractere na posição específica
console.log(texto[4]); // "S"
console.log(texto.charAt(4)); // "S"


// Junta duas strings
console.log(texto.concat(" é incrível!")); // "JavaScript é incrível!"


// Converte para maiúsculas e minúsculas
console.log(texto.toUpperCase()); // "JAVASCRIPT"
console.log(texto.toLowerCase()); // "javascript"

2️⃣ Métodos de Busca

let frase = "Aprender JavaScript é divertido!";


// Retorna a posição da primeira ocorrência
console.log(frase.indexOf("JavaScript")); // 9


// Retorna a última posição da palavra
console.log(frase.lastIndexOf("e")); // 24


// Verifica se contém uma palavra
console.log(frase.includes("divertido")); // true


// Verifica se começa ou termina com algo específico
console.log(frase.startsWith("Aprender")); // true
console.log(frase.endsWith("!")); // true

3️⃣ Métodos de Extração

let palavra = "Programação";


// Corta parte da string (início até o índice 6)
console.log(palavra.slice(0, 6)); // "Progra"


// Similar ao slice, mas sem índices negativos
console.log(palavra.substring(3, 9)); // "grama"


// Corta um trecho com X caracteres
console.log(palavra.substr(3, 5)); // "grama" (Obsoleto, mas ainda funciona)

4️⃣ Métodos de Substituição

let mensagem = "Eu gosto de café.";


// Substitui a primeira ocorrência da palavra
console.log(mensagem.replace("café", "chá")); // "Eu gosto de chá."


// Substitui todas as ocorrências
let texto2 = "Gato gato GATO";
console.log(texto2.replaceAll("Gato", "Cachorro")); // "Cachorro gato GATO"

5️⃣ Métodos de Remoção e Formatação

let nome = "   João   ";


// Remove espaços do início e do final
console.log(nome.trim()); // "João"


// Remove apenas espaços do início
console.log(nome.trimStart()); // "João   "


// Remove apenas espaços do final
console.log(nome.trimEnd()); // "   João"


// Preenche com caracteres até atingir X caracteres
let numero = "42";
console.log(numero.padStart(5, "0")); // "00042"
console.log(numero.padEnd(5, "!")); // "42!!!"

6️⃣ Métodos de Quebra e Transformação

let lista = "maçã, banana, uva";


// Divide a string em um array
console.log(lista.split(", ")); // ["maçã", "banana", "uva"]


// Repete a string várias vezes
console.log("Olá! ".repeat(3)); // "Olá! Olá! Olá! "

7️⃣ Métodos de Conversão

let numero2 = 100;


// Converte para string
console.log(numero2.toString()); // "100"
console.log(String(numero2)); // "100"
*/



/*                  NUMBER
Aqui está uma lista com todos os comandos de manipulação de números em JavaScript, com uma breve descrição de cada um!

📌 Manipulação de Number em JavaScript
1️⃣ Métodos Básicos de Manipulação de Números
 - Math.abs(x) - Retorna o valor absoluto de x (sem sinal negativo).
 - Math.ceil(x) - Arredonda o número para cima (para o inteiro mais próximo).
 - Math.floor(x) - Arredonda o número para baixo (para o inteiro mais próximo).
 - Math.round(x) - Arredonda para o inteiro mais próximo (caso a parte decimal seja 0.5 ou maior, arredonda para cima).
 - Math.max(x, y, z, ...) - Retorna o maior número entre os passados como argumento.
 - Math.min(x, y, z, ...) - Retorna o menor número entre os passados como argumento.
 - Math.pow(x, y) - Retorna o valor de x elevado à potência de y.
 - Math.random() - Retorna um número aleatório entre 0 e 1.
 - Math.sqrt(x) - Retorna a raiz quadrada de x.

2️⃣ Métodos de Conversão de Tipos
 - Number() - Converte o valor passado em um número.
 - parseInt(x) - Converte a string x para um número inteiro.
 - parseFloat(x) - Converte a string x para um número decimal (ponto flutuante).

3️⃣ Métodos de Número de Precisão
 - Number.isInteger(x) - Verifica se o valor de x é um número inteiro.
 - Number.isNaN(x) - Verifica se o valor de x é NaN (não é um número).
 - Number.isFinite(x) - Verifica se o valor de x é um número finito.
 - Number.toFixed(x) - Formata um número para x casas decimais.
 - Number.toPrecision(x) - Formata um número para x dígitos de precisão.

4️⃣ Métodos Matemáticos Avançados
 - Math.E - Retorna o valor de Euler (aproximadamente 2.718).
 - Math.LN2 - Retorna o valor do logaritmo natural de 2.
 - Math.LN10 - Retorna o valor do logaritmo natural de 10.
 - Math.LOG2E - Retorna o valor do logaritmo de base 2 de Euler.
 - Math.LOG10E - Retorna o valor do logaritmo de base 10 de Euler.
 - Math.PI - Retorna o valor de π (aproximadamente 3.14159).
 - Math.SQRT1_2 - Retorna a raiz quadrada de 1/2.
 - Math.SQRT2 - Retorna a raiz quadrada de 2.


📌 Exemplos de Métodos de Strings
1️⃣ Métodos Básicos de Manipulação de Números

// Math.abs(x): Retorna o valor absoluto de um número (sem sinal negativo).
console.log(Math.abs(-5));  // 5


// Math.ceil(x): Arredonda para **cima** o número.
console.log(Math.ceil(4.2));  // 5


// Math.floor(x): Arredonda para **baixo** o número.
console.log(Math.floor(4.7));  // 4


// Math.round(x): Arredonda para o **inteiro mais próximo**.
console.log(Math.round(4.5));  // 5


// Math.max(x, y, z, ...): Retorna o maior número.
console.log(Math.max(2, 5, 3));  // 5


// Math.min(x, y, z, ...): Retorna o menor número.
console.log(Math.min(2, 5, 3));  // 2


// Math.pow(x, y): Retorna o número x elevado à potência de y.
console.log(Math.pow(2, 3));  // 8


// Math.random(): Retorna um número aleatório entre 0 e 1.
console.log(Math.random());  // Exemplo: 0.8379


// Math.sqrt(x): Retorna a raiz quadrada de x.
console.log(Math.sqrt(16));  // 4

2️⃣ Métodos de Conversão de Tipos

// Number(): Converte o valor em um número.
console.log(Number("123"));  // 123


// parseInt(x): Converte a string x para um número inteiro.
console.log(parseInt("123.45"));  // 123


// parseFloat(x): Converte a string x para um número decimal.
console.log(parseFloat("123.45"));  // 123.45

3️⃣ Métodos de Número de Precisão

// Number.isInteger(x): Verifica se o valor é um número inteiro.
console.log(Number.isInteger(123));  // true
console.log(Number.isInteger(123.45));  // false


// Number.isNaN(x): Verifica se o valor é **NaN** (não é um número).
console.log(Number.isNaN("123"));  // false
console.log(Number.isNaN(NaN));  // true


// Number.isFinite(x): Verifica se o valor é um número finito.
console.log(Number.isFinite(123));  // true
console.log(Number.isFinite(Infinity));  // false


// Number.toFixed(x): Arredonda o número para **x** casas decimais.
console.log((123.456).toFixed(2));  // "123.46"


// Number.toPrecision(x): Formata um número para **x** dígitos de precisão.
console.log((123.456).toPrecision(4));  // "123.5"

4️⃣ Métodos Matemáticos Avançados

// Math.E: Retorna o valor de Euler.
console.log(Math.E);  // 2.718281828459045


// Math.LN2: Retorna o valor do logaritmo natural de 2.
console.log(Math.LN2);  // 0.6931471805599453


// Math.LN10: Retorna o valor do logaritmo natural de 10.
console.log(Math.LN10);  // 2.302585092994046


// Math.LOG2E: Retorna o logaritmo de base 2 de Euler.
console.log(Math.LOG2E);  // 1.4426950408889634


// Math.LOG10E: Retorna o logaritmo de base 10 de Euler.
console.log(Math.LOG10E);  // 0.4342944819032518


// Math.PI: Retorna o valor de PI.
console.log(Math.PI);  // 3.141592653589793


// Math.SQRT1_2: Retorna a raiz quadrada de 1/2.
console.log(Math.SQRT1_2);  // 0.7071067811865476


// Math.SQRT2: Retorna a raiz quadrada de 2.
console.log(Math.SQRT2);  // 1.4142135623730951
*/



/*                  DOM
Aqui está uma lista completa com os principais comandos para manipulação do DOM em JavaScript:

📌 Manipulação do DOM
1️⃣ Selecionar elementos
 - document.getElementById(id) → Seleciona um elemento pelo ID.
 - document.getElementsByClassName(class) → Retorna uma coleção de elementos com a classe especificada.
 - document.getElementsByTagName(tag) → Retorna uma coleção de elementos com a tag especificada.
 - document.querySelector(seletor) → Retorna o primeiro elemento que corresponde ao seletor.
 - document.querySelectorAll(seletor) → Retorna todos os elementos que correspondem ao seletor.

2️⃣ Modificar conteúdo
 - element.innerHTML → Define ou obtém o HTML interno do elemento.
 - element.textContent → Define ou obtém apenas o texto dentro do elemento.
 - element.innerText → Define ou obtém o texto visível do elemento.
 - element.value → Obtém ou define o valor de um campo de entrada.

3️⃣ Modificar atributos
 - element.setAttribute(atributo, valor) → Define um atributo do elemento.
 - element.getAttribute(atributo) → Obtém o valor de um atributo do elemento.
 - element.removeAttribute(atributo) → Remove um atributo do elemento.
 - element.hasAttribute(atributo) → Verifica se um atributo existe no elemento.

4️⃣ Modificar classes
 - element.classList.add(classe) → Adiciona uma classe ao elemento.
 - element.classList.remove(classe) → Remove uma classe do elemento.
 - element.classList.toggle(classe) → Alterna a presença de uma classe.
 - element.classList.contains(classe) → Verifica se o elemento tem uma classe específica.

5️⃣ Modificar estilos
 - element.style.propriedadeCSS → Define um estilo específico para o elemento.
 - window.getComputedStyle(elemento).propriedadeCSS → Obtém o valor de um estilo computado.

6️⃣ Criar e remover elementos
 - document.createElement(tag) → Cria um novo elemento HTML.
 - document.createTextNode(texto) → Cria um nó de texto.
 - element.appendChild(novoElemento) → Adiciona um filho ao elemento.
 - element.insertBefore(novoElemento, elementoReferencia) → Insere um elemento antes de outro.
 - element.removeChild(elementoFilho) → Remove um filho do elemento.
 - element.replaceChild(novoElemento, elementoAntigo) → Substitui um elemento filho.
 - element.cloneNode(true|false) → Clona um elemento (se true, clona os filhos).

7️⃣ Eventos
 - element.addEventListener(evento, função) → Adiciona um ouvinte de evento ao elemento.
 - element.removeEventListener(evento, função) → Remove um ouvinte de evento do elemento.
 - element.onclick = função → Define um evento de clique diretamente.
 - event.preventDefault() → Previne o comportamento padrão de um evento.
 - event.stopPropagation() → Impede que o evento se propague.

8️⃣ Navegar pelo DOM
 - element.parentElement → Retorna o elemento pai.
 - element.children → Retorna os filhos do elemento.
 - element.firstChild → Retorna o primeiro filho (incluindo nós de texto).
 - element.firstElementChild → Retorna o primeiro elemento filho.
 - element.lastChild → Retorna o último filho (incluindo nós de texto).
 - element.lastElementChild → Retorna o último elemento filho.
 - element.nextSibling → Retorna o próximo nó (incluindo texto).
 - element.nextElementSibling → Retorna o próximo elemento irmão.
 - element.previousSibling → Retorna o nó anterior (incluindo texto).
 - element.previousElementSibling → Retorna o elemento irmão anterior.


📌 Exemplos de Métodos DOM
5️⃣ Modificar estilos

document.getElementById("meuId").style.color = "red"; // Altera a cor do texto

let estilo = window.getComputedStyle(document.getElementById("meuId"));
console.log(estilo.color); // Obtém a cor computada do elemento

6️⃣ Criar e remover elementos

let novoElemento = document.createElement("div"); // Cria um novo <div>

let texto = document.createTextNode("Texto dentro da div"); // Cria um nó de texto

novoElemento.appendChild(texto); // Adiciona o texto à div

document.body.appendChild(novoElemento); // Adiciona a div ao body

document.body.removeChild(novoElemento); // Remove o elemento criado

7️⃣ Eventos

document.getElementById("botao").addEventListener("click", function () {
    alert("Botão clicado!");
}); // Adiciona um evento de clique

document.getElementById("botao").onclick = function () {
    console.log("Clicou!");
}; // Outra forma de adicionar um evento

document.getElementById("link").addEventListener("click", function (event) {
    event.preventDefault(); // Impede que o link seja seguido
});

document.getElementById("meuId").addEventListener("click", function (event) {
    event.stopPropagation(); // Impede a propagação do evento
});
*/