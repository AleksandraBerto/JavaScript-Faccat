function PesoIdeal(){
let nome = (prompt("Digite o seu nome :"))
let altura = parseFloat(prompt("Digite a sua altura :"))
let sexo = (prompt("Digite o seu sexo (M - Masculino e F - Feminino) :"))

if (sexo == "M"){
    pesoideal = (72.7 * altura) - 58
}else {
    pesoideal = (62.1 * altura) - 44.7
} alert(nome + ", o seu peso ideal é : " + pesoideal.toFixed(2))
}