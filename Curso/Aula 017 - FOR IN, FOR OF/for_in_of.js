/*
    - FOR IN serve para me mostrar a posição do array
    - FOR OF serve para me mostrar o conteúdo
*/

let num = [10,20,30,40,50]

// IN

for (n in num) {        // Mesma coisa que (n = 0; n < num.length; n++)
    console.log(n)
}

// OF

for (n of num) {        // Mesma coisa que (num[n])
    console.log(n)
}

