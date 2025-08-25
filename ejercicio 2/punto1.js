var hectareas = parseInt(prompt('Ingresa el número de hectáreas cultivadas:'));
var rendimiento = parseFloat(prompt('Ingresa el rendimiento en toneladas por hectárea:'));

var totalProducido = hectareas * rendimiento;
var clasificacion = "";

if (rendimiento > 6) {
    clasificacion = "excelente";
} else if (rendimiento >= 4 && rendimiento <= 6) {
    clasificacion = "bueno";
} else {
    clasificacion = "deficiente";
}

alert("El rendimiento es " + clasificacion);

if (totalProducido > 50) {
    alert("El cultivo es destacado porque produjo " + totalProducido + " toneladas.");
} else {
    alert("El cultivo produjo " + totalProducido + " toneladas.");
}
