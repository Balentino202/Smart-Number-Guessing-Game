import { useRef, useEffect, useCallback, type RefObject } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
  trail: { x: number; y: number; life: number }[];
}

export default function useParticles(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const pts = useRef<Particle[]>([]);
  const raf = useRef<number | null>(null);

  const spawn = useCallback((x: number, y: number, color: string) => {
    for (let i = 0; i < 90; i++) {
      const angle = (Math.PI * 2 * i) / 90 + Math.random() * 0.5;
      const speed = 1.5 + Math.random() * 6.5;
      pts.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.011 + Math.random() * 0.018,
        size: 1.8 + Math.random() * 4.5,
        color,
        trail: [],
      });
    }
  }, []);

  useEffect(() => {
    const loop = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        raf.current = requestAnimationFrame(loop);
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.current = pts.current.filter((p) => p.life > 0);

      for (const p of pts.current) {
        p.trail.push({ x: p.x, y: p.y, life: p.life });
        if (p.trail.length > 6) p.trail.shift();

        for (let t = 0; t < p.trail.length; t++) {
          const tr = p.trail[t];
          ctx.save();
          ctx.globalAlpha = tr.life * 0.25 * (t / p.trail.length);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 5;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(tr.x, tr.y, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.09;
        p.vx *= 0.97;
        p.life -= p.decay;
        p.size *= 0.998;
      }

      raf.current = requestAnimationFrame(loop);
    };

    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [canvasRef]);

  return spawn;
}
