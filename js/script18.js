function CalculoSalario(){
    let SalarioInicial = parseFloat(prompt("Digite o salário mensal :"))
    let PercentualAjuste = parseFloat(prompt("Digite o percentual de ajuste :"))
    let SalarioFinal = SalarioInicial + (PercentualAjuste/100) * SalarioInicial
    alert("O resultado do salário final é : " + SalarioFinal)
}