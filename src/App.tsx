import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { EntranceAnimation } from './components/entrance/EntranceAnimation';
import { EventDetails } from './components/EventDetails';
import { HeroSection } from './components/HeroSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { WeddingNavbar } from './components/WeddingNavbar';
import { WishesSection } from './components/WishesSection';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [doorsOpen, setDoorsOpen] = useState<boolean>(shouldAutostart);

  useEffect(() => {
    if (!doorsOpen) return;
    document.body.style.overflow = '';
  }, [doorsOpen]);

  // Subtle compositor-only entrance transitions for sections scrolled into view
  useEffect(() => {
    if (!doorsOpen || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          gsap.fromTo(
            el,
            { y: 18, opacity: 0.92 },
            { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out', clearProps: 'transform' },
          );
          observer.unobserve(el);
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((target) => {
      const rect = target.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        observer.observe(target);
      }
    });

    return () => observer.disconnect();
  }, [doorsOpen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen bg-white text-[#102D55]"
      data-app-state={doorsOpen ? 'opened' : 'entrance'}
    >
      {!doorsOpen && <EntranceAnimation onOpened={() => setDoorsOpen(true)} />}

      <ScrollProgressBar visible={doorsOpen} />
      <WeddingNavbar />

      <main aria-hidden={!doorsOpen} className="pt-2 sm:pt-5 pb-10 sm:pb-14">
        <HeroSection
          onExploreDetails={() => scrollToSection('event-details')}
          onJumpToWishes={() => scrollToSection('send-wishes')}
        />
        <div data-reveal>
          <EventDetails />
        </div>
        <div data-reveal>
          <WishesSection />
        </div>
      </main>
    </div>
  );
}
