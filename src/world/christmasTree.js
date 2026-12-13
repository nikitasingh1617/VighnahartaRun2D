import { ctx } from '../core/canvas.js';
import { state, camera } from '../core/state.js';

/* ▸ If your modak counter is not called state.delivered, change it HERE. */
const DELIVERED = () => (state.delivered ?? 0);

export function drawChristmasTree(cx, baseY) {
  const t = camera.time;

  const HALF      = 170;
  const TIERS     = 5;
  const STEP      = 68;
  const TIER_H    = 108;
  const firstBase = baseY - 20;
  const apexTop   = firstBase - (TIERS - 1) * STEP - TIER_H;

  /* ---------- back glow ---------- */
  const glow = ctx.createRadialGradient(cx, apexTop + 120, 30, cx, apexTop + 120, 300);
  glow.addColorStop(0.00, 'rgba(255,205,110,0.22)');
  glow.addColorStop(0.45, 'rgba(120,210,160,0.10)');
  glow.addColorStop(1.00, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, apexTop + 120, 300, 0, Math.PI * 2);
  ctx.fill();

  /* ---------- snow mound ---------- */
  ctx.fillStyle = '#c9d8ea';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 2, HALF + 64, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(cx - 24, baseY - 5, HALF + 26, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  /* ---------- trunk ---------- */
  ctx.fillStyle = '#42260f';
  ctx.beginPath();
  ctx.moveTo(cx - 21, baseY - 34);
  ctx.lineTo(cx + 21, baseY - 34);
  ctx.lineTo(cx + 15, baseY + 2);
  ctx.lineTo(cx - 15, baseY + 2);
  ctx.closePath();
  ctx.fill();

  /* ---------- tiers ---------- */
  for (let i = 0; i < TIERS; i++) {
    const w  = HALF * (1 - i * 0.145);
    const by = firstBase - i * STEP;
    const ay = by - TIER_H;
    const N  = 7;

    const g = ctx.createLinearGradient(cx - w, ay, cx + w, by);
    g.addColorStop(0.00, '#1f6b3a');
    g.addColorStop(0.45, '#17512c');
    g.addColorStop(1.00, '#0d3a1f');
    ctx.fillStyle = g;

    ctx.beginPath();
    ctx.moveTo(cx, ay);
    ctx.quadraticCurveTo(cx - w * 0.52, by - TIER_H * 0.42, cx - w, by);
    for (let k = 0; k < N; k++) {
      const x0 = cx - w + (2 * w) * (k / N);
      const x1 = cx - w + (2 * w) * ((k + 1) / N);
      ctx.quadraticCurveTo((x0 + x1) / 2, by + 16, x1, by + 3);
    }
    ctx.quadraticCurveTo(cx + w * 0.52, by - TIER_H * 0.42, cx, ay);
    ctx.closePath();
    ctx.fill();

    // snow resting on the branch tips
    ctx.fillStyle = 'rgba(255,255,255,0.93)';
    ctx.beginPath();
    ctx.moveTo(cx - w, by - 8);
    for (let k = 0; k < N; k++) {
      const x0 = cx - w + (2 * w) * (k / N);
      const x1 = cx - w + (2 * w) * ((k + 1) / N);
      ctx.quadraticCurveTo((x0 + x1) / 2, by + 16, x1, by + 3);
    }
    ctx.lineTo(cx + w, by - 8);
    ctx.closePath();
    ctx.fill();
  }

  /* ---------- spiral garland ---------- */
  const TURNS = 4.6, STEPS = 120;
  const gTop  = apexTop + 26;
  const gBot  = firstBase - 10;

  ctx.strokeStyle = 'rgba(255,214,120,0.32)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= STEPS; i++) {
    const s = i / STEPS;
    const y = gTop + s * (gBot - gTop);
    const r = 8 + s * (HALF - 6);
    const x = cx + Math.sin(s * TURNS * Math.PI * 2) * r * 0.86;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  for (let i = 0; i <= STEPS; i += 3) {
    const s = i / STEPS;
    const y = gTop + s * (gBot - gTop);
    const r = 8 + s * (HALF - 6);
    const ang = s * TURNS * Math.PI * 2;
    const x = cx + Math.sin(ang) * r * 0.86;
    const back = Math.cos(ang) < 0;
    ctx.fillStyle = back ? 'rgba(210,60,60,0.55)'
                         : (i % 2 ? '#ffd24a' : '#e8354a');
    ctx.beginPath();
    ctx.arc(x, y, back ? 2.0 : 3.0, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ---------- fairy lights ---------- */
  const PAL = ['255,240,190', '255,90,80', '120,255,150', '140,200,255', '255,200,60'];
  for (let i = 0; i < 64; i++) {
    const s  = (i * 0.6180339887) % 1;
    const y  = apexTop + 20 + s * (firstBase - apexTop - 20);
    const r  = 10 + s * (HALF - 8);
    const u  = ((i * 0.7548776662) % 1) * 2 - 1;
    const x  = cx + u * r * 0.86;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.6 + (i % 5) * 0.35) + i));
    const c  = PAL[i % PAL.length];

    ctx.fillStyle = `rgba(${c},${0.16 * tw})`;
    ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(${c},${0.55 + 0.45 * tw})`;
    ctx.beginPath(); ctx.arc(x, y, 2.1, 0, Math.PI * 2); ctx.fill();
  }

  /* ---------- star topper ---------- */
  const starY = apexTop - 10;
  const pulse = 0.86 + 0.14 * Math.sin(t * 2.2);

  const sg = ctx.createRadialGradient(cx, starY, 2, cx, starY, 72 * pulse);
  sg.addColorStop(0.00, 'rgba(255,240,170,0.85)');
  sg.addColorStop(0.40, 'rgba(255,200,90,0.30)');
  sg.addColorStop(1.00, 'rgba(255,180,60,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(cx, starY, 72 * pulse, 0, Math.PI * 2); ctx.fill();

  ctx.save();
  ctx.translate(cx, starY);
  ctx.rotate(Math.sin(t * 0.5) * 0.12);
  ctx.fillStyle = '#ffe066';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a  = -Math.PI / 2 + i * Math.PI / 5;
    const rr = (i % 2 === 0) ? 27 : 11;
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff9d6';
  ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  /* ---------- presents at the base ---------- */
  const gifts = [
    { dx:-124, w:46, h:34, c:'#d81f2a', r:'#ffd24a' },
    { dx: -72, w:34, h:26, c:'#1f8a4c', r:'#ffffff' },
    { dx:  96, w:52, h:38, c:'#2a5fd8', r:'#ffd24a' },
    { dx:  52, w:30, h:24, c:'#ffd24a', r:'#d81f2a' },
    { dx: 142, w:36, h:28, c:'#8a2fd8', r:'#ffffff' },
    { dx:-152, w:32, h:24, c:'#1f8a4c', r:'#ffd24a' }
  ];
  for (const g of gifts) {
    const gx = cx + g.dx, gy = baseY - g.h;
    ctx.fillStyle = g.c;
    ctx.fillRect(gx, gy, g.w, g.h);
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(gx, gy + g.h * 0.62, g.w, g.h * 0.38);
    ctx.fillStyle = g.r;
    ctx.fillRect(gx + g.w / 2 - 3, gy, 6, g.h);
    ctx.fillRect(gx, gy + g.h / 2 - 3, g.w, 6);
    ctx.beginPath();
    ctx.ellipse(gx + g.w / 2 - 5, gy - 2, 6, 4, -0.5, 0, Math.PI * 2);
    ctx.ellipse(gx + g.w / 2 + 5, gy - 2, 6, 4,  0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ---------- offering plinth (sits on world.placeX) ---------- */
  const ox = cx - 180;
  ctx.fillStyle = '#8fa4bd';
  ctx.beginPath(); ctx.ellipse(ox, baseY - 2, 34, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(ox, baseY - 6, 30, 7, 0, 0, Math.PI * 2); ctx.fill();

  const n = Math.min(5, DELIVERED());
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
    const px = ox + Math.cos(a) * 12;
    const py = baseY - 12 + Math.sin(a) * 4;
    ctx.fillStyle = '#fffdf3';
    ctx.beginPath();
    ctx.moveTo(px, py - 6);
    ctx.bezierCurveTo(px + 5, py - 4, px + 5, py + 4, px, py + 6);
    ctx.bezierCurveTo(px - 5, py + 4, px - 5, py - 4, px, py - 6);
    ctx.closePath();
    ctx.fill();
  }
}