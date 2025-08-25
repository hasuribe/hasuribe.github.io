var total = 0;
var librosMasDe50k = 0;
for (var i = 1; i <= 25; i++) {
    var precio = parseFloat(prompt("Ingresa el precio del libro vendido #" + i + ":"));
    total += precio;
    if (precio > 50000) {
        librosMasDe50k++;
    }
}
var promedio = total / 25;
alert("El total vendido en libros es: $" + total);
alert("El promedio por libro es: $" + promedio.toFixed(2));
alert("Cantidad de libros que costaron más de $50.000: " + librosMasDe50k);
