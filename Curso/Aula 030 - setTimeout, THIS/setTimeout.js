/*
    - setTimeout(,2000) serve para dar um tempo para rodar a função.
    - this(variável) é usado para acessar uma variável dentro do objeto
*/



function soma(n1, n2) {
    return n1 + n2;
}

setTimeout(function() {
    console.log(soma(2, 4)); // Saída: 6 (após 4 segundos)
}, 4000);


// THIS


const object = {
    nome: "Ana",
    idade: 27,
    mostrar(){
        console.log(this.nome + " e " + this.idade) // Sem o this, não funciona
    }
}
object.mostrar()