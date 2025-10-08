function OrdemCrescente(){
let valor01 = parseInt(prompt("Digite o primeiro valor :"))
let valor02 = parseInt(prompt("Digite o segundo valor :"))
let valor03 = parseInt(prompt("Digite o terceiro valor :"))

if ((valor01 > valor02) && (valor02 > valor03)){ //1 2 3
    alert(valor03 + " - " + valor02 + " - " + valor01)
}else
    if ((valor02 > valor01) && ( valor03 > valor02)){ //3 2 1
        alert(valor01 + " - " + valor02 + " - " + valor03)
    }else
        if ((valor03 < valor01) && (valor02 < valor03)){ // 2 3 1
            alert(valor02 + " - " + valor03 + " - " + valor01)
        }else
            if((valor01 < valor03) && (valor02 < valor03)){ // 2 1 3
                alert(valor02 + " - " + valor01 + " - " + valor03)
            }else
                if((valor03 < valor02) && (valor01 < valor03)){ // 1 3 2
                    alert(valor01 + " - " + valor03 + " - " + valor02)
                }else{
                    alert(valor03 + " - " + valor01 + " - " + valor02) //3 1 2
                }
}
