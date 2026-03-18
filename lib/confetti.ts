// Canvas-based confetti — cascade from top (confettitherapy.com style)
export type ConfettiType = "correct" | "streak" | "epic" | "gold";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  rotSpeed: number;
  tiltAngle: number;
  tiltSpeed: number;
  wobbleX: number;
  wobbleSpeed: number;
  opacity: number;
  delay: number;
}

const COLORS_CORRECT = ["#58cc02", "#89e219", "#a5ed36", "#1cb0f6", "#49c0f8", "#ffffff"];
const COLORS_STREAK  = ["#ffc800", "#ff9600", "#58cc02", "#89e219", "#1cb0f6", "#ffffff", "#ff4b8a"];
const COLORS_EPIC    = ["#ff4b8a", "#ffc800", "#00d4ff", "#c77dff", "#58cc02", "#ff9600", "#ffffff", "#89e219"];
const COLORS_GOLD    = ["#ffc800", "#ffe066", "#ffb300", "#fff", "#ff9600"];

function getColors(type: ConfettiType): string[] {
  return { correct: COLORS_CORRECT, streak: COLORS_STREAK, epic: COLORS_EPIC, gold: COLORS_GOLD }[type];
}
function getCount(type: ConfettiType): number {
  return { correct: 40, streak: 65, epic: 120, gold: 55 }[type];
}

export function fireConfetti(canvas: HTMLCanvasElement, type: ConfettiType): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.scale(dpr, dpr);

  const W = window.innerWidth;
  const H = window.innerHeight;
  const colors = getColors(type);
  const count = getCount(type);
  let cancelled = false;

  const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * W,
    y: -20 - Math.random() * 60,
    vx: (Math.random() - 0.5) * 3,
    vy: 1.5 + Math.random() * 3,
    w: 5 + Math.random() * 7,
    h: 3 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
    tiltAngle: Math.random() * Math.PI * 2,
    tiltSpeed: 0.02 + Math.random() * 0.04,
    wobbleX: 20 + Math.random() * 40,
    wobbleSpeed: 0.02 + Math.random() * 0.03,
    opacity: 0.85 + Math.random() * 0.15,
    delay: (i / count) * (type === "epic" ? 800 : 400),
  }));

  const start = performance.now();

  function draw(now: number) {
    if (cancelled) return;
    const elapsed = now - start;
    ctx!.clearRect(0, 0, W, H);

    let alive = 0;
    for (const p of particles) {
      if (elapsed < p.delay) { alive++; continue; }
      const t = (elapsed - p.delay) / 1000;

      p.y += p.vy;
      p.x += p.vx + Math.sin(p.tiltAngle) * (p.wobbleX * 0.02);
      p.vy += 0.04;
      p.vx *= 0.999;
      p.tiltAngle += p.tiltSpeed;
      p.rotation += p.rotSpeed;

      const fadeStart = type === "epic" ? 3.5 : 2.5;
      if (t > fadeStart) p.opacity = Math.max(0, p.opacity - 0.015);

      if (p.opacity <= 0 || p.y > H + 30) continue;
      alive++;

      ctx!.save();
      ctx!.translate(p.x, p.y);
      ctx!.rotate((p.rotation * Math.PI) / 180);
      const scaleX = Math.cos(p.tiltAngle) * 0.6 + 0.7;
      ctx!.scale(scaleX, 1);
      ctx!.globalAlpha = p.opacity;
      ctx!.fillStyle = p.color;
      ctx!.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx!.restore();
    }

    if (alive > 0) requestAnimationFrame(draw);
    else ctx!.clearRect(0, 0, W, H);
  }

  requestAnimationFrame(draw);
  return () => { cancelled = true; ctx.clearRect(0, 0, W, H); };
}
