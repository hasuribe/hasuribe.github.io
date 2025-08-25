var puntajeGlobal = parseInt(prompt('Ingresa el puntaje global de las pruebas Saber 11:'));
var matematicas = parseInt(prompt('Ingresa el puntaje en matemáticas:'));
var lectura = parseInt(prompt('Ingresa el puntaje en lectura crítica:'));

var clasificacion = "";
if (puntajeGlobal > 350) {
    clasificacion = "excelente";
} else if (puntajeGlobal >= 250 && puntajeGlobal <= 350) {
    clasificacion = "bueno";
} else {
    clasificacion = "insuficiente";
}

alert("El puntaje global es " + clasificacion);

if (matematicas > 70 && lectura > 70) {
    alert("El estudiante es recomendado para beca.");
}