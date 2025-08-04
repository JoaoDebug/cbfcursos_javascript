"Use strict"
/*
    - Para criar objetos, utilize chaves
    - Para que o usuário insira uma variável, utilize "prompt("Digite algo")"
*/

let nome = prompt("digite seu nome")    // Neste caso irá aparecer um prompt na página html
console.log(nome)
document.getElementById("mensagem").innerText = `Olá, ${nome}! Seja bem-vindo!`;  // O ID pode ser o que quiser       O texto também pode se usar "Olá," + nome + "! seja bem vindo"