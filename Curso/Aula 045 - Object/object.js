/*
  - Servem para guardar variáveis
  - Key e Value
  
  - NEW serve para construir objetos
  - Crie uma função para adicionar variáveis no objeto, usando this.
  - new function(valores)

  - Class serve para criarmos padrões de objetos
  - Sempre utilize constructor(variável)
  - Sempre utilize this.
  - Utilize new nome_objeto(variáveis)
*/

const dados = {
    name: "João",
    age: 24,
    country: "Brasil"
}
console.log(dados)
console.log(typeof(dados))

console.log(dados.name)
console.log(typeof(dados.name))


const object_array = {
    pedido: 2,
    itens: ["Vassoura", "Rodo", "Pano de chão"],
    pagamento: "Cartão de débito"
}

console.log(object_array)
console.log(typeof(object_array))

console.log(object_array.itens)
console.log(typeof(object_array.itens))


// New

function marcas (marca1,marca2,marca3) {
      this.mc1 = marca1
      this.mc2 = marca2
      this.mc3 = marca3
}

let adc = new marcas("Volkswagen","Volvo","Kia")

console.log(adc)
console.log(typeof(adc))

console.log(adc.mc2)

// Class

class ordem_serviço {
      constructor (n_os,nome,servicos,valor) {
            this.n_os = n_os
            this.nome = nome
            this.servicos = servicos
            this.valor = valor
      }
}

let os = new ordem_serviço(33,"João Guilherme", ["Troca de óleo", "Limpeza do veículo", "Abastecimento"], 290)

console.log(os)
console.log(typeof(os))

console.log(os.servicos)
console.log(typeof(os.servicos))

// Funções dentro de class

class calculator {
    soma(a,b) {
        return a + b
    }
    mult(a,b) {
        return a * b
    }
    subt(a,b) {
        return a - b
    }
    divi(a,b) {
        return a / b
    }
}

let calcu = new calculator()

console.log(calcu.soma(2,2))
console.log(calcu.mult(4,4))
console.log(calcu.subt(5,3))
console.log(calcu.divi(10,2))

// Juntos

class hora {
      constructor () {
          this.hour = new Date
      }

      som () {
          console.log("tic tac")
      }
}

let horas = new hora()

console.log(horas.hour)
horas.som()