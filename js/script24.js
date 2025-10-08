function IdentificaValor(){
    let valor = parseInt(prompt("Digite um valor :"))
    if (valor < 0){
        alert("O número " + valor + " é negativo!")
    } else{
        alert("O número " + valor + " é positivo!")
    }
}