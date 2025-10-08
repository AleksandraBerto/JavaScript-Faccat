function ControleEstoque(){
    let QtdAtual = parseInt(prompt("Digite a quantidade atual do estoque :"))
    let QtdMaxima = parseInt(prompt("Digite a quantidade máxima do estoque :"))
    let QtdMinima = parseInt(prompt("Digite a quantidade mínima do estoque :"))

    QtdMedia =  (QtdMaxima + QtdMinima)/2
    if (QtdAtual >= QtdMedia){
        alert("Não efetuar compra!")
    }else{
        alert("Efetuar compra!")
    }
}