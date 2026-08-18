const canvas = document.getElementById("semaforo");
const ctx = canvas.getContext("2d");

const tempoElemento = document.getElementById("tempo");
const statusElemento = document.getElementById("status");
const mensagemElemento = document.getElementById("mensagem");

const botaoMaisTempo = document.getElementById("maisTempo");
const botaoContraste = document.getElementById("altoContraste");

// Tempos de cada sinal
const tempos = {
    verde: 10,
    amarelo: 3,
    vermelho: 8
};

// Ordem do semáforo
const ordem = ["verde", "amarelo", "vermelho"];

let sinalAtual = 0;
let tempoRestante = tempos[ordem[sinalAtual]];

// Desenha o semáforo
function desenharSemaforo() {

    // Limpa o Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Caixa do semáforo
    ctx.fillStyle = "#222";
    ctx.fillRect(40, 20, 120, 390);

    // Base
    ctx.fillRect(80, 410, 40, 30);

    // Cores apagadas
    desenharLuz(100, 90, "red", false);
    desenharLuz(100, 210, "yellow", false);
    desenharLuz(100, 330, "green", false);

    // Acende a luz atual
    if (ordem[sinalAtual] === "vermelho") {
        desenharLuz(100, 90, "red", true);
    }

    if (ordem[sinalAtual] === "amarelo") {
        desenharLuz(100, 210, "yellow", true);
    }

    if (ordem[sinalAtual] === "verde") {
        desenharLuz(100, 330, "green", true);
    }
}

// Desenha cada luz
function desenharLuz(x, y, cor, ligada) {

    ctx.beginPath();
    ctx.arc(x, y, 45, 0, Math.PI * 2);

    if (ligada) {
        ctx.fillStyle = cor;
    } else {
        ctx.fillStyle = "#555";
    }

    ctx.fill();

    // Contorno para facilitar a identificação
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#fff";
    ctx.stroke();

    // Símbolo dentro da luz para ajudar pessoas daltônicas
    if (ligada) {

        ctx.fillStyle = "#000";
        ctx.font = "bold 28px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (cor === "red") {
            ctx.fillText("PARE", x, y);
        }

        if (cor === "yellow") {
            ctx.fillText("ATENÇÃO", x, y);
        }

        if (cor === "green") {
            ctx.fillText("SIGA", x, y);
        }
    }
}

// Atualiza o texto e o áudio
function atualizarSinal() {

    const sinal = ordem[sinalAtual];

    statusElemento.textContent = "Sinal " + sinal;
    tempoElemento.textContent = tempoRestante;

    desenharSemaforo();

    falar("Sinal " + sinal + ". Tempo restante: " + tempoRestante + " segundos.");
}

// Passa para o próximo sinal
function proximoSinal() {

    sinalAtual++;

    if (sinalAtual >= ordem.length) {
        sinalAtual = 0;
    }

    tempoRestante = tempos[ordem[sinalAtual]];

    atualizarSinal();
}

// Timer
setInterval(function () {

    tempoRestante--;

    if (tempoRestante <= 0) {
        proximoSinal();
    } else {
        tempoElemento.textContent = tempoRestante;
    }

}, 1000);

// Botão para solicitar mais tempo
botaoMaisTempo.addEventListener("click", function () {

    tempoRestante += 5;

    mensagemElemento.textContent =
        "Mais 5 segundos foram adicionados à travessia.";

    tempoElemento.textContent = tempoRestante;

    falar("Mais 5 segundos foram adicionados.");
});

// Botão de alto contraste
botaoContraste.addEventListener("click", function () {

    document.body.classList.toggle("alto-contraste");

    if (document.body.classList.contains("alto-contraste")) {

        botaoContraste.textContent =
            "🌈 Desativar alto contraste";

        falar("Modo de alto contraste ativado.");

    } else {

        botaoContraste.textContent =
            "🌈 Ativar alto contraste";

        falar("Modo de alto contraste desativado.");
    }
});

// Função de áudio
function falar(texto) {

    if ("speechSynthesis" in window) {

        window.speechSynthesis.cancel();

        const mensagem = new SpeechSynthesisUtterance(texto);

        mensagem.lang = "pt-BR";
        mensagem.rate = 1;

        window.speechSynthesis.speak(mensagem);
    }
}

// Inicia o semáforo
desenharSemaforo();
atualizarSinal();
