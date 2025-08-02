function contarCifras() {
    const input = document.getElementById("numero");
    const resultado = document.getElementById("resultado");
    const numero = parseInt(input.value);

    if (isNaN(numero) || numero < 0) {
        resultado.textContent = "Por favor, ingrese un número entero positivo.";
        return;
    }

    const cifras = numero.toString().length;

    if (cifras === 1) {
        resultado.textContent = "El número tiene 1 cifra.";
    } else if (cifras === 2) {
        resultado.textContent = "El número tiene 2 cifras.";
    } else if (cifras === 3) {
        resultado.textContent = "El número tiene 3 cifras.";
    } else {
        resultado.textContent = "Error: El número tiene más de 3 cifras.";
    }
}
