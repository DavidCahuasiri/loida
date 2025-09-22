const ramo = document.getElementById("ramo");
const mensaje = document.getElementById("mensaje");

// Botón volver
document.getElementById("volverBtn").addEventListener("click", () => {
    window.location.href = "index.html";
});

// --- Crear ramo ---
function crearRamo() {
    const flores = [
        {x: 200, yBase: 750, yTop: 550},
        {x: 300, yBase: 760, yTop: 520},
        {x: 250, yBase: 740, yTop: 540},
        {x: 350, yBase: 770, yTop: 530},
        {x: 150, yBase: 745, yTop: 555}
    ];
    flores.forEach((fl, index) => {
        setTimeout(() => crearFlor(fl.x, fl.yBase, fl.yTop), index * 800);
    });
}

// --- Crear flor individual ---
function crearFlor(centerX, baseY, topY) {
    const grupoFlor = document.createElementNS("http://www.w3.org/2000/svg", "g");
    grupoFlor.setAttribute("class", "flor");
    ramo.appendChild(grupoFlor);

    // Tallo curvado
    const tallo = document.createElementNS("http://www.w3.org/2000/svg", "path");
    tallo.setAttribute("class", "tallo");
    const ctrlX = centerX + Math.random()*40 - 20;
    const ctrlY = (baseY + topY)/2;
    const path = `M ${centerX} ${baseY} Q ${ctrlX} ${ctrlY} ${centerX} ${topY}`;
    tallo.setAttribute("d", path);
    grupoFlor.appendChild(tallo);

    // Hoja
    const hoja = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    hoja.setAttribute("class", "hoja");
    hoja.setAttribute("cx", centerX + 15);
    hoja.setAttribute("cy", (baseY + topY)/2);
    hoja.setAttribute("rx", 25);
    hoja.setAttribute("ry", 50);
    hoja.setAttribute("transform", `rotate(-30 ${centerX + 15} ${(baseY + topY)/2})`);
    grupoFlor.appendChild(hoja);

    // Flor en punta
    const florG = document.createElementNS("http://www.w3.org/2000/svg", "g");
    florG.setAttribute("transform", `translate(${centerX},${topY})`);
    grupoFlor.appendChild(florG);

    const numPetalos = 24;
    for (let i = 0; i < numPetalos; i++) {
        const angle = (360 / numPetalos) * i;
        const petalo = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
        petalo.setAttribute("class", "petalo");
        petalo.setAttribute("rx", 12);
        petalo.setAttribute("ry", 35);
        petalo.style.transform = `rotate(${angle}deg) translateY(-35px) scale(0.5)`;
        petalo.style.setProperty('--angle', `${angle}deg`);
        petalo.style.animationDelay = `${i*0.05 + 0.8}s`;
        florG.appendChild(petalo);
    }

    // Centro
    const centro = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    centro.setAttribute("class", "centro");
    centro.setAttribute("cx", 0);
    centro.setAttribute("cy", 0);
    centro.setAttribute("r", 0);
    florG.appendChild(centro);
}

// --- Mensaje animado ---
function mostrarMensaje(texto, element) {
    let i = 0;
    const interval = setInterval(() => {
        if(i < texto.length) {
            element.innerHTML += texto.charAt(i);
            i++;
        } else clearInterval(interval);
    }, 150);
}

// --- Crear nubes ---
function crearNubes() {
    for(let i=0;i<5;i++){
        const nube = document.createElement("div");
        nube.classList.add("nube");
        nube.style.width = `${50 + Math.random()*100}px`;
        nube.style.height = `${30 + Math.random()*50}px`;
        nube.style.top = `${50 + Math.random()*150}px`;
        nube.style.left = `${-200 - Math.random()*300}px`;
        nube.style.animationDuration = `${20 + Math.random()*20}s`;
        document.body.appendChild(nube);
    }
}

// --- Iniciar ---
window.addEventListener("load", () => {
    crearRamo();
    mostrarMensaje("Loida, te amo 💖", mensaje);
    crearNubes();
});
