function CalculoFrutas(){
    let QtdMorangos = parseFloat(prompt("Digite a quantidade de morangos (em kg) :"))
    let QtdMacas = parseFloat(prompt("Digite a quantidade de maças (em kg) :"))

    if(QtdMorangos <= 5){
        TotalMorango = QtdMorangos * 2.5
    }else {
        TotalMorango = QtdMorangos * 2.2
    }
    if (QtdMacas <= 5){
        TotalMacas = QtdMacas * 1.8
    }else{
        TotalMacas = QtdMacas * 1.5
    }
    SomaQtd = QtdMorangos + QtdMacas
    SomaTotal = TotalMorango + TotalMacas

    if ((SomaQtd > 8) || (SomaTotal > 25)){
        Desconto = SomaTotal - SomaTotal * 10/100
        alert("Desconto Aplicado!\n" + "O valor total a ser pago é : R$" + Desconto.toFixed(2))
    }else{
        alert("O valor total a ser pago é : R$" + SomaTotal.toFixed(2))
    }
}