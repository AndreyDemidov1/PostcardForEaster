// script.js
const egg = document.getElementById('egg');
const cursor = document.querySelector('.cursor');

// --- Кастомный курсор ---
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// --- Открытие яйца и конфетти ---
egg.addEventListener('click', () => {
    egg.classList.toggle('open');
    if (egg.classList.contains('open')) {
        createConfetti();
    }
});

function createConfetti() {
    const emojis = ['🌸', '✨', '🐣', '🌼', '🍃'];
    for (let i = 0; i < 60; i++) {
        const div = document.createElement('div');
        div.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        div.style.cssText = `
            position: fixed; left: ${Math.random() * 100}vw; top: -50px;
            font-size: ${Math.random() * 20 + 20}px; z-index: 2000;
            pointer-events: none; transition: transform ${Math.random() * 3 + 2}s linear, opacity 1s;
        `;
        document.body.appendChild(div);
        setTimeout(() => {
            div.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
            div.style.opacity = '0';
        }, 50);
        setTimeout(() => div.remove(), 5000);
    }
}

// --- Параллакс для плавающих элементов ---
document.addEventListener('mousemove', (e) => {
    const items = document.querySelectorAll('.float-item');
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;
    items.forEach(item => {
        item.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// --- Таймер обратного отсчёта до Пасхи 2026 (12 апреля) ---
function updateTimer() {
    const target = new Date('April 12, 2026 00:00:00').getTime();
    const now = new Date().getTime();
    const diff = target - now;

    if (diff <= 0) {
        document.getElementById('days').innerText = '00';
        document.getElementById('hours').innerText = '00';
        document.getElementById('minutes').innerText = '00';
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('days').innerText = d;
    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
}
setInterval(updateTimer, 1000);
updateTimer();

// --- Создание плавающих элементов с рандомными позициями и анимацией ---
function initFloatingItems() {
    const container = document.querySelector('.floating-elements');
    const emojis = ['🌸', '🍃', '🌼', '✨', '🐣', '🐰', '🌿', '🌷', '☁️', '🎨', '🎀', '🍭'];
    container.innerHTML = ''; // очищаем существующие
    for (let i = 0; i < 12; i++) {
        const item = document.createElement('div');
        item.className = 'float-item';
        item.innerText = emojis[i % emojis.length];
        item.style.left = Math.random() * 90 + 'vw';
        item.style.top = Math.random() * 90 + 'vh';
        item.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(item);
    }
}
initFloatingItems();
