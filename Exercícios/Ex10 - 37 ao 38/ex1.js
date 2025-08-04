// Exercícios

// MAP

// 1️⃣ Crie um Map e adicione três pares chave-valor.

const senhas = new Map()

senhas.set(10,"banco")
senhas.set("idade", "uau")
senhas.set(45,82)
senhas.set("nome","Jhon")

console.log(senhas)


// 2️⃣ Acesse o valor da chave "idade" do Map.

console.log(senhas.get("idade"))


// 3️⃣ Verifique se a chave "cidade" existe no Map.

console.log(senhas.has("cidade"))


// 4️⃣ Remova a chave "nome" do Map.

senhas.delete("nome")
console.log(senhas)


// 5️⃣ Percorra o Map e imprima todas as chaves e valores.

senhas.forEach(
    (keys,values) => {
        console.log(`Chave: ${keys}, Valor: ${values}`)
    }
)

// SET

// 1️⃣ Crie um Set com valores: 10, 20, 30.

const valores = new Set()

valores.add(10)
valores.add(20)
valores.add(30)
console.log(valores)


// 2️⃣ Adicione o valor 40 ao Set.

valores.add(40)
console.log(valores)


// 3️⃣ Tente adicionar o valor 20 novamente ao Set. O que acontece?

valores.add(20)     // Nada, pois valores em SET não se repetem
console.log(valores)


// 4️⃣ Verifique se o Set contém o número 30.

console.log(valores.has(30))


// 5️⃣ Remova o número 10 do Set.

valores.delete(10)
console.log(valores)


// 6️⃣ Percorra os valores do Set.

for (i of valores) {
    console.log(i)
}


// 7️⃣ Remova duplicados de um array usando Set.

let dupli = [4,5,9,4,0,3,4,5,4,2,3,8]

let removed = new Set(dupli)

console.log([...removed])