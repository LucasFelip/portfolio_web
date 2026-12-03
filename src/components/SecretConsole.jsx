import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { scrollToSection } from '@/hooks/useActiveSection';
import { CV_URL, CONTACT, STACK } from '@/lib/constants';
import { useI18n } from '@/i18n';

// Mini-console escondido (Konami ou tecla ~). Os comandos são só leitura de dados públicos do site.
const SecretConsole = ({ open, reason, onOpenChange }) => {
  const { t } = useI18n();
  const s = t.secret;
  const [lines, setLines] = useState([]);
  const [value, setValue] = useState('');
  const endRef = useRef(null);

  const commands = useMemo(
    () => ({
      help: () => s.help,
      whoami: () => [`Lucas Ferreira — ${t.hero.title}`],
      stack: () => [STACK.join(' · ')],
      status: () => [t.hero.available],
      contact: () => [CONTACT.email, CONTACT.github, CONTACT.linkedin],
      projects: () => {
        onOpenChange(false);
        window.setTimeout(() => scrollToSection('projetos'), 120);
        return [s.going];
      },
      cv: () => {
        window.open(CV_URL, '_blank', 'noopener');
        return [s.opening];
      },
      clear: () => null,
      exit: () => {
        onOpenChange(false);
        return [];
      },
    }),
    [s, t, onOpenChange],
  );

  // Recomeça a sessão a cada abertura.
  useEffect(() => {
    if (!open) return;
    setValue('');
    setLines([...(reason === 'konami' ? [{ kind: 'win', text: s.achievement }] : []), { kind: 'out', text: s.welcome }]);
  }, [open, reason, s]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    const input = value.trim();
    setValue('');
    if (!input) return;
    const name = input.split(/\s+/)[0].toLowerCase();
    const handler = commands[name];
    if (!handler) {
      setLines((prev) => [...prev, { kind: 'cmd', text: input }, { kind: 'err', text: `${s.notFound}: ${name}` }]);
      return;
    }
    const output = handler();
    if (output === null) {
      setLines([]);
      return;
    }
    setLines((prev) => [...prev, { kind: 'cmd', text: input }, ...output.map((text) => ({ kind: 'out', text }))]);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[14vh] z-[100] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-card font-mono text-sm shadow-2xl shadow-black/60 focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        >
          <Dialog.Title className="sr-only">{s.title}</Dialog.Title>
          <div className="flex items-center gap-1.5 border-b border-border bg-black/20 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
            <span className="ml-3 text-xs text-muted-foreground">lucas@portfolio — sudo</span>
          </div>
          <div className="max-h-[50vh] min-h-[14rem] overflow-y-auto p-4" onClick={(e) => e.currentTarget.querySelector('input')?.focus()}>
            {lines.map((line, i) => (
              <p
                key={i}
                className={
                  line.kind === 'cmd'
                    ? 'text-foreground'
                    : line.kind === 'err'
                      ? 'text-destructive'
                      : line.kind === 'win'
                        ? 'mb-1 text-primary-text'
                        : 'text-muted-foreground'
                }
              >
                {line.kind === 'cmd' ? `$ ${line.text}` : line.text}
              </p>
            ))}
            <form onSubmit={submit} className="mt-1 flex items-center gap-2">
              <span className="text-primary-text">$</span>
              <input
                autoFocus
                value={value}
                onChange={(e) => setValue(e.target.value)}
                aria-label={s.inputLabel}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className="w-full bg-transparent text-foreground focus:outline-none"
              />
            </form>
            <div ref={endRef} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default SecretConsole;
