var totalGoles = 0;
var partidosMasDe3 = 0;
for (var i = 1; i <= 10; i++) {
    var goles = parseInt(prompt("Ingresa los goles anotados en el partido " + i + ":"));
    totalGoles += goles;
    if (goles > 3) {
        partidosMasDe3++;
    }
}
var promedioGoles = totalGoles / 10;
alert("El total de goles anotados es: " + totalGoles);
alert("El promedio de goles por partido es: " + promedioGoles.toFixed(2));
alert("Cantidad de partidos con más de 3 goles: " + partidosMasDe3);