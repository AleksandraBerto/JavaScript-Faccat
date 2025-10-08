function CalculoCombustivel(){
    let tipo_combustivel = prompt("Digite o tipo de combustível (A-álcool, G-gasolina) :")
    let qtd_litros_vendidos = parseFloat(prompt("Digite o número de litros vendidos :"))

    valor_alcool = qtd_litros_vendidos * 2.90
    valor_gasolina = qtd_litros_vendidos * 3.30

    if (tipo_combustivel == "A"){
        if(qtd_litros_vendidos <= 20){
            ValorTotal = valor_alcool + qtd_litros_vendidos * 3/100
        }else{
            ValorTotal = valor_alcool + qtd_litros_vendidos * 5/100
        }
    }else{
        if(qtd_litros_vendidos <= 20){
            ValorTotal = valor_gasolina + qtd_litros_vendidos * 4/100
        }else{
            ValorTotal = valor_gasolina + qtd_litros_vendidos * 6/100
        }
    } alert("O valor a ser pago é : R$" + ValorTotal)
}