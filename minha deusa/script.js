
const entrar = document.getElementById("entrar");
const foto = document.getElementById("foto");

const audio = document.getElementById("audio");
const play = document.getElementById("play");

entrar.addEventListener("click", () => {
    foto.scrollIntoView({
        behavior: "smooth"
    });
});

play.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
            play.textContent = "Ⅱ Pausar música";
        } catch (erro) {
            alert("Não foi possível tocar a música. Confira o arquivo Anjos.mp3.");
        }
    } else {
        audio.pause();
        play.textContent = "▶ Tocar música";
    }
});

audio.addEventListener("ended", () => {
    play.textContent = "▶ Tocar música";
});
