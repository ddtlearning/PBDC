const sectionAtaque = document.getElementById('Attack')
const sectionReinicio = document.getElementById('Reinicio')
const botonMascota= document.getElementById("boton-mascota")
const botonReiniciar= document.getElementById('boton-reiniciar')

const sectionMascotas = document.getElementById('Mascotas')
const spanMascotaJugador = document.getElementById('mascota-jugador')

const spanMascotaEnemigo = document.getElementById("mascota-enemigo")

// const botonFuego = document.getElementById('boton-fuego')
// const botonAgua = document.getElementById('boton-agua')
// const botonTierra = document.getElementById('boton-tierra')


const spanVidasJugador = document.getElementById('vidas-jugador')
const spanVidasEnemigo = document.getElementById('vidas-enemigo')

const sectionMensajes = document.getElementById('result') 
const jugadorAtaqueV = document.getElementById('player-attack')
const enemigoAtaqueV = document.getElementById('enemy-attack')
const cardsContainer = document.getElementById('cards-container') 
const attackContainer = document.getElementById('attackContainer')

let jugadorAtaque
let enemigoAtaque
let mokeponesOption
let inputHipodoge 
let inputCapipepo 
let inputRatigueya
let botonFuego
let botonAgua
let botonTierra
let playerPet
let mokeponAttacks
let vidasJugador=3
let vidasEnemigo=3


class Mokepon {
    constructor(name, photo, lifes, uppercase){
        this.name = name;
        this.photo = photo;
        this.lifes = lifes;
        this.attacks = [];
        this.uppercase = uppercase
    }
}


let mokepones = []
let hipodoge = new Mokepon('Hipodoge','./assets/Hipodoge.png',5, "HIPODOGE")
let capipepo = new Mokepon('Capipepo', './assets/capipepo.png',5, "CAPIPEPO")
let ratigueya = new Mokepon('Ratigueya','./assets/Ratigueya.png',5, "RATIGUEYA")


hipodoge.attacks.push(
    {name:'Agua', id:'boton-agua', photo:"./assets/air.png"},
    {name:'Agua', id:'boton-agua', photo:"./assets/air.png"},
    {name:'Agua', id:'boton-agua', photo:"./assets/air.png"},
    {name:'Fuego', id:'boton-fuego', photo:"./assets/fire.png"},
    {name:'Tierra', id: 'boton-tierra', photo:"./assets/soil.png"},
)

ratigueya.attacks.push(
    {name:'Fuego', id:'boton-fuego', photo:"./assets/fire.png"},
    {name:'Fuego', id:'boton-fuego', photo:"./assets/fire.png "},
    {name:'Fuego', id:'boton-fuego', photo:"./assets/fire.png "},
    {name:'Agua', id:'boton-agua', photo:"./assets/air.png"},
    {name:'Tierra', id:'boton-tierra', photo:"./assets/soil.png"},
)

capipepo.attacks.push(
    {name:'Tierra', id:'boton-tierra', photo:"./assets/soil.png"},
    {name:'Tierra', id:'boton-tierra', photo: "./assets/soil.png"},
    {name:'Tierra', id:'boton-tierra', photo:"./assets/soil.png"},
    {name:'Fuego', id:'boton-fuego', photo:"./assets/fire.png"},
    {name:'Agua', id:'boton-agua', photo:"./assets/air.png"},
)

mokepones.push(hipodoge,ratigueya,capipepo)

function iniciarJuego() {
    sectionAtaque.style.display = 'none'
    sectionReinicio.style.display = 'none'
    mokepones.forEach ((mokepon) => {
        mokeponesOption = 
        ` <input type="radio" name="mascota" id=${mokepon.name} class="input-card-mokepon"/>
            <label class= "card-mokepon" for=${mokepon.name}>
                <img src=${mokepon.photo} alt=${mokepon.uppercase}>
                <p>${mokepon.uppercase}</p>
            </label>
            `
        cardsContainer.innerHTML += mokeponesOption

        inputHipodoge = document.getElementById('Hipodoge')
        inputCapipepo = document.getElementById('Capipepo')
        inputRatigueya = document.getElementById('Ratigueya')
    })
    botonMascota.addEventListener("click", seleccionarMascotaJugador)
    botonReiniciar.addEventListener("click", reiniciarJuego)

}



function seleccionarMascotaJugador () {

    sectionMascotas.style.display = 'none'
    sectionAtaque.style.display = 'flex'

    if(inputHipodoge.checked){
        alert ('Seleccionaste tu hipodoge')
        spanMascotaJugador.innerHTML= inputHipodoge.id
        playerPet = inputHipodoge.id
    } else if(inputCapipepo.checked){
        alert ('Seleccionaste tu capipepo')
        spanMascotaJugador.innerHTML= inputCapipepo.id
        playerPet = inputCapipepo.id
    } else if(inputRatigueya.checked){
        alert ('Seleccionaste tu ratigueya')
        spanMascotaJugador.innerHTML= inputRatigueya.id
        playerPet = inputRatigueya.id
    } else{
        alert('Selecciona una mascota para continuar')
    }

    attackExtraction(playerPet)
    seleccionarMascotaEnemigo()
}

function attackExtraction(playerPet){

    let attacks

    for (i=0; i<mokepones.length; i++){
        if ( playerPet === mokepones[i].name){
            attacks = mokepones[i].attacks
        } 
    }

    console.log(attacks)
    showAttack(attacks)
}

function showAttack(attacks){
    attacks.forEach((attack) =>{
        mokeponAttacks =
        `
        <button class="attack-buttons" id=${attack.id} >
            <img src=${attack.photo} alt=${attack.name}>
            <p>${attack.name}</p>
        </button>
        `
        attackContainer.innerHTML += mokeponAttacks

        botonFuego = document.getElementById('boton-fuego')
        botonAgua = document.getElementById('boton-agua')
        botonTierra = document.getElementById('boton-tierra')
        
        // botonFuego.addEventListener('click', ataqueFuego)
        // botonAgua.addEventListener('click', ataqueAgua)
        // botonTierra.addEventListener('click', ataqueTierra)
    })

}

function mascotaAleatorio (min,max) {
    return Math.floor(Math.random()*(max-min+1)+min)
}


function seleccionarMascotaEnemigo(){
    
    let seleccionMascotaAleatorio = mascotaAleatorio(0, mokepones.length -1)

    spanMascotaEnemigo.innerHTML = mokepones[seleccionMascotaAleatorio].name

    // let seleccionMascotaAleatorio = mascotaAleatorio(1,3)

    // if (seleccionMascotaAleatorio==1){
    //     spanMascotaEnemigo.innerHTML="Hipodoge"
    // } else if (seleccionMascotaAleatorio==2){
    //     spanMascotaEnemigo.innerHTML="Capipepo"
    // } else {
    //     spanMascotaEnemigo.innerHTML="Ratigueya"
    // }
    ataqueJugador()
}

function ataqueJugador(){
    
    botonFuego.addEventListener('click', ataqueFuego)  
    botonAgua.addEventListener('click', ataqueAgua)
    botonTierra.addEventListener('click', ataqueTierra)
}


function tipoAtaque () {

    jugadorAtaque = attacks.name
    alert("Atacaste con " + jugadorAtaque)

    ataqueEnemigo()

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


    botonAgua.disabled = true
    botonFuego.disabled = true
    botonTierra.disabled = true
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

