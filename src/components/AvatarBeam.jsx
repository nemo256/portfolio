/* AvatarBeam.jsx — matches ring size at any breakpoint via ResizeObserver.
   Pauses when off-screen, tab-hidden, or prefers-reduced-motion is enabled.
*/
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function AvatarBeam({ active, dark, ringRef }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    angle: 0,
    active,
    dark,
    ringSize: 210,
    visible: true,
  });

  useEffect(() => { stateRef.current.active = active; }, [active]);
  useEffect(() => { stateRef.current.dark = dark; }, [dark]);

  useEffect(() => {
    const ring = ringRef?.current;
    const canvas = canvasRef.current;
    if (!ring || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionMql.matches;
    let raf = null;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = ring.getBoundingClientRect().width || 210;
      stateRef.current.ringSize = size;
      const cssSize = Math.round(size + 40);
      canvas.style.width = `${cssSize}px`;
      canvas.style.height = `${cssSize}px`;
      canvas.width = Math.round(cssSize * dpr);
      canvas.height = Math.round(cssSize * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) ctx.clearRect(0, 0, cssSize, cssSize);
    };

    const stop = () => {
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };

    const draw = () => {
      if (reducedMotion || document.hidden || !stateRef.current.visible) {
        raf = null;
        return;
      }

      const { active: isActive, dark: isDark, ringSize } = stateRef.current;
      stateRef.current.angle += isActive ? 0.065 : 0.018;

      const s = Math.round(ringSize + 40);
      const cx = s / 2;
      const cy = s / 2;
      const r = ringSize / 2;
      const bw = isActive ? 6.5 : 3.5;
      const col = isDark ? '168,255,90' : '40,110,13';
      ctx.clearRect(0, 0, s, s);

      const a = stateRef.current.angle;
      const tail = (160 * Math.PI) / 180;
      const segs = 60;
      for (let i = 0; i < segs; i++) {
        const t0 = a - tail + (tail / segs) * i;
        const t1 = a - tail + (tail / segs) * (i + 1);
        const alpha = i / segs;
        ctx.beginPath();
        ctx.arc(cx, cy, r, t0, t1);
        ctx.strokeStyle = `rgba(${col},${(alpha * alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = bw * (0.25 + alpha * 0.75);
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      const hx = cx + Math.cos(a) * r;
      const hy = cy + Math.sin(a) * r;
      const grad = ctx.createRadialGradient(hx, hy, 0, hx, hy, bw * 3.5);
      grad.addColorStop(0, `rgba(${col},0.98)`);
      grad.addColorStop(0.4, `rgba(${col},0.5)`);
      grad.addColorStop(1, `rgba(${col},0)`);
      ctx.beginPath();
      ctx.arc(hx, hy, bw * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      raf = requestAnimationFrame(draw);
    };

    const resumeIfNeeded = () => {
      if (reducedMotion) {
        stop();
        const s = Math.round(stateRef.current.ringSize + 40);
        ctx.clearRect(0, 0, s, s);
        return;
      }
      if (!document.hidden && stateRef.current.visible && raf === null) {
        raf = requestAnimationFrame(draw);
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(ring);

    const io = new IntersectionObserver(
      ([entry]) => {
        stateRef.current.visible = entry.isIntersecting;
        if (entry.isIntersecting) resumeIfNeeded();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(ring);

    const onVisibility = () => {
      if (document.hidden) stop();
      else resumeIfNeeded();
    };
    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      resumeIfNeeded();
    };

    document.addEventListener('visibilitychange', onVisibility);
    motionMql.addEventListener('change', onMotionChange);
    resumeIfNeeded();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      motionMql.removeEventListener('change', onMotionChange);
    };
  }, [ringRef]);

  return (
    <motion.div
      variants={{ hover: { scale: 1.05 } }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 10,
      }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} width={250} height={250} style={{ display: 'block' }} aria-hidden="true" />
    </motion.div>
  );
}
