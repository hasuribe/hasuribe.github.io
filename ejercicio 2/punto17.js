var totalEdad = 0;
var mayoresEdad = 0;
for (var i = 1; i <= 30; i++) {
    var edad = parseInt(prompt("Ingresa la edad del estudiante " + i + ":"));
    totalEdad += edad;
    if (edad >= 18) {
        mayoresEdad++;
    }
}
var promedio = totalEdad / 30;
alert("El promedio de edad es: " + promedio.toFixed(2));
alert("El total de edades sumadas es: " + totalEdad);
alert("Cantidad de estudiantes mayores de edad: " + mayoresEdad);
