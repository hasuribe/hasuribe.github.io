var total = 0;
var aprobados = 0;
var perdidos = 0;
for (var i = 1; i <= 25; i++) {
    var nota = parseFloat(prompt("Ingresa la nota del estudiante " + i + ":"));
    total += nota;
    if (nota >= 3.0) {
        aprobados++;
    } else {
        perdidos++;
    }
}
var promedio = total / 25;
alert("El promedio general es: " + promedio.toFixed(2));
alert("Cantidad de estudiantes aprobados: " + aprobados);
alert("Cantidad de estudiantes que perdieron: " + perdidos);