import React, { lazy, Suspense, useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProofStrip from '@/components/ProofStrip';
import ProjectsSection from '@/components/ProjectsSection';
import JourneySection from '@/components/journey/JourneySection';
import ServicesSection from '@/components/ServicesSection';
import ProcessSection from '@/components/ProcessSection';
import ContactSection from '@/components/ContactSection';
import { m, AnimatePresence, MotionConfig, LazyMotion, domAnimation } from 'framer-motion';
import { useI18n } from '@/i18n';
import CaseStudiesSection from '@/components/engineering/CaseStudiesSection';
import ExperienceSection from '@/components/ExperienceSection';
const SecretConsole = lazy(() => import('@/components/SecretConsole'));
const CommandPalette = lazy(() => import('@/components/CommandPalette'));
import ScrollProgress from '@/components/ScrollProgress';
import { useSpotlight } from '@/hooks/useSpotlight';
import { useMagnetic } from '@/hooks/useMagnetic';
import { useSecretTriggers } from '@/hooks/useSecretTriggers';
import CursorRing from '@/components/CursorRing';

const PortfolioPage = () => {
  const { t } = useI18n();
  useSpotlight();
  useMagnetic();
  // console secreto: null até a primeira abertura, quando o chunk é carregado
  const [secret, setSecret] = useState(null);
  useSecretTriggers(React.useCallback((reason) => setSecret({ open: true, reason }), []));
  // a paleta só existe no cliente e carrega depois da hidratação
  const [paletteReady, setPaletteReady] = useState(false);
  useEffect(() => setPaletteReady(true), []);

  return (
    <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        {t.a11y.skipLink}
      </a>
      <ScrollProgress />
      <CursorRing />
      {paletteReady && (
        <Suspense fallback={null}>
          <CommandPalette />
        </Suspense>
      )}
      <Header />
      <AnimatePresence>
        <m.main
          id="conteudo"
          tabIndex={-1}
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-grow"
        >
            <HeroSection />
            <ProofStrip />
            <CaseStudiesSection />
            <ExperienceSection />
            <AboutSection />
            <JourneySection />
            <ProjectsSection />
            <ServicesSection />
            <ProcessSection />
            <ContactSection />
        </m.main>
      </AnimatePresence>
      <Footer />
      {secret && (
        <Suspense fallback={null}>
          <SecretConsole
            open={secret.open}
            reason={secret.reason}
            onOpenChange={(open) => setSecret((prev) => (prev ? { ...prev, open } : prev))}
          />
        </Suspense>
      )}
    </div>
    </MotionConfig>
    </LazyMotion>
  );
};

export default PortfolioPage;