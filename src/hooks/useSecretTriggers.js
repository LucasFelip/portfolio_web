import { useEffect } from 'react';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

const isEditable = (el) =>
  el instanceof Element && (el.closest('input, textarea, select, [contenteditable="true"]') !== null);

// Chama onTrigger('konami') com o código Konami e onTrigger('tilde') com a tecla ~ (ou `) fora de campos de texto.
export function useSecretTriggers(onTrigger) {
  useEffect(() => {
    let position = 0;
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target)) return;

      if (e.key === '~' || e.key === '`') {
        e.preventDefault();
        onTrigger('tilde');
        return;
      }

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[position]) {
        position += 1;
        if (position === KONAMI.length) {
          position = 0;
          onTrigger('konami');
        }
      } else {
        position = key === KONAMI[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onTrigger]);
}
