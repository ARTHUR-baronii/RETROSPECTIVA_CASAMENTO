const container = document.getElementById("coracoes");

function criarCoracao() {
    const coracao = document.createElement("div");

    coracao.innerHTML = "♥";
    coracao.classList.add("coracao");

    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.animationDuration = (3 + Math.random() * 5) + "s";
    coracao.style.opacity = Math.random();

    container.appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 8000);
}

setInterval(criarCoracao, 500);