var totalNomina = 0;
var masDe2M = 0;
for (var i = 1; i <= 15; i++) {
    var sueldo = parseFloat(prompt("Ingresa el sueldo del empleado " + i + ":"));
    totalNomina += sueldo;
    if (sueldo > 2000000) {
        masDe2M++;
    }
}
var promedio = totalNomina / 15;
alert("El total de la nómina es: $" + totalNomina);
alert("El promedio de sueldo es: $" + promedio.toFixed(2));
alert("Cantidad de empleados que ganan más de $2.000.000: " + masDe2M);
