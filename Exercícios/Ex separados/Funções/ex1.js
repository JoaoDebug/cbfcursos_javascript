// Functions

// 1- Crie uma função chamada digaOla que imprima "Olá, mundo!" no console.

// Normal

function digaOla() {
    console.log('Hello World')
}
digaOla()

// Return

function digaOla2() {
    return "Hello World"
}
console.log(digaOla2())

// Parametrizada

function digaOla3(valor) {
    return valor
}
console.log(digaOla3("Hello World"))

// Rest

function digaOla4(...valor) {
    return valor
}
console.log(digaOla4("Hello","World"))

// Anônima

const digaOla5 = function() {
    console.log("Hello World")
}
digaOla5()

// Função construtora

const digaOla6 = new Function(
    `return "Hello World"`
)
console.log(digaOla6())

// Arrow Function

const digaOla7 = () => {
    return "Hello World"
}
console.log(digaOla7())

// Função aninhada

const digaOla8 = () => {
    function ola8 () {
        return "Hello World"
    }
    return ola8()
}
console.log(digaOla8())

// Função geradora

function* digaOla9() {
    yield "Hello World"
}
let ola9 = digaOla9()
console.log(ola9.next().value)


// 2- Crie uma função que calcula o fatorial de um número.

// Normal

function calfa(x) {
    let resp = 1
    if (x > 0 && typeof(x) == "number") {
        for (;x > 1;x--) {
            resp *= x
        }
    } else {
        resp = "Número inválido"
    }
    return resp
}
console.log(calfa(5))


// 3- Crie uma função que recebe um array e retorna um novo array sem elementos duplicados.

const remodup = (va) => {
    for (i = 0; i < va.length; i++) {
        let j = i + 1
        while (j < va.length) {
            if (va[i] === va[j]) {
                va.splice(j,1)
                j--
            }
            j++
        }
    }
    return va
}

console.log(remodup([5,2,3,6,4,5,7,5,2,0,2,1,6]))


// 4- Retorne true se for uma palíndrome

var isPalindrome = function(x) {
    if (x < 0) {
        return false;
    }

    let reverse = 0;
    let xcopy = x;

    while (x > 0) {
        reverse = (reverse * 10) + (x % 10);  // 1 // 12 // 121
        x = Math.floor(x / 10);  // 12 // 1 // 0
    }

    return reverse === xcopy;    
};

console.log(isPalindrome(121))


// 5- Você recebe duas listas encadeadas não vazias que representam dois inteiros não negativos. Os dígitos são armazenados em ordem inversa e cada um de seus nós contém um único dígito. Adicione os dois números e retorne a soma como uma lista encadeada.

let l1 = [2,4,3]
let l2 = [5,6,4]

var addTwoNumbers = function(l1, l2) {
    let y = ""
    let x = ""
    
    for(i = 0; i < l1.length; i++) {
        y = String(l1[i])
        x += y
        x = Number(x)
    }
    
    y = ""
    let z = ""
    
    for(i = 0; i < l2.length; i++) {
        y = String(l2[i])
        z += y
        z = Number(z)
    }
    
    let o = x + z
    o = String(o)
    let q = 0
    let array = []
    
    for (i = o.length; i != 0;) {
        --i
        q = Number(o[i])
        array.push(q)
    }

    return array
};

console.log(addTwoNumbers(l1,l2))












let s = "IV"

const roma = {
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000
}

let res = 0

for (i = 0; i < s.length; i++) {
    const pri = roma[s[i]]
    const seg = roma[s[i + 1]]

    if (pri < seg) {
        res = res + (seg - pri)
        i++
    } else {
        res += pri
    }
}

console.log(res)