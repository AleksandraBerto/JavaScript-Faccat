function CalculoIdades(){
    let mulher01 = parseInt(prompt("Digite a idade da primeira mulher :"))
    let mulher02 = parseInt(prompt("Digite a idade da segunda mulher :"))
    let homem01 = parseInt(prompt("Digite a idade do primeiro homem :"))
    let homem02 = parseInt(prompt("Digite a ideda do segundo homem"))

    if ((mulher01 > mulher02) && (homem01 > homem02)){
        soma = mulher02 + homem01
        produto = mulher01 * homem02
    }else
        if ((mulher02 > mulher01) && (homem02 > homem01)){
            soma = mulher01 + homem02
            produto = mulher02 + homem01
        }else
            if ((mulher01 > mulher02) && (homem02 > homem01)){
                soma = mulher02 + homem02
                produto = mulher01 + homem01
            }else{
                soma = mulher01 + homem02
                produto = mulher02 + homem01
            }alert("Resultado da soma (homem mais velho + mulher mais nova) : " + soma + "\n" + "Resultado do produto (homem mais novo * mulher mais velha) : " + produto)
}