function CalculodeMacas(){
    let QtdMacas = parseInt(prompt("Digite a quantidade de maças compradas :"))
    if (QtdMacas < 12) {
        let ValorTotal = 1.30 * QtdMacas
        alert("O custo total é : " + ValorTotal)
    } else {
        let ValorTotal = 1 * QtdMacas
        alert("O custo total é : " + ValorTotal)
    }
}