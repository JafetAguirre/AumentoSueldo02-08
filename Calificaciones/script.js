let suma = 0;
let cantidad = 4;

for (let i = 1; i <= cantidad; i++) {
    let calificacion = parseFloat(prompt(`Ingrese la calificación #${i}:`));

    // Validación: que sea número y esté entre 0 y 100
    while (isNaN(calificacion) || calificacion < 0 || calificacion > 100) {
        calificacion = parseFloat(prompt(`Valor inválido. Ingrese de nuevo la calificación #${i} (0-100):`));
    }

    suma += calificacion;
}

let promedio = suma / cantidad;

if (promedio >= 61) {
    alert(`Promedio: ${promedio.toFixed(2)}\n¡Aprobado!`);
} else {
    alert(`Promedio: ${promedio.toFixed(2)}\nReprobado.`);
}
