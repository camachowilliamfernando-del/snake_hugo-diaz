// Gestión del menú y navegación
let modoSeleccionado = 'clasico';
let dificultadSeleccionada = 'normal';

function mostrarModosJuego() {
    document.getElementById('menu-principal').style.display = 'none';
    document.getElementById('modos-juego').style.display = 'block';
}

function mostrarTienda() {
    document.getElementById('menu-principal').style.display = 'none';
    document.getElementById('tienda-menu').style.display = 'block';
    cargarTienda(); // Función de shop.js
}

function mostrarOpciones() {
    alert('Opciones en desarrollo...');
}

function mostrarRanking() {
    alert('Ranking en desarrollo...');
}

function volverMenu() {
    document.getElementById('menu-principal').style.display = 'block';
    document.getElementById('modos-juego').style.display = 'none';
    document.getElementById('dificultad-menu').style.display = 'none';
    document.getElementById('tienda-menu').style.display = 'none';
}

function volverModos() {
    document.getElementById('dificultad-menu').style.display = 'none';
    document.getElementById('modos-juego').style.display = 'block';
}

function seleccionarModo(modo) {
    modoSeleccionado = modo;
    document.getElementById('modos-juego').style.display = 'none';
    document.getElementById('dificultad-menu').style.display = 'block';
}

function iniciarJuego(dificultad) {
    dificultadSeleccionada = dificultad;
    document.getElementById('dificultad-menu').style.display = 'none';
    document.getElementById('juego-container').style.display = 'block';
    
    // Actualizar labels
    const modoText = {
        'clasico': 'CLÁSICO',
        'paredes': 'PAREDES MORTALES',
        'laberinto': 'LABERINTO',
        'tiempo': 'CONTRARRELOJ'
    };
    document.getElementById('modo-actual').textContent = modoText[modoSeleccionado];
    document.getElementById('dificultad-actual').textContent = dificultad.toUpperCase();
    
    // Iniciar juego
    if (typeof iniciarPartida === 'function') {
        iniciarPartida(modoSeleccionado, dificultad);
    }
}

function reiniciarJuego() {
    if (typeof iniciarPartida === 'function') {
        iniciarPartida(modoSeleccionado, dificultadSeleccionada);
    }
}

function salirAlMenu() {
    document.getElementById('juego-container').style.display = 'none';
    document.getElementById('game-over').style.display = 'none';
    document.getElementById('menu-principal').style.display = 'block';
}

function reintentar() {
    document.getElementById('game-over').style.display = 'none';
    document.getElementById('juego-container').style.display = 'block';
    reiniciarJuego();
}

function togglePausa() {
    if (typeof pausarJuego === 'function') {
        pausarJuego();
    }
}