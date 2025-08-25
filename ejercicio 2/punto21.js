var total = 0;
var lotesMasDe8 = 0;
for (var i = 1; i <= 10; i++) {
    var produccion = parseFloat(prompt("Ingresa la producción en toneladas del lote " + i + ":"));
    total += produccion;
    if (produccion > 8) {
        lotesMasDe8++;
    }
}
var promedio = total / 10;
alert("El total producido en 10 lotes es: " + total + " toneladas.");
alert("El promedio por lote es: " + promedio.toFixed(2) + " toneladas.");
alert("Cantidad de lotes con más de 8 toneladas: " + lotesMasDe8);
