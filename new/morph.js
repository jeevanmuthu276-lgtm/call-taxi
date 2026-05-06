const container = document.querySelector('.blob-container');
const circles = document.querySelectorAll('.blob');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

let isAnimating = true;
let time = 0;

// Mouse tracking for particles
document.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.8) {
    createParticle(e.clientX, e.clientY);
  }
});

function createParticle(x, y) {
  const particle = document.createElement('div');
  particle.className = 'particle';
  particle.style.left = x + 'px';
  particle.style.top = y + 'px';
  particle.style.opacity = '1';
  document.body.appendChild(particle);

  const vx = (Math.random() - 0.5) * 4;
  const vy = (Math.random() - 0.5) * 4 - 1;
  let px = x;
  let py = y;

  function animate() {
    px += vx;
    py += vy;

    particle.style.left = px + 'px';
    particle.style.top = py + 'px';
    particle.style.opacity = parseFloat(particle.style.opacity) - 0.02;

    if (parseFloat(particle.style.opacity) > 0) {
      requestAnimationFrame(animate);
    } else {
      particle.remove();
    }
  }

  animate();
}

// Morph animation
function animate() {
  if (!isAnimating) return;

  time += 0.005;

  circles.forEach((circle, index) => {
    // Calculate morphing values
    const scale = 1 + Math.sin(time + index * 1.5) * 0.3;
    const offsetX = Math.sin(time + index * 2) * 30;
    const offsetY = Math.cos(time + index * 1.8) * 30;

    const cx = 200 + offsetX;
    const cy = 200 + offsetY;
    const r = (index === 0 ? 100 : 80) * scale;

    circle.setAttribute('cx', cx);
    circle.setAttribute('cy', cy);
    circle.setAttribute('r', r);
  });

  requestAnimationFrame(animate);
}

// Button controls
startBtn.addEventListener('click', () => {
  isAnimating = true;
  startBtn.style.opacity = '0.5';
  pauseBtn.style.opacity = '1';
  animate();
});

pauseBtn.addEventListener('click', () => {
  isAnimating = false;
  pauseBtn.style.opacity = '0.5';
  startBtn.style.opacity = '1';
});

resetBtn.addEventListener('click', () => {
  time = 0;
  isAnimating = true;
  startBtn.style.opacity = '0.5';
  pauseBtn.style.opacity = '1';
  animate();
});

// Container hover effect
container.addEventListener('mouseenter', () => {
  circles.forEach((circle) => {
    circle.style.transition = 'opacity 0.3s ease';
    circle.style.opacity = '0.9';
  });
});

container.addEventListener('mouseleave', () => {
  circles.forEach((circle) => {
    circle.style.transition = 'none';
    circle.style.opacity = '1';
  });
});

// Start animation on load
window.addEventListener('load', () => {
  setTimeout(() => {
    animate();
  }, 300);
});
