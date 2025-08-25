

var totalPasajeros = 0;
var viajesMasDe40 = 0;
for (var i = 1; i <= 15; i++) {
    var pasajeros = parseInt(prompt("Ingresa la cantidad de pasajeros del viaje " + i + ":"));
    totalPasajeros += pasajeros;
    if (pasajeros > 40) {
        viajesMasDe40++;
    }
}
var promedio = totalPasajeros / 15;
alert("El total de pasajeros transportados es: " + totalPasajeros);
alert("El promedio de pasajeros por viaje es: " + promedio.toFixed(2));
alert("Cantidad de viajes con más de 40 pasajeros: " + viajesMasDe40);