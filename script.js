// Función principal para controlar la partida
function iniciarPartida() {
  let puntosJugador = 0;
  let puntosCPU = 0;

  // Condición de corte: El bucle se repite solo si NINGUNO ha llegado a 3 victorias
  while (puntosJugador < 3 && puntosCPU < 3) {
    
    let eleccionUsuario = prompt("Escribe tu opción (Piedra, Papel o Tijera):");

    // Si el usuario cancela la ventana
    if (eleccionUsuario === null) {
      alert("Has abandonado la partida.");
      return;
    }

    // Normalización de texto: se quitan espacios extras y se pasa todo a minúsculas
    let opcionLimpia = eleccionUsuario.trim().toLowerCase();

    // Verificación de opción válida
    if (opcionLimpia !== "piedra" && opcionLimpia !== "papel" && opcionLimpia !== "tijera") {
      alert("jugada inválida. EscrIbE Piedra, Papel o Tijera.");
      continue;
    }

    // Generar la elección de la computadora utilizando Math.random()
    let numeroAleatorio = Math.random();
    let opcionCPU = "";

    if (numeroAleatorio < 1 / 3) {
      opcionCPU = "piedra";
    } else if (numeroAleatorio < 2 / 3) {
      opcionCPU = "papel";
    } else {
      opcionCPU = "tijera";
    }

    // Impresión por consola con Template Literal
    console.log(`La CPU seleccionó: ${opcionCPU}`);

    // Evaluación de resultados por ronda
    if (opcionLimpia === opcionCPU) {
      alert(`Hubo un empate en esta ronda, ambos sacaron ${opcionLimpia}.`);
    } else if (
      (opcionLimpia === "piedra" && opcionCPU === "tijera") ||
      (opcionLimpia === "papel" && opcionCPU === "piedra") ||
      (opcionLimpia === "tijera" && opcionCPU === "papel")
    ) {
      puntosJugador++; // Acumulador jugador
      alert(`¡Punto para ti! ${opcionLimpia} le gana a ${opcionCPU}.\nPuntaje actual: Vos ${puntosJugador} - CPU ${puntosCPU}`);
    } else {
      puntosCPU++; // Acumulador CPU
      alert(`Punto para la computadora. ${opcionCPU} supera a ${opcionLimpia}.\nPuntaje actual: Vos ${puntosJugador} - CPU ${puntosCPU}`);
    }
  }

  // Operador ternario para anunciar al ganador definitivo
  let resultadoFinal = puntosJugador === 3 
    ? `¡Victoria final! Le ganaste a la máquina con un marcador de ${puntosJugador} a ${puntosCPU}.` 
    : `Fin del juego. La computadora ganó la partida ${puntosCPU} a ${puntosJugador}.`;

  alert(resultadoFinal);
}