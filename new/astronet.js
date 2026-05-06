const canvas = document.getElementById('network-canvas');
const ctx = canvas.getContext('2d');
const connectBtn = document.querySelector('.connect-btn');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Particle system for network nodes
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.5 + 0.3;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.fillStyle = `rgba(0, 217, 255, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'rgba(0, 217, 255, 0.6)';
    ctx.shadowBlur = 8;
  }
}

const particles = [];
for (let i = 0; i < 100; i++) {
  particles.push(new Particle());
}

function drawConnections() {
  ctx.strokeStyle = 'rgba(0, 217, 255, 0.1)';
  ctx.lineWidth = 0.5;

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 150) {
        ctx.globalAlpha = 1 - distance / 150;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });

  drawConnections();

  requestAnimationFrame(animate);
}

animate();

// Button interaction
connectBtn.addEventListener('click', () => {
  connectBtn.textContent = 'CONNECTING...';
  connectBtn.style.pointerEvents = 'none';
  connectBtn.style.opacity = '0.7';

  setTimeout(() => {
    connectBtn.textContent = 'CONNECTED';
    connectBtn.style.borderColor = 'var(--primary)';
    connectBtn.style.color = 'var(--primary)';
    connectBtn.style.background = 'rgba(0, 217, 255, 0.15)';

    setTimeout(() => {
      connectBtn.textContent = 'CONNECT';
      connectBtn.style.pointerEvents = 'auto';
      connectBtn.style.opacity = '1';
      connectBtn.style.background = 'linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(131, 56, 236, 0.1))';
    }, 2000);
  }, 1500);
});

// Responsive canvas
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Form input interactivity
document.querySelectorAll('.form-group input').forEach((input) => {
  input.addEventListener('focus', () => {
    input.parentElement.style.borderColor = 'rgba(0, 217, 255, 0.3)';
  });

  input.addEventListener('blur', () => {
    input.parentElement.style.borderColor = 'transparent';
  });
});
