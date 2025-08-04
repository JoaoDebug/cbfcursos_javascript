// Exercícios

/*
🚀 1. Crie uma Promise que resolve com "Olá Mundo"
Objetivo: Criar uma Promise simples e imprimir a mensagem no .then().
*/

const hello = new Promise((result,reject) => {
    result("Hello wolrd")
})

hello.then((result => {
    console.log(result)
}))


/*
🚀 2. Promise com setTimeout
Objetivo: Simular um atraso e depois mostrar uma mensagem.
*/

const atraso = new Promise((result,reject) => {
    setTimeout(() => {
        result("Atraso de 1 segundo")
    },1000)
})

atraso.then((result) => {
    console.log(result)
})


/*
🚀 3. Promise que pode falhar
Objetivo: Use resolve e reject com base em uma condição.
*/

const condicao = (array) => {
    for (i of array) {
        if(i >= 10) {
            o = true
            break
        } else {
            o = false
        }
    }

    const verificar = new Promise((result,reject) => {
        setTimeout(() => {
            if (o) {
                result("Deu certo")
            } else {
                reject("Deu errado")
            }
        },1500)
    })

    verificar.then((result) => {
        return console.log(result)
    })

    verificar.catch((result) => {
        return console.log(result)
    })
}

condicao([1,12,3])


/*
🚀 4. Corrija o erro: promessa não tratada
*/

const tratar = new Promise((resolve, reject) => {
    reject("Erro encontrado");
})

tratar.catch((result) => {
    console.log(result)
})


/*
🚀 5. Corrija a ordem de execução
Objetivo: Fazer o .then() rodar depois do setTimeout.
*/

const tarefa = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Finalizado")
    }, 1000)
})

tarefa.then((result) => {
    console.log(result)
})


/*
🚀 6. Crie uma função que retorna uma Promise
Objetivo: Crie uma função esperar(ms) que usa setTimeout e retorna uma Promise.
*/

const funcpro = () => {
    const profunc = new Promise((result,reject) => {
        setTimeout(() => {
            result("Legal")
        },1700)
    })
    return profunc
}

funcpro()

funcpro().then((res) => {
    console.log(res)
})


/*
🚀 7. Use async/await para esperar uma Promise
*/