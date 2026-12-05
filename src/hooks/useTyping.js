import { useEffect, useLayoutEffect, useRef } from 'react';

// useLayoutEffect avisa no SSR; no servidor o efeito simplesmente não roda.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const START_MS = 200;
const CHAR_MS = 24;
const PAUSE_MS = 160;

// Digita uma lista de comandos em sequência escrevendo direto no DOM (sem estado do React, então
// nada renderiza de novo a cada tecla). Só as linhas de comando são digitadas: a saída fica sempre
// visível, para não atrasar o Speed Index. O HTML pré-gerado já traz o texto completo, então com
// reduced motion, sem JS ou depois do fim da animação tudo aparece.
// Uso: <p ref={line(0)}>texto completo</p>
export function useTyping(commands) {
  const lines = useRef([]);
  const key = commands.join('\n');

  useIsoLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const list = key.split('\n');
    const lineEls = lines.current;
    let cancelled = false;
    let timer = 0;

    const showAll = () => {
      list.forEach((text, i) => {
        if (lineEls[i]) lineEls[i].textContent = text;
      });
    };

    // estado inicial da animação: comandos vazios (antes da primeira pintura)
    list.forEach((_, i) => {
      if (lineEls[i]) lineEls[i].textContent = '';
    });

    const type = (cmd, chars) => {
      if (cancelled) return;
      if (cmd >= list.length) {
        showAll();
        return;
      }
      if (lineEls[cmd]) lineEls[cmd].textContent = list[cmd].slice(0, chars);
      if (chars < list[cmd].length) {
        timer = window.setTimeout(() => type(cmd, chars + 1), CHAR_MS);
      } else {
        timer = window.setTimeout(() => type(cmd + 1, 0), PAUSE_MS);
      }
    };

    timer = window.setTimeout(() => type(0, 1), START_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      showAll();
    };
  }, [key]);

  return {
    line: (i) => (el) => {
      lines.current[i] = el;
    },
  };
}
