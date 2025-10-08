function IdadedeVotar(){
    let AnoAtual = parseInt(prompt("Digite o ano atual :"))
    let AnodeNascimento = parseInt(prompt("Digite seu ano de nascimento :"))
    let CalculodaIdade = AnoAtual - AnodeNascimento
    if (CalculodaIdade >= 16){
        alert("Você poderá votar esse ano!")
    }else{
        alert("Você não poderá votar esse ano!")
    }
}