function CalculoIdade() {
    let ano = parseInt(prompt("Digite a sua idade :"))
    let mes = parseInt(prompt("Digite há quantos meses foi seu aniversário :"))
    let dia = parseInt(prompt("Digite a quantos dias foi seu mêsversário :"))
    let IdadeDias = ano * 365 + mes * 30 + dia
    alert("A sua idade em dias é : " + IdadeDias)
}