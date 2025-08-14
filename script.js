setTimeout(function () {
    document.querySelector(".image-container").style.backgroundImage = "url('imagens/Pietro10.jpg')";
}, 8000);


setTimeout(function () {
    document.getElementById("meuTexto").innerHTML = "Pietro Faz 10";
}, 8000);


function countdown() {
    const targetDate = new Date("August 25, 2025 00:00:00").getTime();
    const now = new Date().getTime();
    const timeLeft = targetDate - now;

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        days + "D " + hours + "H " + minutes + "M " + seconds + "S ";

    if (timeLeft < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "Feliz Aniversário, Pietro";
    }
}

const x = setInterval(countdown, 1000);

