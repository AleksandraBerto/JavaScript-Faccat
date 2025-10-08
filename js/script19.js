function CustoCarro() {
    let CustoFabrica = parseInt(prompt("Digite o custo de fábrica do carro :"))
    let CustoFinal = CustoFabrica + (28/100)*CustoFabrica + (45/100)*CustoFabrica
    alert("O valor final do carro é : " + CustoFinal)
}