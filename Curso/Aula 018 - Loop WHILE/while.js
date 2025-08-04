/*
    - WHILE é usado para quando eu não sei quando termina, seria infinito.
    - Se a expressão for verdadeira, ele ficará em loop
*/

let w = 0
let n = 5
let f = 1


while (w < 10) {
    console.log(w)
    w++
}
console.log("TERMINOU")

while (n >= 1){
    f = f*n     // ou f *= n
    n--
}
console.log(f)