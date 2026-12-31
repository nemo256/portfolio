/* ParticleBackground.jsx
   Interactive atmospheric canvas background — grid + floating nodes + subtle traces.
   Respects prefers-reduced-motion, devicePixelRatio, mobile density, and tab visibility.
*/
import { useEffect, useRef } from 'react';
import './ParticleBackground.css';

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionMql.matches;
    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let mouse = { x: -9999, y: -9999 };
    const GRID = 60;
    let tick = 0;

    const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) drawStaticGrid();
    };

    const drawGrid = (color) => {
      ctx.strokeStyle = `rgba(${color},0.035)`;
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += GRID) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += GRID) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height);
      const color = isLight() ? '42,57,68' : '168,255,90';
      drawGrid(color);
    };

    const nodeCount = window.innerWidth < 768 ? 22 : 44;
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
    }));

    const BEAM_COUNT = 3;
    const beams = Array.from({ length: BEAM_COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      angle: (Math.PI * 2 * i) / BEAM_COUNT,
      speed: 0.002 + Math.random() * 0.001,
      length: 200 + Math.random() * 300,
      opacity: 0.06 + Math.random() * 0.04,
    }));

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const stop = () => {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    const draw = () => {
      if (reducedMotion || document.hidden) {
        animId = null;
        return;
      }

      tick++;
      ctx.clearRect(0, 0, width, height);
      const c = isLight() ? '42,57,68' : '168,255,90';

      drawGrid(c);

      beams.forEach((b) => {
        b.angle += b.speed;
        const ex = b.x + Math.cos(b.angle) * b.length;
        const ey = b.y + Math.sin(b.angle) * b.length;
        const grad = ctx.createLinearGradient(b.x, b.y, ex, ey);
        grad.addColorStop(0, `rgba(${c},0)`);
        grad.addColorStop(0.5, `rgba(${c},${b.opacity})`);
        grad.addColorStop(1, `rgba(${c},0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      });

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0 && dist < 120) {
          const force = (120 - dist) / 120;
          n.x += (dx / dist) * force * 1.5;
          n.y += (dy / dist) * force * 1.5;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c},${n.opacity})`;
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            ctx.strokeStyle = `rgba(${c},${0.06 * (1 - d / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      const scanY = (tick * 0.4) % height;
      const sg = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      sg.addColorStop(0, `rgba(${c},0)`);
      sg.addColorStop(0.5, `rgba(${c},0.02)`);
      sg.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = sg;
      ctx.fillRect(0, scanY - 40, width, 80);

      animId = requestAnimationFrame(draw);
    };

    const startOrStatic = () => {
      stop();
      if (reducedMotion) {
        drawStaticGrid();
      } else if (!document.hidden) {
        animId = requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => startOrStatic();
    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      startOrStatic();
    };

    const themeObserver = new MutationObserver(() => {
      if (reducedMotion) drawStaticGrid();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    resize();
    startOrStatic();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motionMql.addEventListener('change', onMotionChange);

    return () => {
      stop();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      motionMql.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-bg" aria-hidden="true" />;
}
