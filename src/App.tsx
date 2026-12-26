import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowUp } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AntiScamFooter } from './components/AntiScamFooter';
import { EcosystemBento } from './components/EcosystemBento';
import { Hero } from './components/Hero';
import { CookieBanner, LegalModal, type LegalTab } from './components/LegalModals';
import { MediaKitSection } from './components/MediaKitSection';
import { Navbar } from './components/Navbar';
import { PartnersSection } from './components/PartnersSection';
import type { Lang } from './data/content';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('kesha_lang');
      return saved === 'en' ? 'en' : 'ru';
    } catch {
      return 'ru';
    }
  });

  const [lite, setLite] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bitochek_lite') === '1';
    } catch {
      return false;
    }
  });

  const [showTop, setShowTop] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('lite', lite);
    try {
      localStorage.setItem('bitochek_lite', lite ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, [lite]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth inertial scrolling via Lenis (disabled in Lite mode or reduced motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || lite) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [lite]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('kesha_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ru' ? 'en' : 'ru'));
  }, []);

  const handleCloseLegal = useCallback(() => {
    setLegalTab(null);
  }, []);

  return (
    <MotionConfig reducedMotion={lite ? 'always' : 'user'}>
      <div className="bg-liquid-gold min-h-screen text-[#F5F3EF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#F5A623] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#090807]"
        >
          {lang === 'ru' ? 'Перейти к основному контенту' : 'Skip to main content'}
        </a>

        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          lite={lite}
          onToggleLite={() => setLite((v) => !v)}
        />

        <main id="main-content">
          <Hero lang={lang} lite={lite} />
          <EcosystemBento lang={lang} />
          <MediaKitSection lang={lang} onOpenLegal={(t) => setLegalTab(t)} />
          <PartnersSection lang={lang} />
        </main>

        <AntiScamFooter lang={lang} onOpenLegal={(t) => setLegalTab(t)} />

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={lang === 'ru' ? 'Наверх' : 'Back to top'}
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#C68642]/45 bg-[#13110F]/90 text-[#F5A623] shadow-lg backdrop-blur-md transition-all hover:border-[#F5A623] hover:bg-[#1B1612]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        <LegalModal activeTab={legalTab} onClose={handleCloseLegal} lang={lang} />
        <CookieBanner lang={lang} onOpenCookiePolicy={() => setLegalTab('cookies')} />
      </div>
    </MotionConfig>
  );
}

export default App;
