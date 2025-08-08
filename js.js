// Variável que controla se o semáforo automático está ligado ou não
let isRunning = false;

// Variáveis que vão guardar os temporizadores (setTimeout)
let timeoutRed, timeoutGreen, timeoutYellow;

// Eventos de clique nos botões manuais
document.getElementById('stopButton').onclick = illuminateRed;    // Botão "Stop" acende o vermelho
document.getElementById('slowButton').onclick = illuminateYellow; // Botão "Slow" acende o amarelo
document.getElementById('goButton').onclick = illuminateGreen;    // Botão "Go" acende o verde

// Função que acende a luz vermelha
function illuminateRed() {
  clearLights(); // Apaga todas as luzes
  document.getElementById('stopLight').style.backgroundColor = "red"; // Acende vermelho
}

// Função que acende a luz amarela
function illuminateYellow() {
  clearLights(); // Apaga todas as luzes
  document.getElementById('slowLight').style.backgroundColor = "yellow"; // Acende amarelo
}

// Função que acende a luz verde
function illuminateGreen() {
  clearLights(); // Apaga todas as luzes
  document.getElementById('goLight').style.backgroundColor = "green"; // Acende verde
}

// Função que inicia o ciclo automático do semáforo
function startTrafficLightCycle() {
  if (!isRunning) return; // Se não estiver rodando, não faz nada

  illuminateRed(); // Começa acendendo o vermelho

  // Após 4 segundos, acende o amarelo
  timeoutRed = setTimeout(() => {
    illuminateYellow();

    // Após 2 segundos de amarelo, acende o verde
    timeoutYellow = setTimeout(() => {
      illuminateGreen();

      // Após 5 segundos de verde, reinicia o ciclo
      timeoutGreen = setTimeout(() => {
        startTrafficLightCycle(); // Chama a função de novo (loop)
      }, 5000); // Verde por 5 segundos

    }, 2000); // Amarelo por 2 segundos

  }, 4000); // Vermelho por 4 segundos
}

// Função para parar o ciclo automático
function stopTrafficLightCycle() {
  // Cancela os temporizadores ativos
  clearTimeout(timeoutRed);
  clearTimeout(timeoutYellow);
  clearTimeout(timeoutGreen);

  // Apaga todas as luzes
  clearLights();
}

// Evento do botão "Iniciar/Parar"
document.getElementById("toggleButton").onclick = function () {
  isRunning = !isRunning; // Alterna entre rodando ou parado

  if (isRunning) {
    this.textContent = "Parar";        // Altera o texto do botão para "Parar"
    startTrafficLightCycle();          // Começa o ciclo automático
  } else {
    this.textContent = "Iniciar";      // Altera o texto para "Iniciar"
    stopTrafficLightCycle();           // Para o ciclo e apaga as luzes
  }
};

// Função que apaga todas as luzes (volta para cor apagada)
function clearLights() {
  document.getElementById('stopLight').style.backgroundColor = "#111";
  document.getElementById('slowLight').style.backgroundColor = "#111";
  document.getElementById('goLight').style.backgroundColor = "#111";
}
