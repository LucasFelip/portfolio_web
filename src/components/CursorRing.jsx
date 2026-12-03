import React, { useEffect, useState } from 'react';
import { m, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE = 'a, button, [role="option"], [data-magnetic]';

// Anel suave que segue o mouse e cresce sobre elementos clicáveis. O cursor nativo continua visível.
// Só existe em dispositivos com mouse e sem prefers-reduced-motion.
const CursorRing = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.35 });

  useEffect(() => {
    const ok =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(ok);
    if (!ok) return undefined;

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setBig(e.target instanceof Element && !!e.target.closest(INTERACTIVE));
    };
    const onLeave = () => setVisible(false);

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      animate={{ scale: big ? 1.7 : 1, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed left-0 top-0 z-[200] -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border border-primary-text/60 bg-primary/5"
    />
  );
};

export default CursorRing;
