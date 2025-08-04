/*
    - Síncrona: Algo que roda na hora
    - Assíncrona: Algo que leva um tempo para rodar
    - Em função assíncrona, podemos esperar o retorno de algo para que continuamos a rodar nosso script
    - async function nome_função() {}
    - Use "await" em algo que precisa de um tempo para retornar
    - Use try {} para conferir se a API vai retornar
    - Use catch() para relatar o erro caso a API não retorne
    - Use finally {} para rodar algo mesmo que dê erro
*/

async function buscaCep (cep) {
    try {
        const requisicao = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
        const dados = await requisicao.json()
        getDados(dados)
    } catch(erro) {
        console.log("Erro ao buscar CEP: " + erro)
    }
}

buscaCep("03131010")

const getDados = (dados) => {
    console.log(dados)
}