function CalculoSalario(){
    let horas_trabalhadas = parseFloat(prompt("Digite a quantidade de horas trabalhadas no mês:"))
    let salario_por_hora = parseFloat(prompt("Digite o valor do salário por hora :"))

    if (horas_trabalhadas <= 160){
        SalarioTotal = horas_trabalhadas * salario_por_hora
    }else{
        hora_extra = (horas_trabalhadas - 160) * salario_por_hora/2
        SalarioTotal = horas_trabalhadas * salario_por_hora + hora_extra

    }console.log("O salário total do funcionário é : " +  SalarioTotal)
}