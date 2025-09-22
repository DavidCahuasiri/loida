const container = document.getElementById("universoContainer");
const mensajes = [
    "Eres mi todo 💖",
    "Contigo, siempre ✨",
    "Mi razón de sonreír 😊",
    "Amor eterno 💕",
    "Siempre juntos 🌹"
];
const colors = ["#ffb6c1","#ff99cc","#ffd1dc","#ffe4e1","#ffccff"];
const confettiColors = ["#ffb6c1","#ff99cc","#ffd1dc","#ffe4e1","#ffccff","#ff6699"];

/* Coordenadas del sol */
const centerX = container.offsetWidth / 2;
const centerY = container.offsetHeight / 2;

/* Crear partículas orbitando alrededor del sol */
function crearParticula3D() {
    const p = document.createElement("div");
    p.className = "universeParticle";
    p.innerText = mensajes[Math.floor(Math.random()*mensajes.length)];
    p.style.color = colors[Math.floor(Math.random()*colors.length)];

    const radius = Math.random()*200 + 100;
    const angle = Math.random()*360;

    p.style.left = `${centerX}px`;
    p.style.top = `${centerY}px`;
    p.style.transform = `rotateY(${angle}deg) translateX(${radius}px) rotateY(-${angle}deg)`;

    container.appendChild(p);

    let rotation = 0;
    const speed = Math.random() * 0.5 + 0.2;
    const anim = setInterval(() => {
        rotation += speed;
        p.style.transform = `rotateY(${angle + rotation}deg) translateX(${radius}px) rotateY(-${angle + rotation}deg)`;
    }, 30);

    setTimeout(() => {
        clearInterval(anim);
        p.remove();
    }, 15000);
}

/* Crear confeti flotante */
function crearConfetti() {
    const c = document.createElement("div");
    c.className = "confettiParticle";
    const size = Math.random()*6 + 4;
    c.style.width = `${size}px`;
    c.style.height = `${size}px`;
    c.style.background = confettiColors[Math.floor(Math.random()*confettiColors.length)];
    c.style.left = Math.random()*window.innerWidth + "px";
    c.style.top = window.innerHeight + "px";
    container.appendChild(c);

    const duration = Math.random()*5 + 5; 
    c.style.animationDuration = duration + "s";

    setTimeout(()=>c.remove(), duration*1000);
}

/* Crear meteorito aleatorio */
function crearMeteorito() {
    const m = document.createElement("div");
    m.className = "meteor";
    const startX = Math.random() * window.innerWidth + 200;
    const startY = Math.random() * 200;
    const duration = Math.random() * 2 + 1.5;
    m.style.left = `${startX}px`;
    m.style.top = `${startY}px`;
    m.style.animation = `meteorMove ${duration}s linear forwards`;
    container.appendChild(m);

    setTimeout(() => m.remove(), duration*1000);
}

/* Crear estrellas de fondo */
const estrellasContainer = document.getElementById("estrellas");
for(let i=0;i<100;i++){
    const star = document.createElement("div");
    star.style.position="absolute";
    star.style.width="2px";
    star.style.height="2px";
    star.style.background="white";
    star.style.borderRadius="50%";
    star.style.top = Math.random()*window.innerHeight + "px";
    star.style.left = Math.random()*window.innerWidth + "px";
    star.style.opacity = Math.random();
    estrellasContainer.appendChild(star);
}

/* Intervalos */
setInterval(crearParticula3D, 500);
setInterval(crearConfetti, 300);
setInterval(() => {
    if(Math.random() < 0.3) crearMeteorito(); // 30% probabilidad cada segundo
}, 1000);

/* Botón cerrar universo: regresa a index.html */
document.getElementById("cerrarBtn").addEventListener("click", ()=>{
    window.location.href = "index.html";
});
