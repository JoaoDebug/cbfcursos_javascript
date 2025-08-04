/*
Exercício 1: Par ou Ímpar (IF ELSE & OPERADOR %)
Peça ao usuário para digitar um número e diga se ele é par ou ímpar.

📌 Dica: Use o operador % para verificar o resto da divisão por 2.

🔹 Exemplo de Entrada: 7
🔹 Saída Esperada: "O número 7 é ímpar."
*/
// COM IF ELSE

let a = 10

if (a % 2 == 0) {
    console.log(a + " é par.")
} else {
    console.log(`${a} é ímpar.`)
}

// COM OPERADOR TERNÁRIO

let b = a % 2 == 0 ? `${a} é par.` : a + " é ímpar."
console.log(b)

/*
Exercício 2: Soma de Números (LOOP WHILE)
Peça números ao usuário e some todos eles até que ele digite 0.

🔹 Exemplo de Entrada: 5, 3, 8, 0
🔹 Saída Esperada: "A soma total é: 16"
*/

// let c = 0;
// let d

// while ((d = Number(prompt("Digite um número (0 para sair):"))) !== 0) {
//         c += d
// }
// console.log(`A soma total é: ${c}`);

/*
Exercício 3: Contagem Regressiva (FOR)
Crie um programa que exiba uma contagem regressiva de 10 até 1 no console.
*/

for (e = 10; e >= 1; e--) {
    console.log(e)
}
console.log("Fim.")

/*
Exercício 4: Lista de Nomes (FOR OF)
Dado o array de nomes abaixo, exiba cada nome no console
*/

let nomes = ["Alice", "Bruno", "Carlos", "Daniela"]

// FOR

for (f = 0; f < nomes.length; f++) {
    console.log(nomes[f])
}
console.log("FIM")

// FOR IN

for (g in nomes) {
    console.log(nomes[g])
}
console.log("FIM")

// FOR OF

for (g of nomes) {
    console.log(g)
}
console.log("FIM")


/*
Exercício 5: Características de um Carro (FOR IN)
Dado o objeto abaixo, use for in para exibir todas as propriedades e valores do carro.
*/

let carro = {
    marca: "Ford",
    modelo: "Mustang",
    ano: 2023,
    cor: "Vermelho"
};

// FOR      Transformar um objeto em Array

let chaves = Object.keys(carro);        // Aqui transforma em Array

for (let i = 0; i < chaves.length; i++) {
    let chave = chaves[i]; // Pegamos cada chave separadamente
    console.log(`${chave}: ${carro[chave]}`);
}

// FOR IN

for (h in carro) {
    console.log(h + ": " + carro[h])
}


/*
Exercício 6: Senha com DO WHILE
Peça uma senha ao usuário. Se ele digitar "admin", exiba "Acesso permitido", senão, continue pedindo a senha.

🔹 Exemplo de Entrada:
Usuário digita: 1234 → "Senha incorreta. Tente novamente."
Usuário digita: admin → "Acesso permitido"
*/

do {
    var j = "admin"        // (prompt("Digite a senha."))
    if (j !== "admin") {
        console.log("Senha incorreta. Tente novamente.")
    }
} while (j !== "admin") {
    console.log("Acesso permitido.")
}


/*
Exercício 7: Operador Ternário
Peça a idade do usuário e use um operador ternário para exibir:
✔ "Maior de idade" se for 18 ou mais
❌ "Menor de idade" se for menos de 18

🔹 Exemplo de Entrada: 20
🔹 Saída Esperada: "Maior de idade"
*/

let l = 19

console.log(l < 18 ? "Menor de idade" : "Maior de idade")
console.log(!(l < 18) ? "Maior de idade" : "Menor de idade")  // Com negação


/*
Exercício 8: Spread Operator (...)
Dado os dois arrays abaixo, use o operador spread para juntar os dois em um único array.
*/

let numeros1 = [1, 2, 3];
let numeros2 = [4, 5, 6];

console.log([...numeros1,...numeros2])


/*
Exercício 9: Typeof e Verificação de Tipo
Peça ao usuário para digitar um valor e exiba qual é o tipo de dado usando typeof.

🔹 Exemplo de Entrada: 42
🔹 Saída Esperada: "O tipo do valor é number."
*/

let m = "bacana"
console.log("O tipo é: " + typeof(m))


/*
Exercício 10: Bitwise NOT (~)
Mostre no console o resultado de ~10.
*/

let n = 10

console.log(~10) // -11