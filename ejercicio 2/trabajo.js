var edad = parseInt(prompt('Ingresa la edad '));
var nombre = prompt('Ingresa el nombre ');
if (edad >= 18) {
    alert("su nombre es " + nombre + " y es mayor de edad porque tiene " + edad);
} else {
    alert("su nombre es " + nombre + " y es menor de edad porque tiene " + edad);
}

var cantidad = parseInt(prompt('Ingresa la cantidad de personas '));
var mayor = 0;
var edades = 0;
var promedio = 0;
for (var i = 1; i <= cantidad; i++) {
    edades = Number(prompt("ingrese la edad de la persona " + i));
    promedio = promedio + edades;
    if (edades > mayor) {
        mayor = edades;
    }
}
alert("el mayor de las edades es " + mayor);
promedio = promedio / cantidad;
alert("el promedio de las edades es " + promedio);