var tipo = prompt('¿Eres estudiante, adulto mayor o pasajero regular? (escribe: estudiante/adulto/pasajero)').toLowerCase();
var viajes = parseInt(prompt('¿Cuántos viajes realizaste hoy?'));

var valorPasaje = 2500;
if (tipo === 'estudiante') {
    valorPasaje = 2000;
} else if (tipo === 'adulto') {
    valorPasaje = 1800;
}

var total = valorPasaje * viajes;

if (viajes > 10) {
    total = total - (total * 0.10);
}

alert("El valor total a pagar es: $" + total);

