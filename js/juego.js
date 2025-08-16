const buttons = document.querySelectorAll("button.complete");
const progressBar = document.getElementById("progress");
const resetBtn = document.getElementById("reset");
const totalLevels = buttons.length; // This will be 0 initially if no buttons with class "complete" are found in index.html

let completedLevels = JSON.parse(localStorage.getItem("completedLevels")) || 0;
updateProgress();

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    
    const level = parseInt(btn.parentElement.getAttribute("data-level"));
    if (level > completedLevels) {
      completedLevels = level;
      localStorage.setItem("completedLevels", JSON.stringify(completedLevels));
      updateProgress();
    }
    alert("¡Nivel " + level + " completado! 🎉");
  });
});

if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        completedLevels = 0;
        localStorage.setItem("completedLevels", JSON.stringify(completedLevels));
        updateProgress();
    });
}


function updateProgress() {

  if (progressBar && totalLevels > 0) { 
    const percent = (completedLevels / totalLevels) * 100;
    progressBar.style.width = percent + "%";
  } else if (progressBar) { 
      progressBar.style.width = "0%";
  }
}

function verificarVF() {
  const vf = document.getElementById("vf1").value;
  const resultado = document.getElementById("resultadoVF");

  if (vf === "falso") {
    resultado.textContent = "✅ ¡Correcto!";
    resultado.style.color = "lightgreen";
  } else if (vf === "verdadero") {
    resultado.textContent = "❌ Incorrecto. La indentación en Python es crucial para definir bloques de código y la estructura de control, no es solo una cuestión de estilo.";
    resultado.style.color = "salmon";
  } else {
    resultado.textContent = "⚠️ Por favor seleccioná una opción.";
    resultado.style.color = "orange";
  }
}

// Verifica la respuesta 1 de Juego2.html
function verificarMultiple() {
  const multi = document.getElementById("multi").value;
  const resultado = document.getElementById("resultadoMulti");
  switch (multi) {
  case "A":
    resultado.textContent = "❌  Incorrecto. Solo se imprime 'Camino incorrecto' si la entrada NO es un número par. .";
    resultado.style.color = "salmon";
    break;
  case "B":
    resultado.textContent = "✅  Correcto. La entrada es un número par (18), por lo tanto, se imprime 'Continúa avanzando' ";
    resultado.style.color = "lightgreen";
    break;
  case "C":
    resultado.textContent = "❌ Incorrecto. No hay errores.";
    resultado.style.color = "salmon";
    break;
  default:
    resultado.textContent = "⚠️ Por favor seleccioná una opción.";
    resultado.style.color = "orange";
}

}
// Verifica la respuesta 2 de Juego2.html
function verificarMultiple2() {
  const multi2 = document.getElementById("multi2").value;
  const resultado = document.getElementById("resultadoMulti2");
  switch (multi2) {
    case "A":
      resultado.textContent = "❌ Incorrecto. Si las cajas son ROJAS: La condición que se cumple es la primera.";
      resultado.style.color = "salmon";
      break;
    case "B":
      resultado.textContent = "✅  Correcto. El primer condicional se cumple. Se duplican los diamantes.";
      resultado.style.color = "lightgreen";     
      break;
    case "C":
      resultado.textContent = "❌ Incorrecto. Si las cajas son ROJAS: La condición que se cumple es la primera.";
      resultado.style.color = "salmon";
      break;
    case "D":
      resultado.textContent = "❌ Incorrecto. Si las cajas son ROJAS: La condición que se cumple es la primera.";
      resultado.style.color = "salmon";
      break;
    case "E":
      resultado.textContent = "❌ Incorrecto. Si las cajas son ROJAS: La condición que se cumple es la primera.";
      resultado.style.color = "salmon";
      break;
    default:
      resultado.textContent = "⚠️ Por favor seleccioná una opción.";
      resultado.style.color = "orange";
  }

  
}

function verificarMultiple3() {
  const respuesta = document.getElementById("multi3").value;
  const resultado = document.getElementById("resultadoMulti3");
  resultado.textContent = (respuesta === "A")
    ? "✅ ¡Correcto! La entrada es un número impar (17), por lo tanto se imprime 'Camino es incorrecto'."
    : "❌ Incorrecto. Revisá la condición del if.";
}

function verificarCompletar() {
  const valor = document.getElementById("completar").value.trim().toLowerCase();
  const resultado = document.getElementById("resultadoCompletar");

  if (valor === "if") {
    resultado.textContent = "✅ Correcto. Toda condición en Python comienza con 'if'.";
    resultado.style.color = "lightgreen";
  } else if (valor) {
    resultado.textContent = "❌ Incorrecto. La palabra correcta es 'if'.";
    resultado.style.color = "salmon";
  } else {
    resultado.textContent = "⚠️ Ingresá una respuesta.";
    resultado.style.color = "orange";
  }
}

function verificarVF2() {
  const respuesta = document.getElementById("vf2").value;
  const resultado = document.getElementById("resultadoVF2");
  resultado.textContent = (respuesta === "verdadero")
    ? "✅ ¡Correcto!"
    : "❌ Incorrecto. La indentación es obligatoria en Python.";
}

function verificarVF3() {
  const respuesta = document.getElementById("vf3").value;
  const resultado = document.getElementById("resultadoVF3");
  resultado.textContent = (respuesta === "falso")
    ? "✅ ¡Correcto!"
    : "❌ Incorrecto. `else` no verifica condiciones, solo actúa si las anteriores fallan.";
}

function verificarVF4() {
  const respuesta = document.getElementById("vf4").value;
  const resultado = document.getElementById("resultadoVF4");
  resultado.textContent = (respuesta === "verdadero")
    ? "✅ ¡Correcto!"
    : "❌ Incorrecto. `elif` es opcional y permite múltiples condiciones.";
}


function verificarCompletar2() {
  const respuesta = document.getElementById("completar2").value.trim().toLowerCase();
  const resultado = document.getElementById("resultadoCompletar2");
  resultado.textContent = (respuesta === "elif")
    ? "✅ ¡Correcto!"
    : "❌ Incorrecto. La palabra correcta es 'elif'.";
}

function verificarCompletar3() {
  const respuesta = document.getElementById("completar3").value.trim().toLowerCase();
  const resultado = document.getElementById("resultadoCompletar3");
  resultado.textContent = (respuesta === "else")
    ? "✅ ¡Correcto!"
    : "❌ Incorrecto. La palabra correcta es 'else'.";
}