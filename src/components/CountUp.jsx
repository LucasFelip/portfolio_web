import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

// Número que conta de 0 até o valor quando entra na tela. O HTML pré-gerado já traz o valor final.
// Valores não numéricos (datas, por exemplo) são exibidos como estão.
const CountUp = ({ value, duration = 1.2, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const isNumber = typeof value === 'number' && Number.isFinite(value);

  useEffect(() => {
    if (!inView || !isNumber || !ref.current) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const node = ref.current;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = Math.round(v);
      },
      onComplete: () => {
        node.textContent = value;
      },
    });
    return () => controls.stop();
  }, [inView, isNumber, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
};

export default CountUp;
