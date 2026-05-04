// Funciones de cálculo puro requeridas
function calcularConsultasMensuales(ticketsMensuales, consultasPorTicket) {
  return ticketsMensuales * consultasPorTicket;
}

function calcularTokensEntrada(consultasMensuales, tokensEntradaPorConsulta) {
  return consultasMensuales * tokensEntradaPorConsulta;
}

function calcularTokensSalida(consultasMensuales, tokensSalidaPorConsulta) {
  return consultasMensuales * tokensSalidaPorConsulta;
}

function calcularAhorroBruto(ticketsMensuales, tiempoActual, tiempoEsperado, costeHora) {
  const minutosAhorradosPorTicket = Math.max(0, tiempoActual - tiempoEsperado);
  const horasAhorradasMensuales = (minutosAhorradosPorTicket * ticketsMensuales) / 60;
  const ahorroBrutoMensual = horasAhorradasMensuales * costeHora;

  return ahorroBrutoMensual;
}

// Lógica de interfaz de usuario
function actualizarResultados() {
  // Capturar valores del DOM
  const tickets = parseFloat(document.getElementById('tickets').value) || 0;
  const consultas = parseFloat(document.getElementById('consultas').value) || 0;
  const tokensIn = parseFloat(document.getElementById('tokensIn').value) || 0;
  const tokensOut = parseFloat(document.getElementById('tokensOut').value) || 0;
  const tActual = parseFloat(document.getElementById('tActual').value) || 0;
  const tEsperado = parseFloat(document.getElementById('tEsperado').value) || 0;
  const costeHora = parseFloat(document.getElementById('costeHora').value) || 0;

  // Realizar cálculos
  const totalConsultas = calcularConsultasMensuales(tickets, consultas);
  const totalTokensIn = calcularTokensEntrada(totalConsultas, tokensIn);
  const totalTokensOut = calcularTokensSalida(totalConsultas, tokensOut);
  const ahorro = calcularAhorroBruto(tickets, tActual, tEsperado, costeHora);

  // Formateador de números
  const formatter = new Intl.NumberFormat('es-ES');
  const currencyFormatter = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

  // Pintar en el DOM
  document.getElementById('resConsultas').innerText = formatter.format(totalConsultas);
  document.getElementById('resTokensIn').innerText = formatter.format(totalTokensIn);
  document.getElementById('resTokensOut').innerText = formatter.format(totalTokensOut);
  document.getElementById('resAhorro').innerText = currencyFormatter.format(ahorro);
}

// Conectar eventos al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const inputs = document.querySelectorAll('#calc-form input');
  inputs.forEach(input => {
    input.addEventListener('input', actualizarResultados);
  });

  // Cálculo inicial
  actualizarResultados();
});
