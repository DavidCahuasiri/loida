// Fecha de inicio relación
const fechaInicio = new Date("September 6, 2025 18:00:00").getTime();
const contador = document.getElementById("contador");
const diasImportantes = document.getElementById("diasImportantes");

// Contador principal
function actualizarCronometro(){
    const ahora = new Date().getTime();
    const tiempoPasado = ahora - fechaInicio;
    const segundos = Math.floor((tiempoPasado/1000)%60);
    const minutos = Math.floor((tiempoPasado/(1000*60))%60);
    const horas = Math.floor((tiempoPasado/(1000*60*60))%24);
    const dias = Math.floor(tiempoPasado/(1000*60*60*24));
    const meses = Math.floor(dias/30);
    const años = Math.floor(meses/12);
    
    contador.innerHTML = `Han pasado:<br>${años} años, ${meses%12} meses, ${dias%30} días, ${horas} horas, ${minutos} minutos, ${segundos} segundos 💖`;
    diasImportantes.innerHTML = `Días desde que me declaré: ${dias} ❤️`;
}
setInterval(actualizarCronometro,1000);

// Mensajes sorpresa
const mensajes=["Te amo 💕","Eres mi mundo 🌎","Cada día te quiero más 💖"];
function mostrarMensaje(){
    const msg=document.createElement("div");
    msg.className="mensaje";
    msg.innerText=mensajes[Math.floor(Math.random()*mensajes.length)];
    document.body.appendChild(msg);
    setTimeout(()=>msg.remove(),5000);
}
setInterval(mostrarMensaje,30000);

// Crear elementos animados
function crearElemento(container, clase, simbolo, minSize, maxSize){
    const elem = document.createElement("div");
    elem.classList.add(clase);
    elem.innerHTML = simbolo;

    const size = Math.random()*(maxSize-minSize)+minSize;
    elem.style.fontSize = size + "px";

    // Posición horizontal aleatoria
    elem.style.left = Math.random()*100 + "vw";
    // Comienza desde abajo
    elem.style.top = "100vh";

    // Animación con duración aleatoria
    const duracion = Math.random()*5 + 7;
    elem.style.animation = `floatUpRandom ${duracion}s linear forwards`;

    // Rotación inicial aleatoria
    const rotacionInicial = Math.random()*360;
    elem.style.transform += ` rotate(${rotacionInicial}deg)`;

    container.appendChild(elem);
    setTimeout(()=> elem.remove(), duracion*1000);
}

// Contenedores
const heartsContainer = document.getElementById("hearts");
const petalsContainer = document.getElementById("petals");
const confettiContainer = document.getElementById("confetti");
const particlesContainer = document.getElementById("particles");

// Animaciones periódicas
setInterval(()=>crearElemento(heartsContainer,"heart","❤",15,40),300);
setInterval(()=>crearElemento(petalsContainer,"petal","❀",10,20),400);
setInterval(()=>crearElemento(confettiContainer,"confetti","★",5,15),250);
setInterval(()=>crearElemento(particlesContainer,"particle","✦",2,6),200);

// Clic interactivo
document.body.addEventListener("click",(e)=>{
    const clickHeart = document.createElement("div");
    clickHeart.className = "heart";
    clickHeart.innerText = "❤";
    clickHeart.style.left = e.clientX+"px";
    clickHeart.style.top = e.clientY+"px";
    clickHeart.style.fontSize = "25px";
    clickHeart.style.animation = "floatUpRandom 2s forwards";
    document.body.appendChild(clickHeart);
    setTimeout(()=>clickHeart.remove(),2000);
});

// Efectos especiales 21 de septiembre
const hoy = new Date();
if(hoy.getDate() === 21 && hoy.getMonth() === 8){ 
    for(let i=0;i<100;i++){
        setTimeout(()=>crearElemento(confettiContainer,"confetti","★",5,25), i*100);
        setTimeout(()=>crearElemento(heartsContainer,"heart","❤",10,50), i*120);
    }
}
