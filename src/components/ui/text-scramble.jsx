/* text-scramble.jsx — zero-layout-shift TextScramble component */
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
const NARROW_TARGET_CHARS = new Set("I1!|[]().,;:'");
const NARROW_POOL_CHARS = 'IJLT1!|/';
const MEDIUM_NARROW_TARGET_CHARS = new Set('EFJLPSTZ7');
const MEDIUM_NARROW_POOL_CHARS = 'EFJLPSTZ71*';
const WIDE_CHARS = new Set('MW%@');

function filterChars(characterSet, predicate, fallback) {
  let out = '';
  for (let i = 0; i < characterSet.length; i++) {
    const ch = characterSet[i];
    if (predicate(ch)) out += ch;
  }
  return out.length > 0 ? out : fallback;
}

function pickScrambleChar(targetChar, characterSet) {
  const safeSet = characterSet && characterSet.length > 0 ? characterSet : DEFAULT_CHARS;
  const upper = targetChar.toUpperCase();
  let pool;

  if (NARROW_TARGET_CHARS.has(upper)) {
    pool = filterChars(safeSet, (ch) => NARROW_POOL_CHARS.includes(ch), 'IJLT');
  } else if (MEDIUM_NARROW_TARGET_CHARS.has(upper)) {
    pool = filterChars(
      safeSet,
      (ch) => MEDIUM_NARROW_POOL_CHARS.includes(ch),
      filterChars(safeSet, (ch) => !WIDE_CHARS.has(ch), safeSet)
    );
  } else if (WIDE_CHARS.has(upper)) {
    pool = safeSet;
  } else {
    pool = filterChars(safeSet, (ch) => !WIDE_CHARS.has(ch), safeSet);
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

function buildScrambledText(text, progress, characterSet) {
  let scrambled = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (/\s/.test(ch)) {
      scrambled += ch;
    } else if (progress * text.length > i) {
      scrambled += ch;
    } else {
      scrambled += pickScrambleChar(ch, characterSet);
    }
  }
  return scrambled;
}

export function TextScramble({
  children,
  duration = 0.7,
  speed = 0.035,
  characterSet = DEFAULT_CHARS,
  className,
  as: Component = 'span',
  trigger = true,
  preserveLayout = true,
  initialScramble = false,
  onScrambleComplete,
  ...props
}) {
  const text = typeof children === 'string' ? children : String(children ?? '');
  const MotionComponent = useMemo(
    () => (typeof Component === 'string' && motion[Component] ? motion[Component] : motion.create(Component)),
    [Component]
  );

  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onScrambleComplete);
  useEffect(() => {
    onCompleteRef.current = onScrambleComplete;
  }, [onScrambleComplete]);

  const [isAnimating, setIsAnimating] = useState(() => Boolean(initialScramble));
  const [displayText, setDisplayText] = useState(() =>
    initialScramble ? buildScrambledText(text, 0, characterSet) : text
  );

  useEffect(() => {
    if (!trigger) {
      if (!initialScramble || hasCompletedRef.current) {
        setDisplayText(text);
        setIsAnimating(false);
      }
      return;
    }

    const steps = Math.max(1, Math.round(duration / speed));
    let step = 0;
    let interval = null;

    setIsAnimating(true);

    const tick = () => {
      const progress = step / steps;
      setDisplayText(buildScrambledText(text, progress, characterSet));
      step++;

      if (step > steps) {
        if (interval !== null) clearInterval(interval);
        hasCompletedRef.current = true;
        setDisplayText(text);
        setIsAnimating(false);
        onCompleteRef.current?.();
      }
    };

    tick();
    interval = setInterval(tick, speed * 1000);

    return () => {
      if (interval !== null) clearInterval(interval);
    };
  }, [trigger, text, duration, speed, characterSet, initialScramble]);

  if (preserveLayout && isAnimating) {
    const targetTokens = text.split(/(\s+)/);
    const displayTokens = displayText.split(/(\s+)/);

    return (
      <MotionComponent className={className} aria-label={text} {...props}>
        {targetTokens.map((token, idx) => {
          if (!token) return null;
          if (/^\s+$/.test(token)) return token;
          return (
            <span
              key={idx}
              style={{
                position: 'relative',
                display: 'inline-block',
                verticalAlign: 'baseline',
              }}
            >
              <span aria-hidden="true" style={{ visibility: 'hidden' }}>
                {token}
              </span>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  whiteSpace: 'nowrap',
                }}
              >
                {displayTokens[idx] ?? token}
              </span>
            </span>
          );
        })}
      </MotionComponent>
    );
  }

  return (
    <MotionComponent className={className} {...props}>
      {displayText}
    </MotionComponent>
  );
}
