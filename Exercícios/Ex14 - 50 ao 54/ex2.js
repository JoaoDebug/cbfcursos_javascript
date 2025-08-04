// Exercícios


/*
✅ PROMISE
🧪 Exercício 1: Criar uma Promise que resolve após 3 segundos
Crie uma Promise que resolve com a mensagem "Resolvido!" após 1 segundos. Use setTimeout.
*/

const treeseconds = new Promise((resolve,reject) => {
    let validacao = true
    setTimeout(() => {
        if (validacao) {
            resolve("Resolvido!")
        }
    },1000)
})

treeseconds.then((retorno) => {
    console.log(retorno)
})


/*
🧪 Exercício 2: Promise com erro
Crie uma Promise que rejeita com a mensagem "Erro na requisição" se um número aleatório for menor que 0.5. Caso contrário, resolva com "Sucesso".
*/

const aleat = Math.random()

const returnA = new Promise((result,reject) => {
    if(aleat >= 0.5) {
        result("Sucesso")
    } else {
        reject("Número menor que 0.5 escolhido: ")
    }
})

returnA.then((res) => {
    console.log(res)
})
returnA.catch((res) => {
    console.log(res)
})


/*
🧪 Exercício 3: Chaining de Promise
Crie uma Promise que resolve com um número. Depois, use .then() para dobrar esse número e exibir no console.
*/

const re = true
const dupli = new Promise((result,reject) => {
    if(re) {
        result(200)
    }
})

dupli.then((res) => {
    console.log(res*2)
})


/*
✅ FETCH
Use a API pública: https://viacep.com.br/ws/03131010/json/

🧪 Exercício 4: Buscar dados com fetch
Use fetch para pegar os dados do CEP acima e exibir o logradouro.
*/

let url = fetch("https://viacep.com.br/ws/30855440/json/")

.then(dados => 
    dados.json()
)
.then((dados) => {
    console.log(dados.logradouro)
})


/*
🧪 Exercício 5: Tratar erro de rede
Simule um erro alterando a URL da API e trate o erro com .catch().
*/

url = fetch("https://viacep.com.br/ws/30855/json/")

.then(res => res.json())
.then((res) => {
    console.log(res)
})
.catch((res) => {
    console.log("SIMULAÇÃO ERRO CEP: " + res)
})


/*
🧪 Exercício 6: Encadear .then()
Busque o CEP e encadeie dois .then():

No primeiro, converta a resposta para JSON.

No segundo, exiba o nome da rua.
*/

url = fetch("https://viacep.com.br/ws/30855440/json/")

.then(res => 
    res.json()
)
.then((res) => {
    console.log(res.logradouro)
})


/*
✅ FUNÇÃO ASSÍNCRONA (ASYNC / AWAIT)
🧪 Exercício 7: Reescrever fetch com async
Pegue o exercício 4 e reescreva usando async/await.
*/

async function buscaCep() {
    try {
        let endpoint = await fetch("https://viacep.com.br/ws/30855440/json/")
        let busca = await endpoint.json()
        console.log(busca.logradouro)
    } catch (res) {
        console.log("ERRO: " + res)
    }
}
buscaCep()


/*
🧪 Exercício 8: Pokemon
Busque o pikachu.
*/

async function pokemon() {
    try {
        endpoint = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
        busca = await endpoint.json()
        console.log(busca.name)
    } catch (res) {
        console.log("ERRO: " + res)
    }
}
pokemon()


/*
🧪 Exercício 9: Função assíncrona com erro
Modifique a função do exercício 8 para lidar com erro usando try/catch.
*/

async function pokemonErro() {
    try {
        endpoint = await fetch("https://pokeapi.co/api/v2/poke")
        busca = await endpoint.json()
        console.log(busca.name)
    } catch (res) {
        console.log("ERRO POKEMON: " + res)
    }
}
pokemonErro()


/*
✅ SETINTERVAL / SETTIMEOUT
🧪 Exercício 10: Contador com setInterval
Crie um contador de 1 até 5 que imprime um número por segundo no console. Após 5, pare o setInterval.
*/

let i = 0

const cont = setInterval(() => {
    console.log(i)
    i++
    if (i > 5) {
        clearInterval(cont)
    }
},1000)


/*
🧪 Exercício 11: Mensagem atrasada
Exiba uma mensagem após 2 segundos usando setTimeout.
*/

setTimeout(() => {
    console.log("Hello world")
}, 2000)


/*
🧪 Exercício 12: Cronômetro
Crie uma função que conta os segundos (ex: "Passou 1 segundo...") até chegar em 10, usando setInterval.
*/

j = 0

const contar = setInterval(() => {
    console.log("Passou " + j + " segundos...")
    j++
    if (j == 11) {
        clearInterval(contar)
    }
}, 1000)


/*
✅ POST (Simulação de envio de dados)
Use a API de teste gratuita: https://jsonplaceholder.typicode.com/posts

🧪 Exercício 13: Enviar dados com fetch + POST
Envie um objeto com title, body, e userId usando fetch com método POST.
*/

const obj = {
    title: "Estudando POST",
    body: "Isso é um teste",
    userId: 4
}

const metodoPost = {
    method : "POST",
    body: JSON.stringify(obj)
}

async function post () {
    try {
        const endpoint = fetch("https://jsonplaceholder.typicode.com/posts",metodoPost)
    } catch(err) {
        console.log("Erro no POST: " + err)
    }
}
post()


/*
🧪 Exercício 14: Função genérica de POST
Crie uma função async postData(url, dados) que recebe uma URL e um objeto e envia com POST.
*/
const urlPost = "https://04824b7b-d72a-4348-a3db-2c7c3263d24e-00-25lrw2nbhttne.kirk.replit.dev/"

async function postData(url, dados) {
    const metodPost = {
        method: "POST",
        body: JSON.stringify(dados)
    }
    try {
        const endpoint1 = await fetch(String(url),metodPost)
    } catch (err) {
        console.log("ERRO: " + err)
    }
}
postData(urlPost,{valor: "oi", teste: true})


/*
💪 Desafio final: Tudo junto!
🧪 Exercício 16: Requisição + Tratamento
Crie uma função assíncrona que:

Busca o CEP informado pelo usuário.

Exibe o logradouro e o bairro.

Após 3 segundos, envia uma requisição POST simulando que esses dados foram "salvos" no servidor.
*/

class ruaBairro {
    constructor (rua, bairro) {
        this.logradouro = rua
        this.bairro = bairro
    }
}

async function consultaCep(cep) {
    try {
        const endpointCep = await fetch(`https://viacep.com.br/ws/${Number(cep)}/json/`)
        const recebeCep = await endpointCep.json()
        let obj = new ruaBairro(recebeCep.logradouro, recebeCep.bairro)
        const metodCep = {
            method: "POST",
            body: JSON.stringify(obj)
        }
        setTimeout (() => {
            const postCep = fetch("https://04824b7b-d72a-4348-a3db-2c7c3263d24e-00-25lrw2nbhttne.kirk.replit.dev/",metodCep)
        },3000)
    } catch(err) {
        console.log(err)
    }
}
consultaCep()