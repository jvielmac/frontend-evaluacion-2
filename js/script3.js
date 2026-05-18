function cambiarColor(elemento) {
    let colorActual = elemento.style.backgroundColor;

    if (colorActual === 'green') {
        elemento.style.backgroundColor = 'red';
    }
    else {
        elemento.style.backgroundColor = 'green';
    }
}


function cargar() {
    let cuadrados = document.getElementsByClassName("cuadrado");

    for (let i = 0; i < cuadrados.length; i++) {
        let elemento = cuadrados[i];

        elemento.addEventListener('click', function () {
            cambiarColor(elemento);
        });
    }
}