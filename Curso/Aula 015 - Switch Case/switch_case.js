/*
    - Serve como se fosse um IF ELSE
    - Se for colocar dentro de função, utilize "switch(true)"
*/



let colo = 3

switch(colo){
    case 1:
        console.log("Primeiro lugar")
        break
    case 2:
        console.log("Segundo lugar")
        break
    case 3:
        console.log("Terceiro lugar")
        break
    case 4:
        console.log("Quarto lugar")
        break
    case 5: case 6: case 7:
        console.log("Prêmio de participação")
        break
    default:
        console.log("Não subiu ao pódio")
        break
}