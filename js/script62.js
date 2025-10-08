function ResultadoPartida(){
    let time01 = prompt("Digite o nome do primeiro time :")
    let time02 = prompt("Digite o nome do segundo time :")
    let gol_time01 = parseInt(prompt("Digite a quantidade de gols do " + time01 + ": "))
    let gol_time02 = parseInt(prompt("Digite a quantidade de gols do " + time02 + ": "))

    if (gol_time01 > gol_time02){
        alert("O " + time01 + " VENCEU a partida!\n" + "Total de " + gol_time01 + " gols")
    }else
        if (gol_time02 > gol_time01){
            alert("O " + time02 + " VENCEU a partida!\n" + "Com o total de " + gol_time02 + " gols!")
        }else{
            alert("Houve um EMPATE!")
        }
}