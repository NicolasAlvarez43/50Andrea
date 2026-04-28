// 🌌 PARTICULAS
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 70; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2,
    speed: Math.random() * 0.3,
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((s) => {
    s.y += s.speed;

    if (s.y > canvas.height) {
      s.y = 0;
      s.x = Math.random() * canvas.width;
    }

    ctx.beginPath();
    ctx.fillStyle = "rgba(255,215,150,0.8)";
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(draw);
}

draw();

// ⏳ COUNTDOWN
const eventDate = new Date("May 22, 2026 21:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = eventDate - now;

  document.getElementById("d").innerText = Math.floor(diff / (1000*60*60*24));
  document.getElementById("h").innerText = Math.floor((diff / (1000*60*60)) % 24);
  document.getElementById("m").innerText = Math.floor((diff / (1000*60)) % 60);
  document.getElementById("s").innerText = Math.floor((diff / 1000) % 60);
}, 1000);

// 🎵 Música: Safari en iOS no acepta play() con solo scroll; hace falta toque o click (o pointer).
(function () {
  const audio = document.getElementById("bg-music");
  if (!audio) return;
  audio.volume = 0.75;

  const opt = { passive: true, capture: true };
  const sources = [
    [window, "scroll"],
    [window, "wheel"],
    [document, "touchstart"],
    [document, "pointerdown"],
    [document, "click"],
  ];
  var finished = false;

  function removeListeners() {
    if (finished) return;
    finished = true;
    sources.forEach(function (p) {
      p[0].removeEventListener(p[1], tryPlay, opt);
    });
  }

  function tryPlay() {
    if (finished) return;
    if (!audio.paused) {
      removeListeners();
      return;
    }
    const p = audio.play();
    if (p && p.then) {
      p
        .then(function () {
          removeListeners();
        })
        .catch(function () {});
    } else {
      removeListeners();
    }
  }

  sources.forEach(function (p) {
    p[0].addEventListener(p[1], tryPlay, opt);
  });
})();

// 📲 WHATSAPP
function confirmar(e){
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;

  const url = `https://wa.me/5491132811528?text=Hola soy ${nombre}, confirmo asistencia 🎉`;
  window.open(url, "_blank");
}
