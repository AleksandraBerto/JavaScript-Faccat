function CalculoProduto(){
    let NomeProduto = prompt("Digite o nome do produto :")
    let QtdAdquirida = parseFloat(prompt("Digite a quantidade adquirida do produto :"))
    let PrecoUnitario = parseFloat(prompt("Digite o preço unitário do produto :"))

    PrecoTotal = QtdAdquirida * PrecoUnitario

    if ((QtdAdquirida <= 5)){
        PrecoFinal = PrecoTotal - PrecoTotal * 2/100
    }else 
        if((QtdAdquirida > 5) && (QtdAdquirida <= 10)){
            PrecoFinal = PrecoTotal - PrecoTotal * 3/100
        }else{
            PrecoFinal = PrecoTotal - PrecoTotal * 5/100
        } alert("O valor total de " + NomeProduto + " a ser pago é : R$" + PrecoFinal)
}