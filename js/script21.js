function ConverteFahrenheit(){
    let TemperaturaInicial = parseFloat(prompt("Digite a temperatura em Fahrenheit :"))
    let TemperaturaFinal = 5/9 * (TemperaturaInicial - 32) 
    alert("A temperatura em Celsius é : " + TemperaturaFinal.toFixed(1) + "°C") //toFixed - Especifica a quantidade de casas decimais
}