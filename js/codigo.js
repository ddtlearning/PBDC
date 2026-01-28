//1 es piedra, 2 es papel, 3 es tijera
function aleatorio (min, max){
    return Math.floor(Math.random()*(max-min+1)+min)
}
function eleccion (jugada){
    let resultado = ""
    if(jugada ==1){
        resultado ="Piedra 🥌"
    } else if (jugada == 2){
        resultado = "Papel 📄"
    } else if (jugada ==3){
        resultado ="Tijera ✂"
    } else {
        resultado="Mal elegido"
    }
    return resultado
}

/*function combate (){
    let ganador = ""
    if (eleccion(jugador)==eleccion(pc)){
        alert("Empate")
    }else if (eleccion(jugador) == 1 && eleccion(pc)==2){
        alert("Ganaste")
    }else if (eleccion(jugador)== 2 && eleccion(pc)==1){
        alert("Ganaste")
    }else if (eleccion(jugador) == 3 && eleccion(pc)==2){
        alert
    }



}*/

/* function combate (pc,jugador){
    let resultcomb= " "
    if (eleccion(jugador)==eleccion(pc)){
        alert("Empate")
        resultcomb=1
    } else if (eleccion(jugador) == 1 && eleccion(pc)==2 || eleccion(jugador)== 2 && eleccion(pc)==1 ||  eleccion(jugador) == 3 && eleccion(pc)==2){
        alert("Ganaste")
        resultcomb=2
        
    } else {
        alert("Perdiste")
        resultcomb=3


        
    }
    return resultcomb
}*/
/*function combate (pc,jugador){
    //let resultcomb= " "
    if (pc==jugador){
        alert("Empate")
        //resultcomb="a"
        empates=empates+1
    } else if((pc==1 && jugador==2)||(pc==2 && jugador==3)||(pc==3 && jugador==1)){
        alert("Ganaste")
        //resultcomb="aa"
        triunfos=triunfos+1
    } else {
        alert("Perdiste")
        //resultcomb="aaa"
        perdidas=perdidas+1
    }
   
}*/

    //return resultcomb  /*|| (pc==2 && jugador==3) ||  (pc==3 && jugador==1)*/

function combate (pc,jugador){
    let resultcomb= " "
    if (pc==jugador){
        resultcomb = ("Empate")
        //resultcomb="a"
        //empates=empates+1;
    } else if((pc==1 && jugador==2)||(pc==2 && jugador==3)||(pc==3 && jugador==1)){
        resultcomb = ("Ganaste")
        //resultcomb="aa"
        //triunfos=triunfos+1;
    } else {
        resultcomb = ("Perdiste")

        //resultcomb="aaa"

        //perdidas=perdidas+1;
    }

    return resultcomb  
}


let jugador = 0
let pc = 0
let triunfos = 0
let perdidas = 0
let empates = 0
let resultado_final=""
//let estatus_combate =""

while (triunfos < 3 && perdidas < 3 ) {

    pc = aleatorio(1,3)
    jugador = prompt("Elige: 1 para piedra, 2 para papel y 3 para tijera")
    alert("PC elige: " + eleccion(pc))
    alert("Tu eliges: " + eleccion(jugador))
    resultado_final= combate(pc,jugador)
    alert(resultado_final)
    

    if(resultado_final =="Ganaste"){
        triunfos=triunfos+1
    } else if (resultado_final =="Empate"){
        empates=empates+1
    }else {
        perdidas=perdidas+1
    }
   /* estatus_combate=combate(eleccion(pc),eleccion(jugador))
    alert(estatus_combate)
    if (estatus_combate == "Ganaste"){
        triunfos=triunfos+1
    }else if (estatus_combate=="Perdiste"){
        perdidas=perdidas+1
    }*/

    /*if (resultcomb==1){
        empates=empates+1
    } else if(resultcomb==2){
        triunfos=triunfos+1
    } else {
        perdidas=perdidas+1
    }*/
    /*combate()

    if (resultcomb == 2){
        triunfos = triunfos+1
    } else if  (resultcomb ==1){

    } else {
        perdidas = perdidas+1
    }*/
   
    //alert("Elegiste " + jugador)
    //if (jugador == 1) {
        //alert("Elegiste 🥌")
    //} else if (jugador==2){
        //alert("Elegiste 📄")
    //} else if(jugador==3) {
        //alert("Elegiste ✂")
    //} else {
        //alert("Elegiste perder")
    //}
    //if (jugador ==2){
        //alert("Eligiste papel")
    //}
    //if (jugador ==3){
        //alert("Elegiste tijera")
    //}
    //if (pc == 1) {
        //alert("PC elige 🥌")
    //} else if (pc ==2){
    //  alert("PC elige 📄")
    //} else if(pc ==3) {
    //    alert("PC elige ✂")
    //}
    
    //Combate

    /*if( pc==jugador){
        alert("Empate")
    } else if(jugador==1 && pc==3){
        alert("Ganaste")
        triunfos = triunfos + 1
    } else if(jugador==2 && pc==1){
        alert("Ganaste")
        triunfos = triunfos + 1
    } else if(jugador==3 && pc==2){
        alert("Ganaste")
        triunfos = triunfos + 1
    } else{
        alert("Perdiste")
        perdidas = perdidas + 1
    }*/

} 

alert("Ganaste " + triunfos + " veces. Empataste " + empates + " veces. Perdiste " + perdidas + " veces." )