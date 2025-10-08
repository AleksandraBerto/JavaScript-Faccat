function VerificaSaldo() {
    let NumeroConta = parseInt(prompt("Digite o número da sua conta :"))
    let saldo = parseFloat(prompt("Digite o valor atual do seu saldo :"))
    let debito = parseFloat(prompt("Digite o valor debitado da sua conta :"))
    let credito = parseFloat(prompt("Digite o valor de crédito depositado na sua conta :"))

    SaldoAtual = saldo - debito + credito
    if (SaldoAtual <= 0) {
        alert("Conta "+ NumeroConta + "\n" + "Saldo Negativo!\n" + "Total de : R$" + SaldoAtual)
    } else {
        alert("Conta "+ NumeroConta + "\n" + "Saldo Positivo!\n" + "Total de : R$" + SaldoAtual)
    }
}