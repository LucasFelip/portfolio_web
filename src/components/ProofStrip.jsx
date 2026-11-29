import React from 'react';
import { m } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { experiencesData } from '@/data/experiences';
import { useI18n } from '@/i18n';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

// Nomes curtos das instituições para a faixa de logos (o nome completo fica no título do link).
const SHORT_NAMES = {
  'Pulse - Grupo Mateus': 'Pulse · Grupo Mateus',
  'LSDI - UFMA': 'LSDI · UFMA',
  'Coreplan Gestão Tecnologia e Serviços': 'Coreplan',
  'Tribunal de Justiça do Maranhão': 'TJMA',
  'Junta Comercial do Estado do Maranhão': 'JUCEMA',
};

// Faixa logo abaixo do hero com as instituições onde já atuei.
const ProofStrip = () => {
  const { t } = useI18n();

  return (
    <section aria-label={t.proof.title} className="pb-8 md:pb-12">
      <div className="container mx-auto px-4">
        <m.div {...fadeUp} className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.proof.title}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-4">
            {experiencesData.map((exp) => (
              <li key={exp.instituicao}>
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={exp.instituicao}
                  className="group flex items-center gap-2.5 rounded-md px-1 py-1 text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Avatar className="h-9 w-9 ring-1 ring-border transition-all group-hover:ring-primary/60">
                    <AvatarImage src={exp.imagemLink} alt="" />
                    <AvatarFallback className="bg-primary/20 text-xs text-primary-text">{exp.instituicao.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <span>{SHORT_NAMES[exp.instituicao] ?? exp.instituicao}</span>
                  <ExternalLink aria-hidden="true" className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </section>
  );
};

export default ProofStrip;
