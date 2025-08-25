

var totalIngresos = 0;
var productosMasDe10000 = 0;
for (var i = 1; i <= 50; i++) {
    var precio = parseFloat(prompt("Ingresa el precio del producto vendido #" + i + ":"));
    totalIngresos += precio;
    if (precio > 10000) {
        productosMasDe10000++;
    }
}
var promedio = totalIngresos / 50;
alert("El total de ingresos es: $" + totalIngresos);
alert("El promedio por producto es: $" + promedio.toFixed(2));
alert("Cantidad de productos que costaron más de $10.000: " + productosMasDe10000);