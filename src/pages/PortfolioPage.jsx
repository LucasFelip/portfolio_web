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
import { openCommandPalette, PALETTE_OPEN_EVENT } from '@/lib/palette';
import { useSpotlight } from '@/hooks/useSpotlight';
import { useMagnetic } from '@/hooks/useMagnetic';
import { useSecretTriggers } from '@/hooks/useSecretTriggers';

const PortfolioPage = () => {
  const { t } = useI18n();
  useSpotlight();
  useMagnetic();
  // console secreto: null até a primeira abertura, quando o chunk é carregado
  const [secret, setSecret] = useState(null);
  useSecretTriggers(React.useCallback((reason) => setSecret({ open: true, reason }), []));
  // A paleta só existe no cliente e carrega fora da janela de carregamento (no primeiro pedido para abri-la ou depois de alguns segundos).
  const [paletteReady, setPaletteReady] = useState(false);
  useEffect(() => {
    if (paletteReady) return undefined;
    const load = () => setPaletteReady(true);
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCommandPalette();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(PALETTE_OPEN_EVENT, load);
    const timer = window.setTimeout(load, 6000);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(PALETTE_OPEN_EVENT, load);
      window.clearTimeout(timer);
    };
  }, [paletteReady]);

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