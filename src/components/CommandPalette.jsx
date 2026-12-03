import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Search, CornerDownLeft, Download, Languages, Github, Linkedin, Mail, CornerRightDown } from 'lucide-react';
import { navItems, scrollToSection } from '@/hooks/useActiveSection';
import { CV_URL, CONTACT } from '@/lib/constants';
import { useI18n } from '@/i18n';

import { PALETTE_OPEN_EVENT as OPEN_EVENT, consumePendingOpen } from '@/lib/palette';

const CommandPalette = () => {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const commands = useMemo(() => {
    const sections = navItems.map((item) => ({
      id: `go-${item.id}`,
      label: `${t.palette.goTo} ${t.nav[item.id]}`,
      icon: CornerRightDown,
      run: () => scrollToSection(item.id),
    }));
    return [
      ...sections,
      { id: 'cv', label: t.cv.download, icon: Download, run: () => window.open(CV_URL, '_blank', 'noopener') },
      { id: 'lang', label: t.palette.switchLang, icon: Languages, run: () => setLang(lang === 'pt' ? 'en' : 'pt') },
      { id: 'github', label: 'GitHub', icon: Github, run: () => window.open(CONTACT.github, '_blank', 'noopener,noreferrer') },
      { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, run: () => window.open(CONTACT.linkedin, '_blank', 'noopener,noreferrer') },
      { id: 'email', label: t.palette.email, icon: Mail, run: () => { window.location.href = `mailto:${CONTACT.email}`; } },
    ];
  }, [t, lang, setLang]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setIndex(0);
  }, []);

  const execute = useCallback(
    (command) => {
      close();
      // espera o diálogo fechar para o foco e o scroll não brigarem com o Radix
      window.setTimeout(command.run, 80);
    },
    [close],
  );

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => {
      consumePendingOpen();
      setOpen(true);
    };
    // pedido feito antes de a paleta carregar (atalho ou botão)
    if (consumePendingOpen()) setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index, results]);

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[index]) {
      e.preventDefault();
      execute(results[index]);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={(v) => (v ? setOpen(true) : close())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[18vh] z-[100] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-card font-mono shadow-2xl shadow-black/60 focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        >
          <Dialog.Title className="sr-only">{t.palette.title}</Dialog.Title>
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Search aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder={t.palette.placeholder}
              aria-label={t.palette.placeholder}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={results[index] ? `palette-${results[index].id}` : undefined}
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <kbd className="rounded border border-border px-1.5 py-0.5 text-[0.65rem] text-muted-foreground">Esc</kbd>
          </div>
          <ul id="palette-list" role="listbox" ref={listRef} className="max-h-72 overflow-y-auto p-1.5">
            {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted-foreground">{t.palette.empty}</li>}
            {results.map((command, i) => {
              const Icon = command.icon;
              const active = i === index;
              return (
                <li
                  key={command.id}
                  id={`palette-${command.id}`}
                  role="option"
                  aria-selected={active}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => execute(command)}
                  className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    active ? 'bg-primary/20 text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <Icon aria-hidden="true" className={`h-4 w-4 ${active ? 'text-primary-text' : ''}`} />
                  <span className="flex-1">{command.label}</span>
                  {active && <CornerDownLeft aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground" />}
                </li>
              );
            })}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CommandPalette;
