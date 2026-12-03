
import React from 'react';
import { m } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { experiencesData } from '@/data/experiences';
import { tempoDesde } from '@/lib/dateUtils';
import { useI18n } from '@/i18n';
import { CV_URL, STACK } from '@/lib/constants';
import ProfileAvatar from '@/components/ProfileAvatar';
import { Download } from 'lucide-react';
import { scrollToSection } from '@/hooks/useActiveSection';
import { useTyping } from '@/hooks/useTyping';

// só entram aqui experiências sem terminoAno (em andamento) e com statusLabel definido
const currentExperiences = experiencesData.filter((exp) => !exp.terminoAno && exp.statusLabel);

const HeroSection = () => {
  const { t, tr } = useI18n();
  const { typed, revealed } = useTyping(['$ status --current', '$ stack --list']);
  const name = "Lucas Ferreira";
  const title = t.hero.title;
  const bio = t.hero.bio;
  const statusItems = currentExperiences.map(
    (exp) => `${tr(exp.statusLabel)} @ ${exp.instituicao} (${tempoDesde(exp.inicioMes, exp.inicioAno, t.time)})`,
  );

  return (
    <section id="principal" className="grid-reactive relative min-h-screen flex items-center justify-center py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div aria-hidden="true" className="bg-grid-glow absolute inset-0" />
      <div aria-hidden="true" className="hero-blob -left-24 top-10 h-96 w-96" />
      <div aria-hidden="true" className="hero-blob -right-16 bottom-0 h-80 w-80 [animation-delay:-11s] [animation-direction:alternate-reverse]" />
      <div className="container relative mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-6 flex items-center justify-center gap-4 md:justify-start"
          >
            <ProfileAvatar />
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-sm text-primary-text">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary-text" aria-hidden="true" /> {t.hero.available}
            </span>
          </m.div>
          <m.span
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground border border-border rounded-full px-4 py-1.5 mb-6"
          >
            <span className="text-primary-text">●</span> {t.hero.badge}
          </m.span>
          <m.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
            className="text-4xl xs:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-b from-foreground to-foreground/65 bg-clip-text text-transparent"
          >
            {name}
          </m.h1>
          <m.h2
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            className="text-xl xs:text-2xl md:text-3xl text-primary-text mb-6 xs:mb-8"
          >
            {title}
          </m.h2>
          {/* Sem animação de entrada: este parágrafo é o maior elemento da página (LCP). */}
          <p className="max-w-xl mx-auto md:mx-0 text-base xs:text-lg md:text-xl">{bio}</p>
          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8 xs:mt-10"
          >
            <Button size="lg" data-magnetic onClick={() => scrollToSection('projetos')}>
              {t.hero.viewProjects}
            </Button>
            <Button size="lg" variant="outline" data-magnetic asChild>
              <a href={CV_URL} download>
                <Download aria-hidden="true" className="w-4 h-4 mr-2" /> {t.cv.download}
              </a>
            </Button>
            <Button size="lg" variant="ghost" data-magnetic onClick={() => scrollToSection('contatos')}>
              {t.hero.contact}
            </Button>
          </m.div>
        </div>

        <m.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          <div className="rounded-lg border border-border bg-card/60 backdrop-blur-sm overflow-hidden font-mono text-sm shadow-2xl shadow-black/40">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-black/20">
              <span className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-primary/70" />
              <span className="ml-3 text-xs text-muted-foreground">lucas@portfolio — zsh</span>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="min-h-[1.25rem] text-muted-foreground">{typed[0]}</p>
                <ul className={`mt-2 space-y-1.5 transition-opacity duration-500 ${revealed[0] ? 'opacity-100' : 'opacity-0'}`}>
                  {statusItems.map((item) => (
                    <li key={item} suppressHydrationWarning className="flex items-center gap-2 text-foreground/90">
                      <span className="text-primary-text animate-pulse">●</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="min-h-[1.25rem] text-muted-foreground">{typed[1]}</p>
                <div className={`mt-2 flex flex-wrap gap-2 transition-opacity duration-500 ${revealed[1] ? 'opacity-100' : 'opacity-0'}`}>
                  {STACK.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border rounded px-2 py-0.5 text-xs text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-foreground/90">$ <span className="blink-cursor" /></p>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default HeroSection;
  