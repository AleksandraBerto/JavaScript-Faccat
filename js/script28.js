function ComparaValor(){
    let valor01 = parseInt(prompt("Digite um valor :"))
    let valor02 = parseInt(prompt("Digite outro valor :"))
    if (valor01 > valor02){
        alert("O "  + valor01 + " é maior do que o " + valor02 + "!")
    } else {
        alert("O "  + valor02 + " é maior do que o " + valor01 + "!")
    }
}