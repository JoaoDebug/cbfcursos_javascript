/*
    - Usamos FOR, WHILE e DO WHILE para loops
    - FOR serve para definidos
    - WHILE e DO WHILE para indefinidos
    - Dentro do FOR, eu preciso de 3 configurações
    - for(INICIALIZAÇÃO; CONDIÇÃO; CONTROLE) {}
*/

for (let i = 0; i < 10; i++) {
    console.log("O valor é: " + i)
}
console.log("Finalizado")

// PAR OU ÍMPAR

for (let j = 1; j <= 20; j++) {
    if (j % 2 === 0) {
        console.log(j + " é par.")
    } else {
        console.log(j + " é ímpar.")
    }
}

// TABUADA

for (let t = 0; t <= 10; t++) {
    console.log("4 x " + t + " = " + 4 * t)
}

// ARRAY

let num = [10,20,30,40,50]

for (let a = 0; a < num.length; a++) {
    console.log(a)          //  Quantidade do meu array
    console.log(num[a])     //  O número que está dentro do meu array
}