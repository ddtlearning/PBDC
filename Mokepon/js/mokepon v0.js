let jugadorAtaque
let enemigoAtaque
let vidasJugador=3
let vidasEnemigo=3


function iniciarJuego() {
    
    let sectionAtaque = document.getElementById('Attack')
    sectionAtaque.style.display = 'none'


    let sectionReinicio = document.getElementById('Reinicio')
    sectionReinicio.style.display = 'none'


    let botonMascota= document.getElementById("boton-mascota")
    botonMascota.addEventListener("click", seleccionarMascotaJugador)
    
    let botonReiniciar= document.getElementById('boton-reiniciar')
    botonReiniciar.addEventListener("click", reiniciarJuego)
}



function seleccionarMascotaJugador () {

    let sectionMascotas = document.getElementById('Mascotas')
    sectionMascotas.style.display = 'none'

    let sectionAtaque = document.getElementById('Attack')
    sectionAtaque.style.display = 'flex'

    let inputHipodoge = document.getElementById('hipodoge')
    let inputCapipepo = document.getElementById('capipepo')
    let inputRatigueya = document.getElementById('ratigueya')
    let spanMascotaJugador = document.getElementById('mascota-jugador')

    if(inputHipodoge.checked){
        alert ('Seleccionaste tu hipodoge')
        spanMascotaJugador.innerHTML="Hipodoge"
    } else if(inputCapipepo.checked){
        alert ('Seleccionaste tu capipepo')
        spanMascotaJugador.innerHTML="Capipepo"
    } else if(inputRatigueya.checked){
        alert ('Seleccionaste tu ratigueya')
        spanMascotaJugador.innerHTML="Ratigueya"
    } else{
        alert('Selecciona una mascota para continuar')
    }

    seleccionarMascotaEnemigo()
}

function mascotaAleatorio (min,max) {
    return Math.floor(Math.random()*(max-min+1)+min)
}


function seleccionarMascotaEnemigo(){
    let seleccionMascotaAleatorio = mascotaAleatorio(1,3)
    let spanMascotaEnemigo = document.getElementById("mascota-enemigo")
    

    if (seleccionMascotaAleatorio==1){
        spanMascotaEnemigo.innerHTML="Hipodoge"
    } else if (seleccionMascotaAleatorio==2){
        spanMascotaEnemigo.innerHTML="Capipepo"
    } else {
        spanMascotaEnemigo.innerHTML="Ratigueya"
    }

    ataqueJugador()
}

function ataqueJugador(){
    
    let botonFuego = document.getElementById('boton-fuego')
    botonFuego.addEventListener('click', ataqueFuego)
    let botonAgua = document.getElementById('boton-agua')
    botonAgua.addEventListener('click', ataqueAgua)
    let botonTierra = document.getElementById('boton-tierra')
    botonTierra.addEventListener('click', ataqueTierra)

    

}

function ataqueFuego (){
    jugadorAtaque="Fuego"
    alert("Atacaste con "+ jugadorAtaque)
    //let spanElementoJugador = document.getElementById('elementoJugador')
    //spanElementoJugador.innerHTML="Fuego"
    ataqueEnemigo()
}

function ataqueAgua(){
    jugadorAtaque="Agua"
    alert("Atacaste con "+ jugadorAtaque)
    //let spanElementoJugador = document.getElementById('elementoJugador')
    //spanElementoJugador.innerHTML="Agua"
    ataqueEnemigo()
}

function ataqueTierra(){
    jugadorAtaque="Tierra"
    alert("Atacaste con "+ jugadorAtaque)
    //let spanElementoJugador = document.getElementById('elementoJugador')
    //spanElementoJugador.innerHTML="Tierra"
    ataqueEnemigo()
}


function aleatorioAtaque (min, max){
    return Math.floor(Math.random()*(max-min+1)+min)
}

function ataqueEnemigo(){
    let ataqueAleatorioEnemigo = aleatorioAtaque(1,3)
    //let spanElementoEnemigo = document.getElementById('elementoEnemigo')

    if (ataqueAleatorioEnemigo == 1){
        enemigoAtaque = "Fuego"
        alert("El enemigo atacó con " + enemigoAtaque)
        //spanElementoEnemigo.innerHTML="Fuego"
    } else if (ataqueAleatorioEnemigo == 2){
        enemigoAtaque ="Agua"
        alert("El enemigo atacó con " + enemigoAtaque)
        //spanElementoEnemigo.innerHTML="Agua"
    } else if (ataqueAleatorioEnemigo ==3){
        enemigoAtaque ="Tierra"
        alert("El enemigo atacó con " + enemigoAtaque)
        //spanElementoEnemigo.innerHTML="Tierra"
    }
    //crearMensaje()
    combate()
}


function combate(){
        let spanVidasJugador = document.getElementById('vidas-jugador')
        let spanVidasEnemigo = document.getElementById('vidas-enemigo')

        if (enemigoAtaque == jugadorAtaque){
            crearMensaje('Empataste')
            
        }else if ((enemigoAtaque =='Agua' && jugadorAtaque =='Fuego') || (enemigoAtaque =='Fuego' && jugadorAtaque == 'Tierra')|| (enemigoAtaque == 'Tierra' && jugadorAtaque =='Agua') ){
            crearMensaje('Perdiste')
            vidasJugador--
            spanVidasJugador.innerHTML = vidasJugador
    } else{
            crearMensaje('Ganaste')
            vidasEnemigo--
            spanVidasEnemigo.innerHTML = vidasEnemigo
            
    }

    revisarVidas()
}

function revisarVidas (){
    if (vidasJugador == 0){
        crearMensajeFinal("Has perdido, nos sorprende?")
    } else if(vidasEnemigo == 0){                              
        crearMensajeFinal("Has ganado el juego")
    }
}

function crearMensaje(resultadoCombate){
    let sectionMensajes = document.getElementById('result') 
    let jugadorAtaqueV = document.getElementById('player-attack')
    let enemigoAtaqueV = document.getElementById('enemy-attack')

    /* let notification = document.createElement('p') */
    let newPlayerAttack = document.createElement('p')
    let newEnemyAttack = document.createElement('p')

    /* notification.innerHTML = resultadoCombate */
    sectionMensajes.innerHTML= resultadoCombate
    /* newPlayerAttack.innerHTML = jugadorAtaque
    newEnemyAttack.innerHTML = enemigoAtaque */
    newPlayerAttack.innerHTML = jugadorAtaque
    newEnemyAttack.innerHTML = enemigoAtaque
    
    
    /* let parrafo = document.createElement('p')
    parrafo.innerHTML='Tu mascota atacó con '+jugadorAtaque+', la mascota del enemigo atacó con '+enemigoAtaque+'-'+resultadoCombate */

    /* sectionMensajes.appendChild(notification) */
    jugadorAtaqueV.appendChild(newPlayerAttack)
    enemigoAtaqueV.appendChild(newEnemyAttack)
}

function crearMensajeFinal(resultadoFinal){
    let sectionMensajes=document.getElementById('result')

    /* let parrafo = document.createElement('p') */

    sectionMensajes.innerHTML= resultadoFinal

    /* sectionMensajes.appendChild(parrafo) */


    let botonFuego = document.getElementById('boton-fuego')
    botonFuego.disabled = true
    let botonAgua = document.getElementById('boton-agua')
    botonAgua.disabled = true
    let botonTierra = document.getElementById('boton-tierra')
    botonTierra.disabled = true

    let sectionReinicio = document.getElementById('Reinicio')
    sectionReinicio.style.display = 'block'

}

/*function contadorVidas (){
    if (derrotas < 3){
        alert("haz perdido")
    } else{
        alert("sigue jugando")
    }
}*/

function reiniciarJuego (){
    location.reload()
}

window.addEventListener('load', iniciarJuego)

