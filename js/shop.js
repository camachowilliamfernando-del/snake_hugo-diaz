// Sistema de tienda y skins - VERSIÓN MEJORADA
let monedas = 1000;
let skinsCompradas = ['clasica'];
let skinSeleccionada = 'clasica';

// Base de datos de 50 skins con más colores y rarezas
const skins = [
    // 🌱 NIVEL 1 - BÁSICOS (COMÚN)
    { id: 'clasica', nombre: 'CLÁSICA', emoji: '🟩', emojiManzana: '🍎', precio: 0, nivel: 1, rareza: 'común', color: '#2ecc71' },
    { id: 'roja', nombre: 'ROJA', emoji: '🟥', emojiManzana: '🍎', precio: 50, nivel: 1, rareza: 'común', color: '#e74c3c' },
    { id: 'azul', nombre: 'AZUL', emoji: '🟦', emojiManzana: '🍏', precio: 50, nivel: 1, rareza: 'común', color: '#3498db' },
    { id: 'amarilla', nombre: 'AMARILLA', emoji: '🟨', emojiManzana: '🍌', precio: 50, nivel: 1, rareza: 'común', color: '#f1c40f' },
    { id: 'morada', nombre: 'MORADA', emoji: '🟪', emojiManzana: '🍇', precio: 75, nivel: 1, rareza: 'común', color: '#9b59b6' },
    { id: 'naranja', nombre: 'NARANJA', emoji: '🟧', emojiManzana: '🍊', precio: 75, nivel: 1, rareza: 'común', color: '#e67e22' },
    { id: 'negra', nombre: 'NEGRA', emoji: '⬛', emojiManzana: '⚫', precio: 100, nivel: 1, rareza: 'común', color: '#2c3e50' },
    { id: 'blanca', nombre: 'BLANCA', emoji: '⬜', emojiManzana: '⚪', precio: 100, nivel: 1, rareza: 'común', color: '#ecf0f1' },
    
    // 🍎 NIVEL 2 - FRUTAS (COMÚN)
    { id: 'fresa', nombre: 'FRESA', emoji: '🍓', emojiManzana: '🍓', precio: 150, nivel: 2, rareza: 'común', color: '#ff6b6b' },
    { id: 'manzana', nombre: 'MANZANA', emoji: '🍎', emojiManzana: '🍎', precio: 150, nivel: 2, rareza: 'común', color: '#ff5252' },
    { id: 'uva', nombre: 'UVA', emoji: '🍇', emojiManzana: '🍇', precio: 150, nivel: 2, rareza: 'común', color: '#8e44ad' },
    { id: 'sandia', nombre: 'SANDÍA', emoji: '🍉', emojiManzana: '🍉', precio: 150, nivel: 2, rareza: 'común', color: '#ff7979' },
    { id: 'platano', nombre: 'PLÁTANO', emoji: '🍌', emojiManzana: '🍌', precio: 150, nivel: 2, rareza: 'común', color: '#f6e58d' },
    { id: 'cereza', nombre: 'CEREZA', emoji: '🍒', emojiManzana: '🍒', precio: 150, nivel: 2, rareza: 'común', color: '#c44569' },
    { id: 'pera', nombre: 'PERA', emoji: '🍐', emojiManzana: '🍐', precio: 150, nivel: 2, rareza: 'común', color: '#badc58' },
    { id: 'melocoton', nombre: 'MELOCOTÓN', emoji: '🍑', emojiManzana: '🍑', precio: 150, nivel: 2, rareza: 'común', color: '#ffb8b8' },
    
    // 🦊 NIVEL 3 - ANIMALITOS (RARO)
    { id: 'perro', nombre: 'PERRITO', emoji: '🐕', emojiManzana: '🦴', precio: 250, nivel: 3, rareza: 'raro', color: '#ccae62' },
    { id: 'gato', nombre: 'GATITO', emoji: '🐈', emojiManzana: '🐟', precio: 250, nivel: 3, rareza: 'raro', color: '#b78c5a' },
    { id: 'leon', nombre: 'LEÓN', emoji: '🦁', emojiManzana: '🥩', precio: 300, nivel: 3, rareza: 'raro', color: '#f39c12' },
    { id: 'tigre', nombre: 'TIGRE', emoji: '🐯', emojiManzana: '🥩', precio: 300, nivel: 3, rareza: 'raro', color: '#e67e22' },
    { id: 'mono', nombre: 'MONITO', emoji: '🐒', emojiManzana: '🍌', precio: 250, nivel: 3, rareza: 'raro', color: '#8b5a2b' },
    { id: 'panda', nombre: 'PANDA', emoji: '🐼', emojiManzana: '🎋', precio: 350, nivel: 3, rareza: 'raro', color: '#2c3e50' },
    { id: 'elefante', nombre: 'ELEFANTE', emoji: '🐘', emojiManzana: '🌿', precio: 350, nivel: 3, rareza: 'raro', color: '#7f8c8d' },
    { id: 'jirafa', nombre: 'JIRAFA', emoji: '🦒', emojiManzana: '🌿', precio: 350, nivel: 3, rareza: 'raro', color: '#f1c40f' },
    
    // 😊 NIVEL 4 - EMOCIONES (ÉPICO)
    { id: 'feliz', nombre: 'FELIZ', emoji: '😊', emojiManzana: '⭐', precio: 400, nivel: 4, rareza: 'épico', color: '#ffd32a' },
    { id: 'enamorado', nombre: 'ENAMORADO', emoji: '😍', emojiManzana: '❤️', precio: 450, nivel: 4, rareza: 'épico', color: '#ff6b81' },
    { id: 'cool', nombre: 'COOL', emoji: '😎', emojiManzana: '🕶️', precio: 450, nivel: 4, rareza: 'épico', color: '#70a1ff' },
    { id: 'dormido', nombre: 'DORMIDO', emoji: '😴', emojiManzana: '💤', precio: 400, nivel: 4, rareza: 'épico', color: '#a4b0be' },
    { id: 'loco', nombre: 'LOCO', emoji: '🤪', emojiManzana: '🌀', precio: 450, nivel: 4, rareza: 'épico', color: '#ff7f50' },
    { id: 'llorando', nombre: 'LLORANDO', emoji: '😢', emojiManzana: '💧', precio: 400, nivel: 4, rareza: 'épico', color: '#48dbfb' },
    { id: 'asustado', nombre: 'ASUSTADO', emoji: '😱', emojiManzana: '💦', precio: 450, nivel: 4, rareza: 'épico', color: '#feca57' },
    { id: 'enfermo', nombre: 'ENFERMO', emoji: '🤒', emojiManzana: '💊', precio: 400, nivel: 4, rareza: 'épico', color: '#786fa6' },
    
    // 🔥 NIVEL 5 - ELEMENTOS (MÍTICO)
    { id: 'fuego', nombre: 'FUEGO', emoji: '🔥', emojiManzana: '🔥', precio: 600, nivel: 5, rareza: 'mítico', color: '#ff6b6b' },
    { id: 'agua', nombre: 'AGUA', emoji: '💧', emojiManzana: '💧', precio: 600, nivel: 5, rareza: 'mítico', color: '#54a0ff' },
    { id: 'trueno', nombre: 'TRUENO', emoji: '⚡', emojiManzana: '⚡', precio: 650, nivel: 5, rareza: 'mítico', color: '#feca57' },
    { id: 'hielo', nombre: 'HIELO', emoji: '❄️', emojiManzana: '❄️', precio: 600, nivel: 5, rareza: 'mítico', color: '#48dbfb' },
    { id: 'tierra', nombre: 'TIERRA', emoji: '🌍', emojiManzana: '🌍', precio: 600, nivel: 5, rareza: 'mítico', color: '#8b5a2b' },
    { id: 'viento', nombre: 'VIENTO', emoji: '💨', emojiManzana: '💨', precio: 650, nivel: 5, rareza: 'mítico', color: '#c8d6e5' },
    { id: 'planta', nombre: 'PLANTA', emoji: '🌿', emojiManzana: '🌿', precio: 600, nivel: 5, rareza: 'mítico', color: '#1dd1a1' },
    { id: 'metal', nombre: 'METAL', emoji: '⚙️', emojiManzana: '⚙️', precio: 650, nivel: 5, rareza: 'mítico', color: '#95a5a6' },
    
    // 🌟 NIVEL 6 - ESPACIALES (LEGENDARIO)
    { id: 'sol', nombre: 'SOL', emoji: '☀️', emojiManzana: '☀️', precio: 800, nivel: 6, rareza: 'legendario', color: '#ffd32a' },
    { id: 'luna', nombre: 'LUNA', emoji: '🌙', emojiManzana: '🌙', precio: 800, nivel: 6, rareza: 'legendario', color: '#f5f6fa' },
    { id: 'estrella', nombre: 'ESTRELLA', emoji: '⭐', emojiManzana: '⭐', precio: 850, nivel: 6, rareza: 'legendario', color: '#ffd32a' },
    { id: 'planeta', nombre: 'PLANETA', emoji: '🪐', emojiManzana: '🪐', precio: 900, nivel: 6, rareza: 'legendario', color: '#786fa6' },
    { id: 'cometa', nombre: 'COMETA', emoji: '☄️', emojiManzana: '☄️', precio: 850, nivel: 6, rareza: 'legendario', color: '#f19066' },
    { id: 'galaxia', nombre: 'GALAXIA', emoji: '🌌', emojiManzana: '🌌', precio: 1000, nivel: 6, rareza: 'legendario', color: '#5758bb' },
    
    // 👑 NIVEL 7 - ÉLITE (MÍTICO LEGENDARIO)
    { id: 'oro', nombre: 'ORO', emoji: '🟡', emojiManzana: '👑', precio: 1200, nivel: 7, rareza: 'élite', color: '#ffd700' },
    { id: 'diamante', nombre: 'DIAMANTE', emoji: '💎', emojiManzana: '💎', precio: 1500, nivel: 7, rareza: 'élite', color: '#b0e0e6' },
    { id: 'rainbow', nombre: 'ARCOÍRIS', emoji: '🌈', emojiManzana: '🌈', precio: 2000, nivel: 7, rareza: 'élite', color: 'linear-gradient(45deg, #ff6b6b, #ffd93d, #6bcf7e, #6bc9ff, #b983ff)' },
    { id: 'unicornio', nombre: 'UNICORNIO', emoji: '🦄', emojiManzana: '✨', precio: 1800, nivel: 7, rareza: 'élite', color: '#f8a5c2' },
    { id: 'dragon', nombre: 'DRAGÓN', emoji: '🐲', emojiManzana: '🐉', precio: 2000, nivel: 7, rareza: 'élite', color: '#e84118' },
    { id: 'fenix', nombre: 'FÉNIX', emoji: '🦅', emojiManzana: '🔥', precio: 2500, nivel: 7, rareza: 'élite', color: '#f39c12' }
];

function cargarTienda() {
    document.getElementById('monedas').textContent = monedas;
    const skinActual = skins.find(s => s.id === skinSeleccionada);
    document.getElementById('skin-actual').textContent = skinActual ? skinActual.nombre : 'CLÁSICA';
    
    const grid = document.getElementById('skins-grid');
    grid.innerHTML = '';
    
    // Ordenar skins por nivel y precio (del peor al mejor)
    const skinsOrdenadas = [...skins].sort((a, b) => {
        if (a.nivel !== b.nivel) return a.nivel - b.nivel;
        return a.precio - b.precio;
    });
    
    skinsOrdenadas.forEach(skin => {
        const comprada = skinsCompradas.includes(skin.id);
        const seleccionada = skinSeleccionada === skin.id;
        
        const skinItem = document.createElement('div');
        skinItem.className = `skin-item ${comprada ? 'comprado' : ''} ${seleccionada ? 'seleccionado' : ''}`;
        
        // Estilo especial para la rareza
        let rarezaEmoji = '';
        switch(skin.rareza) {
            case 'común': rarezaEmoji = '🟢'; break;
            case 'raro': rarezaEmoji = '🔵'; break;
            case 'épico': rarezaEmoji = '🟣'; break;
            case 'mítico': rarezaEmoji = '🟡'; break;
            case 'legendario': rarezaEmoji = '🔴'; break;
            case 'élite': rarezaEmoji = '👑'; break;
        }
        
        skinItem.innerHTML = `
            <div class="skin-emoji" style="color: ${skin.color}">${skin.emoji}</div>
            <div class="skin-nombre" style="color: #2c3e50; font-weight: bold;">${skin.nombre}</div>
            <div class="skin-precio" style="background: ${comprada ? '#27ae60' : '#f39c12'}; color: white; padding: 5px 10px; border-radius: 30px; display: inline-block; margin-top: 8px;">
                ${comprada ? '✓ COMPRADO' : `💰 ${skin.precio}`}
            </div>
            <div style="font-size:0.8rem; margin-top: 8px; display: flex; align-items: center; justify-content: center; gap: 5px;">
                <span>${rarezaEmoji}</span>
                <span style="color: ${getColorRareza(skin.rareza)}; font-weight: bold;">${skin.rareza.toUpperCase()}</span>
                <span>⭐ NVL ${skin.nivel}</span>
            </div>
        `;
        
        skinItem.onclick = () => interactuarSkin(skin.id);
        grid.appendChild(skinItem);
    });
}

function getColorRareza(rareza) {
    const colores = {
        'común': '#27ae60',
        'raro': '#2980b9',
        'épico': '#8e44ad',
        'mítico': '#f39c12',
        'legendario': '#e74c3c',
        'élite': '#f1c40f'
    };
    return colores[rareza] || '#000';
}

function interactuarSkin(skinId) {
    const skin = skins.find(s => s.id === skinId);
    const comprada = skinsCompradas.includes(skinId);
    
    if (comprada) {
        skinSeleccionada = skinId;
        document.getElementById('skin-actual').textContent = skin.nombre;
        cargarTienda();
        
        // Feedback visual
        mostrarNotificacion(`✨ Skin ${skin.nombre} seleccionada!`, 'success');
    } else {
        if (monedas >= skin.precio) {
            monedas -= skin.precio;
            skinsCompradas.push(skinId);
            document.getElementById('monedas').textContent = monedas;
            cargarTienda();
            mostrarNotificacion(`🎉 ¡Has comprado ${skin.nombre}!`, 'success');
        } else {
            mostrarNotificacion('❌ ¡No tienes suficientes monedas!', 'error');
        }
    }
}

function mostrarNotificacion(mensaje, tipo) {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion ${tipo}`;
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${tipo === 'success' ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : 'linear-gradient(135deg, #e74c3c, #c0392b)'};
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        font-weight: bold;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        animation: notificacionEntrada 0.5s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'notificacionSalida 0.5s ease';
        setTimeout(() => notificacion.remove(), 500);
    }, 2000);
}

// Añadir animaciones CSS para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes notificacionEntrada {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes notificacionSalida {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

function obtenerSkinActual() {
    return skins.find(s => s.id === skinSeleccionada) || skins[0];
}

function añadirMonedas(cantidad) {
    monedas += cantidad;
    if (document.getElementById('monedas')) {
        document.getElementById('monedas').textContent = monedas;
    }
}