function ComparaValores(){
    let valor01 = parseInt(prompt("Digite o primeiro valor :"))
    let valor02 = parseInt(prompt("Digite o segundo valor :"))

    if(valor01 == valor02){
        alert("Números iguais!")
    }else
        if(valor01 > valor02){
            alert("Primeiro é maior!")
        }else{
            alert("Segundo é maior!")
        }
}