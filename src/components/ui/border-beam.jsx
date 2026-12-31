/* border-beam.jsx */

/* ── Standard BorderBeam (rectangular elements) ── */
export function BorderBeam({
  size = 200,
  duration = 12,
  borderWidth = 2,
  colorFrom,
  colorTo,
  delay = 0,
  style = {},
  ...props
}) {
  const from = colorFrom ?? 'rgba(255,255,255,0.9)';
  const to   = colorTo   ?? 'rgba(255,255,255,0)';
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        borderRadius: 'inherit',
        border: `${borderWidth}px solid transparent`,
        WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        WebkitMaskClip: 'padding-box, border-box',
        pointerEvents: 'none',
        ...style,
      }}
      {...props}
    >
      <div style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', aspectRatio: '1', width: `${size}px`,
          animationDuration: `${duration}s`, animationDelay: `-${delay}s`,
          animationTimingFunction: 'linear', animationIterationCount: 'infinite',
          animationName: 'border-beam-travel',
          offsetPath: 'border-box', offsetDistance: '0%',
          background: `radial-gradient(closest-side, ${from}, ${to})`,
          filter: 'blur(5px)', transform: 'translateX(-50%) translateY(-50%)',
        }} />
      </div>
    </div>
  );
}
