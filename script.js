const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");

// Ajustar tamaño del canvas
function resizeCanvas() {
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Frase configurada para Anahí
const phrase = "I LOVE YOU ANAHI ❤️  "; 
const fontSize = 18;
ctx.font = `${fontSize}px monospace`;

const textWidth = ctx.measureText(phrase).width;
const columns = Math.max(10, Math.floor(canvas.width / textWidth));
const drops = Array(columns).fill(1);

let fireworks = [];

const colorOptions = [
  { r: 255, g: 102, b: 204 }, // Rosa
  { r: 255, g: 0, b: 51 },    // Rojo
  { r: 255, g: 255, b: 255 }  // Blanco
];

// Lluvia de códigos
function drawMatrixRain() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const x = i * textWidth;
    const y = drops[i] * fontSize;

    const heartIndex = phrase.indexOf("❤️");
    const beforeHeart = phrase.substring(0, heartIndex);
    const heart = "❤️";
    const afterHeart = phrase.substring(heartIndex + 2);

    // Dibujar texto inicial
    ctx.fillStyle = "#ff66cc";
    ctx.fillText(beforeHeart, x, y);

    // Dibujar corazón rojo
    const beforeHeartWidth = ctx.measureText(beforeHeart).width;
    ctx.fillStyle = "#ff0033";
    ctx.fillText(heart, x + beforeHeartWidth, y);

    // Dibujar resto del texto
    const heartWidth = ctx.measureText(heart).width;
    ctx.fillStyle = "#ff66cc";
    ctx.fillText(afterHeart, x + beforeHeartWidth + heartWidth, y);

    if (y > canvas.height && Math.random() > 0.98) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

// Dibujar partículas de fuegos artificiales
function drawFireworks() {
  for (let i = fireworks.length - 1; i >= 0; i--) {
    const f = fireworks[i];
    f.vy += 0.04; // Gravedad suave
    f.x += f.vx;
    f.y += f.vy;
    f.alpha -= 0.015;

    ctx.beginPath();
    ctx.arc(f.x, f.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${f.color.r}, ${f.color.g}, ${f.color.b}, ${f.alpha})`;
    ctx.fill();

    if (f.alpha <= 0) {
      fireworks.splice(i, 1);
    }
  }
}

// Crear explosión de fuegos artificiales
function explode(x, y) {
  const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
  const totalParticles = 70;
  for (let i = 0; i < totalParticles; i++) {
    const angle = (Math.PI * 2 * i) / totalParticles;
    const speed = Math.random() * 5 + 2;
    fireworks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color
    });
  }
}

// Texto flotante "¡Te amo!" en la posición exacta del clic
function showLoveText(x, y) {
  const text = document.createElement("div");
  text.className = "te-amo-text";
  text.innerText = "¡Te amo!";
  text.style.left = `${x - 40}px`; 
  text.style.top = `${y - 20}px`;
  document.body.appendChild(text);

  setTimeout(() => {
    text.remove();
  }, 1500);
}

// Evento Global de Clic para los efectos en el fondo
window.addEventListener("click", (e) => {
  // Evitar que el clic en el botón del corazón o la ventana active efectos indeseados detrás
  if (e.target.closest('#heartBtn') || e.target.closest('.modal-content')) return;

  explode(e.clientX, e.clientY);
  showLoveText(e.clientX, e.clientY);
});

// Control de la Ventana Emergente (Modal)
const heartBtn = document.getElementById("heartBtn");
const modalOverlay = document.getElementById("modalOverlay");
const closeBtn = document.getElementById("closeBtn");

heartBtn.addEventListener("click", () => {
  modalOverlay.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("active");
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("active");
  }
});

// Bucle de animación optimizado
function animate() {
  drawMatrixRain();
  drawFireworks();
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);