var total = 0;
var parcelasMasDe2 = 0;
for (var i = 1; i <= 8; i++) {
    var produccion = parseFloat(prompt("Ingresa la producción semanal en toneladas de la parcela " + i + ":"));
    total += produccion;
    if (produccion > 2) {
        parcelasMasDe2++;
    }
}
var promedio = total / 8;
alert("El total producido en 8 parcelas es: " + total + " toneladas.");
alert("El promedio por parcela es: " + promedio.toFixed(2) + " toneladas.");
alert("Cantidad de parcelas con más de 2 toneladas: " + parcelasMasDe2);
