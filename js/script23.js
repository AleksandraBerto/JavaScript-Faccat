function MediaFinal(){
    let nota01 = parseFloat(prompt("Digite a primeira nota :"))
    let nota02 = parseFloat(prompt("Digite a segunda nota :"))
    let nota03 = parseFloat(prompt("Digite a terceira nota :"))
    let MediaFinal = (nota01*2 + nota02*3 + nota03*5)/10
    alert("O resultado da média final do aluno é  : " + MediaFinal)
}