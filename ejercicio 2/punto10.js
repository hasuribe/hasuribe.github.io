var total = 0;
for (var i = 1; i <= 30; i++) {
    var produccion = parseFloat(prompt("Ingresa la producción de arroz del día " + i + " (en toneladas):"));
    total += produccion;
}
var promedio = total / 30;
alert("El total producido en 30 días es: " + total + " toneladas.");
alert("El promedio diario de producción es: " + promedio.toFixed(2) + " toneladas.");