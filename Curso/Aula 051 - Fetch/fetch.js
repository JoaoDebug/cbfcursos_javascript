/*
    - fetch() serve para fazer requisições HTTP com API
    - Ela retorna uma Promise
    - fetch()	Faz uma requisição HTTP (por padrão GET)
    - .then()	Trata a resposta (quando der certo)
    - .catch()	Trata erros (quando der errado)
    - Eu criei uma API simples no replit usando Node.js, mas tem como criar localmente também
*/

const endpoint = "https://04824b7b-d72a-4348-a3db-2c7c3263d24e-00-25lrw2nbhttne.kirk.replit.dev/"   // Adicionei o meu link da API na variável

fetch(endpoint)   // Adicionei a um promise

.then(res => res.json())    // Para trazer apenas o que tem que retornar em objeto

.then((dados) => {
    console.log(dados)  // Vai trazer a informação
})


cep = 84015560

const endpointcep = "https://viacep.com.br/ws/" + cep + "/json/"

fetch(endpointcep)

.then(resp => resp.json())
.then((dados) => {
    console.log(dados)
})

