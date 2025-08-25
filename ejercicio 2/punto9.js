var consumo = parseInt(prompt('Ingresa el consumo mensual en kWh:'));
var estrato = parseInt(prompt('Ingresa el estrato del usuario:'));

var tarifa = 0;
if (consumo < 200) {
    tarifa = consumo * 500;
} else if (consumo >= 200 && consumo <= 400) {
    tarifa = consumo * 700;
} else {
    tarifa = consumo * 900;
}

if (estrato === 1 || estrato === 2) {
    tarifa = tarifa - (tarifa * 0.20);
}

alert("El valor a pagar por energía eléctrica es: $" + tarifa);