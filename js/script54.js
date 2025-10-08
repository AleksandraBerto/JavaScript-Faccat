function CalculoSalario() {
    let SalarioFixo = parseFloat(prompt("Digite o valor do salário fixo :"))
    let VendasFeitas = parseFloat(prompt("Digite o valor total das vendas efetuadas :"))

    if (VendasFeitas <= 1500) {
        SalarioTotal = SalarioFixo + 3 / 100 * VendasFeitas
    } else {
        Percentual03 = 1500 * 3 / 100
        Percentual05 = (VendasFeitas - 1500) * 5 / 100
        SalarioTotal = SalarioFixo + Percentual05 + Percentual03
    } alert("O salário total é : " + SalarioTotal)
}