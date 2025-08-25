var totalCreditos = 0;
var mayores20M = 0;
for (var i = 1; i <= 12; i++) {
    var credito = parseFloat(prompt("Ingresa el monto del crédito otorgado #" + i + ":"));
    totalCreditos += credito;
    if (credito > 20000000) {
        mayores20M++;
    }
}
var promedio = totalCreditos / 12;
alert("El monto total de créditos otorgados es: $" + totalCreditos);
alert("El promedio por crédito es: $" + promedio.toFixed(2));
alert("Cantidad de créditos mayores a $20.000.000: " + mayores20M);
