import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DESIGN_TOKENS } from '../theme/tokens';
import { DCMonogram } from './DCMonogram';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME' },
  { id: 'invitation', label: 'INVITATION' },
  { id: 'event-details', label: 'EVENT DETAILS' },
  { id: 'send-wishes', label: 'SEND WISHES' },
];

export const WeddingNavbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const offset = 130;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D5E1F0]">
      <div
        className={`mx-auto ${DESIGN_TOKENS.containers.pageMaxWidth} ${DESIGN_TOKENS.containers.sectionPadX} h-16 lg:h-[70px] flex items-center justify-between gap-3 md:gap-4 lg:gap-8`}
      >
        {/* Left: Crafted Interlocking D&C Monogram + Couple Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="inline-flex items-center gap-2.5 sm:gap-3 text-[#102D55] rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D55] min-w-0 shrink"
        >
          <DCMonogram variant="navy" framed size={38} />
          <span className="font-display-serif font-semibold text-[17px] sm:text-lg lg:text-xl tracking-[0.02em] whitespace-nowrap truncate">
            Dhanashree &amp; Chetan
          </span>
        </a>

        {/* Tablet (768px+) & Desktop Navigation inside subtle rounded container */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-0.5 lg:gap-1 rounded-[14px] bg-[#EAF0F8]/70 border border-[#D5E1F0] px-1.5 lg:px-2.5 py-1 shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-2.5 lg:px-3.5 py-2 font-ui-sans text-[10px] lg:text-[11px] font-semibold tracking-[0.14em] lg:tracking-[0.18em] whitespace-nowrap shrink-0 rounded-[9px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D55] ${
                  isActive
                    ? 'bg-white text-[#0B2142] shadow-[0_2px_8px_rgba(11,33,66,0.08)]'
                    : 'text-[#24528A] hover:text-[#0B2142]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile & Small Tablet Hamburger Toggle (44x44 touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-[10px] border border-[#D5E1F0] text-[#102D55] hover:bg-[#EAF0F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D55] transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#0B2142] border-t border-[#416A9E]/30 rounded-b-[20px] px-4 py-3 shadow-[0_18px_40px_-14px_rgba(11,33,66,0.45)]"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between min-h-[46px] px-3.5 rounded-[10px] font-ui-sans text-xs font-semibold tracking-[0.2em] transition-colors ${
                      isActive
                        ? 'bg-[#102D55] text-white border border-white/15'
                        : 'text-[#D5E1F0] hover:bg-[#102D55]/60 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
