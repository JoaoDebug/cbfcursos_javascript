"use strict"  // Para ser obrigatório a declaração de variáveis


/* 
    - Use {} para definir um escopo
    - Uma variável é uma caixa com algo guardado dentro dela. Na memória RAM, é reservado um pequeno espaço com o nome da variável e dentro dela o conteúdo.
    - A variável "let" só é possivel ser acessada dentro do escopo.
    - A variável "var" não respeita um escopo, ela pode ser acessada por fora.
    - A variável "var" tem escopo de função, se ela for declarada dentro, só existirá dentro dela.
    - "let" não permite re-declarar a variável dentro do escopo.
    - "var" permite re-declarar a mesma variável dentro do escopo.
    - Hosting é o processo onde uma variável começa no topo, antes do código ser executado.
    - Caso primeiro declare a variável e depois o script, se usar "var", o console dará "undefined", caso usar "let", dará erro.
    - Podemos mudar o tipo da variável automaticamente, de "string" para "int" por exemplo.
    - A variável "const", é declarada somente quando uma variável nunca for mudada, será o mesmo valor sempre

    RESUMO:
    Característica	    let	                                var
    Escopo	            De bloco ({})	                    De função ou global
    Re-declaração	    Não permite	                        Permite
    Hoisting	        Declarada, mas não inicializada	    Declarada e inicializada como undefined
    Uso recomendado	    Sim	                                Não, exceto para compatibilidade antiga
*/


{
    let nome = "João";
    console.log(nome); // Funciona: "João"
}
console.log(nome); // Erro: nome não está definido fora do bloco       ReferenceError: name is not defined



{
    var nome = "Maria";
    console.log(nome); // Funciona: "Maria"
}
console.log(nome); // Funciona: "Maria" (mesmo fora do bloco)



var nome ="joao"
var nome ="guilherme"   // funciona

console.log("o nome é" + nome)  // guilherme


let name ="joao"
name ="guilherme"   // funciona
let name ="Evelyn"   // NÃO funciona    SyntaxError: Identifier 'name' has already been declared

console.log("o nome é" + name)  // guilherme



const bloco = "legal"  // nunca mudará
bloco = "fera"   // NÃO funcionará    TypeError: Assignment to constant variable.