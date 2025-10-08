function MaiorValor() {
    let valor01 = parseInt(prompt("Digite o primeiro valor :"))
    let valor02 = parseInt(prompt("Digite o segundo valor :"))
    let valor03 = parseInt(prompt("Digite o terceiro valor :"))

    if ((valor01 > valor02) && (valor01 > valor03)){
        alert("O valor " + valor01 + " é o Maior!")
    }else
        if ((valor02 > valor01) && (valor02 > valor03)){
            alert("O valor " + valor02 + " é o Maior!")
        }else{
            alert("O valor " + valor03 + " é o Maior!")
        }
}