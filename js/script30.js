function DuracaodoJogo(){
    let HoradoInicio = parseInt(prompt("Digite a hora que iniciou o jogo : "))
    let HoradoFim = parseInt(prompt("Digite a hora que finalizou o jogo :"))
    if (HoradoInicio < HoradoFim){
    let TempoTotal = HoradoFim - HoradoInicio 
    alert("O tempo de jogo foi : " + TempoTotal)
    }else{
        let TempoTotal = 24 - HoradoInicio + HoradoFim
        alert("O tempo de jogo foi : " + TempoTotal)
    }
}