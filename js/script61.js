function VerificaTriangulo(){
    let ladoA = parseInt(prompt("Digite o valor do lado (A) :"))
    let ladoB = parseInt(prompt("Digite o valor do lado (B) :"))
    let ladoC = parseInt(prompt("Digite o valor do lado (C) :"))

    somaA = ladoB + ladoC
    somaB = ladoA + ladoC
    somaC = ladoA + ladoB

    if ((ladoA < somaA) && (ladoB < somaB) && (ladoC < somaC)){
        alert("Forma um triângulo!")
    }else{
        alert("Não forma um triângulo!")
    }
}