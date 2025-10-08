function SomaMaior(){
    let valor01 = parseInt(prompt("Digite o primeiro valor :"))
    let valor02 = parseInt(prompt("Digite o segundo valor :"))
    let valor03 = parseInt(prompt("Digite o terceiro valor :"))

    if ((valor01 > valor02) && (valor03 > valor02)){
        soma = valor01 + valor03
    }else
        if ((valor02 > valor03) && (valor01 > valor03)){
            soma = valor02 + valor01
        }else{
            soma = valor02 + valor03
        } alert("A soma dos dois maiores valores é : " + soma)
}