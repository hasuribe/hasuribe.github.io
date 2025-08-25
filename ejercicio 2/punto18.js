var totalGalones = 0;
var ventasMasDe10 = 0;
for (var i = 1; i <= 20; i++) {
    var galones = parseFloat(prompt("Ingresa la cantidad de galones vendidos en el tanque #" + i + ":"));
    totalGalones += galones;
    if (galones > 10) {
        ventasMasDe10++;
    }
}
var promedio = totalGalones / 20;
alert("El total de galones vendidos es: " + totalGalones);
alert("El promedio de galones por venta es: " + promedio.toFixed(2));
alert("Cantidad de ventas que superaron los 10 galones: " + ventasMasDe10);
