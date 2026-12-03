import React, { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { Monitor, Cog, Database, Plug, Cloud, Play, RotateCcw, Utensils } from 'lucide-react';
import { useI18n } from '@/i18n';

const ICONS = { screens: Monitor, rules: Cog, data: Database, integrations: Plug, infra: Cloud };
const STEP_MS = 1900;

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5 },
};

// Linha entre duas peças com um ponto de dados "viajando". Vertical no celular, horizontal no desktop.
const Connector = ({ className = '', vertical = false, lit = false }) => (
  <div aria-hidden="true" className={`flex items-center justify-center ${className}`}>
    <span className={`flow-line ${vertical ? 'flow-line-v h-10 w-px md:h-12' : 'h-10 w-px md:h-px md:w-full'} ${lit ? 'is-lit' : ''}`} />
  </div>
);

const Node = ({ id, node, active, onSelect, className = '', wide = false }) => {
  const Icon = ICONS[id];
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={active}
      className={`group flex h-full w-full items-center justify-center gap-3 rounded-lg border p-4 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        wide ? 'flex-row' : 'flex-col'
      } ${
        active
          ? 'border-primary bg-primary/10 shadow-[0_0_28px_-8px_hsl(var(--primary))]'
          : 'border-border bg-card/60 hover:border-primary/50'
      } ${className}`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md border transition-colors ${
          active ? 'border-primary bg-primary/20 text-primary-text' : 'border-border bg-card text-muted-foreground group-hover:text-primary-text'
        }`}
      >
        <Icon aria-hidden="true" className="h-6 w-6" />
      </span>
      <span className={`min-w-0 ${wide ? 'text-left' : ''}`}>
        <span className="block text-base font-semibold text-foreground md:text-lg">{node.name}</span>
        <span className="block font-mono text-xs uppercase tracking-wide text-primary-text">{node.analogy}</span>
      </span>
    </button>
  );
};

// Explicação visual de arquitetura em linguagem leiga: as peças de um sistema como um restaurante.
const ArchitectureDiagram = () => {
  const { t } = useI18n();
  const { arch } = t.process;
  const [selected, setSelected] = useState('screens');
  const [step, setStep] = useState(-1); // -1 = sem animação; 0..n = passo do pedido
  const timer = useRef(0);

  const playing = step >= 0 && step < arch.journey.length;
  const finished = step >= arch.journey.length;
  const current = playing ? arch.journey[step] : null;
  const activeId = current ? current.node : selected;
  const node = arch.nodes[activeId];

  useEffect(() => {
    if (step < 0 || step >= arch.journey.length) return undefined;
    timer.current = window.setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(timer.current);
  }, [step, arch.journey.length]);

  const select = (id) => {
    window.clearTimeout(timer.current);
    setStep(-1);
    setSelected(id);
  };
  const play = () => {
    window.clearTimeout(timer.current);
    setStep(0);
  };

  const nodeProps = (id) => ({ id, node: arch.nodes[id], active: activeId === id, onSelect: select });
  const lit = playing; // pontos de dados ficam mais fortes enquanto o pedido passa

  return (
    <m.div {...fadeUp} className="mt-16">
      <div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary-text">
          <Utensils aria-hidden="true" className="h-3.5 w-3.5" /> {arch.example}
        </p>
        <h3 className="mb-3 text-2xl font-bold md:text-3xl">{arch.title}</h3>
        <p className="text-muted-foreground">{arch.subtitle}</p>
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 items-stretch md:grid-cols-[1fr_4rem_1fr_4rem_1fr]">
          <Node {...nodeProps('screens')} />
          <Connector lit={lit} className="md:self-center" />
          <Node {...nodeProps('rules')} />
          <Connector lit={lit} className="md:self-center" />
          <Node {...nodeProps('data')} />

          <Connector vertical lit={lit} className="md:col-start-3 md:row-start-2" />
          <Node {...nodeProps('integrations')} className="md:col-start-3 md:row-start-3" />

          <div aria-hidden="true" className="flex justify-center md:col-span-5 md:row-start-4">
            <span className="h-10 w-px bg-border md:h-12" />
          </div>
          <Node {...nodeProps('infra')} wide className="md:col-span-5 md:row-start-5" />
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={play}
            disabled={playing}
            className="inline-flex items-center gap-2 rounded-md border border-primary/40 px-4 py-2 font-mono text-xs uppercase tracking-wide text-primary-text transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60"
          >
            {finished ? <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> : <Play aria-hidden="true" className="h-3.5 w-3.5" />}
            {playing ? arch.playing : finished ? arch.replay : arch.play}
          </button>
        </div>

        <div aria-live="polite" className="dashboard-card mt-4">
          {/* faixa de altura fixa: mostra a dica ou o passo do pedido sem empurrar o resto */}
          <div className="mb-5 flex min-h-[3.25rem] items-center gap-3 rounded-md border border-dashed border-border px-4 py-2 text-sm text-muted-foreground data-[playing=true]:border-solid data-[playing=true]:border-primary/30 data-[playing=true]:bg-primary/10 data-[playing=true]:text-foreground" data-playing={!!current}>
            {current ? (
              <>
                <span className="shrink-0 font-mono text-xs text-primary-text">
                  {step + 1}/{arch.journey.length}
                </span>
                <span>{current.text}</span>
              </>
            ) : (
              <span>{arch.hint}</span>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:gap-8">
            <div>
              <h4 className="text-xl font-semibold text-foreground">{node.name}</h4>
              <p className="mb-3 font-mono text-xs uppercase tracking-wide text-primary-text">{node.kind}</p>
              <p className="text-muted-foreground">{node.description}</p>
            </div>
            <div className="space-y-4 md:border-l md:border-border md:pl-8">
              <p className="text-sm text-foreground/85">
                <span className="mb-1 block font-mono text-xs uppercase tracking-wide text-primary-text">{arch.reallife}</span>
                {node.reallife}
              </p>
              <div>
                <span className="mb-2 block font-mono text-xs uppercase tracking-wide text-muted-foreground">{arch.tech}</span>
                <div className="flex flex-wrap gap-2">
                  {node.tech.map((name) => (
                    <span key={name} className="rounded border border-border px-2 py-0.5 font-mono text-xs text-foreground/80">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </m.div>
  );
};

export default ArchitectureDiagram;
