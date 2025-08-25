var total = 0;
var celularesMasDe1M = 0;
for (var i = 1; i <= 10; i++) {
    var precio = parseFloat(prompt("Ingresa el precio del celular vendido #" + i + ":"));
    total += precio;
    if (precio > 1000000) {
        celularesMasDe1M++;
    }
}
var promedio = total / 10;
alert("El total vendido en celulares es: $" + total);
alert("El promedio por celular es: $" + promedio.toFixed(2));
alert("Cantidad de celulares que costaron más de $1.000.000: " + celularesMasDe1M);
