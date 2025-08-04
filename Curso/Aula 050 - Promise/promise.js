/*
    - Promise serve para quando você vai aguardar por um resultado
    - Use vairavel=new Promise((resolve,reject)=>{})
    - variavel.thein((retorno)=>{}) para quando der certo
    - variavel.catch((retorno)=>{}) para quando der errado
*/

let respApi = new Promise((resolve,reject) => {
    let resultadoApi = true
    let timeApi = 3000
    setTimeout(() => {
        if (resultadoApi) {
            resolve("Retornado com sucesso")
        } else {
            reject("Retornado com erro")
        }
    },timeApi)
})

respApi.then((retorno) => {
    console.log(retorno)
})

respApi.catch((retorno) => {
    console.log(retorno)
})

retorno = "Processando"
console.log(retorno)

// Na função

const chamadaApi = (statusApi, timeApi) => {
    let returnApi = new Promise((result,reject) => {
        setTimeout(() => {
            if(statusApi) {
                result("Deu certo")
            } else {
                reject("Deu errado")
            }
        },timeApi)
    })
    return returnApi
}

chamadaApi(false,4000)

.then((retornar) => {
    console.log(retornar)
})

.catch((retornar) => {
    console.log(retornar)
})