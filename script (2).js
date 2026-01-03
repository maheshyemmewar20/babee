// Enhanced particles for stars and hearts
particlesJS('particles-js', {
    particles: {
        number: { value: 80 },
        color: { value: ['#ff6b9d', '#ffffff', '#fecfef'] },
        shape: { type: ['circle', 'heart'] },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        move: { speed: 1, direction: 'none', random: true, out_mode: 'out' },
        line_linked: { enable: false }
    },
    interactivity: {
        events: { onhover: { enable: true, mode: 'repulse' } }
    }
});

// Expanded messages array with more heartfelt content
const messages = [
    "My love, I'm so sorry for the pain I caused you—I take full responsibility for my mistakes, and it breaks my heart knowing I hurt you. Please forgive me; I promise with all my soul, I'll never let it happen again.",
    "You're my everything, the light that fills my days, and without you, I feel so empty, like a sky without its stars. I cherish every moment we've shared and dream of many more.",
    "I love you deeply, from the bottom of my heart, and I cherish you more than words can say—you're safe with me, valued, respected, and truly adored. Your smile is my sunrise.",
    "Let's build our future together, hand in hand, forever. In your eyes, I see a world of possibilities, and I vow to be the partner you deserve, always.",
    "Every beat of my heart whispers your name; you're the poetry in my soul, the warmth in my coldest nights. I regret my wrongs and commit to loving you better each day.",
    "You make me feel alive, complete, and endlessly grateful. Without you, life is a canvas without color—let's paint our story with joy and trust.",
    "My dearest, you're my anchor in the storm, my joy in the calm. I apologize sincerely and promise a future filled with laughter, love, and unbreakable bonds.",
    "Forever starts with us; you're my dream, my reality, my forever. I love you more than the stars love the night sky. ❤️🥺✨🌙"
];

let msgIndex = 0;
const msgEl = document.getElementById('currentMessage');
const nextBtn = document.getElementById('nextMsgBtn');

nextBtn.addEventListener('click', () => {
    msgEl.textContent = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;
    msgEl.style.animation = 'none'; // Reset animation
    setTimeout(() => msgEl.style.animation = 'slideIn 1s ease-out', 10);
});

// Love meter with animation
const slider = document.getElementById('loveSlider');
const valueEl = document.getElementById('loveValue');
slider.addEventListener('input', () => {
    valueEl.textContent = slider.value + '%';
    valueEl.style.animation = 'pulse 0.5s';
});

// Music toggle
const musicBtn = document.getElementById('musicBtn');
const audio = document.getElementById('bgMusic');
musicBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        musicBtn.textContent = '🎵 Pause Music';
    } else {
        audio.pause();
        musicBtn.textContent = '🎵 Play Music';
    }
});

// Scroll to sections with smooth animation
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Surprise reveal with extra animation
function showSurprise() {
    const surprise = document.getElementById('surprise');
    surprise.classList.remove('hidden');
    surprise.style.animation = 'bounceIn 1s, pulse 2s infinite';
}