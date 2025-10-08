function VerificaAcesso() {
    let CodigoUsuario = prompt("Digite o código do usuário :")

    if (CodigoUsuario == "1234") {
        let SenhaUsuario = prompt("Digite a senha :")

        if (SenhaUsuario == "9999") {
            alert("Acesso Permitido!")
        } else {
            alert("Senha Incorreta!")
        }
    } else {
        alert("Usuário Inválido!")
    }
}