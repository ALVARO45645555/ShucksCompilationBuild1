const capas = [...document.querySelectorAll('.capa')];
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
let objX = 0, objY = 0, x = 0, y = 0;

addEventListener('mousemove', e => {
  objX = e.clientX / innerWidth  * 2 - 1;
  objY = e.clientY / innerHeight * 2 - 1;
});

function mover() {
  x += (objX - x) * 0.06;
  y += (objY - y) * 0.06;
  for (const c of capas) {
    const d = +c.dataset.depth;
    c.style.transform = `translate3d(${-x * d}px, ${-y * d * 0.25}px, 0)`;
  }
  requestAnimationFrame(mover);
}
if (!reducir) mover();

const cv = document.getElementById('brasas');
const g = cv.getContext('2d');
let W, H, brasas = [];

function ajustar() {
  W = cv.width = innerWidth;
  H = cv.height = innerHeight;
}
addEventListener('resize', ajustar);
ajustar();

function nueva(abajo) {
  return {
    x: Math.random() * W,
    y: abajo ? H + 10 : Math.random() * H,
    r: Math.random() * 1.8 + 0.5,
    v: Math.random() * 0.5 + 0.2,
    t: Math.random() * 6.28,
  };
}
for (let i = 0; i < 50; i++) brasas.push(nueva(false));

function dibujar() {
  g.clearRect(0, 0, W, H);
  for (const b of brasas) {
    b.y -= b.v;
    b.t += 0.02;
    b.x += Math.sin(b.t) * 0.4;
    if (b.y < -10) Object.assign(b, nueva(true));
    g.beginPath();
    g.arc(b.x, b.y, b.r, 0, 6.28);
    g.fillStyle = `rgba(255, ${70 + Math.sin(b.t * 2) * 40}, 30, ${0.35 + Math.sin(b.t) * 0.25})`;
    g.shadowColor = 'rgba(255, 40, 20, .9)';
    g.shadowBlur = 8;
    g.fill();
  }
  requestAnimationFrame(dibujar);
}
if (!reducir) dibujar();
