var total = 0;
var parcelasMasDe6 = 0;
for (var i = 1; i <= 10; i++) {
    var produccion = parseFloat(prompt("Ingresa la producción en toneladas de la parcela " + i + ":"));
    total += produccion;
    if (produccion > 6) {
        parcelasMasDe6++;
    }
}
var promedio = total / 10;
alert("El total producido en 10 parcelas es: " + total + " toneladas.");
alert("El promedio por parcela es: " + promedio.toFixed(2) + " toneladas.");
alert("Cantidad de parcelas con más de 6 toneladas: " + parcelasMasDe6);
