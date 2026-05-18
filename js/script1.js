function validar() {
    let nombre = document.getElementById('nombre').value;
    let direccion = document.getElementById('direccion').value;
    let sabor = document.getElementById('sabor').value;
    let caramelo = document.getElementById('caramelo').checked;
    let chispas = document.getElementById('chispas').checked;

    if (nombre === '' || direccion === '' || sabor === '') {
        let ventana = window.open('', '', 'width=600, height=500');

        ventana.document.write('<!DOCTYPE html><html lang="en"><body>');
        ventana.document.write('<p style="color: red;">Completa todos los campos de la orden.</p>');
        ventana.document.write('</body></html>');
    }
    else {
        let ventana = window.open('', '', 'width=600, height=500');

        ventana.document.write('<!DOCTYPE html><html lang="en"><body>');
        ventana.document.write('<p>Tu orden está en camino.</p>');
        ventana.document.write('<div>');
        ventana.document.write('<h2>Resumen de la orden</h2>');
        ventana.document.write('<p>Nombre: ' + nombre + '</p>');
        ventana.document.write('<p>Dirección: ' + direccion + '</p>');
        ventana.document.write('<p>Sabor: ' + sabor + '</p>');

        if (caramelo) {
            ventana.document.write('<p>Con salsa de caramelo.</p>');
        }

        if (chispas) {
            ventana.document.write('<p>Con chispas de chocolate.</p>');
        }

        ventana.document.write('</div>');
        ventana.document.write('</body></html>');
    }
}