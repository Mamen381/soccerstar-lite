// Adjust this to your deployed API base URL later:
const API_BASE = localStorage.getItem('API_BASE') || 'http://localhost:3000';

// Mock login hitting the API
document.getElementById('loginBtn').addEventListener('click', async () => {
  const name = document.getElementById('name').value || 'Convidado';
  const res = await fetch(`${API_BASE}/hello?name=${encodeURIComponent(name)}`);
  const data = await res.json();
  document.getElementById('hello').textContent = data.message;
});

// Simple timing mini-game
const cvs = document.getElementById('game');
const ctx = cvs.getContext('2d');
let t = 0;
let targetStart = 60, targetEnd = 120; // sweet spot
function draw() {
  ctx.clearRect(0,0,cvs.width,cvs.height);
  // bar
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(20, 50, 440, 20);
  // target
  ctx.fillStyle = '#86efac';
  ctx.fillRect(20 + targetStart, 48, targetEnd - targetStart, 24);
  // cursor
  const x = 20 + (t % 440);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(x, 45, 4, 30);
  t += 4;
  requestAnimationFrame(draw);
}
draw();

cvs.addEventListener('click', async () => {
  const cursor = (t % 440);
  const hit = cursor >= targetStart && cursor <= targetEnd;
  const score = hit ? 100 - Math.abs((targetStart + targetEnd)/2 - cursor) : 0;
  document.getElementById('trainMsg').textContent = hit ? `Golo! Pontuação: ${Math.round(score)}` : 'Remate para fora 😅';
});

document.getElementById('trainBtn').addEventListener('click', async () => {
  const res = await fetch(`${API_BASE}/train`, { method: 'POST' });
  const data = await res.json();
  document.getElementById('trainMsg').textContent = `Treino registado: +${data.delta} Remate`;
});

// PWA minimal (install prompt)
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
});
document.getElementById('installBtn').addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt = null;
  } else {
    alert('Se não aparecer, usa o menu do navegador: Adicionar à tela inicial.');
  }
});

// Simple service worker registration
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js');
}
