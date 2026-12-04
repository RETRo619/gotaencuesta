// PREGUNTAS Y MISIONES DEL JUEGO
let preguntas = [
 {categoria:"EN CASA", pregunta:"Mientras te cepillas los dientes, ¿qué debes hacer?", opciones:["Cerrar la llave","Dejarla abierta","Jugar con el agua"], respuesta:0, explicacion:"¡Correcto! Cerrar la llave evita desperdiciar agua."},
 {categoria:"EN EL BAÑO", pregunta:"¿Cuál es la mejor forma de ahorrar agua al bañarte?", opciones:["Llenar la tina","Tomar una ducha corta","Dejar correr el agua"], respuesta:1, explicacion:"¡Muy bien! Una ducha corta ayuda a ahorrar agua."},
 {categoria:"EN CASA", pregunta:"Descubres una llave que gotea. ¿Qué haces?", opciones:["La ignoro","No hago nada","Aviso para que la reparen"], respuesta:2, explicacion:"¡Así se hace! Reparar fugas evita perder agua."},
 {categoria:"EN EL JARDÍN", pregunta:"¿Cuándo es mejor regar las plantas?", opciones:["Al mediodía","Por la mañana temprano o al atardecer","Cuando hace más calor"], respuesta:1, explicacion:"¡Exacto! En esas horas se evapora menos agua."},
 {categoria:"EN LA COCINA", pregunta:"¿Cómo puedes lavar frutas y verduras ahorrando agua?", opciones:["En un recipiente","Con la llave abierta todo el tiempo","Con la manguera"], respuesta:0, explicacion:"¡Excelente! Un recipiente ayuda a aprovechar mejor el agua."},
 {categoria:"EN LA ESCUELA", pregunta:"Ves una llave abierta en el patio. ¿Qué haces?", opciones:["Sigo caminando","La cierro si es seguro o aviso","La dejo abierta"], respuesta:1, explicacion:"¡Buena decisión! Así evitamos el desperdicio."},
 {categoria:"NATURALEZA", pregunta:"¿Qué debemos hacer con los ríos y lagos?", opciones:["Tirar basura","Usarlos como basurero","Mantenerlos limpios"], respuesta:2, explicacion:"¡Correcto! El agua limpia es importante para todos."},
 {categoria:"REUTILIZAR", pregunta:"¿Qué puedes hacer con agua de lluvia recolectada de forma segura?", opciones:["Usarla para regar plantas","Beberla sin tratar","Desperdiciarla"], respuesta:0, explicacion:"¡Muy bien! Puede aprovecharse para regar."}
];

// VARIABLES DEL JUEGO
let puntos = 0;
let vidas = 3;
let racha = 0;
let numeroActual = 0;
let aciertos = 0;
let preguntasMezcladas = [];

// ELEMENTOS HTML
let pantallaInicio = document.getElementById("pantallaInicio");
let pantallaJuego = document.getElementById("pantallaJuego");
let pantallaFinal = document.getElementById("pantallaFinal");
let botonIniciar = document.getElementById("botonIniciar");
let botonSiguiente = document.getElementById("botonSiguiente");
let botonReiniciar = document.getElementById("botonReiniciar");
let textoPuntos = document.getElementById("puntos");
let textoVidas = document.getElementById("vidas");
let textoRacha = document.getElementById("racha");
let textoProgreso = document.getElementById("textoProgreso");
let porcentaje = document.getElementById("porcentaje");
let barraProgreso = document.getElementById("barraProgreso");
let categoria = document.getElementById("categoria");
let pregunta = document.getElementById("pregunta");
let opciones = document.getElementById("opciones");
let mensaje = document.getElementById("mensaje");

// BOTONES
botonIniciar.addEventListener("click", iniciarJuego);
botonReiniciar.addEventListener("click", iniciarJuego);
botonSiguiente.addEventListener("click", siguientePregunta);

// MEZCLAR LAS PREGUNTAS PARA QUE CAMBIEN DE ORDEN EN CADA PARTIDA
function mezclarPreguntas() {
    preguntasMezcladas = preguntas.slice();
    for (let i = preguntasMezcladas.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temporal = preguntasMezcladas[i];
        preguntasMezcladas[i] = preguntasMezcladas[j];
        preguntasMezcladas[j] = temporal;
    }
}

// INICIAR O REINICIAR EL JUEGO
function iniciarJuego() {
    puntos = 0;
    vidas = 3;
    racha = 0;
    numeroActual = 0;
    aciertos = 0;
    mezclarPreguntas();
    pantallaInicio.classList.add("oculto");
    pantallaFinal.classList.add("oculto");
    pantallaJuego.classList.remove("oculto");
    actualizarDatos();
    mostrarPregunta();
}

// ACTUALIZAR PUNTOS, VIDAS Y BARRA DE PROGRESO
function actualizarDatos() {
    textoPuntos.textContent = puntos;
    textoVidas.textContent = "❤️".repeat(vidas) + "🖤".repeat(3 - vidas);
    textoRacha.textContent = racha + " 🔥";
    let avance = (numeroActual / preguntasMezcladas.length) * 100;
    barraProgreso.style.width = avance + "%";
    porcentaje.textContent = Math.round(avance) + "%";
    textoProgreso.textContent = "Misión " + (numeroActual + 1) + " de " + preguntasMezcladas.length;
}

// MOSTRAR LA PREGUNTA ACTUAL
function mostrarPregunta() {
    let actual = preguntasMezcladas[numeroActual];
    categoria.textContent = actual.categoria;
    pregunta.textContent = actual.pregunta;
    opciones.innerHTML = "";
    mensaje.textContent = "Elige la mejor opción.";
    botonSiguiente.classList.add("oculto");

    for (let i = 0; i < actual.opciones.length; i++) {
        let boton = document.createElement("button");
        boton.textContent = actual.opciones[i];
        boton.classList.add("opcion");
        boton.addEventListener("click", function() {
            comprobarRespuesta(i, boton);
        });
        opciones.appendChild(boton);
    }
    actualizarDatos();
}

// COMPROBAR SI LA RESPUESTA ES CORRECTA
function comprobarRespuesta(opcionElegida, botonElegido) {
    let actual = preguntasMezcladas[numeroActual];
    let botones = opciones.querySelectorAll("button");

    // Desactivar botones para evitar responder varias veces
    for (let i = 0; i < botones.length; i++) {
        botones[i].disabled = true;
    }

    if (opcionElegida === actual.respuesta) {
        puntos = puntos + 10;
        aciertos = aciertos + 1;
        racha = racha + 1;
        botonElegido.classList.add("correcta");
        mensaje.textContent = actual.explicacion;

        if (racha === 3) {
            puntos = puntos + 5;
            mensaje.textContent += " ¡Racha de 3! Ganaste 5 puntos extra. ⭐";
            racha = 0;
        }
    } else {
        vidas = vidas - 1;
        racha = 0;
        botonElegido.classList.add("incorrecta");
        botones[actual.respuesta].classList.add("correcta");
        mensaje.textContent = "¡Casi! " + actual.explicacion;
    }

    actualizarDatos();
    if (vidas === 0) {
        botonSiguiente.textContent = "Ver resultado";
    } else {
        botonSiguiente.textContent = "Siguiente misión →";
    }
    botonSiguiente.classList.remove("oculto");
}

// PASAR A LA SIGUIENTE PREGUNTA
function siguientePregunta() {
    numeroActual = numeroActual + 1;
    if (numeroActual < preguntasMezcladas.length && vidas > 0) {
        mostrarPregunta();
    } else {
        terminarJuego();
    }
}

// MOSTRAR EL RESULTADO FINAL
function terminarJuego() {
    pantallaJuego.classList.add("oculto");
    pantallaFinal.classList.remove("oculto");
    document.getElementById("puntosFinal").textContent = puntos;
    document.getElementById("aciertosFinal").textContent = aciertos + " / " + preguntasMezcladas.length;

    let titulo = document.getElementById("tituloFinal");
    let icono = document.getElementById("iconoFinal");
    let resultado = document.getElementById("resultado");
    let mensajeFinal = document.getElementById("mensajeFinal");

    if (vidas === 0) {
        titulo.textContent = "¡No te rindas!";
        icono.textContent = "💙";
        resultado.textContent = "Te quedaste sin vidas, pero puedes intentarlo otra vez.";
        mensajeFinal.textContent = "Cada intento te enseña una nueva forma de cuidar el agua.";
    } else if (puntos >= 75) {
        titulo.textContent = "¡Héroe del agua!";
        icono.textContent = "🏆";
        resultado.textContent = "¡Increíble! Ayudaste muchísimo a Gotita.";
        mensajeFinal.textContent = "¡Eres un gran ejemplo para cuidar nuestro planeta!";
    } else if (puntos >= 40) {
        titulo.textContent = "¡Muy buen trabajo!";
        icono.textContent = "🌟";
        resultado.textContent = "Gotita está feliz con tu ayuda.";
        mensajeFinal.textContent = "Sigue practicando buenos hábitos para ahorrar agua.";
    } else {
        titulo.textContent = "¡Misión terminada!";
        icono.textContent = "💧";
        resultado.textContent = "Gracias por jugar y aprender con Gotita.";
        mensajeFinal.textContent = "Recuerda: cada gota cuenta. ¡Puedes mejorar tu puntuación!";
    }

    barraProgreso.style.width = "100%";
    porcentaje.textContent = "100%";
}
