var kilos = parseInt(prompt('Ingresa la cantidad de kilos de mango:'));
var comprador = prompt('¿El comprador es un supermercado? (si/no)').toLowerCase();
var pago = prompt('¿El pago es en efectivo? (si/no)').toLowerCase();

var precioPorKilo = kilos > 500 ? 1000 : 1200;
var total = precioPorKilo * kilos;

if (comprador === 'si') {
    total = total - (total * 0.05);
}
if (pago === 'si') {
    total = total - (total * 0.10);
}

alert("El valor total a pagar por la cosecha es: $" + total);
