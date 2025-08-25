var totalVendido = 0;
var ventasMayores100k = 0;
for (var i = 1; i <= 15; i++) {
    var venta = parseFloat(prompt("Ingresa el valor de la venta #" + i + ":"));
    totalVendido += venta;
    if (venta > 100000) {
        ventasMayores100k++;
    }
}
var promedio = totalVendido / 15;
alert("El total vendido es: $" + totalVendido);
alert("El promedio por venta es: $" + promedio.toFixed(2));
alert("Cantidad de ventas mayores a $100.000: " + ventasMayores100k);
