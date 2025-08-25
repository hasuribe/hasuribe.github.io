var totalPanes = 0;
for (var dia = 1; dia <= 7; dia++) {
    var vendidos = parseInt(prompt("Ingresa la cantidad de panes vendidos el día " + dia + " (debería ser 100):"));
    totalPanes += vendidos;
}
var promedio = totalPanes / 7;
alert("El total de panes vendidos en 7 días es: " + totalPanes);
alert("El promedio diario de panes vendidos es: " + promedio.toFixed(2));
