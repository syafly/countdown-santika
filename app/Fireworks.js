"use client";
import { useEffect, useRef } from "react";

export default function Fireworks({ strong }) {
  const ref = useRef(null);
  const power = useRef(strong);
  power.current = strong;
  useEffect(() => {
    const c = ref.current, g = c.getContext("2d");
    let parts = [], rockets = [], raf, frame = 0;
    const draw = () => {
      if (c.width !== c.clientWidth || c.height !== c.clientHeight) { c.width = c.clientWidth; c.height = c.clientHeight; }
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = "rgba(0,0,0,.18)";
      g.fillRect(0, 0, c.width, c.height);
      g.globalCompositeOperation = "lighter";
      if (frame++ % (power.current ? 12 : 45) === 0)
        rockets.push({ x: c.width * (0.1 + Math.random() * 0.8), y: c.height, top: c.height * (0.1 + Math.random() * 0.4), h: Math.random() * 360 });
      rockets = rockets.filter((r) => {
        r.y -= c.height / 55;
        g.fillStyle = "#ffe9a8";
        g.fillRect(r.x, r.y, 3, 10);
        if (r.y > r.top) return true;
        for (let i = 0; i < 110; i++) {
          const a = Math.random() * 6.283, s = i < 40 ? 3 : Math.random() * 6 + 1;
          parts.push({ x: r.x, y: r.y, h: r.h + (i < 40 ? 60 : 0), vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 70 });
        }
        return false;
      });
      parts = parts.filter((p) => --p.life > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy = p.vy * 0.97 + 0.05;
        g.fillStyle = `hsla(${p.h},100%,65%,${p.life / 70})`;
        g.fillRect(p.x, p.y, 3, 3);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="fx" />;
}
