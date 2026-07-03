const tela1 = document.getElementById("tela1");
const tela2 = document.getElementById("tela2");
const tela3 = document.getElementById("tela3");

const botao1 = document.getElementById("botao1");
const botao2 = document.getElementById("botao2");

const musica = document.getElementById("musica");
const botaoMusica = document.getElementById("botao-musica");

const personagem = document.getElementById("personagem");
const carta = document.getElementById("carta");

let tocando = false;
let andando = false;

botao1.addEventListener("click", () => {
    tela1.classList.add("escondido");
    tela2.classList.remove("escondido");
});

botao2.addEventListener("click", () => {
    tela2.classList.add("escondido");
    tela3.classList.remove("escondido");
});

botaoMusica.addEventListener("click", () => {
    if (!tocando) {
        musica.play();
        tocando = true;
        botaoMusica.textContent = "⏸️";
    } else {
        musica.pause();
        tocando = false;
        botaoMusica.textContent = "🎵";
    }
});

const cartaFinal = document.getElementById("carta-final");
const textoCarta = document.getElementById("texto-carta");

carta.addEventListener("click", () => {

    if (andando) return;
    andando = true;

    let posX = 20;
    const limite = window.innerWidth - 350;

    const mover = setInterval(() => {

        if (posX >= limite) {
            clearInterval(mover);
            andando = false;

            // abre carta final
            setTimeout(() => {
                cartaFinal.classList.remove("escondido");
                cartaFinal.classList.add("mostrar");
            }, 300);

            return;
        }

        posX += 4;
        personagem.style.left = posX + "px";

    }, 16);

});