let sintetizador = window.speechSynthesis;
let falaAtual = null;
let lendo = false;

function lerTexto(texto) {
  if (lendo) {
    sintetizador.cancel();
    lendo = false;
    atualizarBotoes(false);
  } else {
    falaAtual = new SpeechSynthesisUtterance(texto);
    falaAtual.lang = "pt-BR";
    falaAtual.rate = 1.0;
    falaAtual.pitch = 1.0;

    falaAtual.onend = () => {
      lendo = false;
      atualizarBotoes(false);
    };

    sintetizador.speak(falaAtual);
    lendo = true;
    atualizarBotoes(true);
  }
}

function atualizarBotoes(estadoLendo) {
  const botoes = document.querySelectorAll(".read-aloud");
  botoes.forEach(btn => {
    if (estadoLendo) {
      btn.textContent = "Parar leitura";
    } else {
      btn.textContent = "Ouvir instruções";
    }
  });
}

function aumentarFonte() {
  document.body.style.fontSize =
    (parseFloat(getComputedStyle(document.body).fontSize) + 2) + "px";
}

function diminuirFonte() {
  document.body.style.fontSize =
    (parseFloat(getComputedStyle(document.body).fontSize) - 2) + "px";
}

function toggleContraste() {
  document.body.classList.toggle("high-contrast");

  if (document.body.classList.contains("high-contrast")) {
    localStorage.setItem("contrasteAtivo", "true");
  } else {
    localStorage.setItem("contrasteAtivo", "false");
  }
}

window.onload = () => {
  if (localStorage.getItem("contrasteAtivo") === "true") {
    document.body.classList.add("high-contrast");
  }
};

