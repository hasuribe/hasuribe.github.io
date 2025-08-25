var tipo = prompt('¿Eres estudiante, adulto mayor o lo compras en preventa? (escribe: estudiante/adulto/preventa)').toLowerCase();

var valorEntrada = 20000;
if (tipo === 'estudiante') {
    valorEntrada = 15000;
} else if (tipo === 'adulto') {
    valorEntrada = 12000;
}

var preventa = prompt('¿La entrada se compra en preventa? (si/no)').toLowerCase();
if (preventa === 'si') {
    valorEntrada = valorEntrada - (valorEntrada * 0.10);
}

alert("El valor a pagar por la entrada es: $" + valorEntrada);