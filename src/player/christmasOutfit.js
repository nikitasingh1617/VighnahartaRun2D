import { ctx } from '../core/canvas.js';

/* All coordinates are player-local (same space as the head arc). */

/* ---------------- Santa hat ----------------
   hx,hy = head centre · hr = head radius        */
export function drawSantaHat(hx, hy, hr) {
  const brimY = hy - hr * 0.62;

  // cone
  ctx.fillStyle = '#d81f28';
  ctx.beginPath();
  ctx.moveTo(hx - hr * 0.98, brimY);
  ctx.lineTo(hx + hr * 0.98, brimY);
  ctx.quadraticCurveTo(hx + hr * 1.00, hy - hr * 1.55, hx + hr * 1.30, hy - hr * 1.80);
  ctx.quadraticCurveTo(hx + hr * 0.15, hy - hr * 1.30, hx - hr * 0.98, brimY);
  ctx.closePath();
  ctx.fill();

  // fold highlight
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(hx - hr * 0.98, brimY);
  ctx.quadraticCurveTo(hx - hr * 0.55, hy - hr * 1.05, hx + hr * 0.10, hy - hr * 1.42);
  ctx.quadraticCurveTo(hx - hr * 0.35, hy - hr * 0.95, hx - hr * 0.30, brimY);
  ctx.closePath();
  ctx.fill();

  // fur brim
  ctx.fillStyle = '#fff8ef';
  ctx.beginPath();
  ctx.ellipse(hx, brimY, hr * 1.10, hr * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(205,195,185,0.30)';
  ctx.beginPath();
  ctx.ellipse(hx, brimY + hr * 0.12, hr * 1.05, hr * 0.20, 0, 0, Math.PI);
  ctx.fill();

  // pom-pom
  const px = hx + hr * 1.30, py = hy - hr * 1.86;
  const pg = ctx.createRadialGradient(px - hr * 0.1, py - hr * 0.1, hr * 0.05, px, py, hr * 0.44);
  pg.addColorStop(0, '#ffffff');
  pg.addColorStop(1, '#e6ded4');
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.arc(px, py, hr * 0.40, 0, Math.PI * 2);
  ctx.fill();
}

/* ---------------- Santa beard ----------------
   Chin-strap only, so the smile stays visible.  */
export function drawSantaBeard(hx, hy, hr) {
  ctx.save();

  ctx.fillStyle = 'rgba(120,100,90,0.18)';
  ctx.beginPath();
  ctx.ellipse(hx, hy + hr * 1.15, hr * 0.75, hr * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8f3ea';
  ctx.beginPath();
  ctx.moveTo(hx - hr * 0.85, hy + hr * 0.52);
  ctx.quadraticCurveTo(hx - hr * 0.95, hy + hr * 1.30, hx - hr * 0.42, hy + hr * 1.52);
  ctx.quadraticCurveTo(hx, hy + hr * 1.70, hx + hr * 0.42, hy + hr * 1.52);
  ctx.quadraticCurveTo(hx + hr * 0.95, hy + hr * 1.30, hx + hr * 0.85, hy + hr * 0.52);
  ctx.quadraticCurveTo(hx + hr * 0.45, hy + hr * 0.82, hx, hy + hr * 0.80);
  ctx.quadraticCurveTo(hx - hr * 0.45, hy + hr * 0.82, hx - hr * 0.85, hy + hr * 0.52);
  ctx.closePath();
  ctx.fill();

  // fluff highlights
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 5; i++) {
    const a  = -0.9 + (i / 4) * 1.8;
    const bx = hx + Math.sin(a) * hr * 0.55;
    const by = hy + hr * 0.78 + Math.cos(a) * hr * 0.28;
    ctx.beginPath();
    ctx.arc(bx, by, hr * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/* ---------------- Kurta snowflakes ----------------
   Drawn inside the kurta rect (x,y,w,h).            */
export function drawKurtaSnowflakes(x, y, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const pts = [
    [0.24, 0.16], [0.72, 0.28], [0.40, 0.48],
    [0.78, 0.64], [0.22, 0.78], [0.60, 0.90]
  ];
  const s = Math.max(1.6, w * 0.065);
  for (const [u, v] of pts) {
    const px = x + u * w, py = y + v * h;
    for (let k = 0; k < 3; k++) {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(k * Math.PI / 3);
      ctx.fillRect(-s * 1.5, -s * 0.22, s * 3.0, s * 0.44);
      ctx.restore();
    }
  }
  ctx.restore();
}