function CalculoNotas() {
    let nota01 = parseFloat(prompt("Digite a primeira nota :"))
    let nota02 = parseFloat(prompt("Digite a segunda nota :"))
    let nota03 = parseFloat(prompt("Digite a terceira nota :"))

    media = (nota01 + nota02 + nota03) / 3
    media_aproveitamento = (nota01 + nota02 * 2 + nota03 * 3 + media) / 7

    if (media_aproveitamento >= 9) {
        alert("O conceito final do aluno é : A")
    } else
        if ((media_aproveitamento >= 7.5) && (media_aproveitamento < 9)) {
            alert("O conceito final do aluno é : B")
        } else
            if ((media_aproveitamento >= 6) && (media_aproveitamento < 7.5)) {
                alert("O conceito final do aluno é : C")
            } else {
                alert("O conceito final do aluno é : D")
            }
}