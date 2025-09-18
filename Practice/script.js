const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext('2d');
const PARTICLE_COUNT = 100;
const PARTICLE_SIZE = 3; // small size
const PARTICLE_SPEED = 2; // medium speed

let particles = [];
let mouseOver = false;

function randomDirection() {
    const angle = Math.random() * 2 * Math.PI;
    return { x: Math.cos(angle), y: Math.sin(angle) };
}

function createParticle() {
    const dir = randomDirection();
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: dir.x * PARTICLE_SPEED,
        vy: dir.y * PARTICLE_SPEED,
        size: PARTICLE_SIZE,
    };
}

function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle());
    }
}

function updateParticles() {
    if (!mouseOver) return;
    for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#3498db';
    for (let p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
        ctx.fill();
    }
}

function animate() {
    updateParticles();
    drawParticles();
    requestAnimationFrame(animate);
}

canvas.addEventListener('mouseenter', () => { mouseOver = true; });
canvas.addEventListener('mouseleave', () => { mouseOver = false; });

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

initParticles();
animate();