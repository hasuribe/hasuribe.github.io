var total = 0;
var mayores = 0;
for (var i = 1; i <= 20; i++) {
    var venta = parseFloat(prompt("Ingresa el valor de la venta #" + i + ":"));
    total += venta;
    if (venta > 50000) {
        mayores++;
    }
}
var promedio = total / 20;
alert("El total vendido es: $" + total);
alert("Número de ventas mayores a $50.000: " + mayores);
alert("El promedio por venta es: $" + promedio.toFixed(2));