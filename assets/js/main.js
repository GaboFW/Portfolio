function $(id) {
    return document.getElementById(id);
}

$("btn-ver").addEventListener("click", () => {
    const rutaCv = "assets/docs/CVGabrielFernandezWaisberg.pdf";

    window.open(rutaCv, "_blank");
});

$("year").textContent = new Date().getFullYear();

const linkEmail = $("link-email");

linkEmail.addEventListener("click", async (e) => {
    e.preventDefault();

    try {
        await navigator.clipboard.writeText(linkEmail.textContent);

        const textoOriginal = linkEmail.textContent;
        linkEmail.textContent = "¡Copiado!";

        setTimeout(() => {
            linkEmail.textContent = textoOriginal;
        }, 1500);
    } catch (err) {
        console.error("No se pudo copiar el email:", err);
    }
});
