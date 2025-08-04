// Exercício 1: Tabuada Personalizada (FOR)
// Peça para o usuário digitar um número e exiba a tabuada dele de 1 a 10 usando um for.


let fator = 5

for (n = 1; n <= 10; n++) {
    console.log(fator + " x " + n + " = " + fator * n)
}


// Exercício 2: Percorrendo um Objeto (FOR IN)
// Dado o objeto abaixo, use um for in para exibir todas as propriedades e seus valores.

let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2022,
    cor: "Prata"
};

let i = 0

for (i in carro) {
    console.log(i + ": " + carro[i])
}


// Exercício 3: Percorrendo um Array (FOR OF)
// Dado o array abaixo, use um for of para exibir cada nome na tela.

let nomes = ["Ana", "Bruno", "Carlos", "Daniela"];

// Sem OF

for (q = 0; q < nomes.length; q++) {
    console.log(nomes[q])
}

// Com OF

for (w of nomes) {
    console.log(w)
}


// Exercício 4: Somando Números até o Usuário Parar (WHILE)
// Crie um programa que peça números ao usuário e os some. O loop só deve parar quando o usuário digitar 0.

// Exemplo de Entrada: 5, 3, 7, 0
// Saída Esperada: Soma total: 15

let soma = 0

while (numero = 0 !== 0) {
    soma += numero      // soma = soma + numero
}
console.log("Soma total: " + soma)


// Exercício 5: Validação de Senha (DO WHILE)
// Peça ao usuário para digitar uma senha. Se a senha for "1234", exiba "Acesso permitido", senão, continue pedindo a senha.

// Exemplo de Entrada:
// Usuário digita: 1111 → "Senha incorreta. Tente novamente."
// Usuário digita: 1234 → "Acesso permitido"

let senha = 1234

do {
    if (senha !== 1234) {
    console.log("Senha incorreta. Tente novamente.")
    }
} while (senha !== 1234)
    console.log("Acesso permitido")