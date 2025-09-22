// Mensaje personalizado
const mensaje = "Mi amada Loida, cada día a tu lado es un regalo. Gracias por iluminar mi vida con tu sonrisa y tu cariño. Siempre juntos, tu David Cahuasiri 💖";
const mensajeContainer = document.getElementById("mensaje");

let index = 0;

// Función para escribir el mensaje letra por letra
function escribirMensaje() {
    if(index < mensaje.length) {
        mensajeContainer.innerHTML += mensaje.charAt(index);
        index++;
        setTimeout(escribirMensaje, 100);
    }
}

// Animaciones de corazones y pétalos
const heartsContainer = document.getElementById("hearts");
const petalsContainer = document.getElementById("petals");

function crearHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random()*window.innerWidth + "px";
    heart.style.fontSize = (Math.random()*20 + 15) + "px";
    heartsContainer.appendChild(heart);

    setTimeout(()=>heart.remove(), 5000);
}

function crearPetal() {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.innerText = "🌸";
    petal.style.left = Math.random()*window.innerWidth + "px";
    petal.style.fontSize = (Math.random()*25 + 15) + "px";
    petalsContainer.appendChild(petal);

    setTimeout(()=>petal.remove(), 5000);
}

// Intervalos para crear elementos flotantes
setInterval(crearHeart, 400);
setInterval(crearPetal, 600);

// Iniciar escritura al cargar la página
window.onload = escribirMensaje;

// Botón cerrar carta
document.getElementById("cerrarCartaBtn").addEventListener("click", () => {
    window.location.href = "index.html";
});
