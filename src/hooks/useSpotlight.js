import { useEffect } from 'react';

// Spotlight nos cards: um único listener delegado atualiza --mx/--my do .dashboard-card (ou da área .grid-reactive) sob o cursor.
// O brilho em si é CSS puro (ver .dashboard-card::before em index.css).
export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let frame = 0;
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const card = e.target instanceof Element ? e.target.closest('.dashboard-card, .grid-reactive') : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
