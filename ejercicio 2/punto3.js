var promedio = parseFloat(prompt('Ingresa el promedio:'));
var estrato = parseInt(prompt('Ingresa el estrato '));

if (promedio >= 4.5 && promedio <= 5.0) {
    alert("obtienes una beca total");
} else if (promedio >= 4.0 && promedio < 4.5) {
    alert("obtienes una beca del 50%");
} else if (promedio < 4.0) {
    alert("no obtienes beca");
}