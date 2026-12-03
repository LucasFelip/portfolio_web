import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = '!<>-_/[]{}=+*^?#01';
const TICK_MS = 32;
const DURATION_MS = 420;

// Texto que "decodifica" ao passar o mouse (ou focar) no elemento clicável que o contém.
// Só funciona bem em fonte monoespaçada, para a largura não variar durante o efeito.
const DecodeText = ({ children, className = '' }) => {
  const text = String(children);
  const ref = useRef(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    setDisplay(text);
    const host = ref.current?.closest('button, a');
    if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let timer = 0;
    const stop = () => window.clearInterval(timer);
    const run = () => {
      stop();
      const started = performance.now();
      timer = window.setInterval(() => {
        const progress = Math.min((performance.now() - started) / DURATION_MS, 1);
        const revealed = Math.floor(progress * text.length);
        setDisplay(
          text
            .split('')
            .map((char, i) => (i < revealed || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(''),
        );
        if (progress >= 1) {
          stop();
          setDisplay(text);
        }
      }, TICK_MS);
    };

    host.addEventListener('mouseenter', run);
    host.addEventListener('focus', run);
    return () => {
      stop();
      host.removeEventListener('mouseenter', run);
      host.removeEventListener('focus', run);
    };
  }, [text]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};

export default DecodeText;
