let amigos = [];

function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();

    if (nombre !=='') {
        amigos.push(nombre);
        input.value = '';
        mostrarLista();
    } else {
        alert('Por favor escribe un nombre valido.');
    }
}

function mostrarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        let item = document.createElement('li');
        item.textContent = amigos[i];
        lista.appendChild(item);
    }

}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert('Primero agrega al menos un amigo.');
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let elegido = amigos[indice];

    document.getElementById('resultado').textContent = 'Tu amigo secreto es:' + elegido;

}