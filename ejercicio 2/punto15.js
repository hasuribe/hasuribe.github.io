var total = 0;
var parcelasMasDe5 = 0;
for (var i = 1; i <= 12; i++) {
    var produccion = parseFloat(prompt("Ingresa la producción en toneladas de la parcela " + i + ":"));
    total += produccion;
    if (produccion > 5) {
        parcelasMasDe5++;
    }
}
var promedio = total / 12;
alert("El total producido en 12 parcelas es: " + total + " toneladas.");
alert("El promedio por parcela es: " + promedio.toFixed(2) + " toneladas.");
alert("Cantidad de parcelas con más de 5 toneladas: " + parcelasMasDe5);