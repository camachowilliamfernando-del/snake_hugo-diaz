// Juego de la serpiente - VERSIÓN COLORIDA
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gridSize = 20;
const tileCount = 20;
let canvasSize = 400;

canvas.width = canvasSize;
canvas.height = canvasSize;

// Variables del juego
let snake = [];
let direction = { x: 1, y: 0 };
let food = {};
let score = 0;
let gameRunning = false;
let gamePaused = false;
let gameLoop;
let velocidad = 100;
let modoJuego = 'clasico';
let dificultad = 'normal';
let laberinto = [];
let tiempoRestante = 30;
let efectoComida = [];
let particulas = [];

function iniciarPartida(modo, diff) {
    modoJuego = modo;
    dificultad = diff;
    
    const velocidades = {
        'facil': 150,
        'normal': 100,
        'dificil': 70,
        'experto': 50,
        'imposible': 35
    };
    velocidad = velocidades[diff] || 100;
    
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    direction = { x: 1, y: 0 };
    score = 0;
    tiempoRestante = 30;
    document.getElementById('puntuacion').textContent = '0';
    document.getElementById('longitud').textContent = '3';
    
    generarComida();
    
    if (modoJuego === 'laberinto') {
        generarLaberinto();
    }
    
    gameRunning = true;
    gamePaused = false;
    document.getElementById('pausa-indicator').style.display = 'none';
    
    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(updateGame, velocidad);
}

function updateGame() {
    if (!gameRunning || gamePaused) return;
    
    // Actualizar partículas
    actualizarParticulas();
    
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    
    // Verificar colisiones con paredes
    if (modoJuego === 'paredes' || modoJuego === 'laberinto') {
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            gameOver();
            return;
        }
    } else {
        if (head.x < 0) head.x = tileCount - 1;
        if (head.x >= tileCount) head.x = 0;
        if (head.y < 0) head.y = tileCount - 1;
        if (head.y >= tileCount) head.y = 0;
    }
    
    if (modoJuego === 'laberinto') {
        if (laberinto[head.y] && laberinto[head.y][head.x] === 1) {
            gameOver();
            return;
        }
    }
    
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    snake.unshift(head);
    
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        document.getElementById('puntuacion').textContent = score;
        document.getElementById('longitud').textContent = snake.length;
        generarComida();
        
        // Crear efecto de partículas
        crearParticulas(food.x * gridSize, food.y * gridSize);
        
        // Añadir monedas
        añadirMonedas(5);
    } else {
        snake.pop();
    }
    
    draw();
}

function draw() {
    // Fondo con gradiente
    const gradiente = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradiente.addColorStop(0, '#1a2634');
    gradiente.addColorStop(1, '#2c3e50');
    ctx.fillStyle = gradiente;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar cuadrícula decorativa
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * gridSize, 0);
        ctx.lineTo(i * gridSize, canvas.height);
        ctx.stroke();
        ctx.moveTo(0, i * gridSize);
        ctx.lineTo(canvas.width, i * gridSize);
        ctx.stroke();
    }
    
    // Dibujar laberinto
    if (modoJuego === 'laberinto') {
        ctx.fillStyle = 'rgba(74, 85, 104, 0.8)';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        for (let y = 0; y < tileCount; y++) {
            for (let x = 0; x < tileCount; x++) {
                if (laberinto[y] && laberinto[y][x] === 1) {
                    ctx.fillRect(x * gridSize + 1, y * gridSize + 1, gridSize - 2, gridSize - 2);
                }
            }
        }
        ctx.shadowBlur = 0;
    }
    
    // Dibujar partículas
    dibujarParticulas();
    
    // Dibujar serpiente
    const skin = obtenerSkinActual();
    snake.forEach((segment, index) => {
        const x = segment.x * gridSize;
        const y = segment.y * gridSize;
        
        if (index === 0) {
            // Cabeza con gradiente
            const gradCabeza = ctx.createRadialGradient(
                x + gridSize/2, y + gridSize/2, 0,
                x + gridSize/2, y + gridSize/2, gridSize/2
            );
            gradCabeza.addColorStop(0, '#2ecc71');
            gradCabeza.addColorStop(1, '#27ae60');
            
            ctx.fillStyle = gradCabeza;
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#2ecc71';
            ctx.fillRect(x + 1, y + 1, gridSize - 2, gridSize - 2);
            ctx.shadowBlur = 0;
            
            // Emoji en la cabeza
            ctx.font = '16px "Quicksand", Arial';
            ctx.fillStyle = 'white';
            ctx.shadowBlur = 5;
            ctx.shadowColor = 'rgba(0,0,0,0.5)';
            ctx.fillText(skin.emoji, x + 2, y + 16);
            ctx.shadowBlur = 0;
        } else {
            // Cuerpo con gradiente
            const gradCuerpo = ctx.createLinearGradient(x, y, x + gridSize, y + gridSize);
            gradCuerpo.addColorStop(0, '#27ae60');
            gradCuerpo.addColorStop(1, '#229954');
            
            ctx.fillStyle = gradCuerpo;
            ctx.shadowBlur = 8;
            ctx.shadowColor = 'rgba(46, 204, 113, 0.3)';
            
            // Dibujar círculos en lugar de cuadrados
            ctx.beginPath();
            ctx.arc(x + gridSize/2, y + gridSize/2, gridSize/2 - 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    });
    
    // Dibujar comida con efecto brillante
    ctx.shadowBlur = 20;
    ctx.shadowColor = skin.color || '#ff6b6b';
    ctx.font = '24px "Quicksand", Arial';
    ctx.fillStyle = 'white';
    ctx.fillText(skin.emojiManzana, food.x * gridSize, food.y * gridSize + 20);
    ctx.shadowBlur = 0;
    
    // Dibujar contador de tiempo si es modo contrarreloj
    if (modoJuego === 'tiempo') {
        ctx.font = 'bold 20px "Quicksand"';
        ctx.fillStyle = 'white';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#e74c3c';
        ctx.fillText(`⏰ ${tiempoRestante}s`, 10, 40);
        ctx.shadowBlur = 0;
    }
}

function generarComida() {
    do {
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
    } while (snake.some(segment => segment.x === food.x && segment.y === food.y) || 
             (modoJuego === 'laberinto' && laberinto[food.y] && laberinto[food.y][food.x] === 1));
}

function generarLaberinto() {
    laberinto = Array(tileCount).fill().map(() => Array(tileCount).fill(0));
    
    for (let i = 0; i < 25; i++) {
        const x = Math.floor(Math.random() * tileCount);
        const y = Math.floor(Math.random() * tileCount);
        if (!snake.some(segment => segment.x === x && segment.y === y) && 
            !(x === food.x && y === food.y)) {
            laberinto[y][x] = 1;
            
            // Añadir paredes adyacentes para hacer el laberinto más interesante
            if (Math.random() > 0.5) {
                if (y + 1 < tileCount) laberinto[y + 1][x] = 1;
                if (x + 1 < tileCount) laberinto[y][x + 1] = 1;
            }
        }
    }
}

function crearParticulas(x, y) {
    for (let i = 0; i < 10; i++) {
        particulas.push({
            x: x + gridSize/2,
            y: y + gridSize/2,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            vida: 30,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`
        });
    }
}

function actualizarParticulas() {
    for (let i = particulas.length - 1; i >= 0; i--) {
        particulas[i].x += particulas[i].vx;
        particulas[i].y += particulas[i].vy;
        particulas[i].vy += 0.2; // gravedad
        particulas[i].vida--;
        
        if (particulas[i].vida <= 0) {
            particulas.splice(i, 1);
        }
    }
}

function dibujarParticulas() {
    particulas.forEach(p => {
        ctx.globalAlpha = p.vida / 30;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;
}

function gameOver() {
    gameRunning = false;
    clearInterval(gameLoop);
    
    const monedasGanadas = Math.floor(score / 5) + 10;
    añadirMonedas(monedasGanadas);
    
    document.getElementById('puntuacion-final').textContent = score;
    document.getElementById('monedas-ganadas').textContent = monedasGanadas;
    document.getElementById('juego-container').style.display = 'none';
    document.getElementById('game-over').style.display = 'block';
    
    // Efecto de confeti virtual
    crearConfeti();
}

function crearConfeti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confeti = document.createElement('div');
            confeti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}%;
                top: -20px;
                font-size: ${20 + Math.random() * 20}px;
                animation: caerConfeti ${2 + Math.random() * 3}s linear forwards;
                pointer-events: none;
                z-index: 9999;
            `;
            confeti.textContent = ['🎉', '✨', '⭐', '🌟', '💫', '🎊'][Math.floor(Math.random() * 6)];
            document.body.appendChild(confeti);
            
            setTimeout(() => confeti.remove(), 5000);
        }, i * 20);
    }
}

// Añadir animación de confeti
const confetiStyle = document.createElement('style');
confetiStyle.textContent = `
    @keyframes caerConfeti {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(confetiStyle);

function pausarJuego() {
    gamePaused = !gamePaused;
    document.getElementById('pausa-indicator').style.display = gamePaused ? 'block' : 'none';
}

// Control de teclado con más opciones
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;
    
    if (e.key === 'Escape') {
        togglePausa();
        return;
    }
    
    if (gamePaused) return;
    
    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            if (direction.y !== 1) {
                direction = { x: 0, y: -1 };
            }
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            if (direction.y !== -1) {
                direction = { x: 0, y: 1 };
            }
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            if (direction.x !== 1) {
                direction = { x: -1, y: 0 };
            }
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            if (direction.x !== -1) {
                direction = { x: 1, y: 0 };
            }
            break;
    }
});

// Corregir el evento de los botones back-btn
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('back-btn')) {
        volverMenu();
    }
});

// Inicializar
window.onload = function() {
    console.log('🐍 Juego Serpiente Mágica - Listo para jugar!');
};