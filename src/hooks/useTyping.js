import { useEffect, useLayoutEffect, useState } from 'react';

// useLayoutEffect avisa no SSR; no servidor o efeito simplesmente não roda.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const CHAR_MS = 32;
const PAUSE_MS = 280;

// Digita uma lista de comandos em sequência. Sem progresso (SSR, reduced motion, depois do fim)
// o resultado é o texto completo, então o HTML pré-gerado continua legível e sem JS.
// Retorna { typed: string[], revealed: boolean[] }, em que revealed[i] indica que a saída do comando i já pode aparecer.
export function useTyping(commands) {
  const [progress, setProgress] = useState(null); // { cmd, chars } enquanto digita; null = tudo visível
  const key = commands.join('\n');

  useIsoLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let cancelled = false;
    let timer = 0;
    const list = key.split('\n');

    const run = (cmd, chars) => {
      if (cancelled) return;
      if (cmd >= list.length) {
        setProgress(null);
        return;
      }
      setProgress({ cmd, chars });
      if (chars < list[cmd].length) {
        timer = window.setTimeout(() => run(cmd, chars + 1), CHAR_MS);
      } else {
        timer = window.setTimeout(() => run(cmd + 1, 0), PAUSE_MS);
      }
    };

    // pequeno atraso inicial para a página assentar antes de começar
    setProgress({ cmd: 0, chars: 0 });
    timer = window.setTimeout(() => run(0, 1), 450);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [key]);

  return {
    typed: commands.map((text, i) => {
      if (!progress || i < progress.cmd) return text;
      return i === progress.cmd ? text.slice(0, progress.chars) : '';
    }),
    revealed: commands.map((_, i) => !progress || i < progress.cmd),
  };
}
