var total = 0;
var superan4 = 0;
var debajo3 = 0;
for (var i = 1; i <= 20; i++) {
    var promedioEst = parseFloat(prompt("Ingresa el promedio del estudiante " + i + ":"));
    total += promedioEst;
    if (promedioEst > 4.0) {
        superan4++;
    }
    if (promedioEst < 3.0) {
        debajo3++;
    }
}
var promedioGeneral = total / 20;
alert("El promedio general es: " + promedioGeneral.toFixed(2));
alert("Cantidad de estudiantes que superaron 4.0: " + superan4);
alert("Cantidad de estudiantes por debajo de 3.0: " + debajo3);
