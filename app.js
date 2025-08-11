// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
"use strict"
let nombres = []
function agregarAmigo(){
    let nombreAsignado = document.getElementById("amigo").value;
    if(nombreAsignado == ""){
        alert("Coloque un nombre válido");
    }else{
        nombres.push(nombreAsignado);
        let lista = document.getElementById("listaAmigos");
        let nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = nombreAsignado;
        lista.appendChild(nuevoElemento);
        limpiarCaja();
        console.log(nombres);
    }
}
function limpiarCaja(){
    document.getElementById("amigo").value="";
}

function sortearAmigo(){
    let ganador = Math.floor(Math.random()*nombres.length);
    if (nombres.length == 0){
        alert("Registre nombres");
    }else {
        console.log(nombres[ganador])
        let textoGanador = document.getElementById("resultado");
        textoGanador.innerHTML = `El ganador es: ${nombres[ganador]}`;
        document.getElementById("listaAmigos").innerHTML=""
    }
}
