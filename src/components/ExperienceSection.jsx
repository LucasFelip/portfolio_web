import React from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { experiencesData } from '@/data/experiences';
import { nomeDoMes } from '@/lib/dateUtils';
import { useI18n } from '@/i18n';

// Lista das experiências, toda no HTML (busca e leitura automática não dependem de clique). A mais recente vem aberta
// e as demais recolhidas, com <details> nativo. Sem animação de entrada: o conteúdo aparece mesmo sem JavaScript.
const ExperienceSection = () => {
  const { t, tr } = useI18n();

  const period = (exp) => {
    const start = `${nomeDoMes(exp.inicioMes, t.months)} ${exp.inicioAno}`;
    const end = exp.terminoAno ? `${nomeDoMes(exp.terminoMes, t.months)} ${exp.terminoAno}` : t.experience.present;
    return `${start} — ${end}`;
  };

  return (
    <section id="experiencia" className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <span className="section-label">{t.experience.label}</span>
        </div>
        <h2 className="mb-10 text-center text-4xl font-bold md:text-5xl">{t.experience.title}</h2>

        <ol className="mx-auto max-w-4xl space-y-4">
          {experiencesData.map((exp, index) => (
            <li key={exp.instituicao + exp.inicioAno}>
              <details open={index === 0} className="dashboard-card group">
                <summary className="flex cursor-pointer list-none items-start gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarImage src={exp.imagemLink} alt="" />
                    <AvatarFallback className="bg-primary/20 text-xs text-primary-text">{exp.instituicao.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-foreground md:text-lg">{tr(exp.cargo)}</h3>
                    <p className="text-sm text-primary-text">{exp.instituicao}</p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">{period(exp)} · {exp.localizacao}</p>
                  </div>
                  <ChevronDown aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/80">
                  {tr(exp.destaques).map((text) => (
                    <li key={text} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-text" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.tagsLabel}>
                  {exp.tecnologias.map((tech) => (
                    <li key={tr(tech)} className="rounded border border-border px-2 py-0.5 font-mono text-[0.7rem] text-foreground/80">
                      {tr(tech)}
                    </li>
                  ))}
                </ul>

                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center font-mono text-xs text-muted-foreground hover:text-primary-text"
                >
                  {t.experience.website} <ExternalLink aria-hidden="true" className="ml-1.5 h-3 w-3" />
                </a>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
