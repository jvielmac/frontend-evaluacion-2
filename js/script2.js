function validarFecha() {
    let fechaInicio = document.getElementById('fechaInicio').value;
    let fechaCierre = document.getElementById('fechaCierre').value;

    if (fechaInicio === ''){
        window.alert('Ingresa una fecha de inicio válida');
    }
    else if (fechaCierre === ''){
        window.alert('Ingresa una fecha de cierre válida');
    }
    else {
        // Usamos el metodo split para separar los compnentes de la fecha.
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
        let fechaInicioComponentes = fechaInicio.split('-');
        let fechaCierreComponentes = fechaCierre.split('-');

        // Comparar el año, mes y dia componente por componente
        for (let i = 0; i < 3; i++) {
            let inicio = parseInt(fechaInicioComponentes[i]);
            let cierre = parseInt(fechaCierreComponentes[i]);

            if (inicio > cierre) {
                window.alert('La fecha de cierre no puede ser anterior a la fecha inicial');
                return;  // Abortar la operación
            }
            else if (inicio < cierre) {
                // Si uno de los componentes de inicio es mayor al componente
                // respectivo de cierre, las fechas son validas. Si son
                // iguales debemos pasar al siguiente componente.
                break;
            }
        }

        let ventana = window.open('', '', 'width=400, height=400');

        ventana.document.write('<!DOCTYPE html><html lang="en"><body>');
        ventana.document.write('<p>Fecha de inicio: ' + fechaInicio + '</p>');
        ventana.document.write('<p>Fecha de Cierre: ' + fechaCierre + '</p>');
        ventana.document.write('</body></html>');
    }
}