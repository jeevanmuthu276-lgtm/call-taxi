// Main drawing canvas
const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const previewCanvas = document.getElementById('previewCanvas');
const previewCtx = previewCanvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
  const wrapper = canvas.parentElement;
  canvas.width = wrapper.offsetWidth;
  canvas.height = wrapper.offsetHeight;
  previewCanvas.width = 300;
  previewCanvas.height = 200;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Drawing state
let isDrawing = false;
let currentColor = '#ff006e';
let brushSize = 5;
let drawingPoints = [];

// Color palette
const colors = ['#ff006e', '#00d9ff', '#8338ec', '#ffbe0b', '#fb5607', '#88e1f2'];

// Initialize color picker
function initColorPicker() {
  const pickerContainer = document.getElementById('colorPicker');
  colors.forEach((color) => {
    const swatch = document.createElement('div');
    swatch.className = 'color-swatch';
    if (color === currentColor) swatch.classList.add('active');
    swatch.style.background = color;
    swatch.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch').forEach((s) => s.classList.remove('active'));
      swatch.classList.add('active');
      currentColor = color;
    });
    pickerContainer.appendChild(swatch);
  });
}

initColorPicker();

// Brush size control
document.getElementById('brushSize').addEventListener('input', (e) => {
  brushSize = parseInt(e.target.value);
  document.getElementById('brushValue').textContent = brushSize + 'px';
});

// Draw function
function draw(e) {
  if (!isDrawing) return;

  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const x = (e.clientX - rect.left) * scaleX;
  const y = (e.clientY - rect.top) * scaleY;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y);
  ctx.strokeStyle = currentColor;
  ctx.lineWidth = brushSize;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = 0.8;
  ctx.stroke();

  drawingPoints.push({ x, y, color: currentColor, size: brushSize });
}

// Mouse events
canvas.addEventListener('mousedown', (e) => {
  isDrawing = true;
  draw(e);
});

canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', () => {
  isDrawing = false;
  ctx.globalAlpha = 1;
});

canvas.addEventListener('mouseleave', () => {
  isDrawing = false;
  ctx.globalAlpha = 1;
});

// Touch events for mobile
canvas.addEventListener('touchstart', (e) => {
  isDrawing = true;
  const touch = e.touches[0];
  const mouseEvent = new MouseEvent('mousedown', {
    clientX: touch.clientX,
    clientY: touch.clientY,
  });
  canvas.dispatchEvent(mouseEvent);
});

canvas.addEventListener('touchmove', (e) => {
  const touch = e.touches[0];
  const mouseEvent = new MouseEvent('mousemove', {
    clientX: touch.clientX,
    clientY: touch.clientY,
  });
  canvas.dispatchEvent(mouseEvent);
});

canvas.addEventListener('touchend', () => {
  isDrawing = false;
});

// Clear canvas
document.getElementById('clearBtn').addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
  drawingPoints = [];
});

// Animate drawing
document.getElementById('animateBtn').addEventListener('click', () => {
  if (drawingPoints.length === 0) {
    alert('Please draw something first!');
    return;
  }

  previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);

  let index = 0;
  const scaleX = previewCanvas.width / canvas.width;
  const scaleY = previewCanvas.height / canvas.height;

  function animatePoint() {
    if (index >= drawingPoints.length) return;

    const point = drawingPoints[index];
    const x = point.x * scaleX;
    const y = point.y * scaleY;

    previewCtx.beginPath();
    previewCtx.moveTo(x, y);
    previewCtx.lineTo(x, y);
    previewCtx.strokeStyle = point.color;
    previewCtx.lineWidth = point.size * scaleX * 0.8;
    previewCtx.lineCap = 'round';
    previewCtx.lineJoin = 'round';
    previewCtx.globalAlpha = 0.8;
    previewCtx.stroke();

    index++;
    setTimeout(animatePoint, 20);
  }

  animatePoint();
});

// Download image
document.getElementById('downloadBtn').addEventListener('click', () => {
  if (drawingPoints.length === 0) {
    alert('Please draw something first!');
    return;
  }

  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = 'drawing_' + Date.now() + '.png';
  link.click();
});
