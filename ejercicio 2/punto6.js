var valorCatastral = parseFloat(prompt('Ingresa el valor catastral de la vivienda:'));
var zona = prompt('¿La vivienda está ubicada en zona rural? (si/no)').toLowerCase();

var impuesto = 0;
if (valorCatastral > 200000000) {
    impuesto = valorCatastral * 0.01;
} else if (valorCatastral >= 100000000 && valorCatastral <= 200000000) {
    impuesto = valorCatastral * 0.007;
} else {
    impuesto = valorCatastral * 0.005;
}

if (zona === 'si') {
    impuesto = impuesto - (impuesto * 0.15);
}

alert("El valor del impuesto predial es: $" + impuesto);