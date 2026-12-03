import { useEffect } from 'react';

const STRENGTH = 0.25;
const MAX_OFFSET = 8;

// Elementos com data-magnetic são puxados levemente em direção ao cursor. Um único listener delegado,
// aplicado via propriedade `translate` (não conflita com o transform do framer-motion nem com active:scale).
export function useMagnetic() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let active = null;
    const reset = () => {
      if (active) active.style.translate = '';
      active = null;
    };
    const clamp = (v) => Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, v));

    const onMove = (e) => {
      const target = e.target instanceof Element ? e.target.closest('[data-magnetic]') : null;
      if (target !== active) reset();
      if (!target) return;
      active = target;
      const rect = target.getBoundingClientRect();
      const dx = clamp((e.clientX - (rect.left + rect.width / 2)) * STRENGTH);
      const dy = clamp((e.clientY - (rect.top + rect.height / 2)) * STRENGTH);
      target.style.translate = `${dx}px ${dy}px`;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', reset);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', reset);
      reset();
    };
  }, []);
}
