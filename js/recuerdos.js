// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("imgModal");
const captionText = document.getElementById("caption");
const cerrar = document.getElementsByClassName("cerrar")[0];

document.querySelectorAll(".galeria img").forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
        captionText.innerHTML = img.alt;
    });
});

cerrar.onclick = () => {
    modal.style.display = "none";
}

// Botón volver al index
document.getElementById("volverBtn").addEventListener("click", () => {
    window.location.href = "index.html";
});
