var compra = parseInt(prompt('Ingresa el valor de la compra:'));
if (compra >= 100000) {
    compra = compra - (compra * 0.10);
    var efectivo = prompt('¿El pago es en efectivo? (si/no)').toLowerCase();
    if (efectivo === 'si') {
        compra = compra - (compra * 0.05);
    }
    alert("El valor final de la compra con descuentos es: " + compra);
} else {
    alert("El valor final de la compra es: " + compra);
}