/*
    - setInterval() serve para ficar chamando algo em um determinado tempo
*/

async function dadosMaquina() {
    try {
        const endpoint = await fetch("https://04824b7b-d72a-4348-a3db-2c7c3263d24e-00-25lrw2nbhttne.kirk.replit.dev/",{method:"get"})
        const obj = await endpoint.json()
        console.log(obj)
    } catch (erro) {
        console.log("ERRO: " + erro)
    }
}
let intervalo = setInterval(dadosMaquina,2000)