/*
    - Método POST serve para enviar objetos a API
*/

const dados = {
    name: "Jhon",
    age: 24,
    country: "Brazil"
}

const cabecalho = {
    method: "POST",
    body: JSON.stringify(dados)
}

async function post() {
    const http = "https://04824b7b-d72a-4348-a3db-2c7c3263d24e-00-25lrw2nbhttne.kirk.replit.dev/"
    
    try {
        const endpointpost = await fetch(http,cabecalho)
    } catch (erro) {
        console.log("ERRO DE POST: " + erro)
    }

    
    try {
        const endpoint = await fetch(http)
        const cont = await endpoint.json()
        console.log(cont)
    } catch (erro) {
        console.log("ERRO DE GET: " + erro)
    }
}
post()