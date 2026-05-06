const canvas = document.getElementById('peacockCanvas');
const ctx = canvas.getContext('2d');
const replayBtn = document.getElementById('replayBtn');
const downloadBtn = document.getElementById('downloadBtn');
const statusText = document.getElementById('statusText');

// Responsive canvas
function resizeCanvas() {
  const wrapper = canvas.parentElement;
  const ratio = canvas.width / canvas.height;
  canvas.style.width = '100%';
  canvas.style.height = 'auto';
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Peacock drawing data
const peacockParts = [
  // Body
  {
    type: 'circle',
    x: 400,
    y: 480,
    r: 50,
    color: '#1a5f7a',
    duration: 500,
  },
  // Head
  {
    type: 'circle',
    x: 400,
    y: 360,
    r: 35,
    color: '#0d3d52',
    duration: 400,
  },
  // Eye
  {
    type: 'circle',
    x: 410,
    y: 350,
    r: 6,
    color: '#ffbe0b',
    duration: 300,
  },
  // Beak
  {
    type: 'line',
    x1: 425,
    y1: 355,
    x2: 440,
    y2: 350,
    color: '#ff8c42',
    width: 4,
    duration: 300,
  },
];

// Tail feathers - the main peacock feature
const tailFeathers = [
  { angle: 0, length: 200, color: '#00d9ff', width: 8 },
  { angle: 45, length: 220, color: '#8338ec', width: 8 },
  { angle: 90, length: 200, color: '#ff006e', width: 8 },
  { angle: 135, length: 220, color: '#ffbe0b', width: 8 },
  { angle: 180, length: 210, color: '#00d9ff', width: 8 },
  { angle: 225, length: 220, color: '#8338ec', width: 8 },
  { angle: 270, length: 200, color: '#ff006e', width: 8 },
  { angle: 315, length: 220, color: '#ffbe0b', width: 8 },
];

// Eye patterns on feathers
const eyePatterns = [
  { radius: 180, angle: 0, eyeRadius: 12, color: '#00d9ff' },
  { radius: 200, angle: 45, eyeRadius: 13, color: '#8338ec' },
  { radius: 180, angle: 90, eyeRadius: 12, color: '#ff006e' },
  { radius: 200, angle: 135, eyeRadius: 13, color: '#ffbe0b' },
  { radius: 180, angle: 180, eyeRadius: 12, color: '#00d9ff' },
  { radius: 200, angle: 225, eyeRadius: 13, color: '#8338ec' },
  { radius: 180, angle: 270, eyeRadius: 12, color: '#ff006e' },
  { radius: 200, angle: 315, eyeRadius: 13, color: '#ffbe0b' },
];

let animationId = null;

async function drawPeacock() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  statusText.textContent = 'Drawing peacock body...';

  // Draw body parts first
  for (let part of peacockParts) {
    await drawPart(part);
  }

  statusText.textContent = 'Drawing tail feathers...';

  // Draw tail feathers
  for (let i = 0; i < tailFeathers.length; i++) {
    await drawTailFeather(tailFeathers[i], i);
  }

  statusText.textContent = 'Adding eye patterns...';

  // Draw eye patterns
  for (let i = 0; i < eyePatterns.length; i++) {
    await drawEyePattern(eyePatterns[i], i);
  }

  statusText.textContent = '✓ Complete!';
}

function drawPart(part) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const duration = part.duration;

    function animate() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (part.type === 'circle') {
        ctx.beginPath();
        ctx.arc(part.x, part.y, part.r * progress, 0, Math.PI * 2);
        ctx.fillStyle = part.color;
        ctx.fill();
        ctx.strokeStyle = part.color;
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (part.type === 'line') {
        ctx.beginPath();
        ctx.moveTo(part.x1, part.y1);
        const currentX = part.x1 + (part.x2 - part.x1) * progress;
        const currentY = part.y1 + (part.y2 - part.y1) * progress;
        ctx.lineTo(currentX, currentY);
        ctx.strokeStyle = part.color;
        ctx.lineWidth = part.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        resolve();
      }
    }

    animate();
  });
}

function drawTailFeather(feather, index) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const duration = 600 + index * 100;
    const centerX = 400;
    const centerY = 480;

    function animate() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Draw feather shaft
      const angle = (feather.angle * Math.PI) / 180;
      const endX = centerX + Math.cos(angle) * feather.length * progress;
      const endY = centerY - Math.sin(angle) * feather.length * progress;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(endX, endY);
      ctx.strokeStyle = feather.color;
      ctx.lineWidth = feather.width;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Draw feather curve
      ctx.beginPath();
      const curveX = endX + Math.cos(angle + Math.PI / 2) * 20;
      const curveY = endY - Math.sin(angle + Math.PI / 2) * 20;
      ctx.quadraticCurveTo(
        centerX + Math.cos(angle) * feather.length * 0.6 * progress,
        centerY - Math.sin(angle) * feather.length * 0.6 * progress,
        curveX,
        curveY
      );
      ctx.strokeStyle = feather.color;
      ctx.lineWidth = feather.width * 0.7;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
      ctx.globalAlpha = 1;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        resolve();
      }
    }

    animate();
  });
}

function drawEyePattern(eye, index) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const duration = 400;
    const centerX = 400;
    const centerY = 480;
    const angle = (eye.angle * Math.PI) / 180;

    function animate() {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const eyeX = centerX + Math.cos(angle) * eye.radius;
      const eyeY = centerY - Math.sin(angle) * eye.radius;

      // Outer ring
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, eye.eyeRadius * progress, 0, Math.PI * 2);
      ctx.strokeStyle = eye.color;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Inner circle
      if (progress > 0.5) {
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, eye.eyeRadius * 0.4 * progress, 0, Math.PI * 2);
        ctx.fillStyle = eye.color;
        ctx.globalAlpha = 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        resolve();
      }
    }

    animate();
  });
}

// Download image
downloadBtn.addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = 'peacock_' + Date.now() + '.png';
  link.click();
});

// Replay animation
replayBtn.addEventListener('click', () => {
  if (animationId) cancelAnimationFrame(animationId);
  statusText.textContent = 'Drawing peacock body...';
  drawPeacock();
});

// Start animation on load
window.addEventListener('load', () => {
  setTimeout(() => {
    drawPeacock();
  }, 500);
});
