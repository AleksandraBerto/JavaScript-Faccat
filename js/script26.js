function MediaSimples(){
    let nota01 = parseFloat(prompt("Digite a nota da primeira avaliação :"))
    let nota02 = parseFloat(prompt("Digite a nota da segunda avaliação :"))
    let MediaFinal = (nota01 + nota02)/2
    if (MediaFinal >= 6){
        alert("O aluno foi aprovado!\nObteve a média final de " + MediaFinal) //\n - Pula a linha igual o <br> do HTML
    } else{
        alert("O aluno foi reprovado!\nObteve a média final de " + MediaFinal)
    }
}