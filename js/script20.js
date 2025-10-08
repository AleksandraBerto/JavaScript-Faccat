function RevendadeCarros(){
    let SalarioFixo = parseInt(prompt("Digite o salário fixo :"))
    let QtdCarrosVendidos = parseInt(prompt("Digite a quantidade de carros vendidos no mês :"))
    let ValordeCarroVendido = parseInt(prompt("Digite o valor de cada carro vendido :"))
    let TotalVendasMes = parseInt(prompt("Digite o valor de vendas no mês :"))
    let PorcentagemTotalVendas = TotalVendasMes * 5/100
    let TotalRecebido = SalarioFixo + (QtdCarrosVendidos*ValordeCarroVendido) + PorcentagemTotalVendas
    alert("O resultado do salário final é : " + TotalRecebido)
}
