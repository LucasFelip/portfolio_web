import React from 'react';
import { m, useScroll, useSpring } from 'framer-motion';

// Barra fina no topo que acompanha o progresso de rolagem da página.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.2 });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-0.5 origin-left bg-primary-text/80"
    />
  );
};

export default ScrollProgress;
