var totalTiempo = 0;
var menorTiempo = Infinity;
var tiempos = [];
for (var i = 1; i <= 20; i++) {
    var tiempo = parseFloat(prompt("Ingresa el tiempo del corredor " + i + " (en minutos):"));
    tiempos.push(tiempo);
    totalTiempo += tiempo;
    if (tiempo < menorTiempo) {
        menorTiempo = tiempo;
    }
}
var promedio = totalTiempo / 20;
var debajoPromedio = 0;
for (var i = 0; i < tiempos.length; i++) {
    if (tiempos[i] < promedio) {
        debajoPromedio++;
    }
}
alert("El promedio de tiempo es: " + promedio.toFixed(2) + " minutos.");
alert("El menor tiempo fue: " + menorTiempo + " minutos.");
alert("Cantidad de corredores por debajo del promedio: " + debajoPromedio);
