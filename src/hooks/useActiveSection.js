import { useCallback, useEffect, useState } from 'react';

// Seções navegáveis do site. Fonte única para Header e Footer.
export const navItems = [
  { id: 'principal', label: 'Principal' },
  { id: 'engenharia', label: 'Casos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'contatos', label: 'Contatos' },
];

// Seções que não têm item no menu e o item que fica ativo enquanto elas estão na tela.
const SECTION_OWNER = { trajetoria: 'sobre', processo: 'servicos' };
const trackedSections = [...navItems.map(({ id }) => [id, id]), ...Object.entries(SECTION_OWNER)];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

// Marca como ativa a seção que cruza o meio da janela e expõe scrollToSection.
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState(navItems[0].id);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const position = window.scrollY + window.innerHeight / 2;
      for (const [sectionId, navId] of trackedSections) {
        const section = document.getElementById(sectionId);
        if (section && section.offsetTop <= position && section.offsetTop + section.offsetHeight > position) {
          setActiveSection(navId);
          break;
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollTo = useCallback((id) => {
    scrollToSection(id);
    setActiveSection(id);
  }, []);

  return { activeSection, scrollToSection: scrollTo };
}
