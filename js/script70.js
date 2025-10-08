function AnaliseAponsentadoria(){
    let CodigoFuncionario = parseInt(prompt("Digite o código do empregado :"))
    let AnoNascimento = parseInt(prompt("Digite seu ano de nascimento :"))
    let AnoInicioEmpresa = parseInt(prompt("Digite o ano de seu ingresso na empresa :"))

    Idade = 2025 - AnoNascimento 
    TempoTrabalho = 2025 - AnoInicioEmpresa 

    if (Idade >= 65){
        alert("Requer aposentadoria!")
    }else
        if(TempoTrabalho >= 30){
            alert("Requer aposentadoria!")
        }else
            if((Idade >= 60) || (TempoTrabalho >= 25)){
                alert("Requer aposentadoria!")
            }else{
                alert("Não requer aposentadoria!")
            }
}