function LerValor(){
    let valor = parseInt(prompt("Digite um valor :"))

    if (valor > 0){
        alert("O valor " + valor +" é Positivo!")
    }else
        if (valor < 0){
            alert("O valor " + valor + " é Negativo!")
        }else{
            alert("O valor é igual a zero!")
        }
}